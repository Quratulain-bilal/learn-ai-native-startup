# Iteration log — pilots

At least three cycles before step 27. Each cycle: **what we heard → what I changed → what happened**. Founder writes the weekly synthesis first; Claude checks second. No personal details; company by opaque ID only.

---

## Cycle 1

- **Week:** week-01 (started 2026-12-09, contract approved)
- **What we heard:** (pilot-01, general-store owner, walked through a 4-row December summary)
  - Expense-only is not enough: an owner cannot tell profit from spend alone; sales (bikri) must be recorded too.
  - Daily questions like "how much to Mehran" and "cash left" are the most valuable thing, but a single wrong answer ends trust.
  - A repeated supplier row can be a real second purchase; the system must **ask** ("is this again?"), never decide alone. Suspects date-based matching would miss it.
  - Most expenses are written in a register at night; receipts are optional (rickshaw, chai have none). Expenses must be accepted without a receipt.
- **What I changed:** First hand-made close for pilot-01 (December): 4 entries categorized, exact total PKR 103,100, duplicate question raised, missing sales/opening cash listed (`pilot-01-close-2026-12.md`). Owner committed to 4 weeks of feedback.
- **What happened:** First close delivered and signed by the owner on 2026-12-09: profit PKR 146,900, cash PKR 126,900, PKR 70,000 owed by 3 customers. Owner confirmed both Mehran rows were real purchases. One pilot, one signed close (n=1 - not a rate yet). 4-week feedback continues.
- **Contract of success impact:** First close signed = activation for pilot-01. Open: collect the 70,000, week-2 feedback, and a second pilot shop.

## Cycle 2

- **Week:** week-02
- **What we heard:** (pilot-01, week 2)
  - Easy: asking "how much to Mehran" gives a straight answer - no need to flip the register.
  - Hard: the way to enter **sales** was not clear.
  - Hard: **credit (udhaar)** had to be remembered separately - who owes how much.
  - Hard: expenses with **no receipt** (rickshaw, chai) were awkward to record.
- **What I changed:** Built an exact udhaar khata (`src/receivables.ts`: per-customer balance, payments, overpayment shown not hidden, biggest debt first; 6/6 tests) and an owner sheet (`udhaar-khata.md`). December credit (70,000 across 3 customers) is recorded in the close with codes only.
- **What happened:** _(pending - owner uses the sheet for a week; measure against `metrics.md`)_
- **Contract of success impact:** _(pending)_

## Cycle 3

- **Week:** week-03+  
- **What we heard:** _(pending)_  
- **What I changed:** _(pending)_  
- **What happened:** _(pending)_  
- **Contract of success impact:** _(pending)_  

---

**Rule:** a cycle without a real change and a real observation does not count. If a week produced no feedback, write that honestly — do not invent a cycle.
