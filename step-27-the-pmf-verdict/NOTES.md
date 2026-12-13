# Step 27: The PMF Verdict - NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

> **Defence 4 recording:** https://drive.google.com/file/d/1KvwJbIYc0u7bqyCYAvenByXsbzb2tt51/view?usp=sharing (recorded 2026-12-11; re-recorded 2026-12-12 from the corrected cards, commit `8d8963d`; tagged `step-27-done` by founder decision)

**Done when:** `venture/docs/pmf-verdict.md` has all seven sections - each number against its step 25 target, the Sean Ellis result with its sample size, the effort test, the verified autonomy rate against the baseline, the strongest case against with my answer, the three diagnostic questions if numbers missed, and the decision with what would reverse it; a second AI reviewed it; Defence 4 is recorded and linked at the top; grades with evidence and three reflection lines; tagged `step-27-done` and pushed.

**Defence 4:** _record the up to 5 min walkthrough (the numbers against the targets, the decision, the strongest argument against it, one thing changed because of it) link recorded at the top (2026-12-11). _

## Status: complete - Defence 4 recorded and linked at the top, tagged (2026-12-11)

- All seven sections written; second AI reviewed (6/5/5) and its review weighed; one improvement round re-graded 8/8/8 (`second-ai-review.md`).
- Decision: **adjust and run more cycles**, harder form (new shops, price test, 31 Dec month-end checkpoint); frozen `metrics.md` targets unchanged.
- Dates corrected again (2026-12-11): targets 8 Dec (metrics.md commit date), pilot contracts 9 Dec - the feedback is about **two days** of use. The earlier 14/16 Nov dates were wrong and are withdrawn, verdict 10 Dec; Day 7 = 16 Dec (from the 9 Dec sign-off), Day 30 = 8 Jan, neither reached.

## What I did

- Asked both owners the week-3 questions (retention, Sean Ellis, referral, willingness to pay, what is still manual) and recorded their answers in `iteration-log.md` (cycles 2 and 3), with pilot-02's full answers.
- Filled `pmf-verdict.md` sections 1-4 against the frozen targets, false positives called out.
- Cycle 3 changes built and measured-in-advance: `record_sale` (multi-item, cash/udhaar, 6 tests) and the upgraded per-customer udhaar sheet; cycle 3's usage measurement starts now.
- Answered both owners' data question: the books live in Neon per company under row-level security, receipts under the company's own prefix, only roles the company gave can see them, cross-tenant tests prove the separation (also on /privacy).
- Heard the case against (section 5), answered the three diagnostic questions (section 6), wrote the decision with reversal conditions (section 7).
- Second AI review: gave the prompt without my grades, received 6/5/5, accepted its main points and rejected two, re-graded in one round.
- Co-founder round: argued the opposite (launch now) and recorded the decision in `venture/docs/decision-log.md`.

## Co-founder round - the opposite, argued

**For launching now (the opposite of my verdict):** two shops use it every week, both name the same real value (udhaar in one place), and both put a price on the exact gap we just closed with `record_sale` and the new sheet. Waiting another month builds for two people while the ask is in front of us; the cheaper, braver move is to lean into the udhaar wedge now, price it low, and let the market answer instead of the calendar. Every week of "adjust" is a week the register stays the system of record anyway.

**My answer:** the market has not said yes yet - it said "maybe, when it works". Zero payers, no close in the system for either pilot (pilot-01's was hand-made and signed by the owner), and both predicting a return to the register at month end are behaviour, while "we would pay when X works" is words. The number that would change my mind is the one the second AI named: **an owner paying real PKR without being asked a second time** - until then, launch is hope with a budget.

**Decision (recorded):** stay with **adjust and run more cycles**, harder form; reassess 31 Dec.

## Gilsdorf grades (one round, with evidence)

- **Numbers vs pre-set targets: 8/10.** Targets dated 8 Dec with the first pilot contract 9 Dec (before-any-user holds; dates corrected 2026-12-11 after the founder flagged the original dating mistake), misses reported as misses, Day-7 and Day-30 marked not-reached with their dates, Sean Ellis as counts at n=2. Not 10: the autonomy rate still cannot be computed (usage rows do not persist), so section 4 stays "not computable".
- **Case against weighed fairly: 8/10.** Strongest version now present - behaviour beats words, polite deferral, different-product/free-register, pilot bias - and the answer addresses each part instead of dodging. Not 10: none of the four has been tested yet; they are arguments, not measurements.
- **Decision follows from evidence: 8/10.** "Not launch" forced by 0 revenue; frozen bar restated and the interim checkpoint explicitly labelled a re-plan; pivot and Idea reversals have a date (31 Dec) and a measure (register-share); n=2 widened with 3-5 new shops and a price test. Not 10: the plan depends on shops we have not recruited yet.

## What I would do differently

- Date every cycle entry the day it happens: I wrote "week-01/02/03" in the iteration log before a week had passed, and the second AI caught the timeline before it caught anything else. A dated log cannot drift.
- Mark a metric "not reached" with its date the moment its day has not arrived: I had written Day-7 as a 100% pass out of momentum, not evidence.
- Put the strongest case against in my own words before asking a second AI - I gave it a list of misses and it had to hand me the real argument.


## Practice questions

- Score: 11/11 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** hope wears a percentage - the second AI found every place I had gone soft (dates, Day-7, a lowered bar) in one pass; reviewing before tagging is what catches it.
- **What was hard:** writing a verdict against my own pilots - calling 0 payers a miss and refusing to touch the frozen targets while both owners were kind about the product.
- **What I will learn next on my own:** how small-n retention and cohort numbers are read honestly by other founders - what "not reached yet" should look like when day 7 finally arrives on 16 December.
