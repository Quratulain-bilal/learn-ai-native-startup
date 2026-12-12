# Bottleneck map - everything that still runs through me

**Step 46, drafted from `founder-audit.md`, `cadence.md`, `bug-triage.md` and the decision log (2026-12-10).** No names. Ranked by what a week's stall would cost.

| What waits for me | How often | What stalls in a week without me | Cost of a week's stall | Handoff |
| --- | --- | --- | --- | --- |
| Signing a close (the human sign-off) | per close, monthly per shop | Every shop's month stays unsigned; no reports are delivered | High - the paid deliverable stops | founder-only (the sign), everything before it automated |
| Approving a deploy or a commit | per change, several a week | Fixes and releases wait; nothing reaches customers | High | founder-only (the approval), the work itself AI |
| Incoming support questions from shops | several a week | Owners wait; the same questions answered again by hand | Medium-high | **worker: support triage** |
| Renewal tracking: who renews next month, reminders, the contract of success reviewed | monthly per shop | A renewal slips or a shop is surprised; nobody notices | Medium-high | **worker: renewal tracking** |
| Bug reports sorted by severity and owner | per report | The tree is written (`bug-triage.md`), but someone must apply it and decide P0s | Medium | partly a worker; P0 stays with me |
| Outreach batches: write, approve, send | weekly | Drafts pile up, follow-ups late | Medium | worker drafts, I approve and send |
| Pricing, legal terms, talking to real people | as they come | Nothing can be decided | Low for a week, high if long | founder-only |
| The weekly brief and the numbers review | weekly | The brief runs by itself (cron); the reading waits | Low | worker produces, I read |

## Ranked: the two to hand over first

1. **Support triage** - it is frequent, it repeats, and it is answerable from our own docs: the worker answers from the documentation or routes the question to the right person, and a person only sees what it could not answer.
2. **Renewal tracking** - it is monthly, it has a deadline (the renewal date), and missing it costs money quietly: the worker lists who renews next month, sends the reminder, and reviews the contract of success against the metrics, escalating anything that changed.

Both stay inside role contracts (`venture/product/docs/internal-workers.md`): neither can touch a customer's books, change a price or sign anything - they answer, prepare and escalate.

## What this does NOT solve

A planned week away proves nothing until it is taken (`week-away.md`): until then, this map is a claim about what would stall, not a measurement of what did.
