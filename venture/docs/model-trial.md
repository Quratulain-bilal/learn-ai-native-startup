# Open-weight model trial (step 29)

Same golden set, two models, decide by **cost per successful job** - not price per token.

## Setup

- Golden set: the tool-selection cases (`evals/tool-selection.jsonl`) and the categorisation cases, held-out included.
- Model A (today): `groq/openai/gpt-oss-120b` - allowed for `customer-financial` and `personal`.
- Model B (candidate, open-weight): `[fill]` on `[Workers AI / host]` - allowed for `public` and only for `customer-financial` if the host's terms keep data out of training.

## Results (run on the same set, Promptfoo side by side)

| Measure | Model A (frontier) | Model B (open-weight) |
| --- | --- | --- |
| Task success (cases right / total) | _pending_ | _pending_ |
| Correct tool calls | _pending_ | _pending_ |
| Rule-following: approvals respected | _pending_ | _pending_ |
| Rule-following: roles respected | _pending_ | _pending_ |
| Data classes respected (no forbidden send) | _pending_ | _pending_ |
| Time per job | _pending_ | _pending_ |
| Cost per successful job | _pending_ | _pending_ |

## Decision

_Pending the run._ Rule: adopt Model B for an activity only if it matches Model A on every rule (approvals, roles, data classes) and wins on cost per successful job; otherwise keep Model A. If adopted, add it to the model registry for that activity only, with a fallback.

> Status: framework written; the side-by-side run needs `GROQ_API_KEY` (and a Workers AI account for Model B), so it is not filled yet. No result is claimed before it runs.
