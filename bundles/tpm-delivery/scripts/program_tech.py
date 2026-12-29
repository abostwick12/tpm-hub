"""Render a reviewed evidence snapshot as one offline Program Tech page."""
import argparse
import json
import os
from datetime import datetime
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
from urllib.parse import urlsplit

ASSETS = Path(__file__).resolve().parents[1] / "assets"
DATA = '<script type="application/json" id="program-evidence">'
SECTIONS = {
    "services": "name summary team person",
    "edges": "from to label detail",
    "traces": "name",
    "work": "title kind status owner detail next",
}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def fields(row, names):
    require(isinstance(row, dict), "Expected an object")
    for name in names.split():
        require(isinstance(row.get(name), str) and row[name].strip(), f"Missing text for {name}")


def indexed(rows):
    require(isinstance(rows, list), "Expected a list of records")
    result = {}
    for row in rows:
        fields(row, "id")
        key = row["id"]
        require(key not in result, f"Duplicate ID {key}")
        result[key] = row
    return result


def instant(value):
    require(re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}"
                         r"(?::[0-9]{2}(?:\.[0-9]+)?)?(?:Z|[+-][0-9]{2}:[0-5][0-9])", value),
            "Use an ISO cutoff with a Z or ±HH:MM offset")
    return datetime.fromisoformat(value.replace("Z", "+00:00"))


def read_page(path):
    html = path.read_text(encoding="utf-8")
    require(html.count(DATA) == 1, "Not a Program Tech page")
    return json.loads(html.split(DATA, 1)[1].split("</script>", 1)[0])


def reconcile(data, prior):
    fields(data, "program name audience environment release cutoff summary")
    require(re.fullmatch("[a-z0-9][a-z0-9-]{0,62}", data["program"]), "Invalid program slug")
    now = instant(data["cutoff"])
    if prior:
        for field in ("program", "audience", "environment", "release"):
            require(data[field] == prior[field], f"Changed {field}. Use a separate page")
        require(now > instant(prior["cutoff"]), "Refresh needs a later cutoff")
    sources = indexed(data["sources"])
    previous = indexed(prior.get("sources", []))
    require(previous.keys() <= sources.keys(), "Report missing sources as unavailable")
    for key, source in sources.items():
        fields(source, "kind scope status note")
        old = previous.get(key)
        if old:
            require(all(old[k] == source[k] for k in ("kind", "scope")), f"Changed scope for {key}")
        status = source["status"]
        require(status in ("complete", "partial", "unavailable"), "Invalid coverage status")
        if status == "complete":
            if source["kind"] == "code":
                fields(source, "revision")
            source["through"] = data["cutoff"]
            source["lastRevision"] = source.get("revision")
        else:
            source["through"] = old and old["through"]
            source["lastRevision"] = old and old.get("lastRevision")
    require({"code", "prs", "bugs"} <= {s["kind"] for s in sources.values()},
            "Account for code, prs and bugs even if unavailable")

    maps = {}
    for section, required in SECTIONS.items():
        rows = indexed(data[section])
        old_rows = indexed(prior.get(section, []))
        for key, row in rows.items():
            fields(row, "source ref " + required)
            require(row["source"] in sources, f"Unknown source for {key}")
            require(sources[row["source"]]["status"] != "unavailable", f"Unverified record {key}")
            if key in old_rows:
                require(row["source"] == old_rows[key]["source"], f"Changed record source for {key}")
            for flag in ("proposed", "blocked"):
                require(isinstance(row.get(flag, False), bool), f"Expected boolean {flag}")
            for field in ("url", "risk", "revision"):
                if field in row:
                    fields(row, field)
            if "url" in row:
                link = urlsplit(row["url"])
                require(row["url"].startswith("https://") and link.hostname and not link.username
                        and not link.password and not any(c.isspace() or c == "\\" for c in row["url"]),
                        f"Expected HTTPS evidence link for {key}")
            row["seen"] = data["cutoff"]
            row["stale"] = False
        for key, old in old_rows.items():
            if key not in rows and sources[old["source"]]["status"] != "complete":
                rows[key] = dict(old, stale=True)
        data[section] = list(rows.values())
        maps[section] = rows

    def links(row, field, target, empty=False):
        values = row.get(field, [])
        require(isinstance(values, list) and (empty or values)
                and all(isinstance(v, str) and v in maps[target] for v in values),
                f"Check {field} references on {row['id']}")

    for edge in data["edges"]:
        for key in ("from", "to"):
            require(edge[key] in maps["services"], f"Unknown endpoint for {edge['id']}")
    for trace in data["traces"]:
        links(trace, "steps", "edges")
    for item in data["work"]:
        links(item, "services", "services", empty=True)
        links(item, "depends", "work", empty=True)
        require(isinstance(item.get("checks", []), list)
                and all(isinstance(c, str) for c in item.get("checks", [])), "Invalid checks")
    return data


def build(data, root):
    fields(data, "program")
    require(re.fullmatch("[a-z0-9][a-z0-9-]{0,62}", data["program"]), "Invalid program slug")
    root.mkdir(parents=True, exist_ok=True)
    path = root / (data["program"] + ".html")
    require(not path.is_symlink(), "Use a regular output file")
    # Lock a stable sibling, since replacing the report changes its file identity.
    # Closing the handle releases the OS lock, including after a failed refresh.
    with path.with_suffix(".html.lock").open("a+b") as lock:
        if os.name == "nt":
            import msvcrt
            lock.seek(0)
            msvcrt.locking(lock.fileno(), msvcrt.LK_LOCK, 1)
        else:
            import fcntl
            fcntl.flock(lock, fcntl.LOCK_EX)
        prior = read_page(path) if path.exists() else {}
        snapshot = reconcile(data, prior)
        payload = json.dumps(snapshot, ensure_ascii=True, separators=(",", ":")).replace("<", "\\u003c")
        template = (ASSETS / "program-tech.html").read_text(encoding="utf-8")
        diagrams = (ASSETS / "diagrams.js").read_text(encoding="utf-8")
        html = template.replace("/* DIAGRAMS */", diagrams).replace("<!-- EVIDENCE -->", DATA + payload + "</script>")
        out = NamedTemporaryFile("w", encoding="utf-8", dir=root, delete=False)
        temp = Path(out.name)
        try:
            with out:
                out.write(html)
            require(read_page(temp) == snapshot, "Snapshot round-trip failed")
            os.replace(temp, path)
        finally:
            temp.unlink(missing_ok=True)
    return path


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    render = commands.add_parser("build")
    render.add_argument("input", type=Path)
    render.add_argument("--out", type=Path, required=True)
    commands.add_parser("read").add_argument("page", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "read":
            print(json.dumps(read_page(args.page), indent=2))
        else:
            print(build(json.loads(args.input.read_text(encoding="utf-8-sig")), args.out))
    except (OSError, KeyError, TypeError, ValueError) as error:
        parser.error(str(error))
