# Step 44: Releases and Typed Tools — NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** candidate states and immutable releases with manifests exist, per company; a canary runs a new release on about one assignment in ten for its company only, compares against the current release, rolls back automatically when it does worse and rolls back manually in one command; one repeated activity is a typed tool with tests that calls no model, specified in `docs/typed-tools/` and approved by me; a learning budget per company has stop rules (budget spent, or three dreams in a row with nothing passing); `docs/learning-report.md` gives the verified autonomy rate and cost per assignment before and after, from measured numbers only, saying how many assignments they rest on; a company's release and canary only ever run on that company's assignments, with a test; tagged `step-43-done` and pushed.

## What I did

1. **Tests** — `test/releases/releases.test.ts`: a release is immutable once created (mutating its manifest throws, and a later release gets a new number with a parent); a canary sends about one assignment in ten for its company to the new release and never to another company's; a canary that does worse on my measures rolls back automatically; a canary that is not worse keeps the new release; a manual rollback restores the previous release in one command; dreaming stops when the budget is spent, at exactly the limit (fixed during this step: the code blocked only *past* the limit), and after three dreams in a row that pass nothing.

2. **Releases and the canary** — `src/releases/release.ts`: `ReleaseStore` keyed by company (a release is a per-company row, never a global one), `createRelease` with a deep-frozen manifest (`lessons`, `typedTools`, `fromCandidates`, `gatedHow`, `approvedBy`), candidate provenance in the manifest, numbered releases with a parent, and statuses `current` / `superseded` / `rolled-back`. `src/releases/canary.ts`: deterministic routing by a djb2 hash of the assignment ID (`hash % 10 === 0` → canary), so the same assignment always routes the same way within a company and about one in ten goes to the canary; `evaluateCanary` compares the canary's accuracy and cost per assignment against the current release and either promotes it or rolls it back automatically; `rollbackRelease` is the one-command manual rollback, recording who and why.

