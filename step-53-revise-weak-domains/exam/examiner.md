# Examiner notes

## 7.3 Channels and Go-to-Market (13 Dec 2026)

### Mere apne jawab (graded)
- **Q4 (funnel): sab se kamzor.** "10,000 → 500 = 95% drop, sab se bada" galat tha; wo is stage ka normal shape hai
  (5% click rate achi hai). Stages ko aapas mein nahi, har stage ko uske benchmark se compare karte hain.
  "Fix sasta" ek dawa tha, saboot nahi.
- **Q8 (approval): theek, do gap.** (1) independence ki wajah (co-founder bhi same blind spots), (2) rubber stamp ka
  signal: rejection/edit rate. Aakhri line "naam record" kamzor thi.

### Q1, Q2, Q3, Q5, Q6, Q7: mere apne jawab

### Sab se dard wala sawal: Q4 (funnel)
Behtar jawab: har stage ko uske benchmark se naapo; pehle activation ki definition likho (experiment se pehle);
phir tarteeb tay karo (rate, sample size, cost, aur kya fix ho sakta hai); pricing ka faisla sirf pehle se likhi bar par.

### Agla kaam
- Q8 dobara: "asli approval ka test" ek line mein, rejection rate ke saath.

### Re-sit (13 Dec 2026) - meri apni jawab, 8/8
Har sawal ka jawab is baar maine khud diya: experiment design (audience freeze, bar pehle, kill criteria), bar hit reading (margin zero, 8 kaun, demo != customer), expansion (proof/message/numbers, phir 10 dukanen), funnel (naye numbers), CAC (poora CAC, payback, marginal CAC, seedha 2 lakh nahi), approval design (per-message screen, edit/reject, server sends only the approved text, planted bad messages), do channel attribution (UTM, first/last touch, apna data), communities paragraph (bar per community, repeatability, nayi jagah dobara test).

- **Sab se kamzor: Q4 (funnel).** Phir bhi shuru mein "96% vs 93% sab se bara drop" compare kiya - stages aapas mein nahi, benchmark se naapte hain. Baad mein khud correct kiya, lekin pehla jumla galat tha.
- **Q2 ka nuance:** 8 demos bar par count honge chahe opens kam hon - denominator badalna moving the goalposts hai; open rate sirf diagnostic hai.
- **Q8 ka test:** planted ghalat messages - "asli approval tab hai jab wo ghalti pakad kar message rok sake".

### 7.3 status
Examiner bar (6 of 8 apne jawab reasons ke saath) re-sit se poori hui. Q4 dobara kamzor tha, isliye 7.3 plan mein "improving" rahegi magar baqi objectives ke baad.

## 7.1 Pricing per Result and Getting Paid (13 Dec 2026)

8/8 answers mine. No weak answer; the softest: the 10-minute hold expiry in Q4 was picked without a reason, and Q7's 30-shop sample only shows direction (I said so myself).

### Sab se dard wala sawal: Q6 (Stripe webhook)
Answer: verify the signature on the raw body (never credit on the success-page redirect), and make the payment/Checkout Session ID a unique constraint written in the same transaction as the ledger entry - 'check then insert' races. Also: checkout.session.completed is not always paid; credit only when payment_status is paid, and take the amount from Stripe's object, not the frontend.

### 7.1 status
Done by my bar: 8/8 own answers with reasons.

## 4.6 practice
Apne jawab: Q3 8.5, Q4 8, Q5 8, Q6 8.5, Q7 8, Q8 7.5
Saare 8 jawab mere apne
Revise: approval binding, concurrency check,
worker ka self-report vs DSoR receipt

## 4.7 Multi-Tenant Data on Neon and Better Auth (13 Dec 2026)

8/8 mere apne jawab. Grades: Q3 8, Q4 7.5, Q5 9, Q6 8, Q7 9, Q8 8.5.

### Sab se dard wala sawal: Q8 (spot the paragraph)
Galta yan: owner role RLS bypass kar sakta hai (test deewar test nahi karta), policies kaafi nahi (role, FORCE, WITH CHECK), company body se dev mein bhi nahi, prod mein sirf WHERE, dev/prod raaste alag.

### Revise
- record ID cross-tenant lookup (ID aur company dono, jawab not found)
- RLS: permissive policies OR hoti hain; view security_invoker; set_config (SET LOCAL parameter nahi leta)
- test bina WHERE ke, production wale role se

### 4.7 status
Done by my bar: 8/8 own answers.

## 4.13 Improving the Worker Safely (13 Dec 2026)

8/8 mere apne jawab. Grades: Q1 8.5, Q2 8.5, Q3 8.5, Q4 8.5, Q5 8.5, Q6 8, Q7 9, Q8 9.

### Sab se dard wala sawal: Q8 (spot the paragraph)
Galta yan: memory seedha (na gate na canary na manzoori), judge = proposer, pass bar 0.6 ginti ke liye, failed lessons delete (wajah gayi, dream dobara layega - rejected rakho).

### Revise
- customer ka text reported hai chahe khud customer likhe
- bar quality ke liye, ginti ke liye nahi (average + lowest)

### 4.13 status
Done by my bar: 8/8 own answers.

## 4.12 Running Workers as a Platform with AI Gateway (13 Dec 2026)

8/8 mere apne jawab. Grades: Q1 8.5, Q2 9, Q3 8.5, Q4 8.5, Q5 8.5, Q6 8, Q7 8, Q8 9.

### Sab se dard wala sawal: Q8 (spot the paragraph)
Galta yan: default model (data class + cost ignore), sab prompts logged, shared key, alert cap nahi.

### Revise
- internal workers: kaam sirf internal tenant par assign, customer ke tenant par kabhi nahi
- sandbox: do sandboxes kabhi share nahi, asli company ka context refuse

### 4.12 status
Done by my bar: 8/8 own answers.

## 5.1 Security Review and Threats (13 Dec 2026)

8/8 mere apne jawab. Grades: Q1 9, Q2 9, Q3 8.5, Q4 9, Q5 8.5, Q6 8.5, Q7 8.5, Q8 9.

### Sab se dard wala sawal: Q2 (approval link)
Check: signature, company, command/proposal hash (payee, amount), approver + us ka ikhtiyar abhi, expiry (signed, server ka waqt), unused, proposal pending aur unchanged. GET se approve na ho (email scanners), sign-in ke baad POST.

## 5.2 Compliance and Enterprise Readiness (13 Dec 2026)

8/8 mere apne jawab. Grades: Q1 8.5, Q2 8.5, Q3 9, Q4 9, Q5 9, Q6 8.5, Q7 8, Q8 8.5.

### Sab se dard wala sawal: Q8 (spot the paragraph)
Galta yan: "in progress" bina saboot ke, 30-din retention jhoot (cron band), purani subprocessor list, Frankfurt unverified, "sign-off ke baad theek karenge". Pehla kaam: form sign na karo, har claim ko saboot se milao.

## 5.3 Real People, Privacy and Honest Evidence (13 Dec 2026)

8/8 mere apne jawab. Grades: Q1 9, Q2 9, Q3 9, Q4 9, Q5 9, Q6 8.5, Q7 9, Q8 9.

### Sab se dard wala sawal: Q8 (spot the paragraph)
Galta yan: re-identification (Ahmed + Karachi), timing claim bina record, "most hit activation" (50% vs 60% target), contract attach, munshi ka naam/number, naam ke saath quotes bina us ki haan. Credibility consent ka badal nahi.

### Revise
- consent na mile to aggregate ya fictionalised story bhi option
