# Platform One

**What can we still change today that will be expensive to fix next week?**

Platform One is a personal workspace for technical program managers. It helps you question a delivery plan, find the decision owner and draft a reply before an option expires. Your team’s dashboard remains the source for official milestones.

**Try it in a browser.** [Download Platform One](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/release/platform-one/Platform-One.html), save the HTML file and open it locally. Choose **Challenge My Thinking** and move delivery from May 17 to May 18. Watch what happens to the staffing request.

The prototype uses fictional records. The requests, dates and alternatives are simulated. Nothing connects to your workplace, sends messages or runs in the background.

## Downloads

| What you need | Where to start |
| --- | --- |
| The complete package | [Platform One for Claude](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/release/platform-one/bundles/platform-one-claude.zip) · Extract it first. Open [the reproduction guide](claude/README.md) to run the app or test Claude in a fresh chat. |
| Program planning, investigation, risk, meeting prep and recap | [TPM Core](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/release/platform-one/bundles/tpm-core.zip) |
| A private review of the next hour across programs | [TPM Morning Brief](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/release/platform-one/bundles/tpm-morning-brief.zip) |
| Technical delivery, dependencies and assumption checks | [TPM Delivery](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/release/platform-one/bundles/tpm-delivery.zip) |
| Printable guides | [All six one-page guides](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/release/platform-one/output/pdf/tpm-core-guides/tpm-core-one-pagers.zip) · [Overview](output/pdf/tpm-core-guides/tpm-core-overview.pdf) |
| Meeting preparation examples | [Compare formats](output/pdf/meeting-prep-comparison.png) · [Executive brief](output/pdf/meeting-prep-executive.pdf) · [Field guide](output/pdf/meeting-prep-field-guide.pdf) · [Showcase](output/pdf/meeting-prep-showcase.pdf) |
| Four interactive examples | [Explore the museum and booking mockups](mockups/README.md) |
| Source and build instructions | [Today source](today-prototype/) · [Rebuild and verify](claude/README.md#rebuild-the-interface) · [Original design checks](today-prototype/design-qa.md) |

Use the [individual skill ZIPs](claude/README.md#test-claude-independently) for Claude skill installation. The [workflow guide](bundles/README.md) gives examples for TPM Core and Morning Brief. The complete package also contains the source, offline app, guides, examples, test inputs and a separate answer key for the reviewer.

## A decision waiting in plain sight

A museum is introducing timed-entry tickets. Platform promises online scanning on Friday. Visitor Services needs to rehearse without a network on Wednesday. Both teams could report that their plans are on track.

Here is what the program manager should see on Tuesday morning.

| Decide by 15:00 today | Rehearsal fallback |
| --- | --- |
| **What changed** | The two teams mean different things by “ready.” Friday's online release cannot establish offline readiness for Wednesday. |
| **Why now** | After 15:00, Operations can no longer count on having a printed list ready for rehearsal. |
| **Who decides** | The Operations lead. Visitor Services can confirm whether the fallback meets the rehearsal goal. |
| **Next action** | Ask what staff must learn in rehearsal. Can they practice entry with a list while technical testing continues separately? |

[Read the three source records](examples/first-review.md) · [Run the exercise](docs/pilot.md)

## How it fits together

```mermaid
flowchart LR
    S["Approved project sources"] --> R["Read-only review"]
    M["Milestone dashboard"] --> R
    R --> Q["Private TPM work queue"]
    Q --> H["Owner review"]
    H -->|Confirmed in existing records| P["Program memory"]
    P --> C["Team skills in AI chat"]
    P --> R
```

A teammate should be able to ask “What should happen if the network drops?” without setting up personal memory or opening another dashboard. An answer should identify the applicable decision, link to accessible evidence and say what remains unknown.

## Start here

| If you want to… | Open |
| --- | --- |
| Walk through a workday and a launch | [Product brief](docs/product.md) |
| See the system boundaries and review sequence | [Architecture and design decisions](docs/architecture.md) |
| Follow a meeting question from evidence to a decision | [Intelligence architecture and booking replay](docs/intelligence-architecture.md) |
| Trace expected behavior to a launch check | [Program memory and record template](docs/program-memory.md) |
| Try a review or prepare a meeting in chat | [Three workflow prompts](docs/workflows.md) |
| Test for missed risks, invented decisions and stale answers | [Pilot and scoring guide](docs/pilot.md) |
| Propose a change safely | [Contributing](CONTRIBUTING.md) |

**Public repository.** Use fictional examples only. Keep real project records, transcripts, access details and internal links in their approved systems.
