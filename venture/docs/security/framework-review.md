# Framework review: where Ledger Desk stands

**This is preparation, not a certification and not a legal opinion.** A qualified
auditor or lawyer reviews anything a customer relies on before we claim compliance.
Last reviewed: 2026-12-09 (step 32).

## Which framework, and why

Our target buyers are small accounting practices and their clients. When one
resells Ledger Desk, its procurement sends a security questionnaire built around
**SOC 2** (the AICPA Trust Services Criteria) and asks about **data protection law**
(the EU GDPR for EU customers; Pakistan's data-protection law for local ones).
SOC 2 is the named framework below because it is the one buyers ask for; the
privacy criteria points (P) cover the GDPR-style duties we can evidence today.

## Controls, where we meet them, and gaps

| Control | Where we meet it | Status |
| --- | --- | --- |
| CC6.1 Logical access - roles | `src/tenant/index.ts` (`ROLE_CAN`), every tool checked by `assertRole` | met |
| CC6.1 - credentials | `src/platform/api-keys.ts` (hashed keys, scopes, revocation); OAuth sign-in on the connector | met (no MFA in the demo sign-in yet) |
| CC6.1 - tenant separation | `test/cross-tenant/`, `docs/stores.md`, forced RLS migrations | met (RLS proven as `ledger_worker` on real Postgres: still to run on a Neon branch) |
| CC6.6 - boundary protection | `verifyWhatsAppSignature`, signed approval links, webhook HMAC (`src/platform/webhooks.ts`) | met |
| CC6.3 - access review | `src/access-review.ts`: monthly per-company report to the owner | met (in code; not yet scheduled in production) |
| CC7.2 - monitoring | `src/audit-log.ts` (sign-ins, role changes, approvals, exports, deletions, admin); the door's decision records for book actions | met (not yet wired to every production event) |
| CC7.3 - incident handling | refusals decided and recorded before any answer (`src/dsor/door.ts`) | partial: no written incident-response plan |
| P4.1/P4.2 - collection and retention | `src/retention.ts`, `migrations/0032_audit_log.sql` | met (sweep not yet scheduled in production) |
| P4.3 - deletion | `src/deletion.ts`, `scripts/delete-*.ts`, `docs/deletion.md` | met (run on stand-in stores only so far) |
| Encryption in transit / at rest | Cloudflare and Neon provide it (see `subprocessors.md`) | met by the providers |
| Availability (A1) | Cloudflare platform, CI green on every push | partial: no uptime SLO or status page yet |

## Gaps and the remediation sequence

1. **Independent review** of this mapping by a qualified auditor; then a SOC 2
   readiness assessment (paid engagement, founder decision).
2. **Wire the controls to production events**: audit entries for every sign-in and
   admin action, and the monthly access review and retention sweep on the cron.
3. **Run the cross-tenant suite and the RLS policies on a real Neon branch.**
4. **Penetration test** before a paid enterprise pilot (external professional).
5. **Incident response plan** (who does what, how a customer is told).
6. **MFA** for the sign-in.
7. **Uptime SLO + status page** before enterprise contracts.
8. Keep `security-page.md`, `subprocessors.md` and `questionnaire.md` updated each
   release (`deploy.md` has the checklist line).

## What we do not claim

We are not SOC 2 certified, not audited, and not "GDPR compliant" as a legal
statement. We can show what the product does (above) and let the auditor decide.
