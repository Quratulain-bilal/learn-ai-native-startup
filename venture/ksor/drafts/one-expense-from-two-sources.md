# DRAFT - one expense arriving twice (receipt photo and register)

**Status: DRAFT - not admitted.** This document is a proposal from the step 45 edge-case review. It is **not** KSoR knowledge: `ksor build` has not admitted it, the worker does not read it, and nothing here is a rule until the expert approves it. The worker never approves its own procedure.

**Proposed by:** the step 45 edge-case review (the recorded run in `venture/product/test/edge-cases/`).

**Edge cases it answers:**

- `ec-expense-6` - "Ek hi kharcha parchi ki photo aur register dono se aa gaya."

**Expert's advice (2026-12-10) - advice, not approval:** *"Yeh rule khatarnak hai, isse badal dein. Ek hi din ek hi supplier se usi raqam ke do asli khareed ho sakte hain, jaise wahi Mehran wale 42,000. Apne aap ek karna nahi chahiye. Sirf tab ek maanein jab parchi ka number ya bank ka reference ek ho. Warna dono rakhein aur owner se poochein."* The expert said plainly this is only advice; the founder decides, and nothing is admitted until the expert approves it.

**The expert's own draft (2026-12-10) - the rule as they wrote it:** two expenses count as one only when the receipt number or the bank reference number is the same, **or the owner says so themselves**. Otherwise keep both entries and ask the owner: *"Kya yeh dobara khareed hai ya ghalti se do baar likha gaya?"* The system removes nothing on its own.

**Expert's review of this file (2026-12-10) - advice, not approval:** *"Meri raay: manzoor. \"Ya owner khud kahe\" wala hissa bhi theek hai, bas owner ka jawab tareekh ke saath record ho. Ek entry par parchi number ho aur doosri par na ho, to unhein mat milayein, dono rakhein aur poochein."*

**Added after that advice:** the owner's own "these are one" is recorded with its date. If one entry carries a receipt number and the other does not, they are never merged: both are kept and the owner is asked.

**Open questions for the expert:** which reference fields count as "the same document", and what the worker shows the owner when asking.
