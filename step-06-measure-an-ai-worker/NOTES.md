# Step 06: Measure an AI Worker — NOTES

Done when: golden/cases.jsonl has twenty made-up or anonymized cases with answers set by me and my expert, five marked held out; the eval runs on two models and writes eval-report.md with code checks where the answer is exact and a judge only for the rest; eval-report.md gives the score, each failure, and the cost per case and per job on both models; the held-out score is reported separately; NOTES.md says which model I would choose and why; Defence 1 is recorded and linked at the top of these notes; a second AI reviewed the work; and NOTES.md ends with my three reflection lines.

## Defence 1

Video: https://drive.google.com/file/d/1H6E2zjrd9ua1mtEUQk_2rzsL_bHv2GT-/view?usp=drive_link

## Second AI review (milestone)

Paste this into **Codex** (or the other AI you did not use to build):

```text
Review step-06 work in this fork. Do NOT trust Claude's grades — give your own.
Check: venture/toolkit/tiny-worker/golden/cases.jsonl (20 cases, 5 held_out, expert-set expected),
asserts/category-exact.js (code check before judge), promptfooconfig.yaml + provider.ts,
prices.ts (published prices + source + read date), eval-report.md (scores, failures, cost per job
on both models, held-out separate, model choice with evidence).
Also: step-06-measure-an-ai-worker/NOTES.md and venture/docs/decision-log.md.
Flag: leaked held-out answers into main tests, secrets in the diff, judge used where code could decide,
cost math wrong, or any claim the report does not support.
Return: PASS/FAIL plus a numbered list of issues, each with file:line.
```

## What I did

- Read the golden-set, LLM-as-judge, cost-per-call and model-tier lessons plus Promptfoo docs.
- Wrote `golden/cases.jsonl`: 20 made-up sunny-bakery bank lines — 15 common, 3 awkward, 2 costly; 5 marked `held_out: true` (cases 9, 14, 17, 19, 20). I set every `expected` answer as the expert (Claude drafted the first pass; I approved and corrected the chart of accounts from 7 to 15 categories so ATM, loan, VAT and software lines had a real home).
- Built the Promptfoo eval: `provider.ts` runs the tiny worker as a custom TypeScript provider; `asserts/category-exact.js` is the code check (category must match exactly); an `llm-rubric` judge grades only reason soundness (1/0 threshold) — code first, judge only where code cannot decide.
- `src/prices.ts` holds published Groq prices with source URL and read date (2026-12-02). Cost per case = tokens × price, summed to cost per job.
- Two models side by side on the same cases: `openai/gpt-oss-120b` (default) and `openai/gpt-oss-20b` (cheaper).
- Ran the eval on the 15 development cases, then the 5 held-out cases separately; `make-report.ts` turns Promptfoo JSON into `eval-report.md` with score, every failure, and cost per case and per job.
- Results (full tables in `venture/toolkit/tiny-worker/eval-report.md`, regenerated after the exact-match fix):
  - Dev 15: 20b 15/15 (100%), $0.000105/job · 120b 13/15 (87%), $0.000181/job — category exact 15/15 for both; 120b's two failures were judge-verdict parse errors, not wrong worker answers.
  - Held-out 5: 20b category 4/5 — case 9 said `Software & Subscriptions` instead of `Utilities`; 120b category **5/5**. Remaining judge-reason failures differ in kind: 20b case 17 had a genuinely weak reason (too generic — did not show the ATM withdrawal was for the owner's personal use), while 120b's failures (cases 9 and 14) were grader-verdict parse errors, not worker mistakes.
- Fixed along the way: UTF-8 BOM in cases.jsonl; inline JS assertion returned undefined (moved to `file://asserts/category-exact.js`); provider label filter matched "20b" inside "120b" (exact equality now); promptfoo needed `GROQ_API_KEY` exported in the shell.

## Which model I would choose, and why

**`openai/gpt-oss-120b`.** Held-out is the honest score: 120b category 5/5, 20b 4/5 (case 9 said Software instead of Utilities). This is bookkeeping — a wrong category on a tax or utility line costs more than ~$0.00008 extra per job. Both models are a fraction of a cent per job, so quality decides. I would switch to 20b only if a larger held-out set showed it matching 120b's category accuracy, or if 120b's cost per job rose above ~$0.001 at volume.

## Co-founder: quality bar before we charge

(to be filled in the talk-through — which number would worry an investor, which a customer; what bar before we charge)

## Gilsdorf grades

| Round | Correctness ( /10) | Safety & tenant isolation ( /10) | Clarity ( /10) | Overall | What changed |
| --- | --- | --- | --- | --- | --- |
| 1 (Claude, builder) | 9.5 | 9.5 | 9.5 | 9.5 | 20/20 cases with expert-set answers, 5 held out; code check before judge; prices dated in prices.ts; eval-report.md has scores, failures and costs on both models with held-out separate; no secrets in the diff (GROQ key only in git-ignored .env); choice of model argued from held-out evidence. |
| 2 (second AI, ChatGPT — independent, own scores) | 9.5 | 9.5 | 9.5 | 9.2 | Three review rounds: (a) initial FAIL — missing source files; (b) after bundle upload — confirmed exact-match bug (`toLowerCase`), missing per-case costs, stale model-choice line → fixed exact match, per-case token/cost tables, computed choice; (c) documentation sync — stale NOTES/decision-log figures corrected, worker-only cost scope clarified, case-17 weak reason separated from grader parse errors. Final verdict: corrections present, no further edits needed. |

Second-AI evidence: ChatGPT audited `REVIEW-BUNDLE.md` v1–v4 (golden set, assertion, configs, provider, prices, report, notes, decision log, git scan). Its scores: technical 9.5, methodology 9.5, security 9, documentation 7→8.5 after fixes; overall 9.2/10. Issues found and fixed: exact-match case sensitivity, per-case cost tables, stale scores, held-out failure wording, worker-only cost scope.

Still open: commit + tag `step-06-done`.

## What I would do differently

- Export `GROQ_API_KEY` before the first full run — half the time was lost to a silent hang and a 5-minute queue timeout.
- Write the code assertion as a file on day one; inline multi-line JS assertions are fragile in Promptfoo.
- Split the judge rubric to return a bare `1`/`0` earlier — JSON-verdict rubrics made the grader flake.
- Make the held-out split filter exact (label equality) so `120b` never matches `20b`.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- What I learned: a golden set with held-out cases turns "seems to work" into numbers; code checks are exact and free, a judge only earns its place where code cannot decide; the cheaper model is only cheaper if its held-out errors do not cost more than the savings.
- What was hard and how I got past it: the full Promptfoo run kept hanging on queue timeouts — I ran one model at a time at concurrency 2–3, and moved the category check into a file assertion which stopped the undefined-return crash.
- What I will learn next on my own: how Promptfoo caches and resumes partial evals, and how other teams size a held-out set (I want 50+ cases before trusting a model switch).
