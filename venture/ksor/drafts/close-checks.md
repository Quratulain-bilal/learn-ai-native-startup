# DRAFT - close checks: cash, stock and incomplete data

**Status: DRAFT - not admitted.** This document is a proposal from the step 44 edge-case review. It is **not** KSoR knowledge: `ksor build` has not admitted it, the worker does not read it, and nothing here is a rule until the expert approves it. The worker never approves its own procedure.

**Proposed by:** the step 44 edge-case review (the recorded run in `venture/product/test/edge-cases/`).

**Edge cases it answers:**

- `ec-close-1` (cash counted differs from the books) - *"Farq dikhana aur owner se wajah poochna."*
- `ec-close-2` (stock count differs from the register) - *"Farq likhna aur close se pehle owner ko dikhana."*
- `ec-close-3` (half the month's data arrives late) - *"Close rokna jab tak data poora na ho."*

**Expert's advice (2026-12-10) - advice, not approval:** *"Manzoor, aur yeh sab se zaroori rule hai. Do cheezein jodein. Farq owner ki manzoori ke baghair adjust na ho, aur \"adhoora data\" ka matlab saaf likhein, maslan kisi din ki bikri na ho ya bank statement poori na ho."* The expert said plainly this is only advice; the founder decides, and nothing is admitted until the expert approves it.

**The proposed working rules (revised after the expert's advice):**

1. A cash or stock difference is shown, both numbers, and the owner is asked for the reason. It is **never adjusted without the owner's consent**; with consent, the adjustment is recorded with who accepted it.
2. "Incomplete data" is defined, not vague: a day with no sales recorded, a bank statement that is not complete for the month, or entries the worker knows are still missing. On incomplete data the close waits and says exactly what it is waiting for.

**Expert's review of this file (2026-12-10) - advice, not approval:** *"Meri raay: manzoor, aur ek cheez jodein. \"Kisi din ki bikri nahi\" ka matlab dukaan band bhi ho sakta hai (jumma, chhutti). Isliye owner band din khud nishan lagaye, warna bhooli hui bikri aur band din mein farq nahi hoga. Farq ki hadd owner tay kare, aur farq cash mein chupke jama nahi hoga, alag line mein dikhega."*

**Added after that advice:**

3. A day with no sales might be a closed day (Friday, a holiday). The **owner marks closed days themselves** - otherwise a forgotten sale and a closed day look the same.
4. The difference tolerance is set by the owner, and a difference is never hidden inside cash: it shows as its own line.

**Open questions for the expert:** whether a close may proceed with the owner's written acceptance of a difference.
