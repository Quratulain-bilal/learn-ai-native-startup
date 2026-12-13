# Step 43: The Worker That Learns — NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** an experience row is written for every finished assignment; memory lives in Neon with pgvector with provenance and scope, outside any model provider; dreaming runs as a Workflow and writes only candidates (a test proves memory is byte-for-byte unchanged by a dream); `learning-rules.md` was written before the first dream with the pass bar fixed in advance; the gate uses held-out cases only, code checks first, and a judge model different from the proposer; a lesson learned from one customer never reaches another's memory or search results, with a test; one dream and one gate run per made-up company are recorded below; tagged `step-42-done` and pushed.

## What I did

1. **Rules first** — `venture/product/docs/learning-rules.md`, dated **2026-12-10, before any candidate existed**: what counts as evidence (≥3 independent finished assignments with a person's action), sources that may never be a lesson alone (customer documents, supplier text, one run, another company's work), the two scopes (`company`, `shared` only after explicit approval), the expert-only approval path, and the pass bar (code checks first, then a judge different from the proposer, average ≥ 0.80 with no held-out case below 0.60). Mirrored as constants in `src/learning/rules.ts`.

2. **Experience** — `src/learning/experience.ts`: one row per finished assignment (inputs, worker output, what a person accepted or corrected, cost, correlation ID, case ID), idempotent per company+assignment so a replay never doubles it. Wired into the real finish path: the `deliver-reports` step of `MonthlyClose` writes one experience row, best-effort, never breaking the close. Neon shape in `migrations/0042_experience_memory.sql` under forced RLS.

3. **Memory** — `src/learning/memory.ts`: lessons with text, embedding, scope, provenance (experience IDs), version, status, approver and approval time. `approve` and `share` are the only writes and both record who approved; `search` filters by company (or shared-after-approval) **before** similarity scoring. `snapshot()` returns stable JSON so a test can prove a dream changed nothing. pgvector + RLS in the same migration: company rows readable by their company only, `shared` rows readable by all, writes only ever for the signed-in company.

4. **Dreaming** — `src/learning/dream.ts` (`runDream`) reads one company's experience, takes proposals from an injected proposer, and **writes candidates only**: `src/learning/candidates.ts`. Memory is typed read-only in the dream's dependencies (`{ snapshot(): string }`), so the dream cannot call approve even by mistake. Rejections before any gate: evidence from another company or unknown, fewer than 3 independent assignments, customer-document text alone, empty or over-long text.

