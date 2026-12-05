# Spec: the first complete slice — one month of books, kept and closed

**Status:** draft for the founder's review. Written before the product code for this slice. (The step 16 foundation spec for the spend-by-month test worker is superseded by this spec; its three failure tests still run in `test/`.)

**Job.** For one small shop: keep a month of books and close them by the fifth working day. Two conversations: **telling** — an expense with a receipt that the worker records; **asking** — a financial question answered from the books.

## Conversations and tools

### Telling (write, with evidence)

- `record_expense({ amount, currency, vendor, category, occurred_on, receipt? })`
  - Amount is an exact decimal with a currency; never a float.
  - Receipt (photo) is stored as evidence and referenced by ID, never inlined in a chat answer.
  - Saves an idempotency key with `api.memo()` before any side effect, so a retry never records the same expense twice.

### Asking (read-only)

- `ask_books({ question, as_of? })`
  - The question is answered from the books in code (totals, by category, by month), cited, and as-of dated.
  - Role-gated: a viewer can ask; only a reviewer or owner can record.
  - If the answer would need a guess, the worker abstains instead of inventing a number.

### The close (business process)

- `MonthlyClose` Workflow, process ID `company:<cid>:close:<yyyy-mm>`:
  1. Reconcile every account against the bank lines.
  2. Post what matches.
  3. Chase exceptions (missing receipts, unmatched lines).
  4. Wait for the owner's answers and the accountant's sign-off (`waitForEvent`).
  5. Deliver the reports and record the decision in the case file **before** the action.
- A crash mid-close resumes from the last step; it never posts twice (idempotency + stable process ID).

## Approvals

- Approvals above threshold go to the reviewer as a **signed link**, never as a chat reply.
- The reviewer must be signed in to the right company and hold the reviewer or owner role; the link names them.
- The decision (who, when, which KSoR version relied on) is recorded in the SSoR before the close posts.

## Behaviour

1. **In scope.** Record an expense with a receipt; answer a books question from the data; run one monthly close end to end for one company.
2. **Out of scope.** Payroll, tax advice, a second currency's jurisdiction, a second country, a second shop in one conversation. Refused in one sentence; no tool is called.
3. **Tenant walls.** The company comes from the signed-in user or the assignment, never from tool input. A member of company A cannot reach company B's work through any route.
4. **Crash-safe.** A kill after the tool call and before the answer is saved never double-posts and never produces two different answers for one request ID.
5. **Money exact.** Every amount is an exact decimal with a currency; `OUTCOME_UNKNOWN` is never reported as success or failure.

## Failure cases (written before the code)

1. **Duplicate bank line.** The bank feed shows the same expense twice. The close matches one, flags the second as a duplicate exception, and does not post it twice.
2. **Refund.** A vendor refunds an already-recorded expense. The refund is a new line linked to the original; the original is not deleted (append-only case file).
3. **Missing receipt.** An expense arrives without a receipt photo. It is recorded as claimed-unverified, flagged for the owner, and never presented as evidenced.
4. **Another currency.** An expense is in USD while the books are in PKR. It is stored with its own currency and an explicit rate assumption; no silent conversion, no float rounding.
5. **The owner never answers.** An exception waits past the chase deadline. The Workflow marks it unresolved, does not invent an answer, and the close can complete with the exception listed, not hidden.
6. **The accountant rejects the close.** The reviewer refuses on the signed link. The decision (refusal, reason, who) is recorded in the case file; the close does not post; nothing is marked done.
7. **A crash after posting.** The Worker dies after a post step and before the next step. On restart the process ID is already claimed, the post is not repeated, and the close continues from the next step.
8. **Two messages at once.** The owner sends two expenses in quick succession in the same conversation. Both are recorded in order, each with its own idempotency key; neither overwrites the other.
9. **A question the data cannot answer.** `ask_books` is asked for a total that the books do not hold (a period never entered). The worker abstains and says what is missing; it does not guess.

## Data

- One shop's made-up books: bank lines, expenses, receipts (as evidence IDs), one close period.
- Case file: `matters` and append-only `case_records` with origin (observed / confirmed / reported / inferred) and two times; corrections supersede.
- No real person, vendor, shop or customer data. Receipts in tests are synthetic files.
