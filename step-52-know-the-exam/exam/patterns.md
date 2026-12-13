# How the questions think — my patterns

> Written by me, without AI. One sentence per pattern: the thinking behind the right answer, why each wrong option tempted me, and one moment from my own fork (step + file) where I did the same.

## Sample questions (guide section 7)

### S1 — pattern:

Signal wahi hai jo customer ko cost kare. "Definitely use" ek compliment hai, aur compliment sirf shabd hote hain. 11/14 ka count bhi kuch nahi badalta, kyunki bohot saare kachche signals jodne se ek pakka signal nahi banta. Asli signal tab hai jab customer kuch dene ko tayyar ho: paisa, apni files ke saath pilot, ya apna waqt. Saath mein ye bhi dekho ki wo aaj is problem par kitna kharch karta hai. Agar aaj ka spend zero ya unknown hai, to "haan use karenge" ka koi anchor nahi hai.

Rule: MVP se pehle har "haan" ko kisi costly commitment mein badlo (pilot apni files ke saath) aur aaj ka spend nikalo. Ye dono ek hi step mein test ho jaate hain.

Compliment ≠ signal; signal = customer ka cost (pilot + aaj ka spend).

Why the wrong options tempted:

- Majority par MVP shuru karna future ka statement hai.
- 200 ka survey bada compliment hi hai, bas bada.
- Polished demo banana build hai, validation nahi.

My moment (step + file): Two pilot shops ne Ledger Desk ko chaar hafte tak har hafte use kiya. Onboarding mein har shop se shop ka naam, owner ka naam aur email, is mahine ka data (receipts/register) aur signed "contract of success" liya gaya. Ye wahi costly commitment hai: compliment nahi, apna data aur apna waqt. Case study bhi client ne likhit mein approve ki. (Step 26, `venture/docs/contract-of-success.md`; pilots pilot-01/pilot-02.)

### S2 — pattern:

Authority token se aati hai, aur database use enforce karta hai. Model ko clinic_id dene ka matlab hai ki model se poochhna "tum kis clinic ke ho?". Model galat ho sakta hai, bahka sakta hai, ya prompt-inject ho sakta hai. Isliye identity kabhi input nahi hoti. Wo company sign-in (token) se aati hai, har call par. Phir doosri layer: chahe code mein bug ho, database khud mana kare. Neon par forced RLS, aur clinic transaction ke andar `set_config` se token se set hoti hai.

Rule: tenant identity = token se, enforcement = database mein. Jo cheez model se "request" ki jaye, wo enforce nahi hota.

Ek line mein: Identity token se, enforcement DB mein; model se maanga hua rule rule nahi hota.

Why the wrong options tempted:

- Tool description mein "sirf apni clinic use karo" likhna model se vinati hai, enforcement nahi.
- Har clinic_id log karke hafte mein review karna leak ke baad pakadta hai, rokta nahi.

My moment (step + file): `venture/product/test/cross-tenant/cross-tenant.test.ts` — "cross-tenant walls (every store)" test dikhata hai ki co-a ki row kabhi co-b ke list mein nahi aati, aur test khud kehta hai ki RLS asli wall hai. (Step 30.)

### S3 — pattern:

Autonomy wo hai jo bina correction ke accept hua. Verified autonomy = accepted ÷ (accepted + corrected). Week 1: 20 / (20 + 30) = 40%. Week 4: 66 / (66 + 22) = 75%. Companies wahi 4 hain, to ye naye customers aane se nahi hua, wahi customers ab zyada output bina badle maan rahe hain. Isliye exhibit ko percentage mein padho, counts mein nahi. Counts akele ye nahi batate ki kitna kaam reviewer ke bina chala.

Rule: autonomy tab maano jab output bina correction ke accept ho. Corrected output abhi bhi reviewer ka waqt maangta hai.

Ek line mein: Autonomy = accepted without correction ÷ total reviewed (40% → 75%).

Why the wrong options tempted:

- Counts ko percentage samajhna.
- 22 corrections ko ignore karna, jabki wo abhi bhi human review maangti hain.
- Retention giri hai ye maan lena, jabki companies same 4 hain.

My moment (step + file): `venture/docs/metrics.md` (step 25) mein verified autonomy rate ki definition hai — "share of jobs a person accepted without correcting the worker" — saath mein false-positive ka warning ki corrections WhatsApp/phone par bahar ho to rate jhootha dikhega. S3 pattern abhi apne data par lagana baaki hai: numbers pehle signed pilot close (2026-12-09) ke aane ke baad hi aayenge.

### S4 — pattern:

Contribution = price − saare direct costs, aur human review sabse badi line ho sakti hai.

Calculation: Review: 30 min = 0.5 ghanta × $40 = $20. Direct cost: $6 (model) + $20 (review) = $26. Contribution: $90 − $26 = $64.

Yahan model ka cost sirf $6 hai, lekin accountant ka review $20 hai, yani lagbhag 77% direct cost insaan ka waqt hai. Isliye unit economics sirf model bill se nahi dekhte. Jahan human review hai, wahan wahi asli lagat hai. Isi wajah se S3 aur S4 jude hue hain: verified autonomy badhti hai to review ka time ghat'ta hai, aur contribution upar jaata hai.

Rule: har close ka poora direct cost gino (model + human time, sirf wahi minutes jo lage) aur price mein se ghata do.

Ek line mein: Contribution = price − (model + review time × rate); review sabse badi line.

Why the wrong options tempted:

