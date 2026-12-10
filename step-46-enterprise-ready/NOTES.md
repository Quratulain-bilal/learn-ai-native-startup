# Step 46: Enterprise Ready - NOTES

**Done when:** `gap-analysis.md` covers three target accounts (by segment) with a plan; customer documentation, a support playbook and service levels backed by measurements exist; single sign-on per company is built with Better Auth's SSO plugin and tested (a provider can only admit users to its own company); a sandbox tenant with made-up data resets nightly and a demo walkthrough exists; tenant isolation is tested; tagged `step-46-done` and pushed.

## What I did so far

1. **Single sign-on per company** - `@better-auth/sso` installed (with `--legacy-peer-deps`: an unrelated esbuild peer conflict from the agents/pi-durable stack blocked a plain install) and added to `createAuth` (`src/auth.ts`); `ssoProvider` added to the memory test tables. Test `test/auth/sso.test.ts` over HTTP: an owner registers an OIDC provider for their company and the plugin's own row is linked to that organization; the same person, removed from a second company, cannot register a provider for it, and no row is created.
2. **The sandbox tenant** - `src/platform/sandbox.ts`: one sandbox per prospect session (`sandbox-<session>`), its own in-memory adapter with made-up December rows, a port that refuses any context but the sandbox's own company, and `resetAll()` on a new nightly cron (`0 3 * * *`, both wrangler configs, branch in `scheduled()`). Tests `test/platform/sandbox.test.ts`: made-up data only, a real company's context refused, two sandboxes never share data, the nightly reset starts the next visit clean.
3. **The demo** - `venture/docs/enterprise/demo.md`: the scripted 10-minute walkthrough that sells while I am busy (it shows the worker asking instead of guessing, exact cited money answers, and no need for a customer's real data).

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| SSO per company with tests | `src/auth.ts`, `test/auth/sso.test.ts` | ✅ (the full IdP round trip is not tested: it needs a mock identity provider) |
| A user from one company's IdP can only join that company | the non-member registration refusal test | ✅ |
| Sandbox resets nightly, made-up data only, no path to real data | `sandbox.ts`, the `0 3 * * *` cron, 4 tests | ✅ |
| Demo environment with a scripted walkthrough | `venture/docs/enterprise/demo.md` | ✅ |
| `gap-analysis.md` for three target accounts | - | ⏳ |
| Customer documentation (`venture/docs/product/`) | - | ⏳ |
| Support playbook | - | ⏳ |
| Service levels backed by measurements | - | ⏳ |

## What I would do differently

- Test the SSO sign-in round trip with a mock OIDC provider from the start, not only the registration wall: the wall is the property that matters, but the round trip is what a customer does.

## Reflection

- **What I learned:** the enterprise pieces are mostly walls and paperwork: SSO is worth nothing unless a provider can only reach its own company, and a sandbox is worth nothing unless it cannot reach real books.
- **What was hard and how I got past it:** the SSO plugin's server API refused the test's session header, so the test went over HTTP through `auth.handler`, the same way a browser does.
- **What I will learn next on my own:** what an enterprise buyer actually asks in a procurement call, once the gap analysis is written.
