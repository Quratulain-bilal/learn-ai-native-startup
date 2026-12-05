# Step 18: Build the Durable Worker — NOTES

**Done when:** the worker runs on Pi Durable with one Durable Object per conversation; its tools come from the shared registry in `src/tools/`; every side effect is replay-safe with `api.memo()`; an approval waits for the named reviewer on a signed link with nothing running while it waits; the hard tests pass (crash after a side effect, two messages at once, a rejection, a deadline); and `docs/cost-report.md` prices fifty jobs against the step 13 model.

## Session 1 — what this step asks of me

- Build the worker on Pi Durable from `spec.md`, with tools in a registry under `src/tools/` (one definition, two callers for step 21)
- One Durable Object per conversation, named `company:<companyId>:conversation:<conversationId>`
- The governed door (DSoR) in `src/dsor/`: port + `native-neon` and `fake` adapters + contract tests
- `record_expense` with receipt as data, exact decimals, duplicate flag, approval threshold
- KSoR rules loaded from what `ksor build` admitted, cited by document and version
- Neon record (assignments, steps, approvals, outcomes) with forced row-level security
- Signed, expiring approval link with approve / reject / expiry; hibernation while waiting
- Hard tests from recorded model answers: crash after `post_entries`, two messages at once, rejection, deadline
- `docs/cost-report.md`: fifty jobs on the dev branch, cost per job, compared with step 13

## Session 1 — what I actually did (honest)

- **Shared tool layer built:** `venture/product/src/tools/index.ts` defines all six tools from the slice spec — `list_transactions`, `suggest_category`, `ask_books`, `record_expense`, `request_approval`, `post_entries` — each with a model-facing description, a tight Zod schema, an output summary, the role it needs, and read-only / destructive annotations. No tool takes a company or user ID. `rolesAtLeast` implements the role contract.
- **Tool tests pass:** `test/tools.test.ts` — registry completeness, descriptions present, no company/user ID inputs, correct read-only/destructive flags, role ordering, and input validation (bad month rejected, exact-decimal amounts enforced, idempotency key required on `record_expense` and `post_entries`). 16 tests pass in the Workers runtime (10 new + 6 from step 16); typecheck clean.
- **Not built yet:** the DSoR port and adapters (`src/dsor/`), the real `execute` bodies (stubs return empty results), `record_expense` receipt flow, KSoR loading, Neon tables with RLS, the signed approval link, the hard tests, and `docs/cost-report.md`.

## What remains

- [ ] Build `src/dsor/`: `LedgerPort` (list accounts, list transactions, post entries with idempotency key, attach a document, close a period), adapters `native-neon` and `fake`, contract tests in `test/contract/`
- [ ] Wire the real `execute` bodies through the door; tools never query the database directly
- [ ] One Durable Object per conversation named `company:<cid>:conversation:<id>` (fixed test company until step 20)
- [ ] `record_expense` receipt handling: read photo/PDF as data, exact decimals, expert-rule category, duplicate flag, threshold approval
- [ ] Load KSoR rules at build time with document + version; decisions name the rule
- [ ] Neon tables with forced row-level security
- [ ] Signed expiring approval link; hibernation while waiting; approve / reject / expiry
- [ ] Hard tests: crash after `post_entries`, two messages at once, rejection, deadline — from recorded answers, no key
- [ ] `docs/cost-report.md`: fifty jobs, cost per job, vs step 13
- [ ] `Tenant isolation:` checklist entry (company from caller, fixed until step 20)
- [ ] Reflection line and tag `step-18-done`

## Honest note

The worker code from step 16 (`pi-worker.ts`, `sdk-worker.ts`) proves the foundation with a single read-only tool. Step 18's full worker — governed door, receipt flow, approvals, hard tests — is not built yet. This file records only what exists in the repo today.

The rest of the academy continues with step 19.
