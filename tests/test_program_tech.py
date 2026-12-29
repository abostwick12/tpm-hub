"""Exercise the public skill example without reading any real program data."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

SKILL = Path(__file__).resolve().parents[1] / "bundles" / "tpm-delivery"
SCRIPT = SKILL / "scripts" / "program_tech.py"
sys.path.insert(0, str(SCRIPT.parent))
import program_tech
sys.path.pop(0)


class ProgramTech(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        example = (SKILL / "references" / "program-tech.md").read_text(encoding="utf8")
        self.data = json.loads(example.split("```json")[1].split("```")[0])
        self.page = self.root / "sample-orders.html"

    def run_script(self, *args):
        return subprocess.run([sys.executable, str(SCRIPT), *args],
                              capture_output=True, text=True, check=True).stdout

    def build(self):
        path = self.root / "input.json"
        path.write_text(json.dumps(self.data), encoding="utf8")
        self.run_script("build", str(path), "--out", str(self.root))

    def test_partial_then_recovered(self):
        self.build()
        first = self.data["cutoff"]
        self.data["cutoff"] = "2026-05-02T14:00:00Z"
        self.data["sources"][2].update(status="partial", note="Second page inaccessible")
        bug = self.data["work"].pop()
        self.data["work"][0]["status"] = "Merged"
        self.build()
        page = json.loads(self.run_script("read", str(self.page)))
        self.assertEqual(page["sources"][2]["through"], first)
        self.assertEqual(page["sources"][1]["through"], self.data["cutoff"])
        self.assertEqual(page["work"][0]["status"], "Merged")
        self.assertEqual(page["work"][1]["seen"], first)
        self.assertTrue(page["work"][1]["stale"])
        self.data["cutoff"] = "2026-05-03T14:00:00Z"
        self.data["sources"][2].update(status="complete", note="Replay passed")
        self.data["work"].append(dict(bug, status="Closed"))
        self.build()
        page = json.loads(self.run_script("read", str(self.page)))
        self.assertEqual(page["sources"][2]["through"], self.data["cutoff"])
        self.assertFalse(page["work"][1]["stale"])
        self.assertEqual(page["work"][1]["status"], "Closed")

    def test_older_process_cannot_overwrite_new_checkpoint(self):
        self.build()
        older = self.root / "older.json"
        older.write_text(json.dumps(dict(self.data, cutoff="2026-05-02T14:00:00Z")), encoding="utf8")
        self.data["cutoff"] = "2026-05-03T14:00:00Z"
        self.data["work"][0]["status"] = "Merged"
        replace = program_tech.os.replace
        writers = []

        def overlap(temp, path):
            # Start the older process while the newer one still holds the page lock.
            writer = subprocess.Popen([sys.executable, str(SCRIPT), "build", str(older),
                                       "--out", str(self.root)], stderr=subprocess.PIPE, text=True)
            writers.append(writer)
            with self.assertRaises(subprocess.TimeoutExpired):
                writer.wait(timeout=0.5)
            replace(temp, path)

        with patch.object(program_tech.os, "replace", side_effect=overlap):
            program_tech.build(self.data, self.root)
        _, error = writers[0].communicate(timeout=15)
        self.assertIn("Refresh needs a later cutoff", error)
        page = program_tech.read_page(self.page)
        self.assertEqual(page["cutoff"], self.data["cutoff"])
        self.assertEqual(page["work"][0]["status"], "Merged")

    def test_failed_write_removes_partial_report(self):
        self.build()
        before = self.page.read_bytes()
        self.data["cutoff"] = "2026-05-02T14:00:00Z"
        out = tempfile.NamedTemporaryFile("w", dir=self.root, delete=False)
        out.write("partial report")
        with patch.object(program_tech, "NamedTemporaryFile", return_value=out), \
                patch.object(out, "write", side_effect=OSError("disk full")):
            with self.assertRaisesRegex(OSError, "disk full"):
                program_tech.build(self.data, self.root)
        self.assertFalse(Path(out.name).exists())
        self.assertEqual(before, self.page.read_bytes())

    def test_browser_compatible_cutoff(self):
        self.data["cutoff"] = "2026-05-01T14:00:00-05:30"
        self.build()
        before = self.page.read_bytes()
        self.data["cutoff"] = "2026-05-02T14:00:00+00:00:30"
        with self.assertRaises(subprocess.CalledProcessError) as failure:
            self.build()
        self.assertIn("ISO cutoff", failure.exception.stderr)
        self.assertEqual(before, self.page.read_bytes())

    def test_invalid_refresh_preserves_page(self):
        self.build()
        original = self.page.read_bytes()
        baseline = self.data
        for change in (dict(audience="Public"), dict(edges=[]), dict(sources=baseline["sources"][:2]),
                       dict(services=baseline["services"] * 2), dict(program="../outside"),
                       dict(work=[dict(baseline["work"][0], url="javascript:alert(1)")])):
            self.data = dict(baseline, cutoff="2026-05-02T14:00:00Z", **change)
            with self.assertRaises(subprocess.CalledProcessError):
                self.build()
            self.assertEqual(original, self.page.read_bytes())

    def test_separate_programs_and_literal_text(self):
        self.data["work"][1]["title"] = "</script><script>alert(1)</script>"
        self.build()
        html = self.page.read_text(encoding="utf8")
        self.assertNotIn(self.data["work"][1]["title"], html)
        self.assertIn("function architecture()", html)
        self.data.update(program="another-program", work=[])
        self.build()
        self.assertEqual(html, self.page.read_text(encoding="utf8"))
        second = json.loads(self.run_script("read", str(self.root / "another-program.html")))
        self.assertEqual(second["work"], [])
        self.assertNotIn("BUG-2", json.dumps(second))
