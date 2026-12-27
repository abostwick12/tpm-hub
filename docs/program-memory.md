# Program memory

Program memory keeps the evidence, expectations, decisions, dependencies, and checks that explain how a program is meant to work. It should help a teammate answer what was known at a particular time, what is accepted now, and what must happen next. Store only information the program is allowed to retain.

## Record model

Keep observations, commitments and decisions distinct. Record the source, the time it applies to, when it became available and who may access it. The Operations lead can decide whether a printed list is the fallback. A platform owner can confirm a delivery promise. Neither statement establishes that a test passed.

When a decision changes, add a new decision linked to the one it supersedes. Keep both records, their confirmation times, and the reason for the change. Never rewrite the earlier record to make it look as if the new decision was always in force.

For “what did we know then?” use only information available by the requested time and show what was unresolved. For “what applies now?” follow the latest confirmed decision in that scope. A decision made at 14:55 and reported at 15:20 can explain what was in effect at 15:00 without implying that the earlier reviewer knew it. Recheck current reader access for both queries. Exclude inaccessible records and any restricted details derived from them.

## Example connections

In this fictional museum scenario, Visitor Services needs tested offline ticket scanning by noon on Wednesday 12 May 2027 for rehearsal. The platform promises online scanning on Friday 14 May. Operations must decide by Tuesday 11 May at 15:00 whether a printed guest list is the fallback.

```mermaid
erDiagram
    EVIDENCE }o--o{ EXPECTED_BEHAVIOR : supports
    EXPECTED_BEHAVIOR }o--o{ DECISION : informs
    DECISION }o--o{ DEPENDENCY : requires
    DEPENDENCY }o--o{ LAUNCH_CHECK : verified_by
    EVIDENCE }o--o{ LAUNCH_CHECK : documents
```

In the [initial packet](../examples/first-review.md), Visitor Services describes a rehearsal need and Platform reports a delivery target. The printed list is still an option. A later rehearsal decision can change what staff need on Wednesday without changing the offline validation required for launch.

## Copyable record

```markdown
### [Record type] — [short title]
- Status: proposed | confirmed | superseded
- Statement:
- Applies as of:
- Available to reviewers since:
- Source and source date:
- Access permission:
- Owner who can confirm:
- Confirmed by and when:
- Supports / depends on / supersedes:
- Evidence or check for completion:
- Retrieval note: as-of then / current
```
