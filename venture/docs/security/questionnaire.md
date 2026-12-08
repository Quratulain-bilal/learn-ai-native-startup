# Security questionnaire (standard answers)

Each answer points to its evidence in the repo, or is marked **GAP**. Never
answered "yes" without evidence. Last updated 2026-12-09 (step 32).

| # | Question | Answer | Evidence |
| --- | --- | --- | --- |
| 1 | Are you SOC 2 certified? | No. We have a prepared control mapping, not an attestation. | `framework-review.md` |
| 2 | How is customer data separated between tenants? | Every store carries the company id; search filters by company first; forced row-level security in Postgres; a cross-tenant test suite runs in CI. | `stores.md`, `test/cross-tenant/`, migrations 0025-0032 |
| 3 | How is data encrypted? | TLS in transit; at rest by Cloudflare and Neon. | `security-page.md`, `subprocessors.md` |
| 4 | Who can access customer data? | Company members by role (owner/reviewer/viewer), checked on every tool; our staff through the same governed door; the owner can read the audit log. | `src/tenant/index.ts`, `src/audit-log.ts` |
| 5 | Is there an audit log? | Yes: append-only, per company, owner-readable, plus the door's decision records for book actions. | `src/audit-log.ts`, `src/dsor/door.ts` |
| 6 | How long is data kept? | Per data class (30 days to 7 years), with a scheduled sweep. | `src/retention.ts`, `security-page.md` |
| 7 | Can a customer have its data deleted? | Yes, with a lineage record of what was deleted where and what cannot be deleted. | `src/deletion.ts`, `deletion.md` |
| 8 | Which AI providers see the data? | Groq (inference) and Cloudflare Workers AI (embeddings), through AI Gateway. | `subprocessors.md` |
| 9 | Is access reviewed? | A monthly per-company report goes to the owner. | `src/access-review.ts` |
| 10 | Do you have a penetration test? | **GAP** - planned before a paid enterprise pilot. | `framework-review.md` |
| 11 | Is MFA available? | **GAP** - the sign-in does not offer it yet. | `framework-review.md` |
| 12 | Do you have an incident-response plan? | **GAP** - not written yet. | `framework-review.md` |
| 13 | Do you have an uptime SLO/status page? | **GAP** - not yet. | `framework-review.md` |
| 14 | Where are you hosted? | Cloudflare Workers + Neon Postgres, regions per deployment. | `subprocessors.md` |
| 15 | Is customer data used to train models? | No: our prompts go to the provider for inference only; training terms are in the provider policies. | `subprocessors.md` |

Gaps are commitments in the remediation sequence, not claims.
