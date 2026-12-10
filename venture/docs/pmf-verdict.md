# PMF verdict - step 27

> **Status: sections 1-7 written (2026-12-10), n=2.** Sections 1-4 carry the week-3 pilot answers (two shops - too small for a rate). Sections 5-7: the case against, the diagnosis (activation, revenue and referral all missed) and the decision, written while cycle 3's changes are still being measured. Every number comes from a named file or the pilot notes; none is guessed.

## 1. The numbers against the targets

Targets are frozen in `venture/docs/metrics.md` (step 25); they are not renegotiated here.

| Measure | Target (metrics.md) | Result | Source |
| --- | --- | --- | --- |
| Activation (signed close within 14 days) | 60% | **1 of 2 = 50%** (n=2) | pilot-01 signed 2026-12-09; pilot-02's close never happened in the system (done by hand in the register) |
| Day 7 retention | 50% | **2 of 2 = 100%** (n=2) | both owners: "abhi bhi use kar raha hoon, har hafte" |
| Day 30 retention | 40% | **not reached yet** | first activation 2026-12-09 |
| Revenue - paid closes | >= 3 | **0** | no invoice paid |
| Revenue - full-service | >= 1 | **0** | both declined PKR 15,000 for now |
| Revenue - repeat close paid | >= 1 | **0** | - |
| Qualified referral | >= 1 | **0** (both say they would recommend; no new shop named them) | pilot notes |

**False positives, called out as metrics.md lists them:**
- Praise without payment: both owners say the product is useful and would refer it, and both decline to pay until sales and udhaar are right. Compliments are not PMF.
- Retention at n=2 means nothing as a percentage: it says both shops came back once, not that shops return.
- Time saved (3-4 hours) is the owner's word, not a measured number.

## 2. The Sean Ellis result, with its sample size

- "How would you feel if you could no longer use it?": pilot-01 **very disappointed** ("bohat bura"), pilot-02 **somewhat disappointed** ("thora bura").
- **Sample size: n=2.** Reported as such - not a percentage. The usual 40% rule cannot be judged on two answers.

## 3. The effort test

Still pushing, not pulling: both owners keep the register by hand for **sales, udhaar repayments and receipt-less expenses**, and both still write expense receipts themselves. The receipt photo path failed for pilot-02 ("kharche ki parchi ki photo se kaam nahi bana, haath se likhna pada"), so expenses are handwritten regardless. pilot-02 also tracked customer repayments by hand and closed last month in the register alone. What the product does pull: the "kitna kharcha hua" answer, the udhaar overview ("kis se kitna lena hai" comes quickly), and weekly use by both. The manual effort is not shrinking yet - both say they will go back to the register and the cash book at month end.

## 4. The verified autonomy rate, against the step 25 baseline

**Not computable yet:** usage rows do not persist (the memory stand-in until the Neon table is wired), so accepted-without-correction cannot be counted from real rows. A number here would be fiction.

## 5. The case against (strongest argument that there is no fit) and my answer

**The case, as a sceptical investor would make it from this evidence only:**

Three of the four targets are missed and none can be waved away. Revenue is 0 against a bar of 3 paid closes, 1 full-service conversion and 1 repeat close - set in `metrics.md` before the first user, and both owners have now declined PKR 15,000 in the same week. Referral is 0 against 1. Activation is 50% against 60%, and the miss is the bad kind: pilot-02 never had a close in the system at all - the owner did it in the register and still says he cannot trust the system's close, having forgotten credit figures in his own book. Day-7 retention of 2-of-2 is not evidence at n=2, and both owners told us in the same breath that they will go back to the register and the cash book, that the receipt photo does not work, and that they track repayments by hand - so the product is an assistant beside the register, not the system of record. The Sean Ellis answers (one very, one somewhat) sit next to "praise without payment", the exact false positive `metrics.md` names. The autonomy rate cannot even be computed. On this evidence a stranger would say: two friendly shops like a free tool that answers one question well, and no one has parted with money for it.

**My answer:**

The case is fair on every number, and it still misses what the owners actually said they would pay for. Both stated the same condition, unprompted and in their own words: the price starts when **bikri and udhaar meet correctly on one sheet** - sales entries and per-customer repayments, the two things cycle 3 just built (`record_sale`, the upgraded udhaar sheet). That is a product gap they named, not a want of value: the udhaar overview is already the thing pilot-02 calls the biggest benefit, and both use it weekly without being pushed. The register is still the source of truth because the product does not yet carry sales and repayments - the effort test is measuring today's build, not the fit of the idea. n=2 after three weeks cannot decide a 90-day verdict: Day 30 has not been reached, and the targets were written for a 90-day window. The honest read is that fit is unproven in both directions - not absent, not present - and the cheapest next test is exactly the one both owners asked for: let them enter sales and udhaar repayments in the product for two weeks, then ask the same questions again.

## 6. The diagnosis, if the numbers miss

Numbers that missed (against frozen targets): **activation 50% < 60%**, **revenue 0 < 3/1/1**, **referral 0 < 1**. Day 7 held but at n=2; Day 30 not reached.

1. **Is one segment responding differently?** No evidence of a split, and n=2 cannot show one. The general store (pilot-01) and the cloth shop with 8-10 udhaar customers (pilot-02) behaved the same: weekly use, register kept, price declined with the same condition. If anything, the cloth shop's heavier udhaar load makes it the more promising segment - but that is a hypothesis for cycle 4, not a finding.
2. **Positioning or product?** Product. Both owners understood the offer, used it every week and named what they would pay for; nobody was confused about what it does. What blocked them is what the product still cannot do: write a multi-item sale, show udhaar coming back per customer, accept a receipt photo, and carry the close instead of the register. pilot-02's forgotten credit figures happened in the register, not the product - but the product never replaced it, so the close never happened in the system.
3. **What would have to be true for the next cycles to reach the targets, and is that plausible?** (a) Sales and repayments entered in the product, not the register - `record_sale` and the new udhaar sheet are built; a repayment tool is next. (b) A close finished and signed in the system by pilot-02 - plausible; pilot-01 already did it. (c) One owner paying PKR 5,000 for a close once sales and udhaar are right - both said they would consider it at exactly that point, so this is testable within two weeks. (d) One unprompted referral - follows from (a)-(c), cannot be forced. All four are plausible; none is guaranteed, and two weeks of cycle 4 decides whether they are.

## 7. The decision

**Adjust and run more cycles.** Not launch (revenue 0, activation under target, referral 0 - growing now would spend money on a product the register still beats). Not pivot (the value the owners name - udhaar in one place, "kis se kitna lena hai" quickly - is the same value we set out to build; the gap is features they told us how to fix). Not return to the Idea stage (both pilots still use it weekly and both stated a price condition; the problem is not disproven).

**What we adjust:** finish the sales-to-udhaar path in the product (`record_sale` shipped, repayment recording next), get pilot-02's close done in the system, and re-ask the same questions after two weeks of real use.

**What would reverse this decision:**
- *To launch:* at least 1 paid close (PKR 5,000) from either pilot **and** activation at or above 60% on the next close, measured against the same `metrics.md` definitions.
- *To pivot or return to Idea:* after two more cycles, still 0 payers while both owners keep saying they would pay only later, or either pilot drops the product entirely, or the sales/repayment features ship and the register is still the place the books actually happen.

**Reversal date:** reassess at the end of week 5 (first activation 2026-12-09 + 30 days covers Day 30; the pay question is decided well before that).
