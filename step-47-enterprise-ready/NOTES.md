# Step 47: Enterprise Ready - NOTES

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** `gap-analysis.md` covers three target accounts (by segment) with a plan; customer documentation, a support playbook and service levels backed by measurements exist; single sign-on per company is built with Better Auth's SSO plugin and tested (a provider can only admit users to its own company); a sandbox tenant with made-up data resets nightly and a demo walkthrough exists; tenant isolation is tested; tagged `step-46-done` and pushed.

## What I did so far

1. **Single sign-on per company** - `@better-auth/sso` installed (with `--legacy-peer-deps`: an unrelated esbuild peer conflict from the agents/pi-durable stack blocked a plain install) and added to `createAuth` (`src/auth.ts`); `ssoProvider` added to the memory test tables. Tests: `test/auth/sso.test.ts` over HTTP (a provider is linked to its company; a non-member cannot register one for another company; a company's slug resolves only its own provider) and `test/auth/sso-roundtrip.test.ts`: **the full OIDC round trip with a mock IdP** - a real RS256-signed id_token from a generated key, the JWKS and token endpoints stubbed, the sign-in started and the callback called over HTTP as a browser does - and the IdP user joins company A and only company A.
2. **The sandbox tenant** - `src/platform/sandbox.ts`: one sandbox per prospect session (`sandbox-<session>`), its own in-memory adapter with made-up December rows, a port that refuses any context but the sandbox's own company, and `resetAll()` on a new nightly cron (`0 3 * * *`, both wrangler configs, branch in `scheduled()`). Tests `test/platform/sandbox.test.ts`: made-up data only, a real company's context refused, two sandboxes never share data, the nightly reset starts the next visit clean.
3. **The demo** - `venture/docs/enterprise/demo.md`: the scripted 10-minute walkthrough that sells while I am busy (it shows the worker asking instead of guessing, exact cited money answers, and no need for a customer's real data).
4. **The gap analysis** - `venture/docs/enterprise/gap-analysis.md`: three target accounts by segment and size only (an accounting firm of 30-60 clients, a multi-shop retailer, a larger fabric wholesale house), each with what procurement, security and legal will ask, what we have and where it lives, the gaps and a plan in order of what blocks a sale first. The summary: the two real blockers are the per-client sub-tenant model and a third-party security attestation.
5. **The customer documentation** - `venture/docs/product/`: getting started, roles and permissions, the review screens, the connector and plugin, the API and integrations, data and deletion, and an FAQ - each checked against the code as it is today.
6. **The support playbook and the service levels** - `venture/docs/enterprise/support-playbook.md` (channels, PROPOSED hours, severity from bug triage, response times, escalation) and `venture/docs/enterprise/service-levels.md` (each level backed by the step 35 measurements in `venture/product/docs/service-levels.md`, with what happens if we miss - and no financial credit invented, that is my commercial decision).

## Mock procurement call (the co-founder round)

Played as three buyers against our own documents; what would stall the deal, and what fixes it:

| Buyer | Question | Our answer today | Would it stall? | What fixes it |
| --- | --- | --- | --- | --- |
| Security lead | "Will you sign our DPA and who are your subprocessors?" | Subprocessors are listed; a DPA draft does not exist | **Yes, stalls** | A DPA draft (Target 1's first blocker) |
| Security lead | "Do you have a pen test or SOC 2?" | No third-party attestation | **Yes for a multi-year contract** | A pen test, when one pays for it |
| Security lead | "Can our IdP control access, and remove leavers?" | SSO per company, tested; the full IdP round trip is not | No for a pilot; yes for procurement | The round-trip test with a mock IdP |
| Lawyer | "What is your liability cap and which law governs?" | Terms exist; the cap is my decision | Likely asks for changes | My lawyer's review of the terms |
| Lawyer | "Where is the data, and do you delete on exit?" | Neon + object storage, deletion path, privacy notice | No | A written exit checklist |
| Finance lead | "Can we pay annually by bank transfer?" | Stripe billing only | **Yes, stalls the paperwork** | Annual invoicing |
| Finance lead | "What SLA and remedy?" | The levels are written and backed; no credit | Asks for a credit | My decision on a credit |

That is the honest state: the product's walls hold, and the paperwork (DPA, attestation, invoicing, credit) is where a multi-year deal would currently stall.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| SSO per company with tests | `src/auth.ts`; `test/auth/sso.test.ts` (provider linked to its company, non-member refused, slug resolves only its provider) and `test/auth/sso-roundtrip.test.ts` (full OIDC round trip with a mock IdP) | ✅ |
| A user from one company's IdP can only join that company | the round-trip test: one membership, in company A | ✅ |
| Sandbox resets nightly, made-up data only, no path to real data | `sandbox.ts`, the `0 3 * * *` cron, 4 tests | ✅ |
| Demo environment with a scripted walkthrough | `venture/docs/enterprise/demo.md` | ✅ |
| `gap-analysis.md` for three target accounts | `venture/docs/enterprise/gap-analysis.md` | ✅ |
| Customer documentation (`venture/docs/product/`) | 7 documents, checked against the code | ✅ |
| Support playbook | `venture/docs/enterprise/support-playbook.md` (hours and times PROPOSED for my confirmation) | ✅ |
| Service levels backed by measurements | `venture/docs/enterprise/service-levels.md`, backed by the step 35 targets; a credit is my decision, not invented | ✅ |

## What I would do differently

- Test the SSO sign-in round trip with a mock IdP from the start, not only the registration wall: the wall is the property that matters, but the round trip is what a customer does - it was added later, when asked, and it is the test that really proves the claim.


## Practice questions

- Score: 10/10 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Reflection

- **What I learned:** the enterprise pieces are mostly walls and paperwork: SSO is worth nothing unless a provider can only reach its own company, and a sandbox is worth nothing unless it cannot reach real books.
- **What was hard and how I got past it:** the SSO plugin's server API refused the test's session header, so the test went over HTTP through `auth.handler`, the same way a browser does.
- **What I will learn next on my own:** what an enterprise buyer actually asks in a procurement call, once the gap analysis is written.
