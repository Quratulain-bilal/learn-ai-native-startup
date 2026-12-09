# Payments from abroad

> The company's registration country is not settled yet. The pilots, the currency (PKR) and the interviews point to Pakistan (the founder's context). Nothing here is assumed to be the final country: check each processor's official page for the country where the company is actually registered, and redo this section if it changes.

## Two cases

1. **Customers abroad pay us.** A shop in Pakistan pays in PKR; a customer in another country pays in its currency.
2. **We hold money abroad** (a USD balance) and bring it home.

## Accepting payments

- **Stripe** is the reference processor of this academy, but it is not available in every country. Check https://stripe.com/global for the company's country first. If it is supported, Stripe Checkout + Billing (test mode now) is what `src/billing/` is built for.
- **If Stripe is not available** (likely for a Pakistan-registered company as of writing - check, do not trust this line), the usual paths are:
  - a local card processor / payment gateway (for example PayFast, Safepay or a bank's gateway in Pakistan - check each one's official site for current services),
  - a **merchant of record** for international sales (Paddle, Lemon Squeezy and similar): they are the seller of record for customers abroad, handle tax, and pay you out - at their fee and under their rules,
  - bank transfer for the first few customers (manual invoices - fine for five customers, then a burden).
- Fees and payout times: read them on each processor's official pricing page before quoting a customer. Publish "check" where unknown.

## Receiving money in Pakistan (if that is the country)

- Most international payouts arrive by wire or by services such as Payoneer / Wise to a local bank account - check which ones serve Pakistan today on their official pages.
- Keep each payout's record (invoice, payout statement) in `venture/evidence/payments/` (redacted - no personal details).

## Currency and tax

- Price in PKR for local customers, in USD for the first foreign ones, and state the currency on every invoice.
- Sales tax / GST and withholding depend on the country and on the customer type: a qualified local adviser decides, not this document.
- The exchange rate is an assumption in the numbers (`venture/docs/unit-economics.md` uses 278 PKR/USD) - record the rate used whenever a number crosses currencies.

## What must be true before taking real money

- [ ] The company is registered and has a bank account
- [ ] A processor is chosen with its fees written down (official page, dated)
- [ ] The order form and terms are reviewed by a lawyer
- [ ] A payout was received once and recorded
