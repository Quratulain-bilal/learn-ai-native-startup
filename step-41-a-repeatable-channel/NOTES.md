# Step 41: A Repeatable Channel - NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

> **HOLD (2026-12-10):** the experiments need real weeks with real bookkeepers, and production outreach needs sign-in (Better Auth) - so `step-40-done` is not tagged yet. Moving to step 41's buildable work and returning here to fill the numbers. Nothing here is invented.

> **Update (18 Dec 2026):** the HOLD note above is history, not status. The munshi's answers and the demo were recorded on 12 December and the channel numbers are in venture/evidence/channel/; the step is tagged step-41-done (and step-41-done-v2). Read the HOLD as what was true on 10 December.

**Done when:** `venture/docs/channel.md` explains the choice of one channel from my own evidence; at least three experiments in `venture/evidence/channel/` each have a hypothesis written before they ran, numbers and what I learned; outreach runs on a schedule and I approve each batch (no contact details in Git); `venture/docs/funnel.md` gives each stage's numbers and conversion rates and CAC for the channel with its calculation; this file records what I did, my Gilsdorf grades with their evidence and what I would do differently, and ends with three reflection lines; tagged `step-40-done` and pushed.

## What I did

1. **Channel choice (drafted, awaiting my confirmation)** - `venture/docs/channel.md`: the six channels my buyers could be reached through, each with evidence from my own files (interviews, pilot log, unit economics), cost and speed. Recommended: **bookkeeper referral** - 5 of 8 interviews involve a paid bookkeeping intermediary, and the two bookkeepers manage 7 and 10-12 shops each.
2. **Three experiment plans** - `venture/evidence/channel/experiment-01.md` to `-03.md`, each with hypothesis, measure, what would confirm or refute it and time, written before running.
3. **Outreach on a schedule (built and deployed 2026-12-10)**:
   - `venture/evidence/channel/outreach-tracker.csv` - IDs, segments and status only; the parser refuses fields that look like an email, phone or name, and a test proves it.
   - `src/outreach/` - the book (due touches with a 7-day cadence and at most two follow-ups, one pending batch at a time capped at 10, approval as the send gate) and `OutreachDO` (durable across isolates; wrangler migration v5).
   - The weekly Cron Trigger (`0 8 * * 1`) drafts a batch only; nothing is ever sent by the worker. The owner approves through `/api/v1/outreach/*` and sends from their private contacts file (gitignored `*.local.csv`).
   - Tests: `test/outreach/outreach.test.ts` (10 tests) - cadence, cap, refusals, approval gate, restart.

## Still pending (real people and weeks, never invented)

- Running the three experiments (30 days, 3 weeks, 2 weeks) and filling their numbers.
- `funnel.md` with real numbers and CAC.
- Grades and reflection - after the experiments.
- Tag `step-40-done` - after the funnel.

## What I would do differently

(pending)

## Practice questions

- Score: 9/10 - answered on my own, without AI (13 Dec 2026).
- Miss: Q6 - Domain 3, Market Entry and Defensibility (3.1 Market Entry with the PPP Strategy); re-read "Key concepts".

## Reflection

- **What I learned:** a channel is chosen by repeated, specific evidence, not by the number of channels - only the bookkeeper channel had it.
- **What was hard, and how I got past it:** the experiments need real weeks with real bookkeepers and the outreach needs sign-in, so the honest move was the HOLD note and no tag, never invented numbers.
- **What I will learn next on my own:** reading a funnel and a CAC calculation from my own tracker once the experiments close (confirming numbers due 2027-01-09).

