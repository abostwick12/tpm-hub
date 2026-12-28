# Platform One · Today mock-up

[Download the interactive mock-up](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/design/platform-one-actions/Platform-One.html) · [Editable SVG](Today.svg) · [Design and behavior](DESIGN.md) · [Claude skill](../../.claude/skills/platform-one-mockup/SKILL.md)

Save the HTML file and open it locally. Start with **Would one day be enough?** Move the estimated delivery from May 17 to May 18. Watch who needs to answer next and whether borrowing an engineer still helps. All messages and program records are fictional.

![Editable desktop layout showing the fixed sidebar, decision due by noon, Slack replies and follow-ups](Today.svg)

## Run in Claude Code with Opus 5.6

Use a fresh checkout, Node.js 24, npm and Claude Code with access to [Claude Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/overview). The build requires the npm registry or a populated cache. The demo runs offline.

```sh
git clone --single-branch --branch design/platform-one-actions https://github.com/abostwick12/tpm-hub.git platform-one-mockup
cd platform-one-mockup
claude --model claude-opus-5-6
```

In Claude Code, confirm the model with `/model`. Run the [project skill](https://code.claude.com/docs/en/skills) from the repository root. It is already included.

```text
/platform-one-mockup
```

If the command is missing, check `/skills` and the working directory. You can also paste this instruction into the same [model session](https://code.claude.com/docs/en/model-config).

> Use .claude/skills/platform-one-mockup/SKILL.md to rebuild Platform One from the supplied source. Keep the reference intact. Compare the HTML byte for byte, run the tests, and check the desktop, narrow window and phone layouts in mockups/platform-one/DESIGN.md. Return the rebuilt file path, model, digest, results and anything untested. Stop before publishing or contacting any live service.

## Use the skill ZIP in Claude

[Download the standalone skill ZIP](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/design/platform-one-actions/bundles/platform-one-mockup.zip). This single skill includes the original source, design and offline reference. Follow [Anthropic’s upload guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude) if your account allows custom skills. Enable the skill and select Opus 5.6 in a new conversation.

> Use the platform-one-mockup skill to reproduce Platform One from the bundled assets. Return the rebuilt HTML and verification results. If the build tools are unavailable, return the supplied offline reference clearly labeled and explain what could not be checked.

Claude Code is the recommended route for a full build. A chat session may lack Node, registry or browser access. In either environment the expected result is a byte match against the reference plus separate browser observations. The [design checklist](DESIGN.md#replay-on-the-rebuilt-file) defines the expected results.

## Complete handoff

[Download the full project](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/design/platform-one-actions/bundles/platform-one-claude.zip) for the wider collection of TPM workflows and exercises. Extract it before use. Start Claude Code inside the extracted `Platform-One` directory. Use the single skill ZIP above for skill installation.
