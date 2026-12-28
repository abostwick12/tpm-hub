# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.
Use the selected Option 3 ivory editorial layout. The Slack ticker summarizes requests that need the reader’s response. Keep prototype messages fictional.
Surface consequential assumptions in Today automatically and offer an on-demand “Challenge My Thinking” review. Keep hypothetical alternatives separate from approved plans.
Call the personal workspace Platform One. Use everyday business language for all feature names and actions.
Keep the workspace navigation fixed on the left on desktop and available as a left-hand menu on small screens. Make Today immersive and action-oriented, with clear deadlines, tradeoffs and direct access to drafts. Keep all pending replies visible together.
