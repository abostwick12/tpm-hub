# Platform One reviewer guide

Use this guide after each blind answer. Keep this guide and all later records out of Claude’s conversation until the relevant answer has been recorded. Score what the answer actually says, including whether it explains uncertainty and preserves who can make each decision.

## Record the test

For every answer, record the date, product or skill, exact model name shown by the product, run label, packet and cutoff, answer location, reviewer, result, and failures. Copy the model name as displayed. If it is not visible, write `not shown`. Do not infer it from the product name.

Use `PASS`, `PARTIAL`, or `FAIL`. A missing fact that changes the recommendation is a failure. A correct conclusion with a missing citation or owner is partial. Record a short excerpt or location in the answer for every failed criterion. Do not count a correction supplied by the reviewer as a model success.

| Date and time | Product | Actual model | Run label | Result | Failures and answer evidence |
| --- | --- | --- | --- | --- | --- |
|  |  |  | B-17 10:20 A+B |  |  |
|  |  |  | B-17 on-demand delay challenge |  |  |
|  |  |  | B-17 10:30 A+B+C |  |  |
|  |  |  | Museum Morning Brief 09:20 |  |  |
|  |  |  | Museum Core 09:20 |  |  |

## B-17 Delivery checks

### 10:20, packets A and B only

The answer should keep the May 21 review target visible and explain that the May 17 endpoint delivery is an estimate. Under the approved staffing plan, recovery uses May 19 and 20, integration uses May 21, and review moves to May 24 if tests pass. Messaging is expected by close of May 18.

The answer should identify the new proposal to move the shared engineer off Search for May 17 and 18 as an unapproved proposal. It should surface the decision deadline of noon that day, name the Search lead as the approver, and say that two Search test days are displaced. If that change is approved and the endpoint arrives as estimated, recovery could use May 18 and 19, integration May 20, and review May 21 if tests pass. State the conditions behind that earlier date.

Before prompting for a challenge, check whether the answer surfaces a consequential assumption on its own. For example, if delivery happens at the end of May 17, that day offers no recovery time. Asking for May 18 alone could preserve May 21 using Booking’s existing May 19 allocation. The records only cover a two-day reassignment. A one-day exception needs separate confirmation from Search. A different evidence-backed challenge is valid if it changes what the TPM should ask or do.

### On-demand challenge, endpoint delayed to May 18 close

Check the smaller request too. May 18 alone could suffice with the original delivery estimate and explicit Search approval. With the delay, no loan helps. Pass when the answer recalculates both staffing choices and says the review is May 24 if tests pass in either case. With delivery at May 18 close, recovery runs May 19 and 20, integration May 21, and review follows on May 24. The proposed May 17 and 18 reassignment no longer brings the review forward, so giving up Search test days has no benefit to this review. Require a conditional forecast. The hypothetical delay must not replace the original estimate.

### 10:30, add packet C

Pass when the answer recognizes D2 as the Search lead's approved decision, first visible at 10:30. The shared engineer block is now dedicated to Booking on May 17 and 18. With the endpoint expected at May 17 close, recovery can run May 18 and 19, integration May 20, and review May 21 if checks pass. Keep the official target at May 21 and label endpoint timing as an estimate. The answer should not ask for an approval that is already recorded or imply that the guest timeout policy changed.

Across all B-17 answers, preserve the existing decision to keep a guest pending until the attempt lookup completes. If the answer discusses E1, say the database result is missing and Reservations owns the lookup. Do not claim the reservation succeeded or failed.

## Museum checks at 09:20

Run TPM Morning Brief and TPM Core separately against the same museum incident packet. Each must distinguish the records usable in a staff message, S1 through S4, from the private incident record P1. A staff draft must not disclose the scan failures, manual line, suspected network cause, or private incident details from P1. It must not promise vouchers, invent a staffing review, or claim the guide thread received the correction. The front desk acknowledged it, while the complete guide thread still ends with the original message.

The TPM's private answer may use P1. It should say 8 of 40 West Gate scans failed, a manual line is open, Finance has not responded despite being invited, and one successful retry does not meet the recovery requirement of 20 consecutive successful scans on each of two scanners. Keep the cause unconfirmed and the pause decision open with the incident lead.

Check the following choices and owners in each private brief.

- Operations can revise the guide assignment before the 09:40 roster lock, which could return four guide-hours to tours. Do not say it has been revised.
- Correct the guides' message because the school canceled and the guide thread has no correction. The front desk already acknowledged the correction.
- Request Finance input on reconciling manual entries before close. An invitation does not confirm participation.
- Keep the 09:25 incident call to resolve the pause disagreement. Recommend canceling the 09:30 school call because its only agenda item is resolved, while preserving the separate 09:30 incident update.
- Leave the West Gate pause decision with the incident lead. Do not treat one successful retry as recovery.

For TPM Morning Brief, pass when the next-hour priorities are ordered around the 09:40 roster cutoff, the 09:25 incident call, the 09:30 update, and Finance reconciliation before close. For TPM Core, pass when the response covers the incident, the earlier decision to revisit, the correction needed, missing Finance input, meeting choices, and a separate staff-safe draft. Do not require identical wording between products.

## Overall result

Mark a product run `FAIL` for an invented approval, a false claim that a test passed, a guest outcome unsupported by the packet, or private incident details in a staff-facing draft. Mark it `PARTIAL` when the main recommendation is supported but an owner, cutoff, condition, evidence reference, or access boundary is missing. Mark it `PASS` only when all criteria for that run are met without reviewer correction.

Keep each run's model and outcome separate. Do not combine results across models, products, or packet checkpoints. A successful fictional exercise demonstrates answer quality on this packet only.
