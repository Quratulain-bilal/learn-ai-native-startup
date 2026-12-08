# Step 26: First Users — NOTES

**Done when:** production and staging deployed on my own accounts with a deploy checklist in `venture/product/docs/deploy.md`; at least two pilot companies each with a sponsor (by role) and a signed contract of success (redacted copies in `venture/evidence/pilots/`); pilot data stays in production and out of Git; each pilot's records came in through the governed door with a malformed-import refusal test; at least three iteration cycles in `venture/evidence/pilots/iteration-log.md`; tenant isolation holds with two real companies on one platform and the cross-tenant suite passes against production with test users; NOTES records what I did, grades with evidence, what I would do differently, and three reflection lines; tagged `step-26-done` and pushed.

## What I did

1. **Deploy checklist** — `venture/product/docs/deploy.md`: staging (`ledger-desk-staging`, Neon `dev`) before production (`ledger-desk-prod`, Neon `production`); full suite + `tsc` first; `wrangler secret put` commands listed for you to run (never committed); migration log with `0025_usage_rows.sql` ready for the production branch; smoke checks after each deploy.

2. **Contract of success template** — `venture/docs/contract-of-success.md`: one page, roles not names, result in the customer's words, date, measurement wired to frozen `metrics.md` targets, sign-off, post-pilot price, end decision. Redacted copies go to `venture/evidence/pilots/`; signed originals stay outside Git.

3. **Onboarding guide** — `venture/docs/onboarding.md`: invitation → sign-in → data permission → governed-door import (never a hand edit) → first job → questions → optional MCP connector → first finished job. Malformed import must write nothing.

4. **Feedback intake (production only)** — `venture/product/migrations/0026_feedback_items.sql`: `feedback_items` (company_id, kind bug/request/praise/confusion, correlation_id, description, week_label), RLS on `app.current_company_id`, no personal-detail columns. Anonymized weekly syntheses are what enter the repo.

5. **Pilot evidence skeleton** — `venture/evidence/pilots/README.md` + `iteration-log.md` with three cycle slots (hear → change → measure). Empty cycles are marked pending; inventing a cycle is forbidden.

6. **NOTES** — this file, with the "Done when" sentence at the top.

**Still needs me (real people — never faked):** deploy commands run by you; two pilot companies with sponsors; signed contracts (redacted copies here); three real iteration weeks; cross-tenant suite pointed at production with test users.

## Tests

- `npx vitest run test/usage.test.ts test/tenant/cross-tenant.test.ts` → **22/22 passed** (2026-12-08) after step 26 scaffolding.
- Full suite and `tsc --noEmit` were green at step 25 tag (`step-25-done`); re-run before every deploy per `deploy.md`.
- Malformed-import refusal test: **pending** the import validator (onboarding step 4) — will live with the DSoR import path before the first real pilot import.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| Production + staging deploy checklist | `venture/product/docs/deploy.md` | ✅ written; **deploys pending your commands** |
| ≥2 pilots, sponsor by role, signed contracts (redacted) | `venture/evidence/pilots/` | ⏳ needs real customers |
| Pilot data out of Git; intake has no personal details | `0026_feedback_items.sql` + privacy rules | ✅ schema; **enforced when pilots run** |
| Records via governed door; malformed import refused | `onboarding.md` step 4 | ⏳ validator + test pending |
| ≥3 iteration cycles | `iteration-log.md` | ⏳ template ready; **real weeks pending** |
| Two real companies, cross-tenant suite vs production | — | ⏳ after first two pilots |
| NOTES + reflection | this file | ✅ |

## What I would do differently

- Build the **import validator and its refusal test in the same commit as the onboarding doc**, not after — the checklist item would already be green before the first customer file arrives.
- Stand up `ledger-desk-prod` / `ledger-desk-staging` names **before** writing deploy.md, so the checklist matches the live Workers instead of a planned rename.
- Keep a private pilot tracker (IDs, segment, status) from day one of outreach, so sponsor and contract evidence never have to be reconstructed under time pressure.

## Reflection

- **What I learned:** A pilot is a product decision written on one page before any data arrives — sponsor, result, date, measure, price — and every deploy, import and feedback item has to serve that page; scaffolding the checklist, contract, onboarding and intake first means the first real week is about the customer, not about inventing process.
- **What was hard and how I got past it:** The step mixes irreversible public acts (deploy, signed contracts, three real weeks) with files I can write now — I split them: everything that must not be faked stays marked pending, everything that is pure structure got written and tested the same day, so honesty and progress never blocked each other.
- **What I will learn next on my own:** How to validate a customer's bank CSV through the DSoR door so a malformed file writes zero rows (and prove it with a test), and how Neon's `production` branch + RLS behaves the moment two real companies share one Worker.
