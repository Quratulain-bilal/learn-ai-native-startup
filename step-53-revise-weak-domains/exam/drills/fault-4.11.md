# Fault drill 4.11 — customer hits se threshold filter hata diya gaya

## Symptom
- `test/search/search.test.ts` > "abstains below the threshold with a plain message and an offer"
  fail: expected "abstain", received "cited".
- `test/search/retrieval.test.ts` eval: recall 15/15 = 1.00, leaks 0, **abstention 0/7 = 0.00**
  (misses q16 se q22).

## Kaise mila
- Sirf `npx vitest run test/search` chalaya (8s), poora suite nahi.
- Dono failures ek hi baat kehti thin: recall aur leaks theek, sirf abstention toota.
  Matlab retrieval chal raha hai, "jawab nahi hai" wala faisla toota.
- `git diff main`: sirf `src/search/search.ts`.
- Meri pehli andaza: [apni pehli andaza yahan likho]

## Kitna time laga
- Shuru: [__:__]  Fault mila: [__:__]  Total: [__ min]

## Kya bigda
`searchDocuments` mein `customerHits` se `.filter((h) => h.score >= threshold)` hat gaya.
Ksor hits par filter maujood hai, customer hits par nahi.

## Kyun galat hai
- Threshold hi wo cheez hai jo "nazdeek lekin be-talluq" passage ko jawab banne se rokti hai.
  Iske baghair list kabhi khali nahi hoti, to abstain kabhi nahi hota.
- Worker ko jab documents mein jawab na ho to saaf kehna chahiye "iska jawab nahi" aur offer dena.
  Ab wo kamzor passage ko document aur line ke naam ke saath cite karega: jhoota support.
- Recall aur leaks is bug ko nahi pakadte, sirf abstention wala eval pakadta hai.

## Fix
- Customer hits par `.filter((h) => h.score >= threshold)` wapas lagao.
- `npx vitest run test/search` chalao, phir poora suite.
- Check: dono sources ek hi threshold rule use karen (ek helper).

## Comparison with the sealed answer (13 Dec 2026)
Fault, file and fix match exactly. My gaps: the one-line principle ("below the
threshold a hit is noise, not evidence") and the direct product comparison
("quoting an irrelevant line is worse than 'I don't know'"); I also claimed too
much when I said removing the filter can only raise recall - it changed nothing
since recall was already 1.00. My extras: reading the eval (only abstention moved,
q16-q22), the shared-helper suggestion for both sources, running only
test/search, and noting the truncated diff line. Asymmetry (one source filtered,
the other not) is the fastest way to spot the bug in the diff.

## Deletion
- [ ] Switched back to `main`, `drill/4.11` deleted in GitHub Desktop
