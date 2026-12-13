# Defence 5 - Step 35 Production Ready - video cards

Format: har card = **SCREEN** (kya dikhana hai) + **VOICE** (kya bolna hai). Ek card record karein, phir agla.

---

## Card 1 - Intro

**SCREEN:** Title card: "Defence 5 - Step 35 - Production Ready"

**VOICE:** "Hi. This is my Defence 5 for Step 35 - production ready. I will show four things: the platform working under load, one assignment followed from its trace, one tenant-isolation decision with its test, and one change I made to what the AI wrote."

---

## Card 2 - Load test result

**SCREEN:** File kholen: `venture\product\docs\load-report.md` - results table (100 companies, 0 errors, p95 519ms at 34.2 requests/s - the 13 Dec re-run; the 11 Dec run's 530ms is in the same report), through the real Neon database

**VOICE:** "First, the platform under load. We ran ten times the pilot's volume on staging: 100 companies, 100 entries each, 100 closes starting at once, 4000 sustained calls - and this run reads and writes through the real Neon database for every load company. The result: zero errors, zero isolation leaks, p95 latency 519 milliseconds, 34 requests per second on the 13 December re-run. The model cost was capped and approved before the run - and the four breaks bringing the test up were fixed before the recorded run."

---

## Card 3 - Trace walkthrough

**SCREEN:** File kholen: `venture\product\docs\service-levels.md` - correlation ID wala section (corr-1796814303924-1 / traceId 05f42766...)

**VOICE:** "Second, one assignment followed from its trace across the platform. Every call carries one correlation ID. Here is a real one: corr-1796814303924-1, with its trace ID. The customer's answer shows the same ID, the log line carries the same ID, and in the Cloudflare dashboard - Observability, Traces - one trace shows the whole waterfall: the MCP call, the door, the Durable Object, the model call. One ID, from the customer to the model, with no customer content in any log line."

---

## Card 4 - Isolation test

**SCREEN:** Terminal:
```
cd venture\product
npx vitest run test/tenant/cross-tenant.test.ts
```

**VOICE:** "Third, one tenant-isolation decision and the test that proves it. Two made-up companies: every attempt to read, write or approve across must fail - and it passes. In the load test, all 100 companies ran at once and never saw each other's data. My decision stays the same: the company comes from the signed-in session only - and this suite, plus the load run, is the proof."

---

## Card 5 - One change I made

**SCREEN:** File kholen: `venture\product\wrangler.jsonc` ya git log dikhayein jahan `monthly-close-staging` rename hai - ya `venture\product\docs\load-report.md` ka "what broke first" section

**VOICE:** "Fourth, one change I made to what the AI wrote. The staging deploy had taken over the production monthly-close workflow - a real break the load test exposed, not a hypothetical one. I changed the staging workflow's name to monthly-close-staging, so the two environments can never take each other's jobs. The test suite kept passing, and the recorded run above is from after that fix."

---

## Card 6 - Summary

**SCREEN:** Title card: "Defence 5 - complete"

**VOICE:** "To summarise: the platform held at ten times pilot volume with zero errors, one assignment is traceable end to end by a single ID, the isolation suite proves companies stay apart even under load, and I fixed a real environment collision the test found. That concludes Defence 5. Thank you."
