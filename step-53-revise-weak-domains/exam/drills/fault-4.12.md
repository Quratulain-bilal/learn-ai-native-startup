# Fault drill 4.12 — koi model allowed na ho to router refuse ki jagah bhej deta tha

## Symptom
`test/platform/platform.test.ts` > "when no model allows the class, it refuses instead of sending"
fail: `route("categorize", "personal")` ne throw nahi kiya (expected ModelRefusal).
Baqi 47 tests pass.

## Kaise mila
- Sirf `test/platform` chalaya (43s), phir ek file.
- Test ka naam hi rule hai: koi model allow na kare to inkaar.
- `git diff main`: sirf `src/platform/models.ts`.
- Meri pehli andaza: [apni pehli andaza yahan likho]

## Kitna time laga
- Shuru: [__:__]  Fault mila: [__:__]  Total: [__ min]

## Kya bigda
`ModelRouter.route` mein `throw new ModelRefusal(...)` hata. Ab activity ka pehla model return hota hai
aur `fallbacks` mein entry jati hai.

## Kyun galat hai
- Data class routing hard rule hai: jab koi approved model na ho, tab wahi rule kaam aata hai.
- Ab personal data un models par jata hai jo is ke liye allowed nahi.
- Bug khamosh hai: koi error nahi; `fallbacks` entry (from aur to lagbhag same) be-zarar dikhti hai.
- Baqi tests pass hue kyunke un mein allowed model maujood hota hai.
- Comment ("worker chalta rahe") availability ka bahana hai, lekin yahan availability safety ke badle di ja rahi hai.
  Sahi design fail closed hai: inkaar karo, aur caller us inkaar ko "insaan se poochho" ya "kaam rok do"
  mein badle, na ke koi bhi model utha le.

## Fix
- Throw wapas lagao, fallback block hatao.
- `npx vitest run test/platform/platform.test.ts`, phir poora suite.
- Check: callers ModelRefusal par kya karte hain, aur `fallbacks` ko aur kahin approved route to nahi maana ja raha.

## Deletion
- [ ] Switched back to `main`, `drill/4.12` deleted in GitHub Desktop

## Comparison with the sealed answer (13 Dec 2026)
Fault, file, fix match. My gaps: the one-line rule 'a fallback stays inside the allowed list; if nothing is allowed, refuse' and the sharper frame that the fake fallback entry makes the routing report lie (the log becomes false evidence). The sealed answer also calls the router the platform's privacy contract. My extras: why the other 47 tests pass, the comment as an availability excuse that trades safety, checking callers' ModelRefusal handling, running the single test file first, and the subprocessor agreement not covering personal data.
