# Step 52: Know the Exam — NOTES

Done when: `exam/exam-facts.md` is checked against the guide with every correction made by me; `exam/blueprint.md` has all 34 objectives with evidence and my ratings; `exam/scorer/` has passing tests and one step's keys verified by hand; `exam/readiness.md` matches my NOTES scores; `exam/patterns.md` ties each pattern to a file in my own work; `exam/diagnostic-1.md` is one timed 35-question sitting with no AI open; `exam/baseline.md` and my design call are in the decision log; and this step is tagged step-52-done.

## What I did

- Read the guide and wrote `exam/exam-facts.md` without AI, then had the AI list errors against the guide and fixed them myself (conduct rule, no-minimum-per-domain, break rule placement).
- `exam/blueprint.md`: all 34 objectives with steps, evidence files I opened and checked (all exist and match), and my ratings — 23 confident, 11 shaky (step 31 not done noted on 4.12/5.2/5.3).
- `exam/scorer/`: TypeScript scorer with Zod/Vitest, 15/15 tests, tsc clean; keys of step 01 verified against its README by hand. Commands: `score`, `draw <seed>`, `score-diag <seed> <answers-file>`.
- `exam/my-answers.md`: 540 answers reconstructed from my recorded scores (reconstruction note at the top: correct letters for right answers, a wrong letter for the 15 misses); `exam/readiness.md` regenerated — all 51 rows match my NOTES scores (checked).
- `exam/patterns.md`: S1–S6 patterns and five practice-question patterns, each with a moment from my own fork, written from my own answers and explanations (AI only transcribed what I dictated and confirmed file paths).
- Diagnostic (seed 13): 35 questions in **50 minutes**, every AI app closed. Score **34/35 (97%)**; the one miss was step 37 Q10, objective 7.1 (my B, key D). Q30/Q31 were flagged guesses and both were correct. `exam/diagnostic-1.md` records it.
- Design call: Domains 4, 7 and 5 first (`exam/baseline.md`), in the decision log, committed as `step-52: design call`, then challenged with my co-founder (arithmetic checked, three disagreements named); the choice stands, marked as decided by me.

## Dr. Gilsdorf rounds

## What I would do differently

- Keep the original answer letters when I finish a step's practice questions — reconstructing them later forced a disclosed reconstruction note in `my-answers.md`.
- Sit the diagnostic on a different day from the prep work, as the step suggests, so it measures retention and not the same day's reading.

## Reflection

What I learned: the exam rewards knowing *how questions think* — signals cost the company something, identity comes from the sign-in, gates run on held-out cases — and those patterns show up as moments in my own fork more often than I expected.

What was hard and how I got past it: the diagnostic answer format (`1: B`, not `1. B`) failed on the first run — the parser's regex was the authority, so I read it and fixed the file instead of guessing.

What I will learn next on my own: which of my 11 shaky blueprint ratings survive a sceptic's questions — that is what step 53's drills are for.
