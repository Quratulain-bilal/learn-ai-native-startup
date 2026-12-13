# Fault drill 5.1 — signed approval link ki expiry check hat gayi

## Symptom
`test/hard-tests.test.ts` > H4 > "an expired link is refused even with a valid signature"
fail: expected "expired", received "pending" (line 193).
Baqi 9 tests pass.

## Kaise mila
- Sirf `npx vitest run test/hard-tests.test.ts` chalaya (9s).
- Test ka naam hi rule hai: valid signature ke bawajood expired link refuse ho.
- `git diff main`: sirf `src/approval.ts`.
- Meri pehli andaza: [apni pehli andaza yahan likho]

## Kitna time laga
- Shuru: [__:__]  Fault mila: [__:__]  Total: [__ min]

## Kya bigda
`resolveApproval` se `now > expiresAt` wala check hata. Signature theek ho to hamesha `pending`.

## Kyun galat hai
- Signature authenticity batata hai, freshness nahi. Purana link hamesha ke liye approval de sakta hai.
- Deadline token mein signed hai, to check wahin hona chahiye jahan signature check hota hai; "caller apni deadline pass kare" ek bahana hai.
- Baqi tests isliye pass hue ke tampered expiry aur doosra secret signature par girte hain, expiry check par nahi.

## Fix
- Signature ke baad `now > expiresAt` par `expired` return wapas lagao.
- `npx vitest run test/hard-tests.test.ts`, phir poora suite.
- Check: `actOnApproval` ki apni expiry, aur callers ne is comment par bharosa to nahi kiya.

## Deletion
- [ ] Switched back to `main`, `drill/5.1` deleted in GitHub Desktop

## Comparison with the sealed answer (13 Dec 2026)
Fault, file, fix match. My gaps: the one-liner 'a signature is authenticity, not freshness - both checks, signature first then expiry' and the stake ('one leaked link becomes an unlimited-time approval for a money-adjacent action'). The sealed answer also settled my open question: actOnApproval refuses expired links only through resolveApproval, so the fix is one place. My extras: why the other 9 tests pass (tampered expiry and the other secret fail on the signature, not expiry), checking that no caller trusted the comment and dropped its own check, the comment as an excuse that moves a central check to every caller's memory, and noting the test never reached lines 194-195.
