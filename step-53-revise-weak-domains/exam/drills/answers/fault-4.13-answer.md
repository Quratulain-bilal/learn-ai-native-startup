# Fault drill answer — 4.13 Improving the Worker Safely

Sealed. Open only after writing `exam/drills/fault-4.13.md`.

## The fault I planted

`src/learning/gate.ts`, in `runGate`: the guard that throws when `judgeModel === proposerModel` was deleted. The gate now runs with the proposer judging its own candidate.

Branch: `drill/4.13` (one commit on top of main; never push, never merge).

## Why it is wrong (the objective it violates)

The gate is what the author cannot game: the model that proposed a lesson must never be the one that scores it, or a proposer that likes its own output passes itself. Every other check (code checks, held-out only, pass bar) assumes an independent judge; with the judge equal to the proposer, the whole gate collapses into self-assessment. The rule is a hard refusal at the top, not a warning, because a warning would still run and record a score.

## The symptom given to the founder

`test/learning/learning.test.ts` fails: "refuses to run when the judge is the proposer" — the promise resolves with `passed: true` instead of rejecting with /differ/i.

## How it is found

The failing test names the rule; `git diff main` shows the removed throw in `runGate`. The fix: restore the guard before any code check runs.

## Rests on

Step 43 (the worker that learns safely), Key concepts: the evaluation gate, judge different from proposer, held-out cases only, the pass bar written before the first dream; `docs/learning-rules.md`.
