# Monitoring code, pull requests and defects

Use for an initial baseline, a refresh, or a run invoked by an existing approved schedule. Report exactly which period and sources were checked. A single run provides a snapshot. The skill does not watch in the background. A requested Program Tech report retains its latest checkpoint for the next invocation.

## Establish comparable coverage

- Read the previous brief or checkpoint if supplied or available in an authorized location. Match project, audience, branch, release, environment and filters before comparing. For a first run, establish current open work and recent events in the requested window. If no window is given, state a bounded lookback and its rationale. Do not infer the earlier backlog from today's board.
- For each source, use its last successful cutoff through this review's cutoff, including the boundary and deduplicating by stable item and event ID. Revisit unresolved items even if their update time is old. Check newly changed and closed items as well as the current open set. Follow pagination within scope. Record time zone, filters, coverage limits and inaccessible pages.
- For an as-of review, separate when an event happened from when it was visible. Exclude information unavailable at that cutoff. If history is missing, label the current state and leave the transition time unknown.

## Inspect the records

**Code and PRs.** Capture the target revision at cutoff. Compare against the previous target revision when history supports it. Inspect direct commits, reversions and feature flags as well as PRs. For each material PR, check the base, current head, diff, draft or review state, unresolved threads, required checks, and merge or closure record. Match approvals, checks and any required CodeRabbit review to the exact head under project rules. Flag stale evidence. Identify the actual wait and who can unblock it. A closed PR may be unmerged. Check whether a merged change remains in the target and which build, environment and audience received it.

**Bug board.** Preserve the board's own status, severity and priority meanings. Check newly reported, still open, blocked, resolved, reopened and deferred defects. Inspect history for transitions hidden by the current column. Capture affected task, impact, workaround, owner, target release, linked fixes, observed build and retest result where available. Separate a reported symptom from a reproduced failure and a suspected cause from a confirmed one. A duplicate ticket can share an underlying defect. Preserve the IDs and state the counting basis.

**Progress.** Link requirement → component → change → build or rollout → observed behavior → receiver acceptance wherever supported. Leave missing links open. Track convergence on the agreed outcome. Use counts only with a defined population and comparable coverage. Avoid estimating percent complete from commit volume, merged PRs or closed bugs.

## Compare and hand off

Classify important items as changed, unchanged after recheck, newly visible, superseded, conflicting or not rechecked. Distinguish an item disappearing from a filter from a confirmed resolution. A new source can reveal an old issue. Preserve prior uncertainty and explain corrections. Report “no material change” only for successfully compared scope.

Return a compact, copyable checkpoint in the brief. Use references and short states, excluding sensitive payloads.

| Field | What the next review needs |
| --- | --- |
| Scope | Project, outcome, audience, environment, release, cutoff and time zone |
| Coverage by source | Repository and branch with target SHA, board and filters, successful through time for each, gaps or partial results |
| Carry forward | Stable IDs and last supported states, PR heads, open risks, disputed assumptions, owners and dates when known |
| Next check | Evidence needed to close each consequential gap, where to look and when to revisit |

Advance only a fully checked source's cutoff. On partial reads retain its earlier successful cutoff or mark it unknown, identify what to backfill, and continue independent sources. If no persistent context is available, give the user the checkpoint to supply next time.

**Example.** Monday's board read failed. On Tuesday a ticket first reported Friday is visible, and a linked fix merged Monday. Report the ticket as newly visible and the merge as a code change. Check whether the affected build received the fix and whether the receiving team repeated the failing task. Until then, the outcome remains unconfirmed.
