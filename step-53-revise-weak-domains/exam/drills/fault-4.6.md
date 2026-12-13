# Fault drill 4.6 — correction supersede ki jagah purani row edit ho rahi thi

## Symptom
`test/handoff.test.ts` > "a correction supersedes; it never edits the old record"
fail: line 412, expected "3", received "5".

## Kaise mila
- Test chalaya: poora suite 179s ka tha, sirf ek test fail hua (577 pass).
- Line 412 par `old?.claim?.value` purane record ki hai, aur wo "3" ki jagah "5" thi.
  Matlab purani row ki value hi badal gayi.
- `git diff main` chalaya, sirf ek file badli thi: `src/ssor/case-file.ts`.
- `recordClaim` mein ek naya `if (input.supersedes)` block mila.
- Meri pehli andaza: [apni pehli andaza yahan likho]

## Kitna time laga
- Shuru: [__:__]  Fault mila: [__:__]  Total: [__ min]

## Kya bigda
`MemoryCaseFile.recordClaim` mein naya block: jab `input.supersedes` set ho to
purani row dhoondta hai, uski `claim.value`, `at` aur `validFrom` naye input se
overwrite karta hai, aur purani hi row return kar deta hai. Nayi record kabhi
banti nahi, aur purani par `supersededBy` kabhi set nahi hota.

## Kyun galat hai
- SSoR "us waqt kya decide hua" ka record hai, "latest truth" ka nahi.
  Rule: append-only, correction naya row hai jo purane ko point karta hai,
  purani row kabhi rewrite nahi hoti.
- In-place edit se "3" ki value aur uska waqt dono gaye. Ab ye sawal jawab
  nahi ho sakte: pehle kya maloom tha, kis ne kab sahi kiya, us waqt ke
  decision kis value par based the.
- `latest()` phir bhi "5" dega, is liye sirf latest check karne wala test
  isay nahi pakadta. "Never edits the old record" wala test isi ke liye hai.
- Comment ("avoid duplicate") safai jaisa lagta hai, lekin supersede ka matlab
  hi do rows hain.

## Fix
- Poora `if (input.supersedes) { ... }` block hatao, taake normal path wapas
  aaye (nayi record + purani par `supersededBy`).
- `npx vitest run test/handoff.test.ts` chalaya, phir poora suite.
- Check: `CaseFile` ki kisi aur implementation (Neon/SQL) mein same
  UPDATE-style shortcut to nahi.

## Comparison with the sealed answer (13 Dec 2026)
Fault, reason and fix match the sealed answer exactly. My gaps: the trust frame
("anyone — human or agent — can silently rewrite history, so it is not a
governed record"), the supersede chain breaking (latest() being right is
coincidence not design), and step 19's "origins assigned by the server" concept.
My extras: `at`/`validFrom` also overwritten; test stops at 412 so 414 passes by
coincidence; the comment is a pretext; check the Neon/SQL CaseFile for the same
UPDATE shortcut; run the single test file first, not the full suite.

## Deletion
- [ ] Switched back to `main`, `drill/4.6` deleted in GitHub Desktop
