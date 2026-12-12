# DRAFT - sales returns and discounts are shown, not absorbed

**Status: DRAFT - not admitted.** This document is a proposal from the step 45 edge-case review. It is **not** KSoR knowledge: `ksor build` has not admitted it, the worker does not read it, and nothing here is a rule until the expert approves it. The worker never approves its own procedure.

**Proposed by:** the step 45 edge-case review (the recorded run in `venture/product/test/edge-cases/`).

**Edge cases it answers:**

- `ec-sale-1` - "Gaahak ne maal wapas kiya ya discount mila." Expert: *"Return ko bikri se kam karna aur discount alag dikhana."* Generic software leaves the sale as it was.

**Expert's advice (2026-12-10) - advice, not approval:** *"Manzoor. Yeh bhi likhein ke return naqd ka tha ya udhaar ka, jo rule 9 se judta hai."* The expert said plainly this is only advice; the founder decides, and nothing is admitted until the expert approves it.

**Expert's review of this file (2026-12-10) - advice, not approval:** *"Meri raay: badlein. Purani bikri par wapsi ko purani bikri badal kar nahi, aaj ki tareekh mein alag \"return\" line likh kar kam karein, aur us line ko asli bikri se jodein. Is se band mahina bhi nahi chhidta. Draft ka aakhri hissa kata hua lagta hai (\"how the discount is labelled\" ke baad kuch nahi), poori file dobara bhej dein."*

**The proposed working rule (after that advice):** a return against an old sale does **not** change the old sale. It is written as its own "return" line, dated today, linked to the original sale, and subtracted then - so a closed month is never touched. An udhaar return reduces the customer's balance and pays no cash; a cash return pays cash. A discount is its own line, never folded into the sale silently.

**Note on the "cut off" file:** the full file was sent and ends at this line - it was short, not truncated. This version is complete.

**Open questions for the expert:** how the return line names the original sale, and how the discount is labelled.
