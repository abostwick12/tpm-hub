# TPM Core

One installable skill covers four phases of a technical program. Pick a phase to find a starting question. The same five procedures remain available throughout the project, so meeting briefs, decisions and risk reviews follow consistent rules.

[Claude upload ZIP](tpm-core.zip) · [Skill instructions](tpm-core/SKILL.md) · [Interactive examples](../mockups/README.md)

## Start a conversation

| Phase | Ask in ordinary language | Most useful output |
| --- | --- | --- |
| Planning and kickoff | “Bring me up to speed. Whose definition of ready should we test at kickoff?” | Program brief, handoff map and the first acceptance example |
| Execution | “What changed across these threads? What should the feature have done when the request timed out?” | Prioritized decision, technical evidence and next check |
| Launch | “What evidence is missing for Friday? What would move if we lend the test engineer to another team?” | Readiness gaps, conditional dates and resource tradeoffs |
| Project recap | “Compare the results with our original goal. What new work landed on Support and what belongs in the next kickoff?” | Outcomes, unproven claims, downstream workload and a reusable lesson |

## Five reusable procedures

1. [Learn a program](tpm-core/references/learn-program.md) follows one piece of work from user need to team handoff.
2. [Investigate a technical question](tpm-core/references/investigate-behavior.md) compares expected behavior with observations and identifies the next discriminating check.
3. [Review risks and dependencies](tpm-core/references/review-risk.md) checks cross-team assumptions, delivery options and launch gates.
4. [Prepare a meeting](tpm-core/references/prepare-meeting.md) moves status to the pre-read and gives each team a chance to correct the other's assumptions.
5. [Reconcile a meeting or project](tpm-core/references/reconcile-meeting.md) separates agreed work, unchanged scope, open questions and lessons for the next project.

## Try it with fictional records

If your organization permits custom skills, follow [Anthropic’s upload instructions](https://support.claude.com/en/articles/12512180-use-skills-in-claude) with the ZIP above. The archive includes only the skill and its five references. The sample records stay outside the package. No account setup, connectors, schedules or data stores are provisioned by this bundle.

In a fresh conversation, supply the [museum review packet](../examples/first-review.md) and ask the following question.

> Use TPM Core. What choice needs our attention before today's cutoff? Prepare a 15-minute cross-team discussion and show what the receiving team must be able to do. Keep this a private draft.

Compare the answer with the [pilot scoring guide](../docs/pilot.md) after the first run. Then use the update there to request a recap. Check whether the assistant preserves the unresolved launch test.

For a repeatable morning review with an existing approved schedule, supply the program, allowed sources, review window and last reviewed brief if available.

> What changed since our last successful check? Show the decisions that will get more expensive if we wait, who can make them, and which teams absorb the cost. Cite the sources and flag missing coverage. Draft one question for each decision. Keep it private.

In a new chat, supply current records or a program index the assistant may read. The skill contains working methods. It does not keep a durable copy of your projects.
