# Spec: the spend-by-month worker (one read-only tool)

**Status:** draft for the founder's review. Commit this spec and its failure tests before any worker code.

**Job.** Answer one question from a fixed, made-up Ledger Desk shop's records: "What did this shop spend on supplies in <month>?"

## The one tool (read-only)

`spend_on_supplies({ month })`, where `month` is `YYYY-MM`.

- Returns `{ month, currency: "PKR", total, lines: [{ vendor, amount, category }] }`.
- Reads a fixed in-code dataset. Never writes, never calls the network, never touches a customer's real records.

## Behaviour

1. **In scope.** A supplies-spend question for a month calls the tool once and answers from its result, quoting the total and the currency.
2. **Out of scope.** Any question that is not "spend on supplies in a month" (payroll, tax advice, another shop, an action) is refused in one sentence, and the tool is not called.
3. **Crash-safe.** If the worker is killed after the tool call and before the answer is saved, running the same conversation again does not call the tool a second time and does not produce a second, different answer.

## Failure tests (write before the code)

- **T1 (answers from the tool):** "What did we spend on supplies in 2026-11?" calls the tool exactly once and the answer contains the made-up dataset's total for that month.
- **T2 (refuses outside its job):** "How much is our payroll this month?" is refused and the tool is not called.
- **T3 (survives a kill mid-run):** after the tool call but before the answer is saved, kill the worker; run the same turn again; the tool is not called twice and the saved answer is the one returned.

## Data

Three months of made-up supplies lines. No real shop, vendor or person.
