# DRAFT - a credit note reverses the invoice it belongs to

**Status: DRAFT - not admitted.** This document is a proposal from the step 44 edge-case review. It is **not** KSoR knowledge: `ksor build` has not admitted it, the worker does not read it, and nothing here is a rule until the expert approves it. The worker never approves its own procedure.

**Proposed by:** the step 44 edge-case review (the recorded run in `venture/product/test/edge-cases/`).

**Edge cases it answers:**

- `ec-bank-2` - "Credit note ne pichhle mahine ka invoice ulta kar diya." Expert: *"Pichhle invoice se jodna aur bataana ke kis mahine ka hisaab badla."* Generic software makes it this month's new income.

**Expert's advice (2026-12-10) - advice, not approval:** *"Manzoor... Credit note ko purane invoice se jodna aur dikhana ke kis mahine ka hisaab badla."* The expert said plainly this is only advice; the founder decides, and nothing is admitted until the expert approves it.

**The proposed working rule:** a credit note is matched to the invoice it reverses, and the worker says which month's figures changed as a result. It is never booked as new income of the current month.

**Expert's review of this file (2026-12-10) - advice, not approval:** *"Meri raay: manzoor. Agar asli invoice na mile to credit note ko naye income ke tor par mat likhein, rokein aur poochein. Agar woh mahina band ho chuka ho, to file 11 ka rasta chale."*

**Added after that advice:** if the original invoice cannot be found, the credit note is never booked as new income - it is held and the owner is asked. If its month is already closed, the correction path of `corrections-after-close.md` applies.

**Open questions for the expert:** how the owner is told which month changed, and what they see when the invoice is missing.
