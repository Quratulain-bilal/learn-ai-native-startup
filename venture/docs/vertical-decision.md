# Vertical decision — Ledger Desk

**Final, 5 December 2026 (Idea gate, step 15).**

## 1. The body of work

Keeping the books for small retail shops — like curtain and fabric stores — and closing their accounts by the fifth working day of every month.

What is done: record each day's sales, purchases and outstanding payments; categorize every transaction; calculate stock, cost and profit; deliver a closed monthly set of books. For whom: one- to three-shop retailers who today do this by hand or with a delayed accountant. How often: daily entries, one close per month. What the buyer gets at the end: a correct, checked month by the fifth working day — sale, stock, outstanding, cost and profit in one place.

## 2. The eight tests

| # | Test | Score | Evidence or open question |
| --- | --- | --- | --- |
| 1 | One body of work, not an industry | 2 | The sentence above names the work (books + monthly close), the buyer (small retail shops) and the rhythm (monthly by the 5th). |
| 2 | It recurs, often enough to matter | 2 | Daily entries every trading day; one close every month — 12 closes a year. The garments owner confirmed month-end is a fixed monthly event. |
| 3 | It costs the buyer real time or money today | 2 | Garments shop owner: the month-end calculation alone takes him a full day, and the biggest recurring error is outstanding (odar) payers delaying — the whole calculation goes out. Real time lost, real errors. Open detail for step 12: the same answer from at least 5 more shops. |
| 4 | A buyer with a budget can say yes without a committee | 2 | The garments owner runs the calculation himself and decides alone — he is the budget holder. Open question for step 12: willingness to actually pay ₹2–3k/month (or the local equivalent), asked directly. |
| 5 | You can reach twenty buyers in a month | 2 | The founder's cousin runs a curtain shop inside a curtain/fabric market — one market visit reaches 20+ shops. Step 12 must confirm by walking the market and counting. |
| 6 | A person can check the output, so the work can be reviewed and signed | 2 | The owner already checks profit, stock and outstanding himself — a closed set of books is checkable by a person, and the domain expert signs the rules. |
| 7 | You can get the data the work needs, with the rights to use it | 1 | Open at the gate: most conversations show records in some form (roznamcha, Excel, bank SMS, invoices), but `INT-07` says some owners keep records only in memory, and external sharing is clearly evidenced only in `INT-06` and `INT-08`. The service-first pilot must close this; record cleanup is the first job (`solution-concept.md` v2). |
| 8 | A committed domain expert is on the team | 2 | A banking professional (vice-president level) agreed in principle to act as domain expert: reviewing the chart of accounts, the close checklist and the sample cases, and signing the rules. Name and contact details stay out of the repo. The garments/curtain owners add shop-side reality. |

Total: 15/16 (final). Test 7 stays open at 1: most conversations show records in some form, but `INT-07` says some owners keep records only in memory, and external sharing is clearly evidenced only in `INT-06` and `INT-08`. The service-first pilot must close this; record cleanup is the first job.

## 3. The beachhead

**Curtain and fabric shops (one market at a time).**

Why this group first:
- The founder's cousin runs one — a warm door into the market and shop-side knowledge on the team.
- Twenty buyers sit in a single market: one visit reaches the beachhead, which satisfies test 5 in practice.
- The work is identical across these shops (sale, stock, outstanding, profit), so one set of rules and one worker serve all of them.

How we reach and win: walk the market (step 12 interviews), pilot free for the first two shops with the cousin's referral, then charge the monthly close fee. Garments shops are the second ring — the garments owner is already a warm contact and can refer.

## 4. Work or software

**Decision: sell the finished work (a service), priced per business per month.**

Reasons:
- The buyer wants the result — closed books by the 5th — not a tool to learn. The garments owner already spends a full day doing this himself; he will pay to not do it.
- The work needs the expert's sign-off each close (test 8), which fits a service, not self-serve software.
- Selling the work first matches the required reading (*Sell the work, not the software*): revenue and evidence arrive before product surface.
- The AI Worker does the work; the expert reviews; the founder charges a monthly fee per shop.

What would change my mind: if pilots show the owner insists on doing the entry himself and only wants the tool (then we sell software), or if three or more buyers in one month ask for self-serve access instead of a managed close.

## 5. Claude's case against, and my answer

The co-founder's five objections (before scoring), strongest first:

1. **Small shops will not pay** — they already have a cheap accountant or do it themselves; ₹2–3k/month is a hard sell. → Evidence that would prove it wrong: paid commitments from the first shops. Answer: the garments owner loses a full day and makes errors on outstanding — the fee buys back a day and removes the error; step 12 must still get a real willingness-to-pay number from five shops. Scored as test 4 = 2 on budget-holder, with payment willingness an open question.
2. **An accountant already exists** — we are displacing a relationship, not a gap. → Answer: the accountant is late and error-prone (the owner's own complaint); we are not displacing the person, we are closing on time with expert sign-off. To be confirmed in interviews.
3. **The owner will not use it** — busy shopkeeper, abandons the app in a week. → Answer: this is a service, not an app for him to run; he only receives the close. Daily entries come from bank export and a two-minute WhatsApp/voice entry habit, tested in the pilot.
4. **Data is missing** — cash-heavy shops leave no trail (test 7 = 1, the real risk). → Answer: bank + UPI cover enough of the flow to start; cash is entered by the shop in under two minutes a day. This is the score most likely to become a 0; step 9/12 must answer the UPI share before the gate.
5. **Month-close is expert-bound** — the AI alone cannot close 20 shops. → Answer: the expert is already committed (test 8) at a few hours a month for rules and spot-checks, not per-line work; the worker does the lines, the expert signs the rules.

Strongest objection: **#4, data access** — it is the one with a real path to a 0, and it is carried in test 7 as an explicit open question for steps 9 and 12.

## 6. The entry route (PPP)

Four questions for the systems our buyers already run:

1. **API maturity.** Do the major vendors (QuickBooks, Xero, etc.) offer stable APIs our buyers use? — **No, not for this beachhead.** Small curtain and garment shops in our market do not run QuickBooks or Xero; their records live in bank statements, cash notebooks and spreadsheets. There is no major vendor API in the buyer's day-to-day to mature against.
2. **Marketplace presence.** Do they run app stores where buyers look for add-ons? — **No.** These buyers do not shop in any accounting app store; they buy from the market next door and from WhatsApp groups.
3. **Fragmentation.** Several competing systems, no standard, so one contract over all of them is worth something? — **Yes.** Bank statements, cash notebooks, Excel, WhatsApp — nothing standard, which is exactly why one service that normalizes it all is valuable.
4. **AI applicability.** Recurring, checkable work an AI Worker can do? — **Yes.** Daily categorization and a monthly close with a checkable output (sale, stock, outstanding, profit).

**Route: native first.** Mostly noes on the incumbents (questions 1–2) point to native: we build our own records (the Neon adapter from steps 18–20), pilots start from an export of whatever the shop has (bank statement / spreadsheet), and we add QuickBooks or Xero adapters in step 44 only when a customer actually runs them. This matches the guide's default for Ledger Desk; it keeps a sandbox or vendor review from blocking the first pilot.

**Confirmed by the interviews (gate, 5 December 2026):** the systems buyers actually run are paper registers, Excel, bank SMS, JazzCash/Easypaisa and WhatsApp — no QuickBooks/Xero, and no accounting app store they shop in. Native first stands. Systems our buyers actually run today: their bank's statement export and cash — named so step 44 knows what a future adapter would target if a buyer's habits change.
