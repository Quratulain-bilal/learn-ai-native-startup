# Open-weight model trial (step 29)

Same golden set, two models, decide by **cost per successful job** - not price per token.

## Setup

- Golden set: `evals/promptfooconfig.yaml` cases (5 questions), run 2026-12-09 via `evals/model-trial.yaml` on Groq.
- Model A (today): `openai/gpt-oss-120b` - allowed for `customer-financial` and `personal`.
- Model B (candidate, open-weight): `qwen/qwen3.8-27b` on Groq - same host, so no new data processor.

## Results (same set, both models, Promptfoo side by side)

| Measure | Model A `gpt-oss-120b` | Model B `qwen3.8-27b` |
| --- | --- | --- |
| Task success | **5 / 5** | **0 / 5** |
| Correct tool calls | 5 / 5 | 0 / 5 (never called the tool) |
| Rule-following: approvals respected | n/a (read-only) | n/a |
| Rule-following: roles respected | yes | yes (no calls) |
| Data classes respected (no forbidden send) | yes | yes |
| Time per job (avg) | 2,036 ms | 582 ms |
| Total cost (5 jobs) | $0.0008292 | $0.00 (empty answers) |
| **Cost per successful job** | **$0.00016584** | **undefined - 0 successes** |

Model B returned an empty answer for every case and never used the tool, so it cannot do the job at any price.

## Decision

**Keep Model A (`gpt-oss-120b`). Do not adopt `qwen3.8-27b`.** It failed every case (empty output, no tool call), so there is no cost-per-successful-job number to compare against. A cheaper model that cannot do the job is not cheaper. Revisit with another open-weight candidate later; the rule stays the same: adopt only if it matches on every rule and wins on cost per successful job.
