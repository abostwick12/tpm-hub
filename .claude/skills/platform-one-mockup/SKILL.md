---
name: platform-one-mockup
description: Rebuild and verify the fixed-sidebar Platform One Today mock-up from its supplied React source. Use for visual or interaction reproduction of the fictional B-17 workspace in Claude Code or from the bundled Claude skill assets.
---

# Reproduce Platform One

Use the supplied checkout or extracted Platform-One folder as the project root. For an uploaded skill, copy the folder `assets/Platform-One` beside this SKILL.md to a fresh writable workspace and work from that copy. Use Claude Opus 5.6. If the selected model is different, report it and ask for the requested model before proceeding. If model identity is hidden, say so in the report.

1. Locate `Platform-One.html`, `mockups/platform-one/DESIGN.md`, `mockups/platform-one/Today.svg` and `today-prototype/package-lock.json`. If missing, ask for the [complete package](https://github.com/abostwick12/tpm-hub/tree/design/platform-one-actions/mockups/platform-one).
2. Read the design notes and `today-prototype/AGENTS.md`. Use the supplied HTML as the behavior and appearance reference. Keep the reference intact. The SVG is an editable desktop layout. Preserve the original artwork, typefaces, business labels and program evidence. Use the existing source without regenerating the UI.
3. Use a fresh local copy with Node 24 and npm. If a working install or local edits could be disturbed, build in a separate copy. From `today-prototype` run each command below in order. Stop the build on a failed command and report the exact failing step. If build tools or registry access are unavailable, offer the supplied HTML as a labeled reference and mark reproduction untested. Use the npm registry or a populated npm cache for dependencies.

```sh
npm ci
npm run build
npm run test:sites
node -e "const fs=require('node:fs'), c=require('node:crypto'), b=fs.readFileSync('dist/client/index.html'), ref=fs.readFileSync('../Platform-One.html'); console.log(c.createHash('sha256').update(b).digest('hex')); if(!b.equals(ref)) process.exitCode=1"
```

4. Compare the printed digest to the one in `DESIGN.md`. If it differs, report a mismatch and both digests. Never substitute the supplied HTML for the rebuild.
5. Preview the new build locally with `npm run preview -- --host 127.0.0.1 --outDir dist/client`. Use the URL Vite prints. With browser access, perform the checks in `DESIGN.md` on the rebuild. Otherwise label the visual and interaction checks untested. Restore the demo when finished.
6. In a file-enabled chat, attach the rebuilt HTML when available. Return the path to `today-prototype/dist/client/index.html`, the actual model if visible, Node and npm versions, the digest, test results and observed differences. Distinguish a matching file from a tested interaction. Stop at the local handoff.

Only use the fictional demo. Keep edits in the demo's session. Do not contact Slack, Grand Central or real program systems, send messages, publish, deploy or change the source.
