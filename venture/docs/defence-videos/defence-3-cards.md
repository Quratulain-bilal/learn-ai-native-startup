# Defence 3 - Step 24 Security Review - video cards

Format: har card = **SCREEN** (kya dikhana hai) + **VOICE** (kya bolna hai). Ek card record karein, phir agla.

---

## Card 1 - Intro

**SCREEN:** Camera/aap ka chehra, ya title card: "Defence 3 - Step 24 - Security Review"

**VOICE:** "Hi. This is my Defence 3 for Step 24 - the security review. I will show four things: the product running, one request through the code, one isolation decision with its test, and one security fix with its test. Let me start."

---

## Card 2 - Product: health check

**SCREEN:** Browser mein kholen: `https://ledger-desk-product.learn-mcp-step-01.workers.dev/healthz`

**VOICE:** "This is the health page of my live deployment. You can see it returns just - ok. That is the health check: the server is alive and answering."

---

## Card 3 - Product: privacy page

**SCREEN:** Browser mein kholen: `https://ledger-desk-product.learn-mcp-step-01.workers.dev/privacy`

**VOICE:** "And this is the privacy page - a normal public page, anyone can open it. It tells a customer what we do with their data. So the deployment is up and serving real pages."

---

## Card 4 - One request: resolveTenant

**SCREEN:** File kholen: `venture\product\src\tenant\index.ts`, Ctrl+G → **135** (function `resolveTenant` aur uske upar ka comment)

**VOICE:** "Now one request through the code. A shop owner says: record this expense. The first question the server asks is: who are you, and which shop? This is resolveTenant at line 135. Look at the comment above it: no route, tool or prompt passes a company ID into this function. The company comes from the signed-in session - never from the message, never from the AI model. If the person is not a member, it returns null and the request stops."

---

## Card 5 - One request: assertRole

**SCREEN:** File kholen: `venture\product\src\api\v1.ts`, Ctrl+G → **104** (line `assertRole(ctx.role, "record_expense")`)

**VOICE:** "The next question: is this person allowed? At line 104, assertRole checks the role contract. A viewer can only read. A reviewer or an owner can record an expense. A viewer is refused before any work starts."

---

## Card 6 - One request: executeTool

**SCREEN:** Same file, Ctrl+G → **116** (line `executeTool(...)`)

**VOICE:** "And at line 116 the tool actually runs - with the company we already verified from the session. So the path is: who are you, are you allowed, do the work. The company is checked at every step, and the model never gets to name it."

---

## Card 7 - Isolation test

**SCREEN:** Terminal:
```
cd venture\product
npx vitest run test/tenant/cross-tenant.test.ts
```
Test chalte waqt dikhayein, phir "passed".

**VOICE:** "One isolation decision, with its test. Isolation means: one shop's data must never be visible to another. This suite creates two made-up companies, then tries everything to reach from one into the other - reading, writing, approving. Every attempt must fail. My decision: the company always comes from the signed-in session, never from the request. This suite is the proof. It passes."

---

## Card 8 - One fix: SEC-02

**SCREEN:** File kholen: `venture\product\test\security\security-review.test.ts`, Ctrl+G → **61** (describe "SEC-02 confirmation codes use a CSPRNG"), phir Ctrl+G → **74** ("a wrong code is still refused")

**VOICE:** "One security fix, with its test. This is SEC-02 at line 61. We use short confirmation codes - the kind you read out loud to confirm an action. They used to be predictable: someone could guess the next one. I fixed it by generating them with a secure random source: six characters from a safe alphabet, no fixed sequence. And at line 74, this test checks that a wrong code is refused."

---

## Card 9 - Fix test runs

**SCREEN:** Terminal:
```
npx vitest run test/security/security-review.test.ts
```
Sab tests green dikhayein.

**VOICE:** "Let me run it. All green."

---

## Card 10 - Summary

**SCREEN:** Title card ya aap ka chehra: "Defence 3 - complete"

**VOICE:** "To summarise: the product is live, I traced one request from the session through the role check to the work, I showed the isolation test that proves companies stay apart, and I showed one security fix with its test. That concludes Defence 3. Thank you."