- Poora ghanta ginna ($40 review) galat hai, kyunki review sirf 30 minute chala.
- $6 model cost chhodna, to $20 bachega ya hisaab adhoora rahega.
- Review time chhodna sabse bada error hai, kyunki wahi sabse badi line hai.

My moment (step + file): `venture/docs/unit-economics.md` (step 36) — Contribution I/II ka statement jahan **review time ek cost line hai** ("Review: 24 min at $12/hour", 12 review rows of 6 minutes each), model/runtime ke saath. Wahi soch: insaan ka waqt direct cost hai, sirf wahi minutes jo lage.

### S5 — pattern:

Pehle saboot, phir freeze, phir chhota test, phir sab tak. Sahi order: (2) → (4) → (3) → (1).

1. Eval gate (2): lesson held-out cases par pass hona chahiye. Jo cases lesson banate waqt dekhe gaye, unpar pass hona kuch sabit nahi karta.
2. Freeze (4): gate pass hone ke baad immutable release manifest ke saath freeze karo. Phir jo canary mein jaata hai wahi sab tak jaata hai, aur rollback ke liye ek fixed version hota hai.
3. Canary (3): lagbhag 1/10 assignments par try karo. Ye asli traffic par chhota test hai, taaki galti ho to nuksan chhota rahe.
4. Full rollout (1): sab assignments par tabhi, jab canary theek nikle.

Rule: jo cheez production mein jaati hai, wo pehle proof de, phir badli na ja sake aise pack ho, phir thode logon par chale, phir sab par.

Ek line mein: Gate → freeze → canary (~1/10) → full rollout.

Why the wrong options tempted:

- Canary freeze se pehle kiya to jo test hua wo release hone wali cheez se alag ho sakti hai.
- Canary gate se pehle kiya to bina proof ke asli assignments par experiment hota hai.
- Seedha sab par roll out karna chhota test ka poora faayda hi chhod deta hai.

My moment (step + file): `venture/product/docs/learning-rules.md` (step 43) — gate ka rule ki "the gate evaluates on **held-out cases only**" (jo cases banane mein use hue unpar nahi), pass hone par candidate "waits for the expert", aur gate se pehle kuch memory mein nahi jaata. Wahi order: proof → approval → tabhi aage.

### S6 — pattern:

Ek port apni taraf, har system ke liye ek adapter, aur marketplaces mein list. Sahi jawab C. Teen accounting systems hain, unka records apna native DB mein hain, aur do ke paas stable API aur busy marketplace hai. To apna product ek hi rakho, aur beech mein ek port (apna ek standard interface) banao. Har accounting system ke liye ek chhota adapter us port ko us system ki API se jodta hai. Ek contract test suite check karti hai ki har adapter port ka wada nipaata hai. Phir un marketplaces mein list ho jao jahan customers pehle se aate hain. Is se product ek hi rehta hai, naya system jodna sirf ek naya adapter hai, aur distribution unke marketplace se milti hai.

Rule: apna core ek rakho, har bahari system ke liye adapter, ek contract test suite sab par, aur wahan list ho jao jahan customer pehle se hai.

Ek line mein: Ek port, har system ka adapter, ek contract test suite, marketplace mein list.

Why the wrong options tempted:

- A: Customers se kehna ki apna data hamare DB par laao, PPP ke har obstacle ko dawat dena hai. Customer apna DB chhodna nahi chahta.
- B: Har system ke liye alag product banana kaam ko teen guna kar deta hai.
- D: Leverage ka intezar karna, jabki jo piggyback karta hai wo aage badh jaata hai. Piggyback wahi banata hai jo pehle adapter likhta hai.

My moment (step + file): Aapke fork mein S6 ka jawab literally built hai — `venture/product/src/dsor/port.ts` (ek port), `src/dsor/adapters/` mein `native-neon.ts`, `quickbooks.ts`, `xero.ts` (har system ka ek adapter), `venture/product/test/contract/` (ek contract test suite jo har adapter ko port ke contract par pakadta hai), aur `venture/docs/listing/claude-connector/listing.md` + `chatgpt-apps/listing.md` (marketplace listings). Steps: 18/45 (port + adapters + contract tests) aur 40 (listings).

## Patterns I met in the practice questions

> Each with a moment from my own fork (step and file).

1. Pattern: Signal ≠ compliment — jo sunna achha lagta hai wo proof nahi; proof wo jo customer kharcha kare: pilot, data, paisa. — Moment: step 26, `venture/docs/contract-of-success.md` (signed contract hi asli commitment hai).
2. Pattern: Company input se nahi, sign-in se — tenant/company hamesha token se; tool input, document ya model se kabhi nahi — aur RLS uska final wall hai. — Moment: step 30, `venture/product/test/cross-tenant/cross-tenant.test.ts`.
3. Pattern: Abstain > galat jawab — jab sawal ka jawab code ke paas na ho, worker ko rokna hai (cite, as-of, abstain); guess karna sabse mehnga failure hai. — Moment: step 21, `ask_books` (typed queries computed in code, abstain) aur step 32 citations.
4. Pattern: Gate evidence se, prompt se nahi — security/learning/quality ka rule code + test + gate mein enforce hota hai, prompt mein wish; jo enforce nahi hota wo rule nahi, suggestion hai. — Moment: step 43, `venture/product/docs/learning-rules.md` (held-out gate).
5. Pattern: Cost/impact har line ka sum hai — contribution/impact mein sab kuch count hota hai: model, human time, platform — sirf ek line nahi; aur rate × time hamesha check karo. — Moment: step 36, `venture/docs/unit-economics.md`.
