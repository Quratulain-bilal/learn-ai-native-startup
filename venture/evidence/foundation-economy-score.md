# Evidence: the economy model on five golden questions (step 16)

Date: 2026-12-05. Made-up Ledger Desk supplier data only; no customer data and no real person's details.

Models: Groq `openai/gpt-oss-20b` and `openai/gpt-oss-120b`, run through the same one-tool worker loop (system prompt, `spend_on_supplies`, then the answer; usually two model calls per question).

## What ran

- `npm test` in `venture/product/`: three Pi Durable tests and three OpenAI Agents SDK tests on a scripted model, no key. Six pass; the opt-in live test is skipped.
- A live check of the SDK worker on Groq `openai/gpt-oss-20b`: it called the tool and answered 100,000 PKR.
- `npx promptfoo eval -c evals/promptfooconfig.yaml`: five golden questions × two models, code assertions only (regex on the number, `icontains` on the line name).

## Score and cost (Promptfoo: 10 of 10 passed)

| Model | Passed | Cost, 5 jobs (USD) | Cost per job (USD) | Cost per job (PKR) |
| --- | --- | --- | --- | --- |
| `openai/gpt-oss-20b` | 5/5 | 0.000494175 | 0.000098835 | 0.03 |
| `openai/gpt-oss-120b` | 5/5 | 0.00071715 | 0.00014343 | 0.04 |

Cost is measured: Promptfoo's reported cost and token usage for this run. PKR is estimated at 277.66 per USD (step 10, assumption A8, 12 August 2026; re-check before sharing).

## The five golden questions (made-up data)

1. November 2026 total → 100,000 PKR
2. October 2026 total → 50,000 PKR
3. September 2026 total → 50,000 PKR
4. Largest November line → fabric, 55,000 PKR
5. October fabric spend → 41,000 PKR

## Notes for the founder and the expert

- First run: the 120b refused question 5 ("only monthly totals"), and my first scorer missed comma-formatted numbers. I clarified the system instruction ("you may answer monthly totals or a breakdown by supply line") and normalised commas. Both models then scored 5/5. The change is recorded here because it matters: the score depends on the instruction.
- The 120b cost about 1.45× the 20b per job and added nothing on these five cases.
- Limits: five easy cases, one read-only tool, a free-tier model key. This is not proof for a real month-end close. It is enough to pick the economy model for now, and the golden set grows in steps 24 and 25.
