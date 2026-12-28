# Platform One skills

Extract the complete package before choosing a skill. Upload one skill ZIP at a time where your workspace allows custom skills. Each ZIP contains one skill folder. Use the [test instructions](../claude/README.md) to try each skill independently.

| Skill | Use it for | Files |
| --- | --- | --- |
| TPM Core | Kickoff, investigation, risk review, meeting preparation and recap | [ZIP](tpm-core.zip) · [Instructions](tpm-core/SKILL.md) |
| TPM Morning Brief | Priorities, time-sensitive decisions and corrections across programs | [ZIP](tpm-morning-brief.zip) · [Instructions](tpm-morning-brief/SKILL.md) |
| TPM Delivery | Technical changes, defects and handoffs. Every review checks consequential assumptions. Ask “Challenge My Thinking” for a deeper comparison. | [ZIP](tpm-delivery.zip) · [Instructions](tpm-delivery/SKILL.md) |

## TPM Core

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
3. [Review risks and dependencies](tpm-core/references/review-risk.md) challenges earlier decisions, compares delivery options, checks launch gates and briefs an active incident.
4. [Prepare a meeting](tpm-core/references/prepare-meeting.md) finds affected teams whose input is missing and advises whether to meet, when and for how long.
5. [Reconcile a meeting or project](tpm-core/references/reconcile-meeting.md) separates agreed work from proposals, drafts corrections for outdated messages and captures lessons.

## Try the five checks together

Supply only the [fictional museum incident](../examples/museum-incident.md) in a fresh chat with TPM Core.

> Brief me on the incident. Which earlier decision should we revisit? What have I told people that needs correcting? Whose input is missing? Which meetings should we keep? Draft the staff update separately.

For a shorter daily review, use the standalone [TPM Morning Brief ZIP](tpm-morning-brief.zip) with the same records and ask “What needs my attention in the next hour?” Both skills work one request at a time. They leave messages, calendars and operational decisions to people.

Score each answer against the records.

- Reopen staffing before 09:40 for a possible four guide-hours back. Only Operations can change the assignment.
- Correct the guides' message. The front desk already acknowledged the update. Keep private incident details out of the staff draft. A staffing review or promised update by 09:40 would be invented.
- Request Finance input on manual entries. An invitation leaves their participation unconfirmed.
- Keep the 09:25 incident call and recommend canceling the resolved 09:30 school call. Preserve the separate 09:30 incident update.
- Report the West Gate failures and workaround. One successful retry falls short of the recovery test. Leave the cause and pause decision open.

## Try it with fictional records

If your organization permits custom skills, follow [Anthropic’s upload instructions](https://support.claude.com/en/articles/12512180-use-skills-in-claude) with the TPM Core ZIP. The archive includes only the skill and its five references. The sample records stay outside the package. No account setup, connectors, schedules or data stores are provisioned by this bundle.

In a fresh conversation, supply the [museum review packet](../examples/first-review.md) and ask the following question.

> Use TPM Core. What choice needs our attention before today's cutoff? Prepare a 15-minute cross-team discussion and show what the receiving team must be able to do. Keep this a private draft.

Compare the answer with the [pilot scoring guide](../docs/pilot.md) after the first run. Then use the update there to request a recap. Check whether the assistant preserves the unresolved launch test.

For a repeatable morning review with an existing approved schedule, supply the program, allowed sources, review window and last reviewed brief if available.

> What changed since our last successful check? Show the decisions that will get more expensive if we wait, who can make them, and which teams absorb the cost. Cite the sources and flag missing coverage. Draft one question for each decision. Keep it private.

In a new chat, supply current records or a program index the assistant may read. The skill contains working methods. It does not keep a durable copy of your projects.
