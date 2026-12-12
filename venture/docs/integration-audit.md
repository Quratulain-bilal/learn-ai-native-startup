# Integration audit (step 45)

What each customer segment has built on Ledger Desk, what they depend on, and what leaving would cost them. From the repo's evidence and pilot conversations - small n, and the honest limits are at the end. No personal details here.

## Segment 1: pilot shop owners (2 pilots)

| Built on us | Depends on it | Switching cost if they left |
| --- | --- | --- |
| WhatsApp is the interface: they send expenses, receipts, sales, udhaar repayments as messages | They already work from the phone, no new app to learn | Their habit and their message history; a new product means teaching the same thing again |
| The monthly close: exceptions answered, close signed, reports delivered | The close is the deliverable they pay for | The month's work would go back to the munshi or the register; the exceptions they already answered would be re-asked |
| The udhaar khata (receivable balances per customer) | They ask "kis se lena hai" and get an exact answer | The balances would have to be re-entered elsewhere |
| The review screens: they accept or correct the worker's suggestions | Their corrections are the training signal (step 45) | A copycat starts with zero corrections from this shop |

Evidence: `venture/evidence/pilots/contract-pilot-01.md`, `contract-pilot-02.md`, the interviews recorded in `venture/docs/decision-log.md`, and `venture/docs/pmf-verdict.md` (step 27).

## Segment 2: munshi / bookkeeper (the accountant who signs)

| Built on us | Depends on it | Switching cost |
| --- | --- | --- |
| A reviewer seat: the close's exceptions, the signed approval link, the reports | Their signing workflow starts when our close is ready | Their clients' months live in our case files; re-signing in another tool means redoing the checks |

## Segment 3: the owner's existing systems (step 45 adapter)

The QuickBooks Online adapter means a customer whose books already live there can keep them: Ledger Desk does the work in their system. Switching cost moves the other way - it lowers the barrier to start, and raises it to leave once our audit trail and mirrored search live alongside their books.

## What leaves with them (the switching cost in one line)

The corrections, the approved rules, the case files, and the habit of talking to the worker on WhatsApp: none of it is portable to a competitor, and all of it would be rebuilt by hand.

## Honest limits

- Two pilots, one bookkeeper prospect, and eight walk-ins: this is a map, not a measurement.
- Usage rows persist on the worker with `NEON_DATABASE_URL` (wired 12 December), but production still runs the in-memory stand-in until the cutover, so "depends on it" rests on conversations, not on usage counts. Once production is on the table, each row above should cite its counts.
- What is not yet built on us: no customer's own process starts from our events except the accountant's intake (the `month.ready` webhook), and no customer has built a custom report on the public API.
