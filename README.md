# TPM Hub

**What can we still change today that will be expensive to fix next week?**

TPM Hub is a proposed personal workspace for technical program managers. It brings decisions, dependencies and expected product behavior into the AI conversations teams already use. The existing milestone dashboard stays in place.

> **Design stage** · This repository contains original planning documents, diagrams and a fictional exercise. No application, live integrations or background tasks are running.

## Downloads

TPM Core is one Claude skill with five workflows for kickoff, technical investigation, risk review, meeting preparation and recap.

| Download | What you get |
| --- | --- |
| [Install TPM Core (ZIP)](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/design/tpm-core-and-mockups/bundles/tpm-core.zip) | The skill and all five workflows. If your workspace allows custom skills, upload this ZIP to Claude using the [setup guide](bundles/README.md). |
| [Share the guides (ZIP)](https://raw.githubusercontent.com/abostwick12/tpm-hub/refs/heads/design/tpm-core-and-mockups/output/pdf/tpm-core-guides/tpm-core-one-pagers.zip) | Six PDFs. Start with the [overview](output/pdf/tpm-core-guides/tpm-core-overview.pdf), then share the one-page guide that fits your teammate’s question. |
| [Explore TPM Hub (ZIP)](https://codeload.github.com/abostwick12/tpm-hub/zip/refs/heads/design/tpm-core-and-mockups) | The full design branch, including the architecture docs, four offline mockups and both ZIPs above. |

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
| Trace expected behavior to a launch check | [Program memory and record template](docs/program-memory.md) |
| Try a review or prepare a meeting in chat | [Three workflow prompts](docs/workflows.md) |
| Test for missed risks, invented decisions and stale answers | [Pilot and scoring guide](docs/pilot.md) |
| Propose a change safely | [Contributing](CONTRIBUTING.md) |

**Public repository.** Use fictional examples only. Keep real project records, transcripts, access details and internal links in their approved systems.
