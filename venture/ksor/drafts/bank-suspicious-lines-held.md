# DRAFT - bank lines that look repeated are held, not decided

**Status: DRAFT - not admitted.** This document is a proposal from the step 45 edge-case review. It is **not** KSoR knowledge: `ksor build` has not admitted it, the worker does not read it, and nothing here is a rule until the expert approves it. The worker never approves its own procedure.

**Proposed by:** the step 45 edge-case review (the recorded run in `venture/product/test/edge-cases/`).

**Edge cases it answers:**

- `ec-bank-1` (the bank showed one refund twice) - Expert: *"Ek refund likhna, doosra line shak ke taur par rok kar poochna."*
- `ec-bank-3` (same supplier, same amount, twice) - Expert: *"Owner se poochna: dobara khareed hai ya ghalti se do baar?"*

**Expert's advice (2026-12-10) - advice, not approval:** *"Shak wali line rokna ... manzoor."* The expert said plainly this is only advice; the founder decides, and nothing is admitted until the expert approves it.

**The expert's own draft (6a, 2026-12-10):** if a bank line appears twice (for example a refund) or looks unusual, hold it and ask the owner. Until the answer comes, that line does not enter the books.

**Expert's review of this file (2026-12-10) - advice, not approval:** *"Meri raay: manzoor. Roki hui line gayab na ho, \"rukay hue\" ki list mein dikhe. Aur is ki wajah se bank ka balance aur apne hisaab ka farq bhi saaf dikhe. Mahine ke aakhir tak jawab na aaye to close ki file 14 wali sharten laagu hon."*

**Added after that advice:** a held line never disappears - it sits in a "held" list until answered - and the difference between the bank's balance and our books is shown plainly beside it. If no answer comes by the month end, the close conditions in `close-checks.md` apply (no close on incomplete data).

**Open questions for the expert:** the exact question shown to the owner, and how a held line is cleared later.
