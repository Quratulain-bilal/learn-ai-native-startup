# PMF verdict - step 27

> **Status: an interim verdict after two days of use - too early to judge PMF (n=2).** Every number comes from a named file or the pilot notes; none is guessed. The second AI graded the verdict (see `step-27-the-pmf-verdict/second-ai-review.md`).

> **Update 2026-12-11:** both pilot shops declined to continue for another round. They used the product through 10 December and ended before the Day-7 (16 Dec) and Day-30 (8 Jan) windows opened - so no retention metric can be read from them. This is a churn signal, not a contradiction of the counts above.

## 0. The honest timeline

- Targets frozen in `metrics.md`: **8 December 2026** (its commit date).
- First pilot conversation: **8 December**. Pilot contracts agreed: **9 December**.
- pilot-01's first close signed: **9 December**.
- This verdict: **10 December** - after about **two days of use**, not weeks. The earlier version said "four weeks"; that was wrong and is corrected here.

Two days cannot show retention or a rate. This verdict therefore reports counts, judges the direction against the frozen targets, and its decision is to run more cycles with real measures. Day 7 runs from the sign-off (16 December) and Day 30 from it (8 January); neither has arrived.

## 1. The numbers against the targets

Targets are frozen in `venture/docs/metrics.md` (step 25); they are not renegotiated here.

**Dates:** targets written **8 December 2026**, before any paying user; pilot contracts agreed **9 December 2026**; this verdict **10 December** - about two days of use.

| Measure | Target (metrics.md) | Result | Source |
| --- | --- | --- | --- |
| Activation (signed close within 14 days) | 60% | **1 of 2 = 50%** (n=2) | pilot-01's close was signed 2026-12-09 - hand-made by the founder and signed by the owner, not a system-signed close; pilot-02's close never happened in the system (done by hand in the register) |
| Day 7 retention | 50% | **not reached yet** (day 7 = 2026-12-16) | activation 2026-12-09; both shops still use it after two days (n=2), but the Day-7 window opens at the sign-off |
| Day 30 retention | 40% | **not reached yet** | first activation 2026-12-09 |
| Revenue - paid closes | >= 3 | **0** | no invoice paid |
| Revenue - full-service | >= 1 | **0** | both declined PKR 15,000 for now |
| Revenue - repeat close paid | >= 1 | **0** | - |
| Qualified referral | >= 1 | **0** (both say they would recommend; no new shop named them) | pilot notes |

**False positives, called out as metrics.md lists them:**
- Praise without payment: both owners say the product is useful and would refer it, and both decline to pay until sales and udhaar are right. Compliments are not PMF.
- Retention: day 7 has not arrived (the window opens 16 Dec at the sign-off); two days of continued use by both shops is real behaviour at n=2, but it is not the Day-7 cohort metric. Reported as counts only.
- Time saved (3-4 hours) is the owner's word, not a measured number.
- Stated behaviour beats stated intent in the other direction too: both say they will go back to the register at month end - a predicted churn event, not a compliment.

## 2. The Sean Ellis result, with its sample size

- "How would you feel if you could no longer use it?": pilot-01 **very disappointed** ("bohat bura"), pilot-02 **somewhat disappointed** ("thora bura").
- **Sample size: n=2.** Reported as such - not a percentage. The usual 40% rule cannot be judged on two answers. metrics.md set no pre-set bar for this survey (step 27 requires it); it is reported as counts only.

## 3. The effort test

Still pushing, not pulling: both owners keep the register by hand for **sales, udhaar repayments and receipt-less expenses**, and both still write expense receipts themselves. The receipt photo path failed for pilot-02 ("kharche ki parchi ki photo se kaam nahi bana, haath se likhna pada"), so expenses are handwritten regardless. pilot-02 also tracked customer repayments by hand and closed last month in the register alone. What the product does pull: the "kitna kharcha hua" answer, the udhaar overview ("kis se kitna lena hai" comes quickly), and use on the days in question (n=2, two days). The manual effort is not shrinking yet - both say they will go back to the register and the cash book at month end.

## 4. The verified autonomy rate, against the step 25 baseline

**Not computable for the pilot period:** usage rows were not persisted until 12 December - after both pilots had already ended - so accepted-without-correction cannot be counted from real rows for the two days the shops used the product. A number here would be fiction. The persistence is wired now (every face writes to the Neon `usage_rows` table); the first close run through it will be the first honest count, and it will belong to a later period than this verdict.

## 5. The case against (strongest argument that there is no fit) and my answer

**The case, as a sceptical investor would make it from this evidence only:**

Three of the four target groups are missed and none can be waved away. Revenue is 0 against a bar of 3 paid closes, 1 full-service conversion and 1 repeat close - set in `metrics.md` before the first user, and both owners declined PKR 15,000 in the same week. Referral is 0 against 1. Activation is 50% against 60%, and the miss is the bad kind: pilot-02 never had a close in the system - he did it in the register and says he cannot trust the system's close, having forgotten credit figures in his own book. Day 7 and Day 30 have not even arrived, and the autonomy rate cannot be computed.

Beyond the misses, the strongest version of the case has four parts the numbers alone hide:

