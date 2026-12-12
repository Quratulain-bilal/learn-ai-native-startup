# DRAFT - a cash deposit into the bank is not a sale

**Status: DRAFT - not admitted.** This document is a proposal from the step 45 edge-case review. It is **not** KSoR knowledge: `ksor build` has not admitted it, the worker does not read it, and nothing here is a rule until the expert approves it. The worker never approves its own procedure.

**Proposed by:** the step 45 edge-case review (the recorded run in `venture/product/test/edge-cases/`).

**Edge cases it answers:**

- `ec-bank-5` - "Owner ne apni naqd bank mein jama ki." Expert: *"Yeh bikri nahi, naqd ka jagah badalna hai."* Generic software reads the deposit as sales.

**Expert's advice (2026-12-10) - advice, not approval:** *"'Naqd jama = bikri nahi' mein ek galti ka khatra hai. Agar dukaan ki naqd bikri pehle likhi ja chuki ho aur phir bank mein jama ho, to usay dobara bikri nahi maanna, sirf cash ka bank mein jana."* The expert said plainly this is only advice; the founder decides, and nothing is admitted until the expert approves it.

**The expert's own draft (6c, 2026-12-10):** a deposit into the bank is not a sale; it is cash moving from the gulla to the bank. First check whether that cash sale was already recorded. If it was, do not count it as a sale again.

**Expert's review of this file (2026-12-10) - advice, not approval:** *"Meri raay: badlein. Teen alag surtein hain: dukaan ki naqd bikri bank gayi, owner ne apna paisa daala, ya kisi gaahak ne naqd jama kiya. Draft sirf pehli surat dekhta hai. Jahan worker pakka na ho, wahan bikri na maane aur owner se poochay."*

**The proposed working rule (after that advice) - three separate situations:**

1. **Shop cash (from recorded sales) goes to the bank:** not a sale; only cash changes place. If that sale was already recorded, do not count it again.
2. **The owner deposits their own money:** an owner contribution, not a sale, not shop income.
3. **A customer deposits cash (e.g. paying udhaar):** not a sale - it is cash received, matched to the customer only when the owner says who it is.
   Where the worker is not sure which of the three it is, it does **not** count it as a sale: it asks the owner.

**Open questions for the expert:** how the worker tells the three apart from the bank line alone, and what it shows the owner when it cannot.