5. **The gate** — `src/learning/gate.ts` (`runGate`): six code checks first (text ≤ 500 chars, evidence exists in this company, ≥3 independent assignments, **held-out cases only** — no evidence case may be in the gate's own set — at least one `assignment-run` row, provenance non-empty); only if all pass does the judge run, and the gate **throws** if judge model = proposer model. Pass bar imported from `rules.ts`, which mirrors `learning-rules.md`. Result recorded on the candidate; the gate never writes memory.

6. **The Workflow** — `src/workflows/dream.ts` (`Dream extends WorkflowEntrypoint`): step 1 proposes with Groq (`DREAM_MODEL`, default `openai/gpt-oss-20b` — the cheapest model already passing this repo's evals), step 2 gates each pending candidate with a different judge (`DREAM_JUDGE_MODEL`, default `openai/gpt-oss-120b`) against held-out cases from `DREAM_HELD_OUT`; if no held-out cases are configured it waits honestly instead of guessing. Cron `0 9 * * 1` (Monday 09:00) in `scheduled()` starts one Dream per company from `CLOSE_COMPANIES`; `DREAM` binding added to `wrangler.jsonc` and `wrangler.staging.jsonc`; `Dream` exported from `src/index.ts`.

7. **Promptfoo form of the same gate** — `evals/gate/promptfooconfig.gate.yaml` + `evals/gate/held-out.jsonl`: a JavaScript assert runs the code checks first (including the held-out overlap rule), then an `llm-rubric` judge on `openai/gpt-oss-120b` (≠ proposer) with the per-case floor 0.6; the YAML states that the average ≥ 0.8 is enforced by `runGate` and the tests, and that the bar must not change after seeing a candidate.

8. **KSoR draft** — `venture/ksor/drafts/close-exception-followup.md`: a recurring way of working proposed as **DRAFT**, explicitly not admitted (`ksor build` has not run, the worker does not read it), with evidence slots marked "fill with the real matter IDs; never invent one". The worker never approves its own procedure.

9. **Tests first** — `test/learning/learning.test.ts` (11 tests) written and shown failing (`Cannot find module '../../src/learning/experience'`) before the implementation existed: one experience row per assignment (retry included); company A's search never returns company B's identical lesson; a company lesson is invisible until explicitly shared; a dream leaves memory **byte-for-byte** unchanged and writes only candidates; document-only evidence rejected; <3 independent assignments rejected; foreign evidence rejected; the gate refuses judge = proposer; held-out overlap fails code checks with the judge never called; a good candidate passes; a single low case fails the bar.

## One dream and one gate per made-up company (demo)

Two made-up companies, a month of made-up experience each (8 experience rows each), scripted proposer and judge (recorded answers — no key in any test). Full output from `npx vitest run test/learning/dream-demo.test.ts --disableConsoleIntercept`:

- **co-alpha:** 1 candidate proposed — "When the owner answers personal for fuel, categorise the expense as personal drawings, never as a business cost." (evidence: `exp-co-alpha-co-alpha-asg-1..4`); 1 rejected — "Supplier invoices always arrive split in two", reason `evidence from another company or unknown`. Gate: all 6 code checks ok, judge scores `[0.95, 0.9, 0.9]` → **passed**. Memory unchanged by the dream: `true`.
- **co-beta:** 2 candidates — the split-invoice lesson (evidence `asg-1..4`), gate judge `[0.95, 0.9, 0.9]` → **passed**; and the weak "Never give a discount on any sale" (evidence `asg-5..7`), judge `[0.9, 0.2, 0.9]` → **failed** ("a held-out case scored 0.20 below 0.6"). Memory unchanged: `true`.
- **Walls in the demo:** alpha's approved lesson returns nothing for co-beta until shared; after the explicit share beta sees exactly it; beta's own unshared lesson never appears in alpha's search.

Honest limits: the proposer and judge in the demo are scripted; the production Workflow's Groq calls need `GROQ_API_KEY` and a deploy (your approval) before the first real dream runs. The Neon tables exist as migration `0042_experience_memory.sql`, applied on deploy; until then the code uses the same module-level memory stand-in the rest of the repo uses, and says so.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| Experience recorded for every finished assignment | `test/learning/learning.test.ts` "exactly one experience row" (retry included); `MonthlyClose` deliver step writes one row | ✅ |
| Memory in Neon with pgvector, provenance and scope, outside any model provider | `migrations/0042_experience_memory.sql` (vector(1024), RLS, shared scope) + `src/learning/memory.ts`; module stand-in until the migration is applied | 🟡 code + migration ready; applying waits on deploy |
| Dreaming runs as a Workflow and writes only candidates; test proves memory unchanged | `src/workflows/dream.ts`, cron `0 9 * * 1`, bindings in both wrangler files; byte-for-byte snapshot test (×3) | ✅ (first real run needs a deploy + key) |
| `learning-rules.md` committed before the first dream; gate held-out only, code first, judge ≠ proposer | `docs/learning-rules.md` dated 2026-12-10; `gate.ts` (throws on judge = proposer); held-out overlap test; `evals/gate/` | ✅ |
| Tenant isolation: a lesson from one customer never reaches another | identical-query wall test, share-gated test, demo walls, foreign-evidence rejection in the dream | ✅ |
| One dream + gate per made-up company, results in NOTES | demo section above | ✅ |
| Tests first, shown failing | `Cannot find module '../../src/learning/experience'` before the build | ✅ |
| Full suite + tsc | `npx vitest run` → **457 passed, 1 skipped, 0 failed**; `npx tsc --noEmit` clean (2026-12-10) | ✅ |
| NOTES with Done-when, grades, reflection | this file | ✅ |
| Tagged `step-42-done` and pushed | pending your commit/tag in GitHub Desktop | ⏳ |

## What I would do differently

- Build the two-company demo **as part of writing the tests**, not after: it caught the mistake that mattered (I had given each company its own memory store, which made the tenant wall untestable — production is one table with RLS, so the test must be one store too).
- Put the pass bar's constants and the YAML's thresholds in one generated place, so `learning-rules.md`, `rules.ts` and `promptfooconfig.gate.yaml` cannot drift apart silently.


## Practice questions

- Score: 9/10 - answered on my own, without AI (13 Dec 2026).
- Miss: Q8 - Domain 4, Building Universal AI Applications (4.13 Improving the Worker Safely); re-read "Key concepts".

## Reflection

- **What I learned:** the whole step is one design decision — the dream may propose but never trust, and the only path from "noticed" to "used by every job" runs through code checks, a judge that did not write the lesson, and a person's approval; everything else (experience rows, snapshots, held-out splits) is just that decision made testable.
- **What was hard and how I got past it:** making "memory unchanged byte-for-byte" and "the dream cannot write memory even by mistake" real rather than claimed — typing the dream's memory dependency as read-only and comparing stable JSON snapshots turned a policy into something a test fails on; the demo's two-store bug was fixed by modelling production's single table.
- **What I will learn next on my own:** how to run the Promptfoo gate against the real Groq judge with the key CI already has, and how Neon's `lesson_memory` RLS policy behaves the moment two companies share one table with `scope = 'shared'` rows.
