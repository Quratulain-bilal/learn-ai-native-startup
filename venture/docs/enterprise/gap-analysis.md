# Enterprise gap analysis (step 46)

Three target accounts, by segment and size only - no names in Git. For each: what their procurement, security and legal teams will ask before a multi-year contract, what we have (with where it lives), the gaps, and a plan in order of what blocks a sale first.

## Target 1: an accounting firm, 5-15 staff, 30-60 small-business clients

| They will ask | We have | Gap |
| --- | --- | --- |
| SSO for their staff, and leavers removed everywhere | SSO per company, Better Auth SSO plugin (step 46), tested | No full IdP round trip tested with a mock provider; no domain verification |
| One tenant per client, and no cross-client leak | Tenant walls, forced RLS (steps 5, 20, 30), the cross-tenant suite | A per-client sub-tenant model for one firm is not built (today one company = one tenant) |
| An audit trail of who did what | Audit log, case files (SSoR), decisions before actions | Export of the audit trail for their review is not built |
| A data processing agreement, subprocessors listed | `venture/docs/security/subprocessors.md`, privacy notice | A DPA draft is not written |
| Service level and a named support contact | `enterprise/service-levels.md`, support playbook | No signed contract; remedy needs the founder's decision |
| Invoicing and payment terms | Stripe billing (step 36) | Annual invoicing by bank transfer is not set up |

**First blocker:** the per-client sub-tenant model and the DPA. **Plan:** 1) DPA draft + subprocessors page, 2) audit export, 3) sub-tenants, 4) SSO round trip with a mock IdP.

## Target 2: a multi-shop retailer, 3-10 shops, 10-40 employees

| They will ask | We have | Gap |
| --- | --- | --- |
| One login, many shops, each shop's books apart | Companies and roles, row-level security | Multi-shop switching works per company; no single owner view across shops is measured yet |
| A phone-first interface their staff already use | WhatsApp channel (step 20) | Staff roles per shop are owner-invited only |
| Support in their hours | Support playbook | Hours are proposed, not committed |
| Their bank and their accountant's system connected | Bank CSV import, Xero adapter (live-tested, step 44) | QuickBooks unavailable in Pakistan; more vendor adapters pending |
| Data deletion on exit | Deletion + retention (step 30) | A written exit checklist for a customer is not in the docs |

**First blocker:** nothing hard - this segment can pilot today. **Plan:** pilot with a written exit checklist and the multi-shop view.

## Target 3: one larger fabric wholesale house, 20+ employees, its own accountant

| They will ask | We have | Gap |
| --- | --- | --- |
| SSO and role control for their accountant + staff | SSO per company, role contract | Same as Target 1: the IdP round trip |
| Their existing accounting system stays the system of record | The DSoR adapters (Xero live-tested) | QuickBooks/Pakistan; other systems need adapters |
| Data residency answer | Cloudflare/Neon regions (see subprocessors) | No explicit region commitment written for a customer |
| Pen test / security questionnaire | Security page, security review (step 24) | No third-party pen test |
| A sandbox to try before signing | Sandbox tenant + demo (step 46) | A self-serve reset link is not exposed |

**First blocker:** the security questionnaire (pen test is the long pole). **Plan:** 1) answer their questionnaire from the security page, 2) sandbox access for them, 3) the region commitment, 4) a pen test when one pays for it.

## The one-line summary

The product is enterprise-ready in its walls and its paperwork is close; the two real blockers across segments are the **per-client sub-tenant model** and the **third-party security attestation** - both are bigger than a step.
