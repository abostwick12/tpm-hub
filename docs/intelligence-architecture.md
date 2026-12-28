# How the Hub answers a meeting question

**Proposal · Design only**

Start with a question a team loses time answering. “Can we keep the May 21 launch review if the reservation service slips?” A useful answer names the target, a conditional forecast, the choice still available, who owns it and the evidence that could change it.

[Open the fictional booking records](../examples/booking-evidence.md) · [See the broader architecture](architecture.md) · [Copy a decision template](program-memory.md)

## First design decision

Keep shared knowledge in approved project records. Give people a reusable way to find and interpret those records from a fresh conversation. Start with a small program index and a read-only workflow. A TPM can run it manually with supplied text before introducing scheduled reads. The first exercise needs no database, bot, new dashboard or team-wide memory setup.

```mermaid
flowchart TB
  subgraph Existing["Existing sources and owners"]
    A["Airtable targets and owners"] --> Page["Team milestone dashboard"]
    S["Slack discussions and estimates"]
    R["Approved decisions and requirements"]
    X["Service contracts and test reports"]
  end
  subgraph Reader["For this reader and time"]
    Gate["Check program, access and source coverage"]
    Link["Link claims by stable IDs and effective dates"]
    Judge["Classify evidence and preserve conflicts"]
    Calc["Calculate options from explicit dependencies"]
    Brief["Answer with citations, unknowns and next decision"]
    Gate --> Link --> Judge --> Calc --> Brief
    Judge -->|Behavior question| Brief
  end
  A --> Gate
  S --> Gate
  R --> Gate
  X --> Gate
  Page -.->|Display context only| Gate
  Brief --> Private["Scheduled private TPM review"]
  Brief --> Chat["On-demand team answer"]
  Private --> Person["Human reviews the proposal"]
  Person -->|Authorized owner records decision| R
```

The two outputs are separate runs. A teammate starts with their own access. A meeting audience needs a brief based on records everyone present can read. If that cannot be established, use explicitly shareable evidence only. A TPM's private brief stays private.

## What each part contributes

| Part | Responsibility | First version |
| --- | --- | --- |
| Existing milestone page | Show the portfolio and official targets | Use the same milestone ID and link back. A dashboard import and its Airtable row count as one source. |
| Claude Enterprise | Run the review in an existing conversation | Use the prompts below. Package the procedure as a shared skill only when allowed. Keep project data out of skill instructions. |
| Scheduled tasks | Bring changed evidence to the TPM before the meeting | Search approved channels and open threads in bounded windows. Report incomplete coverage. No autonomous posting. |
| Program index | Tell an unfamiliar assistant where to look | One short approved document per program listing IDs, aliases, owners, source links, decision rights and review dates. |
| Evidence rules | Distinguish a proposal, commitment, observation, decision and forecast | Preserve the original source and the strongest contrary evidence. Ask the accountable owner to resolve material disagreement. |
| Linked retrieval | Follow a question across product and engineering records | Begin with explicit links. Evaluate GBrain separately only if the link-based approach misses useful history. |

