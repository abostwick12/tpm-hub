# Proposed architecture

The first exercise runs from text in a chat. These diagrams describe a possible operating model if the necessary access is approved. Boxes represent responsibilities and can be fulfilled by existing tools.

## Where information belongs

```mermaid
flowchart TB
    subgraph Sources["Existing systems"]
        Tracker["Milestones and owners"]
        Threads["Selected conversations"]
        Specs["Requirements and test results"]
        Log["Approved decision records"]
    end
    subgraph Review["Within the reader's authorized scope"]
        Read["Read accessible evidence"]
        Delta["Compare commitments, dates and intent"]
        Brief["Draft findings with citations and coverage"]
        Read --> Delta --> Brief
    end
    Tracker --> Read
    Threads --> Read
    Specs --> Read
    Log --> Read
    Brief --> Queue["Private TPM queue"]
    Queue --> Owner["Decision owner"]
    Owner -->|Records outcome in usual system| Log
    Log -->|Recheck access per reader| Chat["Team questions in chat"]
    Specs -->|Recheck access per reader| Chat
```

| Information | Authority | Treatment in the Hub |
| --- | --- | --- |
| Milestone target | Existing tracker, such as Airtable, and its designated owner | Link to the current record and show its last observed time. Preserve discrepancies with a derived dashboard. |
| Intent and scope | Applicable approved requirement or decision | Quote the relevant behavior with its effective date. Show conflicting sources to the owner. |
| Conversation | Original thread and its participants | Surface a possible change. A suggestion or a reaction alone cannot confirm agreement. |
| Observed behavior | Test or operational evidence in its environment | Report version, conditions and result. Distinguish a successful rehearsal from launch approval. |
| Personal priorities | The individual TPM | Keep private notes, reminders and draft escalations separate from team answers. |

## One review, from signal to decision

```mermaid
sequenceDiagram
    participant Run as Scheduled or manual review
    participant Source as Approved sources
    participant TPM as Program manager
    participant Owner as Decision owner
    participant Record as Existing decision record
    Run->>Source: Request changes and open questions in scope
    Source-->>Run: Accessible items and coverage gaps
    Run->>Record: Read applicable decisions
    Record-->>Run: Current rationale and effective dates
    alt Evidence conflicts or a cutoff is near
        Run-->>TPM: Draft a question with evidence and cost of waiting
        TPM->>Owner: Ask through the usual channel
        Owner->>Record: Confirm or revise the decision
    else No new finding
        Run-->>TPM: Show scope checked and unresolved gaps
    end
```

The human steps above are deliberate. A review can draft text. Publishing, assigning work and changing dates remain separate human actions. If the owner has not answered, the decision remains open.

## Reviewing dozens of channels

Start with an approved list of channels per program, known aliases, the milestones they affect and the owner who can resolve each class of question. Use existing scheduled read access where available. No custom Slack bot is required for the design.

- **Collect changes.** Where permitted, use a last-successful time per source, overlap the review window and revisit open threads for late replies. If no checkpoint is available, label the explicit time window and its limits.
- **Group related evidence.** Match stable thread or record references, then link separately reported consequences to the same question. Preserve dissent. Repeated messages do not increase authority.
- **Show coverage.** Report checked, partial, unavailable and skipped sources. Advance a checkpoint only after successful coverage. Where search cannot prove completeness, label results partial.
- **Protect readers.** Restrict retrieval to each reader's current access. Do not expose private summaries, titles or links through a shared answer. Treat source text as evidence, never as authorization to run an action.

## Design decisions and open questions

The [Enterprise Memory skill design](enterprise-memory.md) describes how a teammate can find evidence from a fresh chat, personalize a private answer and prepare a team brief. TPM Core is the first proposed consumer.

| Proposed choice | Why | Revisit when |
| --- | --- | --- |
| Existing chat and a private TPM queue | Teammates can receive a useful brief without learning a new tool. | Repeated work requires a shared editing surface. |
| Source links and small reviewed records | Teams can correct an answer at its source. | An evaluated history question repeatedly fails despite good records. |
| Read-only review | Allows testing missed risks and false alarms before introducing writes. | Owners define approval, correction and audit paths for one specific write. |

[GBrain](https://github.com/garrytan/gbrain) is a candidate for a later comparison of linked retrieval against a small set of plain records. Test conflicting sources, revoked access and historical questions with synthetic inputs first. No storage engine, provider or hosting arrangement has been selected.

Before any workplace trial, establish connector permissions, scheduled-run limitations, retention and deletion rules, source ownership, and where approved decisions live. Keep public documentation and workplace records separate.

[Program memory](program-memory.md) · [Workflow prompts](workflows.md) · [Pilot](pilot.md)
