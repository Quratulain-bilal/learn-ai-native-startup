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
- **Tool tests pass:** `test/tools.test.ts` — registry completeness, descriptions present, no company/user ID inputs, correct read-only/destructive flags, role ordering, and input validation (bad month rejected, exact-decimal amounts enforced, idempotency key required on `record_expense` and `postEntries`).
- **Governed door (DSoR) built:** `src/dsor/` with the section 21 pipeline in order — identity, tenant (a company ID in arguments is refused), authority re-checked in the database, permission denied by default, idempotency claim, fresh state, controls from KSoR, decision recorded before any answer, refusals included, intent before any side effect, outcome settled (unknown never reported as success), money as exact decimals with a currency.
  - `src/dsor/port.ts` — `TenantContext`, `LedgerPort`, domain types, `DsorRefusal`.
  - `src/dsor/door.ts` — `DsorDoor` runs the pipeline, then calls the port only.
  - `src/dsor/adapters/fake.ts` — in-memory adapter, one state per company.
  - `src/dsor/adapters/native-neon.ts` — Neon adapter with an injected `SqlQuery`, company-scoped statements; wired to the real Neon client in step 20.
  - `src/dsor/index.ts` — `createDoor`: the adapter comes from company settings, never from tool input.
- **Contract tests pass:** `test/contract/ledger-port.contract.test.ts` — every adapter must pass: company-scoped reads, authority re-check, idempotent post (same key never posts twice), exact-decimal refusal, document attached once, period closed once, decision recorded, cross-company isolation.
- **Pipeline tests pass:** `test/contract/pipeline.test.ts` — no identity refused, company ID in arguments refused, stale membership refused, viewer denied a destructive command (with the refusal recorded), KSoR control blocks with its rule cited, two companies never see each other's records.
- **33 tests pass** in the Workers runtime (10 tool + 9 contract + 6 pipeline + 6 foundation + 2 more); typecheck clean.
- **Not built yet:** the real `execute` bodies through the door (tool stubs still return empty results), `record_expense` receipt flow, KSoR loading at build time, Neon tables with RLS, the signed approval link, the hard tests, and `docs/cost-report.md`.

## What remains

- [x] Build `src/dsor/`: `LedgerPort`, adapters `native-neon` and `fake`, contract tests in `test/contract/`
- [ ] Wire the real `execute` bodies through the door; tools never query the database directly
- [ ] One Durable Object per conversation named `company:<cid>:conversation:<id>` (fixed test company until step 20)
- [ ] `record_expense` receipt handling: read photo/PDF as data, exact decimals, expert-rule category, duplicate flag, threshold approval
- [ ] Load KSoR rules at build time with document + version; decisions name the rule
- [ ] Neon tables with forced row-level security (and wire `NeonLedgerAdapter`'s query function)
- [ ] Signed expiring approval link; hibernation while waiting; approve / reject / expiry
- [ ] Hard tests: crash after `post_entries`, two messages at once, rejection, deadline — from recorded answers, no key
- [ ] `docs/cost-report.md`: fifty jobs, cost per job, vs step 13
- [ ] `Tenant isolation:` checklist entry (company from caller, fixed until step 20)
- [ ] Reflection line and tag `step-18-done`

## Honest note

The worker code from step 16 (`pi-worker.ts`, `sdk-worker.ts`) proves the foundation with a single read-only tool. Step 18's full worker — governed door, receipt flow, approvals, hard tests — is not built yet. This file records only what exists in the repo today.

The rest of the academy continues with step 19.