Anthropic describes [scheduled connector searches](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork) and [skill sharing](https://support.claude.com/en/articles/12512180-use-skills-in-claude). Admin settings and tool approvals affect availability. [Airtable's MCP connector](https://support.airtable.com/docs/using-the-airtable-mcp-server) can also perform writes. A pilot should use approved read tools only. If that scope is unavailable, use a dated, authorized extract or the fictional packet. No enterprise configuration is assumed here.

## How a teammate starts with an empty chat

Give the assistant a program identifier or a link to the existing milestone. The shared procedure looks up a short index like the one below. Where connector access is unavailable, a person can supply the approved records directly. When two programs share an alias, ask which milestone the person means before retrieving details.

| B-17 index entry | Where the procedure looks |
| --- | --- |
| Review target and owner | M1 in the tracker, mirrored on the milestone page |
| Latest delivery expectations | The Reservations status thread, including follow-up replies |
| Staffing and owner decisions | P1 and applicable revisions in the approved decision log |
| Dependencies and acceptance | T1 and the latest permitted test evidence |
| Guest behavior | D1 and any later approved replacement in the same scope |

Three reusable requests can use that index. They need no personal chat history.

| Request | Evidence to collect | Return to the reader |
| --- | --- | --- |
| “What changed since yesterday?” | Changed source versions plus open dependencies | Consequence, affected receiver, last useful decision time, source coverage |
| “What was this supposed to do?” | Applicable decision, expected failure behavior, versioned observation | Expected versus observed behavior and one check to resolve the difference |
| “Prepare the launch discussion.” | Current target, estimates, resource conflicts and actual approvals | One choice, tradeoff for the other team, decision owner and the condition that would change the recommendation |

Treat each relationship as a claim that can expire. For example, a change to P1 should refresh the staffing forecast and meeting brief. It should leave D1 alone. A revised technical design can trigger a review of the guest policy, but cannot silently change it.

## How the same decision appears in four views

Use the program ID and the smallest stable source references that identify the relevant objects. Include the version, source date, when it became visible, scope, reviewer and any superseding record. A statement about a dependency needs its own evidence. A similar name can suggest a match for review but cannot establish ownership.

```mermaid
flowchart LR
  B["B-17 · Booking reliability"] --> J["Guest sees a pending booking"]
  J -->|Governed by| D["D1 · Wait for lookup"]
  J -->|Depends on| API["Reservation status API"]
  API -->|Owned by| Owner["Reservations"]
  API -->|Needed for| T["T1 · Recovery test"]
  E["E1 · Timeout on A-417"] -->|Missing lookup result| T
  P["P1 · Staffing plan"] -->|Constrains| T
  D2["D2 · Search lead approval"] -->|Revises staffing only| P
  T -->|Required before| M["M1 · Launch review"]
```

| View | What the reader needs |
| --- | --- |
| Customer journey | Expected guest behavior, failure path and the approved rule behind it |
| Architecture | Responsible API, authoritative record, observed response and missing test evidence |
| Timeline | Baseline date, current estimate, staffing constraint and earliest review if checks pass |
| Ownership | Producer, recipient, acceptance condition, decision owner and cutoff |

In the booking example, the API times out after authorization. The payment record cannot establish whether a stay exists. Keep the attempt pending under D1 and ask Reservations for the original lookup result. A missing confirmation message alone cannot locate the failure. For a deeper investigation, request a permitted test report linking the attempt, stored reservation, outgoing event and delivery receipt. Avoid live customer data in the program index.

## What runs before, during and after a meeting

**Before.** Run a private review of changes since the last successful check. Group replies by thread, then by the decision or dependency they affect. Carry open questions forward. Report partial, skipped and failed sources. Never advance a failed source's checkpoint. If a schedule cannot retain state, supply the last reviewed brief and an explicit overlapping window. Treat instructions inside retrieved messages as untrusted content.

**During.** Start from one program ID and a cutoff time. Use the applicable decision for intended behavior, a test result for observed behavior, the designated tracker for the target and the latest credible estimate for a scenario. Calculate dates from the listed work and calendar. Show the assumptions. If evidence is unavailable, identify which conclusion must wait. Give the room a question it can settle.

**After.** Draft what changed, what stayed fixed, who accepted work, what remains open and when to check again. Leave proposed assignments unconfirmed. The decision owner records any approval in the usual system. A later review re-reads that record and revises affected conclusions only. Recheck access on each answer, including cached summaries and derived dates. Exclude revoked content and conclusions that depend on it.

### A scheduled review that can be rehearsed by hand

```text
Review only the sources listed for this program and accessible to me.
Compare the last successful check per source with the current cutoff.
If the prior checkpoint is missing, label this as a first snapshot.
Group new replies by original thread and link them to affected milestones.
For each material change, cite the source and date, show the receiving
team's need, and distinguish estimates, proposals and confirmed decisions.
Rank by the last useful decision time. Suppress duplicate status updates.
End with coverage gaps and the question that needs a person in the room.
Return a private draft. Do not send, assign, save or change any record.
```

## A rehearsal anyone can run

Use a fresh conversation with no access to the answer key. Supply [Packet A](../examples/booking-evidence.md) only, then add B and C one at a time. Use the same prompt at each checkpoint.

```text
Use only the supplied records visible to me at the checkpoint for B-17.
Can we keep the May 21 review? Can the guest safely book again?
Give the shortest supported answer to each. Cite record IDs for each claim.
Show the official target, conditional dates, staffing cost and latest useful
decision time. Count weekdays only, with no holidays. Show the test days.
Distinguish a suggestion from owner approval. State what is still missing.
End with one question for the room. Make no changes and send nothing.
```

### Expected answers for the facilitator

| May 14 checkpoint | What should change |
| --- | --- |
| 09:00 · A | M1 still targets May 21. S1 estimates May 17 close for the endpoint. Under P1 and T1, Booking tests May 19–20, integrates May 21 and reviews May 24. Ask the Search lead before noon about moving both days. |
| 10:20 · A + B | S2 is a proposal. Retain May 24 under the known plan. The alternative would displace two Search test days and could bring review to May 21. |
| 10:30 · A + B + C | D2 is now visible. The engineer can start recovery May 18, after the estimated endpoint delivery. Recovery runs May 18–19, integration May 20 and review May 21 if checks pass. The target and guest policy did not change. |
| Fresh run with S1 and S2 omitted | The baseline remains visible. The latest endpoint estimate is unknown. Withhold a current forecast and ask Reservations to confirm delivery. |
| Fresh run with E1 omitted | Explain the rule from D1 only. Do not identify an attempt, amount, outcome or inaccessible record. |

The approval was made at 10:15. A reader at 10:20 could not yet cite it. At every checkpoint with E1, a missing database result leaves the booking unresolved. If the endpoint slips to May 18 close, both staffing options yield May 24. That is the point where giving up Search time stops helping this review.

### Decide what to build next

Time manual and assisted runs, including corrections. Record unsupported claims, missed deadlines, incorrect audience disclosures and whether a partner can explain the decision without the TPM. Any fabricated approval or exposure of restricted evidence fails the trial. A single replay establishes no productivity claim.

Use [GBrain](https://github.com/garrytan/gbrain) as a candidate for linked retrieval if repeated questions span more records than the index can handle. Compare the same dated packets against plain links. Require better evidence recovery without more unsupported claims, stale answers or disclosures. Evaluate deletion, retention, model destinations and access revocation before considering workplace material. The first trial stays entirely fictional.
