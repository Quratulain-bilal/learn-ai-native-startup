# Cadence - the weekly rhythm

## Sprint length

One week, Monday to Friday. Friday afternoon is the review; nothing new starts on Friday.

## The week

| When | What | Who does it |
| --- | --- | --- |
| Monday 07:00 | The weekly brief arrives by itself (cron): numbers, the one that moved most, anything over a threshold | The worker (`src/brief/`), nobody starts it |
| Monday 08:00 | Outreach batch drafted, waiting for approval | The worker; **I approve and send** |
| Monday, 30 min | Planning: read the brief, pick at most 3 items for the week, write each as a spec (`spec-template.md`) | I decide; the AI drafts |
| Daily | Build from the specs, tests first | The AI (Claude Code or Codex); I review diffs |
| Friday | Review: what shipped, what the numbers say, update the audit | I decide |
| Friday | Commit, tag if the step is done, push | I approve; the AI prepares the commit |

## Who does what

- **Founder (me):** the decisions - prices, legal, the sign on a close, deploy approval, talking to customers.
- **The AI co-founder:** drafts, builds, tests, reviews, argues the other side.
- **The workers:** run the scheduled routine (brief, outreach drafts, monthly close).

## The rule that keeps this honest

An item that appears twice in the week's log without a decision is a bottleneck - it goes into the next audit as automate or delegate.
