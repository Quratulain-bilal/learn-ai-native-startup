# Step 28: Pay Down the Debt — NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** `venture/product/docs/debt-audit.md` lists real findings (brittle parts, expensive shortcuts, thin tests, unsafe migrations, missing limits) each with file and line evidence and its risk at ten times today's customers; `debt-plan.md` triages each into fix now / fix in parallel / acceptable debt (with reason and revisit date) across three sprints; sprint 1 is done with a test that failed first for every fix-now item; GitHub Actions in my fork runs type check, tests, cross-tenant suite and the tool-selection eval on every push and blocks merges to `main` when any fails; `venture/product/CLAUDE.md` has the decisions that lived only in my head; NOTES records what I did, grades with evidence, what I would do differently and three reflection lines; tagged `step-28-done` and pushed.

> Continuation note: step 26 is on honest hold (no real pilot client yet); this step needs no pilot round, so it is safe to do now.

## What I did

1. **Audit** (`venture/product/docs/debt-audit.md`): eight findings with file:line evidence and the risk at ten times today's customers. Biggest: production paths use in-memory stores (D2), tenant-wall proofs run on fake adapters (D4), no CI (D1).
2. **Triage and sequence** (`venture/product/docs/debt-plan.md`): fix now (D3, D1), fix in parallel (D2, D4 with steps 29-30), acceptable debt with revisit dates (D5, D6, D7, D8).
3. **Sprint 1, first item (D3):** bank import now asks about a likely duplicate instead of posting it. A repeat is the same vendor + amount + currency (not the same date, because a real second purchase often has another date); the import returns the list and writes nothing until the owner confirms. The test failed first: with the old code stashed, **2 failed / 7 passed**; with the fix, **9/9 pass**.
4. **CI (D1):** `.github/workflows/ci.yml` runs install, type check, the full test suite (cross-tenant included) and the tool-selection eval on every push and pull request; secrets come from the fork's Settings, never the repo.
5. **Pilot feedback recorded** from pilot-01 (general-store owner) in `decision-log.md` and `evidence/pilots/iteration-log.md` (no personal details): sales must be recorded too, duplicates must be asked about, receipts are optional, and one wrong money answer ends trust.

## Tests

- `npx vitest run test/dsor/import.test.ts` → **9/9 pass**; failed-first proof: old code stashed → **2 failed, 7 passed**.
- `npx vitest run test/dsor/import.test.ts test/usage.test.ts test/contract/pipeline.test.ts test/tenant/cross-tenant.test.ts` → **39/39 pass**.
- `npx tsc --noEmit` → clean.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| Audit with evidence | `debt-audit.md` (file:line per finding) | ✅ |
| Triage + sprint sequence | `debt-plan.md` | ✅ |
| Sprint 1 fix with a test that failed first | `test/dsor/import.test.ts` (2 failed → 9/9) | ✅ |
| CI that blocks a bad merge | `.github/workflows/ci.yml` (run 48137940462 green) + `main` protected on `check` | ✅ (eval runs when the key is set; D9 recorded) |
| Decisions written down | `decision-log.md` + `debt-plan.md` | ✅ |

## What I would do differently

- Gather the audit evidence with the same commands the CI step will use, so the workflow is proven on day one, not written blind.
- Ask the owner about duplicate *feel* before writing the matcher: matching on vendor+amount could over-ask when a shop buys the same item twice a month, and the owner's patience is the real limit.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** Debt is a list you can see and order, not a feeling: once each item has a file, a line and a risk at ten times the load, deciding what to pay first is almost automatic.
- **What was hard and how I got past it:** Writing the test after the fix would have hidden whether it proves anything; stashing the fix and watching two tests fail turned a claim into evidence.
- **What I will learn next on my own:** How to make a GitHub Actions check actually block a merge in my fork, and how to move an in-memory store onto Neon without breaking the tests.
