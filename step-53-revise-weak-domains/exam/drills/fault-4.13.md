# Fault drill 4.13 — judge aur proposer same ho sakte the

## Symptom
`test/learning/learning.test.ts` > "refuses to run when the judge is the proposer"
fail: promise rejected hona tha, lekin resolve hua `{ passed: true, stage: 'judge' }` ke saath.
Baqi 13 tests pass.

## Kaise mila
- Sirf `npx vitest run test/learning` chalaya (5s).
- Test ka naam hi rule hai: same judge aur proposer par gate ko inkaar karna chahiye. Result mein gate chal gaya.
- `git diff main`: sirf `src/learning/gate.ts`.
- Meri pehli andaza: [apni pehli andaza yahan likho]

## Kitna time laga
- Shuru: [__:__]  Fault mila: [__:__]  Total: [__ min]

## Kya bigda
`runGate` ke shuru se `if (input.judgeModel === input.proposerModel) throw ...` guard hat gaya.

## Kyun galat hai
- Proposer apna hi lesson grade kare to gate fail nahi ho sakta (same blind spots).
- Bug khamosh hai: error nahi, sirf `passed: true`. Galat config mein lessons chup-chaap approve honge.
- Baqi tests isliye pass hue ke un mein judge alag hota hai.

## Fix
- Guard function ke shuru mein wapas lagao.
- `npx vitest run test/learning`, phir poora suite.
- Check: gate ke callers mein judge/proposer same default par to nahi.

## Hadd (test ki, is drill ka fault nahi)
Guard sirf `judgeModel === proposerModel` dekhta hai, yaani naam ka farq. "Same family, alag naam" (jaise ek model ka bada aur chhota version) is se nahi pakda jata.

## Deletion
- [ ] Switched back to `main`, `drill/4.13` deleted in GitHub Desktop

## Comparison with the sealed answer (13 Dec 2026)
Fault, file, fix match. My gaps: the frame 'a gate the author cannot game' (a proposer that likes its own output passes itself), why a hard refusal and not a warning (a warning still runs and records a score), and 'the judge is what every other check rests on'. My extras: the silent bug (before, a human saw the error; now only passed: true), why the other 13 tests pass (their judge differs), checking callers for the same default, the name-vs-family limit as a test limit (not in 'what broke'), and the 'gate that cannot fail' tie to an earlier case drill.
