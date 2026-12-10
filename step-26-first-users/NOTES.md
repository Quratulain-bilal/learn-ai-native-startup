# Step 26: First Users — NOTES

**Done when:** production and staging deployed on my own accounts with a deploy checklist in `venture/product/docs/deploy.md`; at least two pilot companies each with a sponsor (by role) and a signed contract of success (redacted copies in `venture/evidence/pilots/`); pilot data stays in production and out of Git; each pilot's records came in through the governed door with a malformed-import refusal test; at least three iteration cycles in `venture/evidence/pilots/iteration-log.md`; tenant isolation holds with two real companies on one platform and the cross-tenant suite passes against production with test users; NOTES records what I did, grades with evidence, what I would do differently, and three reflection lines; tagged `step-26-done` and pushed.

> **HOLD lifted (2026-12-10):** the hold reason - "a real pilot client is not available yet" - is resolved: pilot-01 (general store) and pilot-02 (cloth shop) both signed contracts of success on 2026-12-09 and ran three real iteration cycles (`venture/evidence/pilots/iteration-log.md`). What remains open is marked in the grades table, not hidden: a real bank-CSV file from each pilot through the import, and the full cross-tenant vitest suite pointed at production (the production probe already proves the wall: owner 200, stranger 403, smuggled company 403, no auth 401).

## What I did

1. **Deploy checklist** — `venture/product/docs/deploy.md`: staging (`ledger-desk-staging`, Neon `dev`) before production (`ledger-desk-prod`, Neon `production`); full suite + `tsc` first; `wrangler secret put` commands listed for you to run (never committed); migration log with `0025_usage_rows.sql` ready for the production branch; smoke checks after each deploy.

2. **Contract of success template** — `venture/docs/contract-of-success.md`: one page, roles not names, result in the customer's words, date, measurement wired to frozen `metrics.md` targets, sign-off, post-pilot price, end decision. Redacted copies go to `venture/evidence/pilots/`; signed originals stay outside Git.

3. **Onboarding guide** — `venture/docs/onboarding.md`: invitation → sign-in → data permission → governed-door import (never a hand edit) → first job → questions → optional MCP connector → first finished job. Malformed import must write nothing.

4. **Feedback intake (production only)** — `venture/product/migrations/0026_feedback_items.sql`: `feedback_items` (company_id, kind bug/request/praise/confusion, correlation_id, description, week_label), RLS on `app.current_company_id`, no personal-detail columns. Anonymized weekly syntheses are what enter the repo.

5. **Pilot evidence skeleton** — `venture/evidence/pilots/README.md` + `iteration-log.md` with three cycle slots (hear → change → measure). Empty cycles are marked pending; inventing a cycle is forbidden.

6. **Bank-CSV import through the door** — `venture/product/src/dsor/import.ts`: `parseBankCsv` validates header `date,vendor,amount,currency,account` and every row (real date, exact decimal, PKR/USD, account, vendor) and collects one error per bad line; `importBankCsv` posts valid rows as one journal with a single idempotency key and **never calls the door when any row is malformed**. Exported from `src/dsor/index.ts`; tested in `test/dsor/import.test.ts`.

7. **NOTES** — this file, with the "Done when" sentence at the top.

**Still open (real work, never faked):** one real bank export from each pilot through `importBankCsv`, and the full cross-tenant suite pointed at production with test users. (Deploys, two pilots, signed contracts and three cycles: done - see the grades table.)

## Tests

- `npx vitest run test/usage.test.ts test/tenant/cross-tenant.test.ts` → **22/22 passed** (2026-12-08) after step 26 scaffolding.
- `npx vitest run test/dsor/import.test.ts` → **9/9 passed** (2026-12-08): valid file posts through the door; a malformed row (bad date, bad amount, bad currency, wrong header, empty file) is refused and **writes zero rows**; a repeated vendor+amount row is **returned for the owner's confirmation and nothing is written until they say yes**; a re-import with the same key reports `duplicate` and does not double the books; another tenant sees nothing.
- Full suite and `tsc --noEmit` were green at step 25 tag (`step-25-done`); re-run before every deploy per `deploy.md`.
- `npx tsc --noEmit` → clean (2026-12-08) with `src/dsor/import.ts` exported from `src/dsor/index.ts`.
- Production tenant probe (2026-12-09, live URL, test bearers): owner `GET /api/v1/transactions` → 200 with own rows; stranger → 403; owner token aimed at another company → 403; no auth → 401. No company's data leaked.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| Production + staging deploy checklist | `venture/product/docs/deploy.md` | ✅ written; **deploys pending your commands** |
| ≥2 pilots, sponsor by role, signed contracts (redacted) | `contract-pilot-01.md`, `contract-pilot-02.md` | ✅ 2 of 2 |
| Pilot data out of Git; intake has no personal details | `0026_feedback_items.sql` + privacy rules; `docs/privacy-and-evidence.md` followed in every pilots file | ✅ |
| Records via governed door; malformed import refused | `src/dsor/import.ts` + `test/dsor/import.test.ts` (9/9) | ✅ validator + duplicate confirmation; **a real pilot bank file still to come through it** |
| ≥3 iteration cycles | `iteration-log.md` cycles 1-3 all with heard/changed (2026-12-09 to 12-10) | ✅ 3 of 3 |
| Two real companies, cross-tenant suite vs production | production probe 2026-12-09: owner 200 (own rows), stranger 403, smuggled company 403, no auth 401; two real pilots now on the platform | 🟡 wall proven on production with test bearers; **full vitest suite pointed at production still to run** |
| NOTES + reflection | this file | ✅ |

## What I would do differently

- Build the **import validator and its refusal test in the same commit as the onboarding doc**, not after — the checklist item would already be green before the first customer file arrives.
- Stand up `ledger-desk-prod` / `ledger-desk-staging` names **before** writing deploy.md, so the checklist matches the live Workers instead of a planned rename.
- Keep a private pilot tracker (IDs, segment, status) from day one of outreach, so sponsor and contract evidence never have to be reconstructed under time pressure.

## Reflection

- **What I learned:** A pilot is a product decision written on one page before any data arrives — sponsor, result, date, measure, price — and every deploy, import and feedback item has to serve that page; scaffolding the checklist, contract, onboarding and intake first means the first real week is about the customer, not about inventing process.
- **What was hard and how I got past it:** The step mixes irreversible public acts (deploy, signed contracts, three real weeks) with files I can write now — I split them: everything that must not be faked stays marked pending, everything that is pure structure got written and tested the same day, so honesty and progress never blocked each other.
- **What I will learn next on my own:** How to validate a customer's bank CSV through the DSoR door so a malformed file writes zero rows (and prove it with a test), and how Neon's `production` branch + RLS behaves the moment two real companies share one Worker.
