# DRAFT - cheques: cash moves when the bank clears it

**Status: DRAFT - not admitted.** This document is a proposal from the step 45 edge-case review. It is **not** KSoR knowledge: `ksor build` has not admitted it, the worker does not read it, and nothing here is a rule until the expert approves it. The worker never approves its own procedure.

**Proposed by:** the step 45 edge-case review (the recorded run in `venture/product/test/edge-cases/`).

**Edge cases it answers:**

- `ec-bank-7` - "Cheque diya hai magar abhi clear nahi hua." Expert: *"Jab bank se paisa jaye tab cash kam karna."* Generic software treats writing the cheque as cash leaving.

**Expert's advice (2026-12-10) - advice, not approval:** *"Manzoor. Aage chal kar aage ki tareekh ke cheque aur bounce hone ka bhi dhyan rakhein."* The expert said plainly this is only advice; the founder decides, and nothing is admitted until the expert approves it.

**The proposed working rule (revised after the expert's advice):** a written cheque is a pending payment (recorded with its number) and does **not** reduce cash until the bank clears it; the bank line is matched to the cheque, and only then is cash reduced. A post-dated cheque is pending until its date, and a bounced cheque returns the amount.

**Expert's review of this file (2026-12-10) - advice, not approval:** *"Meri raay: manzoor. \"Cash kitna bacha\" ke jawab mein pending cheque alag line mein dikhein, warna owner us paise ko kharch kar sakta hai jo bank se jane wala hai. Mile hue cheque (gaahak se) ka bhi yehi usool hai, uski alag file banegi."*

**Added after that advice:** the answer to "how much cash is left" shows pending cheques as their own line, so the owner never spends money that is about to leave the bank. Cheques received from customers follow the same principle and get their own file later.

**Open questions for the expert:** how long a cheque may stay pending before a reminder, and what the owner sees when one bounces.