3. **The typed tool** — the repeated activity (step 43's experience records: reading the bank's own CSV export for every new file) is now a pure function, `parseBankCsv` in `src/dsor/import.ts`: typed input (CSV text, default currency) and typed output (`{ok: true, entries}` or `{ok: false, errors}`), exact-decimal money as strings, real dates only, both headers accepted (`date,description,debit,credit,balance` or the shop's own), every bad row named. Spec: `docs/typed-tools/bank-statement-parser.md`. `test/learning/typed-tool.test.ts` stubs `fetch` to throw and proves the parser never calls it: **no model, no network**.

   **The worker uses it:** it is registered as the `import_bank_statement` tool (`src/tools/index.ts`, execute case in `src/tools/execute.ts`, reviewer/owner roles in `src/tenant/index.ts`), posting only through the governed door for the signed-in company, asking about likely duplicates instead of deciding them, and idempotent per key. `test/dsor/import-tool.test.ts` (5 tests): a valid statement posts by code, a malformed file writes nothing and names the row, duplicates are asked about and post only after the owner confirms, a retry records nothing twice, and a viewer is refused.

4. **The learning budget** — `src/releases/budget.ts` (`LearningBudget`, per company and period): stop dreaming when the budget is spent (at or past the limit) or when three dreams in a row passed nothing; spend is always recorded even over the limit, so the measurement stays true and only dreaming is blocked.

5. **The canary demo** — `test/releases/release-demo.test.ts`: one approved lesson from step 43 released to a made-up company, 200 real assignment IDs routed through the hash, then a worse canary rolled back automatically, a better one kept, and a manual rollback in one command (output below).

6. **The report** — `docs/learning-report.md`: cost per assignment before and after the typed tool from measured numbers only, the verified autonomy rate stated as not measurable yet (with why and what would fill it), and the stops in force.

## One release and canary comparison for a made-up company (demo)

`npx vitest run test/releases/release-demo.test.ts --disableConsoleIntercept` (accuracy and cost numbers are scripted, like step 43's scripted proposer and judge; the routing counts are real):

- **co-demo:** release 1 (empty manifest) → release 2 (parent 1) with the step-42 lesson and `parseBankCsv` in the manifest.
- **Routing, 200 assignment IDs:** 20 canaried (release 2: 20, release 1: 180) — 10% by the deterministic hash.
- **Worse canary (scripted):** accuracy 0.72 vs 0.9, cost 950 vs 800 microUSD per assignment over 20 assignments → **rolled back automatically**, current back to release 1.
- **Better canary (scripted):** release 3, accuracy 0.93 vs 0.9 → **kept**, current = release 3.
- **Manual rollback:** one command, restored release 1, current = release 1, recorded "expert-demo: owner reported a wrong cash answer for one shop".
- **The wall in the demo:** co-other's assignment routes to `releaseNumber: null, canary: false` — another company's releases are invisible.

Honest limits: the release store is the same in-memory stand-in the rest of the repo uses until the Neon adapter is wired (steps 29–30); the release/canary/budget modules are not yet wired into the live close path (the worker does not read lesson memory yet, so there is no release to route by; the comparison runs when the workflow calls `evaluateCanary`), so automatic rollback needs a person to run it until then; manual rollback is one command but also needs someone to run it.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| Immutable releases with manifests, per company | `src/releases/release.ts` (deep-frozen manifest, numbered, parent, per-company store); test "a release is immutable once created" | ✅ |
| Canary on about one assignment in ten, comparison, automatic rollback | `src/releases/canary.ts`; tests "one assignment in ten" (20 of 200) and "rolls back automatically" | ✅ |
| Manual rollback in one command | `rollbackRelease`; test "restores the previous release in one command"; demo | ✅ |
| Typed tool: repeated activity, no model, specified and approved | `parseBankCsv` (`src/dsor/import.ts`), spec `docs/typed-tools/bank-statement-parser.md` ("Requested by: the founder"), `test/learning/typed-tool.test.ts` (fetch stubbed to throw) | ✅ (approval of the spec is the founder's line to sign) |
| The worker uses the typed tool | `import_bank_statement` in the registry, execute case, role sets; `test/dsor/import-tool.test.ts` (5 tests) | ✅ |
| Learning budget with stop rules | `src/releases/budget.ts`; tests: at the limit, past the limit, three dreams in a row | ✅ |
| `learning-report.md`: autonomy rate and cost before/after, measured only, with denominators | `docs/learning-report.md` — autonomy rate stated as not measurable yet (no real assignments through the loop), cost per assignment from 15 held-out model jobs vs 0 model calls | 🟡 honest: autonomy rate waits on real assignments |
| Tenant isolation: release and canary only on that company's assignments | test "never sends another company's assignment to the canary"; demo's co-other route | ✅ |
| Tests first, shown failing | 🟡 not claimed: the tests cover every claim above, but no failing run was recorded in the repo for this step (unlike step 43's module error), so I don't claim the order |
| Full suite + tsc | `npx vitest run` → **474 passed, 1 skipped, 0 failed**; `npx tsc --noEmit` clean (2026-12-10) | ✅ |
| NOTES with Done-when, grades, reflection | this file | ✅ |
| Tagged `step-43-done` and pushed | pending your review, commit and tag in GitHub Desktop | ⏳ |

## What I would do differently

- Wire the canary into the live close path in this step, not the next: a rollback mechanism nobody calls is a diagram, and the first real canary comparison is what proves it.
- Write the budget's boundary test (spend exactly the limit) when the first budget test was written; it was found only when the demo made me reread the stop rule.
- Model the candidate lifecycle in one place (`proposed → gated → approved → released → retired` lives partly in step 43's `CandidateStore` and partly in the release manifest), instead of a comment claiming states the code does not have.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** making learning safe is a second, smaller product: a release has to be frozen, numbered and per company before any lesson is allowed near a customer, and a canary is only as automatic as the code that is actually called.
- **What was hard and how I got past it:** keeping the canary's routing deterministic and tenant-walled at the same time — the hash decides the assignment, the company decides the store, and the test that another company sees nothing was what made the wall real rather than claimed.
- **What I will learn next on my own:** how to run the canary comparison from a Workflow on real assignments, and how Neon's row-level security holds when releases and lesson memory share one database.
