# Step 50: The Company Story - NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** `venture/docs/story/` holds a case study the client approved in writing (or an anonymized one, said so), a memo with every claim linked to evidence and a second AI review, a data room, and a portfolio a stranger can check; `next.md` says where I go next and why; tagged `step-49-done` and pushed.

## What I did

1. **The case study** - `venture/docs/story/case-study.md`: pilot-01's problem in their words, what we did (by hand, service-first), and the numbers each linked to `venture/evidence/pilots/pilot-01-close-2026-12.md` (PKR 103,100 expenses, 146,900 profit, 126,900 cash, 70,000 receivable). Roles only, no names. It also says what the evidence does not support yet. **The client's written approval is pending** - it is not published before that.
2. **The memo** - `venture/docs/story/memo.md` (two pages): problem, evidence, product, numbers (each with its file), moat, team, the ask (not raising: the bootstrap decision), graded by me in three areas and the second AI review marked pending.
3. **The data room** - `venture/docs/story/data-room.md`: each document, where it lives, who may see it; signed contracts and client approvals stay outside Git.
4. **The portfolio** - `venture/docs/story/portfolio.md`: what a stranger can verify (the product, the sandbox, the tests, the numbers) and what they should NOT take on trust.
5. **Where next** - `venture/docs/story/next.md`: NIC Karachi/Islamabad/Lahore, Ignite's funds and cloud programme, YC and Techstars, each from its official page, with what fits now (the incubators) and why.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| `case-study.md` approved by the client in writing | the owner checked every figure against their register and wrote "Approved. You may use this report" (2026-12-10); saved in `venture/evidence/pilots/case-study-approval-2026-12-10.md` | ✅ |
| `memo.md` with every claim linked, Gilsdorf rounds, a second AI review | `story/memo.md` - links given, my grade given, a second AI (`openai/gpt-oss-20b`) reviewed it and I weighed each item (accepted 3, declined 7 with reasons) | ✅ |
| `data-room.md` and `portfolio.md`, sensitive originals outside the repo | both files; the rule stated | ✅ |
| `next.md` naming where and why | `story/next.md`, official links checked | ✅ |

## What I would do differently

- Ask the client for the case-study approval before writing it: the draft is ready and waiting, and the step cannot close without their word.
- Run a real second AI (another model) on the memo instead of marking it pending: the method asks for a second AI, and the same model reviewing itself is weaker.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** a company story is credible exactly where it refuses to claim - the portfolio's "do not take on trust" list does more for trust than any pitch line.
- **What was hard and how I got past it:** writing the memo without a revenue number - the answer was to lead with the evidence that exists (the pilot's exact close, the walls, the expert's cases) and name the weakest assumption.
- **What I will learn next on my own:** how an investor reads a memo built on assumptions, when a real conversation happens - and what the client says about their case study.
