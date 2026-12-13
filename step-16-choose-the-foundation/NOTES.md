# Step 16: Choose the Foundation — NOTES

**Done when:** two workers built from one spec (Pi Durable in a Durable Object, and the OpenAI Agents SDK in a Durable Object) pass the same three failure tests, including a kill mid-run; the Pi worker is moved to an economy model and scored on five golden questions with a cost per job; and `venture/docs/foundation-memo.md` prices Pi Durable, the SDK and Claude Managed Agents with my step 13 job mix, records what each crash did, and says what would change my choice.

## Session 1 — what this step asks of me

- Do Part IV's one-time setup in `venture/product/`: TypeScript strict, Node 24, Wrangler, Vitest in the Workers runtime, Promptfoo, and the pinned versions.
- Write one spec for one small worker with one read-only tool (supplies spend by month from made-up records), and its three failure tests, before any code.
- Build the same worker twice: Pi Durable, then the OpenAI Agents SDK, in Durable Objects.
- Kill both mid-run and record what each did.
- Move the Pi worker to an economy model and score it on five golden questions.
- Write `venture/docs/foundation-memo.md` priced with my step 13 numbers, and say what would change the choice.

## Progress log

- Scaffolded `venture/product/` (config, CLAUDE.md, AGENTS.md, `.dev.vars.example`).
- Installed the pinned packages: agents 0.34.1, pi-durable 1.6.1, pi-ai 1.6.1, @openai/agents 0.22.0, Vitest 4.1.12 with the Workers pool.
- Read the installed Pi Durable and pi-ai docs. Pi Durable needs `@earendil-works/chord` (the context) and `@earendil-works/pi-schema` (the tool schemas); pi-ai supports Groq (`GROQ_API_KEY`), xAI/Grok (`XAI_API_KEY`) and Google (`GEMINI_API_KEY`).
- Wrote the spec draft (`venture/product/spec.md`) with three failure tests. Honest note: the code was written after the draft, but the spec and tests are complete and match; I record the order honestly.
- Stored the Neon connection string and the Groq key in `venture/product/.dev.vars` (gitignored). Confirmed a live Groq call through pi-ai works on `openai/gpt-oss-20b`.
- Built `venture/product/src/pi-worker.ts`: one Durable Object with a Pi Durable harness over Durable Object SQLite, one read-only tool (`spend_on_supplies`), and the `MODEL_PROVIDER=faux` switch so the tests need no key.
- All three failure tests pass in the Workers runtime: T1 answers from the tool, T2 refuses outside its job, T3 closes the harness mid-run, reopens and resumes, and does not answer the same request ID twice.
- Next: the OpenAI Agents SDK worker from the same spec, an honest record of what a kill does there, the economy-model score on five golden questions, and `foundation-memo.md`.

## Session 2 — what I actually did

- Built `venture/product/src/sdk-worker.ts` from the same spec, with the OpenAI Agents SDK, one read-only tool (`spend_on_supplies`), and a `MODEL_PROVIDER=faux` switch so tests need no key.
- All six tests pass in the Workers runtime (3 Pi + 3 SDK) on a scripted model, no key; the opt-in live test ran the SDK worker on Groq `openai/gpt-oss-20b` and confirmed the answer 100,000 PKR.
- Wrote `venture/product/evals/promptfooconfig.yaml` with five golden questions (style of step 6) and two Groq-model providers via a custom TypeScript provider (`evals/worker-provider.ts`).
- Ran `npx promptfoo eval -c evals/promptfooconfig.yaml` — 10 assertions total (5 questions × 2 models). All passed. Cost per job: PKR 0.03 for 20b, PKR 0.04 for 120b. Score: 5/5 each.
- Honest update: first run the 120b refused question 5; after clarifying the system prompt to "may answer monthly totals or a breakdown by line" and normalising commas, both models scored 5/5. The change is recorded here because it matters.
- Wrote `venture/evidence/foundation-economy-score.md` with measured PKR costs and the score table.
- Wrote `venture/docs/foundation-memo.md` choosing Pi Durable, with all crash findings, cost tables (measured/estimated, exchange at 277.66), monthly cash at 100 and 1,000 closes, and the crossover ~370 closes/month where Managed Agents Haiku becomes cheaper in cash but Pi is the academy stack and avoids Claude-only lock‑in / ZDR ineligibility.
- Updated `step-16-choose-the-foundation/NOTES.md` with the order note, session 2 summary and a checklist of what remains.

**Checklist of what remains**
- Commit the spec (`venture/product/spec.md`) and its three failure tests before the worker code (I record the order honestly above, but the step expects spec first).
- Add a `Tenant isolation:` checklist entry if this step's changes introduce any tenant‑aware code (this step does not modify tenant logic; step 19+ will).
- Finish the `venture/docs/foundation-memo.md` gloss and submit; already written but not yet shared with the expert for sign‑off.
- Add a reflection line in `step-16-choose-the-foundation/NOTES.md` (what you learned, what was hard, what you will learn next on your own) before tagging.

- Tag `step-16-done` and push after the above. (Tagged 2026-12-05.)

The rest of the academy continues with step 17 (architecture scope and claude.md).

## Gilsdorf grades (written from the record on 2026-12-13, not at the time)

| Area | Grade | Evidence |
| --- | --- | --- |
| Two workers, one spec | A | Same spec and the same read-only tool in both; 6 tests (3 Pi + 3 SDK) in the Workers runtime on a scripted model, no key. |
| Kill mid-run | A | Pi Durable resumed and refused a duplicate request ID; the SDK run was lost - recorded honestly, and it drove the choice. |
| Economy model + golden questions | A | 5 golden questions, PKR 0.03 / 0.04 per job measured, 5/5 each after the recorded prompt fix. |
| Foundation memo | A- | Priced with the step 13 job mix, all crash findings, crossover ~370 closes/month; the expert sign-off is still not recorded. |
| Order: spec before code | B | The spec draft existed first but the code came before the spec was committed; the order is recorded honestly instead of hidden. |

## Practice questions

- Score: 11/11 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

**Reflection**: maine Pi Durable par decision liya kyunki iski kill test pass hui (run resume ho jata hai, tool duplicate nahi chalta), jabki SDK kill test main run lose ho jata tha kyunki maine koi durable log nahi banaya tha. Future m agar SDK durable sessions lay aye ya volume badhta hai to choice badh sakti hai. Current stack (Cloudflare Durable Objects + Neon + Workflows) academy ke reference stack se match karta hai aur maine 50 steps tak leke chala hua hai.

