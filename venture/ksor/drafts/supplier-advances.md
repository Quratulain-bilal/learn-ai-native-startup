# DRAFT - supplier advances

**Status: DRAFT - not admitted.** This document is a proposal from the step 45 edge-case review. It is **not** KSoR knowledge: `ksor build` has not admitted it, the worker does not read it, and nothing here is a rule until the expert approves it. The worker never approves its own procedure.

**Proposed by:** the step 45 edge-case review (the recorded run in `venture/product/test/edge-cases/`).

**Edge cases it answers:**

- `ec-expense-7` - "Supplier ko pehle advance diya, maal baad mein aaya." Expert: *"Advance alag likhna, maal aane par adjust karna."* Generic software books the whole expense on the day of the advance.

**Expert's advice (2026-12-10) - advice, not approval:** *"Manzoor. Advance ka baaqi hamesha dikhe, aur agar maal na aaye to wapsi ka raasta ho."* The expert said plainly this is only advice; the founder decides, and nothing is admitted until the expert approves it.

**The proposed working rule (revised after the expert's advice):** an advance to a supplier is recorded as an advance (a prepaid line against that supplier), not an expense. The remaining advance per supplier is always visible, adjusted against the purchase when goods arrive, and there is a named path for a cash return when goods never arrive.

**Expert's review of this file (2026-12-10) - advice, not approval:** *"Meri raay: manzoor. Advance kitne din se baaqi hai, yeh bhi dikhe. Yaad dilana worker kare, advance khud barabar ya wapas na kare."*

**Added after that advice:** each outstanding advance shows how many days it has been outstanding. The worker only **reminds** - it never equalizes an advance or returns it on its own; a person does that.

**Open questions for the expert:** what happens to an advance that has sat for months, and the words the worker uses to tell the owner.
