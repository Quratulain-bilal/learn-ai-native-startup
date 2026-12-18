# The Scale gate (step 51)

Three parts, each with evidence for and against, and my decision. The rule: honest passes a gate; a claim without evidence fails it.

## Part 1: the company runs without the founder in the loop

**For:** two internal workers (support triage, renewal tracking) with role contracts and escalation, tested (`step-46 NOTES`); the weekly brief, outreach drafts and dream run on crons; the bottleneck map ranked what still waits for me.
**Against:** ~~the week away has not been taken~~ - **update (18 Dec 2026): the week away was taken 14-18 Dec** (the founder did nothing on the company; the scheduled workflows ran without her; the queue was empty on return). The log (`operations/week-away.md`) found stalls: the weekly brief is stale (latest is 7 Dec although 15 Dec ran) and an on-request December close failed with no error details. Those stalls are not fixed yet.
**Decision: NOT PASSED YET.** The week away is logged; the stalls it found still have to be fixed.

## Part 2: the moat holds

**For:** 24 expert edge cases, confirmed independently by a working munshi, replayed in CI; 17 rules expert-approved and admitted to the KSoR (37 of 37 documents); the worker passes 17-18 of 24 with the rules against a plain model's 9-10 (a baseline with no skills and no memory, as the academy asks - not a production model); a real Xero organisation live-tested; the integration audit and the copycat answer written with evidence for and against (`moat.md`).
**Against:** the remaining 6-7 edge-case failures; the switching cost is a claim from conversations, not measured churn; two pilots.
**Decision: PASSES WITH LIMITS.** The copycat question has an evidence-backed answer, and the limits are named.

## Part 3: it earns more than it costs, and keeps improving

**For:** contribution $48.18 per shop, price $54, CAC $100, LTV $578 (12 months), payback 2.1 months - all from `unit-economics.md`, with the assumptions labelled; the typed tool took a repeated model activity to zero cost; releases, canary and a learning budget exist.
**Against:** **revenue is zero** - no paying customer yet, so contribution and LTV are demo-row arithmetic; the verified autonomy rate is not measurable yet (no real assignments through the loop, `learning-report.md`); cost per job is not measured in production.
**Decision: NOT PASSED YET.** It needs a paying customer and a measured autonomy rate.

## Overall

Two of three parts are not passed yet, and that is the honest state. The week away is now taken and logged (18 Dec); what remains: fixing the stalls it found (the stale weekly brief, the failed on-request close), the first paying customer, and the autonomy measurements. The next ninety days are built around exactly those (`next-90-days.md`).

## Second AI review (2026-12-10)

A different model (`openai/gpt-oss-20b`) reviewed this gate and the trail and listed 8 items.

- **Accepted (1):** the worker-vs-plain-model comparison is not a production baseline - the doc now says the plain model has no skills and no memory, as the academy's comparison asks.
- **Declined (7), with the reason:** items 1, 2, 3, 6 and 7 say these documents overstate the gate. They do the opposite: part 1 and part 3 are marked **NOT PASSED YET**, part 2 is "passes with limits" with the 6-7 failures named, and the autonomy rate and production cost are stated as not measurable. Item 5 restates the honest line about switching cost (a claim from conversations, not measured churn) - it is already the cautious wording. Item 8 repeats item 4.
