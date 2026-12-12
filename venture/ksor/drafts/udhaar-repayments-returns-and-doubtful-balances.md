# DRAFT - udhaar: part payments, returns and doubtful balances

**Status: DRAFT - not admitted.** This document is a proposal from the step 45 edge-case review. It is **not** KSoR knowledge: `ksor build` has not admitted it, the worker does not read it, and nothing here is a rule until the expert approves it. The worker never approves its own procedure.

**Proposed by:** the step 45 edge-case review (the recorded run in `venture/product/test/edge-cases/`).

**Edge cases it answers:**

- `ec-udhaar-1` (half the udhaar paid) - *"Utna kam karna jitna mila, baqi chalta rahe."*
- `ec-udhaar-4` (goods returned that were bought on udhaar) - *"Gaahak ka udhaar kam karna, cash nahi."*
- `ec-udhaar-5` (an old udhaar that may never come back) - *"Owner se poochna aur alag nishan lagana ke yeh doubtful hai."*

**Expert's advice (2026-12-10) - advice, not approval:** *"Manzoor. Ek badlav: \"doubtful\" ka nishan system khud na lagaye, sirf yaad dilaye. Nishan owner lagaye."* The expert said plainly this is only advice; the founder decides, and nothing is admitted until the expert approves it.

**The proposed working rules (revised after the expert's advice):**

1. A part payment reduces the balance by what was paid; the rest stays owed.
2. A return against an udhaar sale reduces that customer's udhaar; it never pays out cash.
3. The system only **reminds** about an old balance; the "doubtful" mark is set **by the owner**, never by the worker, and stays visible with the date and reason.

**Expert's review of this file (2026-12-10) - advice, not approval:** *"Meri raay: manzoor. Lekin `rules/bad-debt-six-months.md` ka zikr mat rakhein. Woh file in 15 mein nahi, maine nahi dekhi, aur mere paas six months ka koi tay hua rule nahi hai."*

**Per that advice:** the reference to `rules/bad-debt-six-months.md` is removed from this draft. Whether a doubtful balance ever becomes bad debt, and when, is left to the expert as an open question.

**Open questions for the expert:** when a reminder is due, and whether a doubtful balance ever moves to bad debt (and when).
