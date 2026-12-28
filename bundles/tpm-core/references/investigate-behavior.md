# Investigate a technical question

Start with the user-visible symptom, affected version and what the person is trying to do. Answer the specific question first. Describe expected behavior separately from what the records establish.

## Reconstruct intent and observation

- Find the applicable requirement or approved decision, including effective scope, rationale and later revisions. A new proposal cannot rewrite prior intent.
- Describe one normal path and the relevant failure path. Use Given, When and Then if they make the acceptance condition clearer. Label inferred examples.
- Follow the smallest supported path from user action to request, responsible service, authoritative stored state, outgoing event and recipient observation. Omit irrelevant steps. Use a common attempt ID or version where supplied. Identify the first missing observation. Never invent implementation details.
- For each disputed boundary, show what the producer can prove, what the receiver needed, and the evidence that would distinguish plausible explanations. A timeout does not establish whether a write committed. An absent notification cannot settle the underlying transaction.
- For a proposed change, list affected consumers and their acceptance checks. Mark relationships inferred from similar names for confirmation.

## Give the room a useful answer

Return a short explanation for a non-engineer and a compact evidence trail for engineering. Distinguish an established mismatch, an ambiguous requirement and an unresolved observation. Identify one discriminating test or permitted lookup, its owner and how each result would affect the recommendation. Never infer a root cause, safe retry or successful recovery from a partial signal.

If the team needs alignment, ask the receiving team to restate the failure behavior in customer terms. Ask engineering what evidence would prove that behavior for the same version and conditions.
