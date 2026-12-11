# Iteration log — pilots

At least three cycles before step 27. Each cycle: **what we heard → what I changed → what happened**. Founder writes the weekly synthesis first; Claude checks second. No personal details; company by opaque ID only.

---

## Cycle 1

- **When:** cycle 1 - first pilot conversations 2026-12-08; contract agreed 2026-12-09
- **What we heard:** (pilot-01, general-store owner, walked through a 4-row December summary)
  - Expense-only is not enough: an owner cannot tell profit from spend alone; sales (bikri) must be recorded too.
  - Daily questions like "how much to Mehran" and "cash left" are the most valuable thing, but a single wrong answer ends trust.
  - A repeated supplier row can be a real second purchase; the system must **ask** ("is this again?"), never decide alone. Suspects date-based matching would miss it.
  - Most expenses are written in a register at night; receipts are optional (rickshaw, chai have none). Expenses must be accepted without a receipt.
- **What I changed:** First hand-made close for pilot-01 (December): 4 entries categorized, exact total PKR 103,100, duplicate question raised, missing sales/opening cash listed (`pilot-01-close-2026-12.md`). Owner agreed to keep giving feedback through the contract window (to 6 January).
- **What happened:** First close delivered and signed by the owner on 2026-12-09: profit PKR 146,900, cash PKR 126,900, PKR 70,000 owed by 3 customers. Owner confirmed both Mehran rows were real purchases. One pilot, one signed close (n=1 - not a rate yet).
- **Contract of success impact:** First close signed = activation for pilot-01. Open: collect the 70,000, more feedback, and a second pilot shop.

## Cycle 2

- **When:** cycle 2 - usage reported by both owners 2026-12-10 (two days after the first conversation)
- **What we heard:** (pilot-01, week 2)
  - Easy: asking "how much to Mehran" gives a straight answer - no need to flip the register.
  - Hard: the way to enter **sales** was not clear.
  - Hard: **credit (udhaar)** had to be remembered separately - who owes how much.
  - Hard: expenses with **no receipt** (rickshaw, chai) were awkward to record.
- **What I changed:** Built an exact udhaar khata (`src/receivables.ts`: per-customer balance, payments, overpayment shown not hidden, biggest debt first; 6/6 tests) and an owner sheet (`udhaar-khata.md`). December credit (70,000 across 3 customers) is recorded in the close with codes only.
- **What happened:** (reported by both owners on 2026-12-10 - n=2, their word, not measured) pilot-01 used the sheet 5 times, pilot-02 6 times, always on the day credit was given. Both saved 3-4 hours. Both still keep sales and udhaar in a register by hand as well. pilot-02: udhaar coming back per customer is not visible in the sheet; several cloth types in one sale is hard to write as one line.
- **Contract of success impact:** time saved is real (3-4 hours), but the sheet did not replace the register: 0 of 2 shops dropped it.

## Cycle 3

- **When:** cycle 3 - answers collected 2026-12-10 (the same two-day window; not weeks)
- **What we heard:** (pilot-01 and pilot-02, 2026-12-10)
  - **Retention:** both still use it every week ("abhi bhi use kar raha hoon, har hafte").
  - **Sean Ellis:** pilot-01 "bohat bura" (very disappointed), pilot-02 "thora bura" (somewhat disappointed) - n=2, too small for a rate.
  - **Referral:** both say they would recommend it; neither names a new shop yet.
  - **Revenue:** 0 payers. pilot-01 would not take PKR 15,000 now, "jab bikri aur udhaar sahi likhna shuru ho jaye tab sochunga". pilot-02 same: "jab sheet mein bikri aur udhaar ek saath sahi mil jayein".
  - **Activation:** pilot-01 signed a close (2026-12-09). pilot-02's close never happened in the system - the owner made it in the register alone and forgot one or two credit figures there. 1 of 2 activated (50%, n=2, target 60%).
  - **Still manual:** sales entry, udhaar repayments, receipt-less expenses, expense receipts (both owners).
  - **pilot-02's full answers:** sheet used 6 times, always the same day credit was given; ~4 hours saved; will go back to the register and the cash book, with many nights of accounting at month end; the receipt photo did not work ("kharche ki parchi ki photo se kaam nahi bana, haath se likhna pada") so expenses are still written by hand; repayments to customers are still tracked by hand; would recommend it - "Udhaar ka hisaab saaf rehta hai, bas shuru mein thora samajhna padta hai"; would pay for "udhaar ka hisaab aur kitna bacha", not for the work he still does himself; last month's close happened in the register alone and one or two credit figures were forgotten there.
  - **Both asked:** where does our data live, and can another shop see it? (Answered in the privacy page and the onboarding guide; the answer should also be in the first-run text.)
- **What I changed:** (2026-12-10)
  - **`record_sale`** - the missing way to write sales: every item of one sale in one call (suit, chadar, parde as three items), cash or udhaar, the total computed exactly in code, an idempotency key so a retry never doubles it, and a credit sale posts to `receivable:<customer code>` so it lands on the udhaar khata. 6 tests (`test/sales/record-sale.test.ts`).
  - **The udhaar sheet** (`udhaar-khata.md`): a per-customer summary at the top (diya / wapas aaya / baqi), a payment line per payment with the balance at that moment, a multi-item example, and the rule that an expense with no receipt is still written ("parchi nahi").
  - **Not changed, and why:** udhaar repayments inside the product (a `record_udhaar_payment` tool) need a receivable read model built from posted entries; that is the next cycle's work, not this one's.
- **What happened:** _(pending - the owners try the sale tool for a week; measure against `metrics.md`)_
- **Contract of success impact:** _(pending)_  

---

**Rule:** a cycle without a real change and a real observation does not count. If a week produced no feedback, write that honestly — do not invent a cycle.