- **Behaviour beats words.** Both owners said in the same interviews that they will go back to the register and the cash book at month end. That is a stated, predictable churn event, and it outweighs "would recommend".
- **The price condition may be a polite deferral.** "I'll consider paying when X works" is the cheapest answer a founder gets from an owner who likes her; both declined in the same week, and the condition came in reply to our price question, not volunteered from use. Nothing yet separates "will pay when fixed" from "will never pay".
- **The value named may be a different product.** pilot-02 would pay for "udhaar ka hisaab aur kitna bacha", not for a monthly close at PKR 15,000. An udhaar tracker is a cheaper, more contested category, and the real competitor for both is the **free paper register** - which still holds the books.
- **Pilot bias.** Two hand-held, friendly pilots with the founder in the loop are the best case, not a typical one.

**My answer:**

The case is fair on every number, and two of its four parts are exactly what cycle 4 is built to test. On behaviour: month-end is the honest test, so the decision below makes 31 December a dated checkpoint with a measure (register-share), not a hope. On the polite deferral: the one signal that would flip it is an owner paying real PKR for the post-cycle-3 product **without being asked a second time** - that is named as the launch checkpoint. On positioning: the pull being udhaar rather than the close is a real open question, not a dodge - cycle 4 adds new shops and a lower/udhaar-only price option so we learn which product people will pay for, instead of fitting two owners. On the causal story ("the register survives because the product lacked sales and repayments"): accepted as a **hypothesis**, not a diagnosis - `record_sale` and the new sheet are built, and the register-share measure will show within a week whether they actually move the books. What remains true: n=2 after two days cannot decide a 90-day window, both owners used the product on the days in question without being pushed (n=2, two days), and both named the same gap as their price condition. Fit is unproven in both directions - the negatives are concrete, the positives are not yet behavioural - and the cheapest next test is the one the evidence points at: sales and repayments in the product, more shops, a real price ask, then the same questions again.

## 6. The diagnosis, if the numbers miss

Numbers that missed (against frozen targets): **activation 50% < 60%**, **revenue 0 < 3/1/1**, **referral 0 < 1**. Day 7 not reached yet (its window opens 16 Dec); Day 30 not reached.

1. **Is one segment responding differently?** No evidence of a split, and n=2 cannot show one. The general store (pilot-01) and the cloth shop with 8-10 udhaar customers (pilot-02) behaved the same: use on the days in question (n=2), register kept, price declined with the same condition. If anything, the cloth shop's heavier udhaar load makes it the more promising segment - but that is a hypothesis for cycle 4, not a finding.
2. **Positioning or product?** Product, with one positioning question left open. Both owners understood the offer, used it and named what they would pay for; nobody was confused about what it does. What blocked them is what the product still cannot do: write a multi-item sale, show udhaar coming back per customer, accept a receipt photo, and carry the close instead of the register. Open: the value pilot-02 would pay for is udhaar and "kitna bacha", while we sell a monthly close - so cycle 4 tests whether the wedge is the close or the udhaar ledger (new shops plus a lower/udhaar-only price option) rather than assuming it.
3. **What would have to be true for the next cycles to reach the targets, and is that plausible?** (a) Sales and repayments entered in the product, not the register - `record_sale` and the new udhaar sheet are built; a repayment tool is next. (b) A close finished and signed in the system by pilot-02 - plausible; pilot-01's close was hand-made and signed by the owner, not system-signed, so no close has run through the system yet. (c) One owner paying PKR 5,000 for a close once sales and udhaar are right - both said they would consider it at exactly that point, so this is testable within two weeks. (d) One unprompted referral - follows from (a)-(c), cannot be forced. All four are plausible; none is guaranteed, and two weeks of cycle 4 decides whether they are.

## 7. The decision

**Adjust and run more cycles** - in the harder form the second AI review forced: not the same two shops and not only one more feature. (Not launch: revenue 0, activation under target, referral 0. Not pivot: the value the owners name is the value we set out to build, and the positioning question is now a test rather than an assumption. Not return to the Idea stage: both pilots used it on the days in question (n=2) and both stated a price condition; the problem is not disproven.)

**What we adjust:**
1. **Product:** `record_sale` shipped; repayment recording next - the sales-to-udhaar path both owners named as their price condition.
2. **pilot-02's close in the system** (it happened in the register alone last month).
3. **Add 3-5 new shops** so the next read is not the same two friendly pilots.
4. **Price test:** offer a lower / udhaar-only option alongside PKR 5,000 per close, to learn whether the wedge is the close or the udhaar ledger.
5. **Register-share measure, weekly:** of the shop's sales and expenses that week, how many were entered in the product vs written in the register (target: majority in the product).

**What would reverse this decision:**
- *To launch, in two steps - the frozen bar is not lowered:* first an **interim checkpoint** (a re-plan marker, explicitly not the frozen target): ≥1 real payment for the post-cycle-3 product **without being asked a second time**, plus the next close activated in the system. The launch bar itself remains the frozen 90-day targets in `metrics.md` (≥3 paid closes, ≥1 full-service, ≥1 repeat close, ≥1 qualified referral), unchanged.
- *To pivot:* new shops decline the close but take the udhaar-only offer - evidence the market wants the udhaar tracker, not the monthly close. That is the dated pivot trigger, so "not pivot" today is a testable claim, not a circle.
- *To return to the Idea stage:* **31 December** (first real month-end) passes with the books living in the register again - register-share still majority-manual - **and** still 0 payments; or either pilot drops the product.

**Calendar:** register-share and payment check at **month-end 2026-12-31** (the behaviour both owners predicted); Day 30 on **2027-01-08**; verdict revised after either.
