# Reproduce Platform One

For the fixed-sidebar mock-up, use the [Opus 5.6 instructions and skill](../mockups/platform-one/README.md). The [design checklist](../mockups/platform-one/DESIGN.md) covers the desktop, narrow window and phone layouts.

Start with one of two goals. Open the actual interface if you want to see the design. Use a fresh Claude conversation if you want to measure its judgment. The interface contains example answers, so keep it out of the judgment tests.

## See the interface

Open `Platform-One.html` in the extracted folder. It contains the fonts, artwork and application code. No installation, account or network access is needed to view it. The source is in [today-prototype](../today-prototype/). The [four separate mockups](../mockups/README.md) explore additional workflows.

For Claude Code or another assistant with authorized access to a local copy, give it this request in a separate session from the assessment.

> Reproduce Platform One from the provided source. Use Platform-One.html as the visual and interaction reference. Preserve the business labels, ivory layout, artwork, fonts and mobile behavior. Build the existing today-prototype project using its lockfile. Do not redesign it, introduce live services, deploy or send messages. Exercise the checks below and report what you actually observed, including anything you could not run.

1. Confirm the Today view shows Platform One, three pending requests and seven evidence records at 10:20 AM. Check the desktop view and a 390-pixel phone view.
2. Open a request. Edit the draft, mark it handled and reopen it from History. The draft should survive. Check that nothing is sent.
3. Follow the automatic question about needing both days. In **Challenge My Thinking**, compare the two delivery dates. Check the forecast, the person to ask and the supporting records. Close the panel. The official plan must remain unchanged.
4. Edit the proposal question, inspect its sources and go back. Check the edit is still there. Choose **Reset demo** from the profile menu to restore the starting state.

## Test Claude independently

If permitted, enable code execution and upload one of the individual ZIPs under `bundles/` using [Anthropic’s setup instructions](https://support.claude.com/en/articles/12512180-use-skills-in-claude). The outer ZIP is for distribution. Keep the other skills disabled during each test. If custom skills are unavailable, supply the relevant SKILL.md and its linked references as text. Record this as a manual prompt test.

Use a fresh conversation with no access to this repository, prior answers, connectors or answer keys for each row. Paste only the indicated input. Save each answer before providing the next input. Each text file contains the question and all records needed for that step.

| Skill | Input order |
| --- | --- |
| [TPM Delivery](../bundles/tpm-delivery.zip) | [1. Initial review](inputs/01-delivery.md) → [2. Challenge](inputs/02-challenge.md) → [3. New evidence](inputs/03-update.md) in the same conversation. |
| [TPM Morning Brief](../bundles/tpm-morning-brief.zip) | [4. Next hour](inputs/04-morning.md) in a new chat. |
| [TPM Core](../bundles/tpm-core.zip) | [5. Incident and meeting decisions](inputs/05-core.md) in another new chat. |

Use the [reviewer guide](REVIEW.md) after saving the responses. Record the Claude model and date. Repeat in a fresh session to see whether the same decisions hold. Score the facts, permissions, calculations and reasoning. Wording can vary. A browser demo or a successful ZIP installation alone cannot establish accuracy.

For additional checks, use the [museum rehearsal exercise](../docs/pilot.md) and the [booking replay](../docs/intelligence-architecture.md) with their separate facilitator instructions. All records are fictional. No live dashboard connection or scheduled access is included.

## Rebuild the interface

With Node.js 24 and npm available, run these commands from the extracted package root. The dependency install needs access to the npm registry or a populated cache.

```sh
cd today-prototype
npm ci
npm run build
npm run test:sites
```

Open `dist/client/index.html` and compare the result with the supplied standalone file. The build also prepares `dist/server/index.js` and `dist/.openai/hosting.json`. The four automated tests check hosting behavior and packaging. Use the interaction checks above for the interface.

The complete ZIP includes `SHA256SUMS` for the extracted files. From its root, use `sha256sum -c SHA256SUMS` where available. Check before editing files. The source and review guide are included for the human reviewer. Never give the whole folder to a blind evaluation session.
