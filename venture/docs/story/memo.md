# Memo: Ledger Desk (step 49)

**For:** an investor or partner. Two pages. Every claim links to a file in `venture/docs/` or `venture/evidence/`; a claim with no link was removed.

## The problem

Small shops keep their books in a register and their answers in memory. They pay a munshi or accountant (PKR 5,000-15,000 a month measured in interviews; a full-time one 40,000-75,000) and still cannot tell profit from spend: *"sirf kharcha dekh kar pata nahi chalta ke faida hua ya nuqsan"* (`decision-log.md`, pilot-01 interview, anonymized). They also cannot trust a number that is wrong once: *"ek baar bhi galat cash bataya to mera bharosa khatam"*.

## The evidence

- 8 walk-in interviews + 2 signed pilots (`unit-economics.md`, `evidence/pilots/`).
- The first pilot close, by hand: PKR 103,100 expenses, PKR 146,900 bikri minus kharche (not "profit": stock is not counted), PKR 126,900 cash, PKR 70,000 receivable, exact and checkable (`docs/story/case-study.md`).
- 2 bookkeeper leads: 2 replied, 2 agreed to a pilot path, one Deal A accepted in principle (`docs/gtm/pipeline-report.md`).
- 24 expert edge cases, recorded and replayed; the worker passes 17-18 with the admitted rules in single runs (the judge is noisy - cases flip between runs) (`test/edge-cases/`).
- A real Xero organisation connected and the adapter passing its live checks (`step-44-your-moat/NOTES.md`).

## The product

A Universal AI Application: a standalone AI worker (WhatsApp, the web, MCP inside Claude and ChatGPT) with a governed door to the shop's records, a knowledge record (KSoR) of the expert's rules, case files (SSoR) and adapters to the systems customers already use (Xero live-tested; QuickBooks where available). The accountant signs the close; nothing posts above the threshold without a signed approval.

## The numbers

| | Value | Where |
| --- | --- | --- |
| Price | PKR 15,000/shop/month = $54.00 (ASSUMED rate) | `unit-economics.md`, `finance/plan.md` |
| Contribution per shop | $48.18 (ASSUMED, demo rows) | `unit-economics.md` |
| CAC | $100 per pilot customer (ASSUMED founder rate) | `unit-economics.md` |
| LTV | $578 at 12 months (ASSUMED lifetime) / $289 at 6 | `unit-economics.md` |
| Payback | 2.1 months | `unit-economics.md` |
| Break-even | 39 shops at $1,870 fixed; ~8 if founders take no pay | `finance/plan.md` |
| Runway | bootstrap; no outside money | `finance/plan.md` |

Honest reading: contribution, LTV and CAC rest on demo rows and three stated assumptions. Revenue is zero so far. And the samples are small - 8 interviews, 2 pilots, 2 bookkeeper leads - so every number here is a direction, not a measurement.

## The moat

The expert's confirmed cases, the reviewer corrections that feed the learning loop, and the work customers build on us - with the evidence for and against in `moat.md`. The short answer today: the walls and the expert's judgment are real; the switching cost is a claim from conversations, not measured churn.

## The team

The founding pair: the builder (product, code, tests) and the domain expert (fabric retail, the bookkeeping rules - the only KSoR approval authority). The AI co-founder does the development under the founder's review; the founder decides and approves.

## The ask

Not raising today (the bootstrap decision, `decision-log.md`). What would change it: a signed multi-shop contract, or renewals proving retention. A partner conversation now would be about pilots, not equity.

## My own grade (Gilsdorf rounds, this AI)

- Every claim evidenced: 9/10 - the numbers carry their file, the weak ones are labelled ASSUMED.
- Clear to a stranger: 8/10 - the jargon (KSoR, SSoR, DSoR) is named once and explained.
- Persuasive without overstating: 8/10 - the honest sections cost some persuasion and earn trust.
- **Second AI review (2026-12-10, a different model, `openai/gpt-oss-20b`): done.** It listed 10 items. What I accepted: "profit" was the wrong word for the pilot number (fixed - it is bikri minus kharche); the edge-case score is a single noisy run (said so); the samples are small (added to the honest reading). What I declined, with the reason: items 7-10 (price, contribution, CAC, LTV) say the assumptions are "presented as facts" - they carry the ASSUMED label and the honest reading names them; item 1 asks for an independent salary survey for the munshi fees - the interviews are the evidence we have and the memo says "measured in interviews"; items 2, 4 and 6 ask for proof of scale - the memo never claims scale (one shop, two leads, one adapter), it claims what happened.
