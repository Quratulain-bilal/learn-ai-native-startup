# Step 33: Security and Compliance as Product Work - NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** `venture/docs/security/framework-review.md` maps the product to one named framework with gaps and a remediation sequence and says it is not a certification; audit logging, access reviews and retention are built with tests; the security page, subprocessor list and questionnaire are in the repo with every claim backed by evidence or marked as a gap; the deploy checklist keeps them current; a company's owner sees only its own audit log, with a test; tagged `step-32-done` and pushed.

## What I did

1. **Framework:** chose SOC 2 as the framework buyers will ask about (plus the data-protection duties behind the privacy criteria), mapped each relevant control to file/line evidence, listed the gaps (pen test, MFA, incident plan, SLO, production wiring) and ordered them in a remediation sequence. It says plainly: preparation, not a certification or a legal opinion (`venture/docs/security/framework-review.md`).
2. **Audit logging** (`src/audit-log.ts`): append-only (no update/delete method at all), one company per row, readable only by that company's owner; records sign-ins, role changes, approvals, exports, deletions and admin actions. It does not duplicate the door's records for book actions.
3. **Access reviews** (`src/access-review.ts`): a monthly per-company report of who has which role, sent to the owner; another company's members never appear.
4. **Retention** (`src/retention.ts`): a period per data class (drafts 30 days up to legal records 7 years), a sweep that deletes expired rows and reports counts, and a swappable store; a row without a real date is refused, never guessed.
5. **Migration** `0032_audit_log.sql`: the `audit_log` table under forced RLS with the app role unable to update or delete it, and a `retention_policy` table so the sweep reads its policy from the database.
6. **Customer-facing documents** (`venture/docs/security/`): `security-page.md` in plain words; `subprocessors.md` with each company, what it sees, where and its terms, including our model providers (and noting Claude/ChatGPT are hosts, not subprocessors); `questionnaire.md` with 15 answers, each pointing to evidence or marked **GAP**.
7. **Keeping them current:** a "before each release" line added to `docs/deploy.md`.
8. `docs/stores.md` gained the `audit_log` store.

## Tests

- `npx vitest run test/security/` -> **26/26 pass** (the suite plus the existing security tests), covering: append-only log with no update/delete; owner-only read; cross-tenant reader refused; non-owner refused; access review lists only one company's members sorted and is sent to the owner; retention keeps unexpired rows, deletes expired ones per class, the sweep reports counts, and a bad date throws.
- Cross-tenant suite still passes.
- `npx tsc --noEmit`: clean (run before the commit).

## Honest limits

- The three controls are real modules with tests and SQL, but they are not yet wired to every production event (no Postgres client in the product yet) - recorded in the remediation sequence.
- No penetration test, no MFA, no incident plan, no uptime SLO yet - the questionnaire marks them **GAP**.
- Nobody has audited us; we claim no certification.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| One named framework, mapped, gaps + sequence, not a certification | `framework-review.md` | ✅ |
| Audit log built and tested, not a second copy of the door | `src/audit-log.ts` + tests | ✅ |
| Access reviews built and tested | `src/access-review.ts` + tests | ✅ |
| Retention per class with a sweep and a test | `src/retention.ts` + tests | ✅ |
| Security page, subprocessors, questionnaire, all evidence-backed | `venture/docs/security/` | ✅ (gaps marked, not claimed) |
| Deploy checklist keeps them current | `docs/deploy.md` | ✅ |
| Owner sees only its own audit log, with a test | audit tests | ✅ |

## What I would do differently

I would have written the questionnaire first: answering it as a buyer would ask showed which control evidence was missing, and the documents then wrote themselves.


## Practice questions

- Score: 10/11 - answered on my own, without AI (13 Dec 2026).
- Misses:
  - Q7 - Domain 5, Trust: Security, Compliance and Honest Evidence (5.2 Compliance and Enterprise Readiness); re-read "Key concepts".

## Reflection

- **What I learned:** compliance is not a document but a set of controls that must already be true before a document can point at them.
- **What was hard and how I got past it:** resisting the urge to answer "yes" to questionnaire items I could not prove; marking them GAP was the honest work.
- **What I will learn next on my own:** what an actual SOC 2 readiness engagement asks for.
