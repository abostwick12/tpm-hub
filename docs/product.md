# A workday with Platform One

The first user is a technical program manager responsible for a launch across several teams. Their hardest work often happens between tools. A milestone has a date, a conversation has a caveat, and a design review explains why the caveat matters. Someone has to connect all three before the next decision.

## A Tuesday in May

The museum and all events here are fictional. The times below illustrate the proposed experience.

| Time | The TPM sees | The TPM can do |
| --- | --- | --- |
| 08:30 | A short list of decisions with deadlines, affected teams and links. One channel could not be checked. | Inspect the gap, request confirmation, or defer an item until a named checkpoint. |
| 09:15 | Two definitions of readiness for ticket scanning. | Compare the evidence side by side and draft a question to Operations. |
| 10:00 | A meeting brief with the common goal, the unresolved choice and each team's constraint. | Ask what staff must learn, invite an alternative, and agree on the smallest test. |
| 14:45 | No confirmed fallback decision found. The preparation cutoff is 15 minutes away. | Review the draft and contact the decision owner through the usual channel. |
| 16:00 | A new decision applies to rehearsal only. The launch check is still open. | Review the proposed record and prepare a short update for each affected team. |

The work queue should prioritize the last moment a useful option remains available. It should group repeated mentions of the same issue and bring a deferred item back when its evidence changes. A missing source stays visible even on a quiet day.

## From discovery to learning

| Stage | Question to answer together | Evidence worth keeping |
| --- | --- | --- |
| Discovery | Who experiences the problem? | One observed journey, the cost of the failure, and a counterexample |
| Planning | What must the user be able to do, including when a dependency fails? | A normal path, a failure path, owners and acceptance examples |
| Design | Where do teams interpret the same rule differently? | A concrete example each team can evaluate and a decision with rationale |
| Delivery | Will the receiving team have what it needs in time? | Producer commitment, consumer deadline, fallback cutoff and test result |
| Launch | Who can recognize a failure, pause rollout and recover? | Observed checks, unresolved exposure and the accountable launch decision |
| Follow-up | Did we improve the experience or shift work onto someone else? | Outcome measure, support burden and a dated follow-up |

## When an engineer asks what broke

Start with the reported experience and the relevant version. Show the expected behavior, the decision that established it, a reproducible example and the latest observed result. Label missing evidence. A requirement describes intent. Only a reproduced result can establish what happened in that case.

For the museum, a printed list might let staff rehearse admission. It tells us nothing about whether a scanner can validate a ticket offline. Keeping those checks distinct prevents a workaround from quietly changing the product promise.

## Adoption and sequencing

1. **Prove one review.** Try the [fictional pilot](pilot.md) in an existing chat and compare it with manual review. Keep a record of false alarms and missed decisions.
2. **Prove repeat use.** In a separately approved setting, try one program with a TPM and a receiving partner. Check whether the partner can recover the reasoning unaided. Ask which follow-ups were useful and which created extra work.
3. **Earn a dedicated interface.** Build a private queue if repeated handoffs, deferrals or comparisons are hard to manage in chat. Offer useful prompts to partners in their existing tools.
4. **Partner with dashboard owners.** Agree on which links or reviewed signals improve their page before proposing integration. Avoid a second place to maintain milestones.

The first pilot excludes autonomous posting, automated launch decisions, a new project tracker and mandatory team onboarding.
