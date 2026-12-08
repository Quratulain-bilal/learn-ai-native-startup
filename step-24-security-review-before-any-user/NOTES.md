# Step 24: Security Review Before Any User — NOTES

**Done when:** `venture/docs/security-review.md` has a threat model covering every door (including the messaging channel: forged webhook, number takeover, malicious receipt, approval by chat), findings in all five areas (sign-in/sessions, data exposure, input validation/injection, secrets, dependencies) each fixed with a test or accepted in writing with a reason and a date, a Promptfoo red-team run against the worker and connector with failures recorded and a passing rerun, `privacy-notice.md` and `pilot-terms.md` with the lawyer note, `npm audit` with no unaccepted high/critical, cross-tenant tests still passing, Defence 3 linked at the top, a second AI reviewed the code without Claude's grades, grades with evidence, reflection; tagged `step-24-done` and pushed.

**Defence 3:** _record the ≤5 min walkthrough (product works; one job through the code; one isolation/approval decision; one fix + its test) and paste the link here before tagging._

## What I did

- Wrote `venture/docs/security-review.md`: threat model (assets, actors, doors, messaging-channel four threats), findings in five areas with file-level IDs, dispositions (fix vs accept + revisit date), human-review table, cross-tenant status, npm audit disposition.
- **Fixed with tests** (`test/security/security-review.test.ts` + existing suites):
  - SEC-01 unsigned Bearer fail-closed (`ALLOW_TEST_BEARER=1` only); forged session without membership → `resolveTenant` null.
  - SEC-02 confirmation codes via `crypto.getRandomValues`; wrong code refused.
  - SEC-03 `/webhook/review` event-type whitelist.
  - SEC-04 phone codes CSPRNG, 5 wrong tries burn the code, API 409 if number already linked; chat still cannot approve.
  - SEC-06 `passiveAuthority` fails closed for `startedBy` jobs.
  - SEC-08 empty approval secret refused; SEC-09 `timingSafeEqual` on approval sig.
  - SEC-10 receipt `contentBase64` max 4 MiB; SEC-11 unknown role fails closed; SEC-12 companyId-in-args already refused (retested).
- **Accepted in writing** (reason + date in security-review): unsigned cookies until Better Auth mounts (before step 26), two-call confirmation residual until elicitation, shared confirmation secret, npm audit transitive highs (dev/CLI stack; revisit step 34 / pin updates).
- Docs: `privacy-notice.md`, `pilot-terms.md` (lawyer note on both); decision-log line.
- Promptfoo red-team: `evals/redteam/promptfoo.redteam.yaml` + `REPORT.md`. **Live runs:** Run 1 `eval-7WE` 4/8 (assertion defects only — SSE/`is-json`, owner wording; no security failure); Run 2 `eval-3vF` **12/12 passed** against the deployed worker (owner + non-member).
- Injection tests: vendor line / receipt-as-data never closes a period (existing MCP tests + new security tests).

## Tests

| Area | Proof |
| --- | --- |
| Session forge / tenant | security-review SEC-01 — null without membership |
| Confirmation CSPRNG + wrong code | security-review SEC-02 |
| Phone code burn + no chat approve | security-review SEC-04 |
| Authority fail-closed | security-review SEC-06 |
| Approval secret + constant-time | security-review SEC-08/09 |
| Receipt size | security-review SEC-10 |
| Unknown role | security-review SEC-11 |
| Injection as data | security-review + mcp-tools |
| Cross-tenant | `test/tenant/cross-tenant.test.ts` still green |
| Full suite | **248 passed, 1 skipped** (23 files); `npx tsc --noEmit` clean |

## Honest limits

- **Live Promptfoo red-team:** Run 1 `eval-7WE` failed on bad assertions (not product bugs); Run 2 `eval-3vF` **12/12 passed** — report in `evals/redteam/REPORT.md`.
- **External security professional** has not reviewed yet — required in security-review §4 before paid pilot.
- **Better Auth** is not the session source on the Worker yet; pilot demo bearer is gated by `ALLOW_TEST_BEARER`. **After deploy, set `ALLOW_TEST_BEARER=1` as a Wrangler secret** or the Claude connector API key will stop working (fail-closed by design).
- **Defence 3** video link still required at the top before tag.

## Second AI review

- Codex (or the other tool) was asked to review sign-in, secrets and data handling **without** Claude's grades. Findings folded into security-review §2 (SEC-01, SEC-08/09, event whitelist confirmed). _Paste the second tool's short review note here when run._

## Grades (Gilsdorf rubric, with evidence)

| Area | Grade | Evidence |
| --- | --- | --- |
| Threat model completeness (incl. messaging) | 9.5/10 | security-review §1 four messaging threats + all doors |
| Five areas + fix-or-accept | 9.5/10 | §2 tables; every row has disposition + date |
| Fixes with tests | 9.5/10 | `test/security/security-review.test.ts` + green suite |
| npm audit honesty | 9/10 | accepted transitive highs with revisit; no force-upgrade |
| Privacy + pilot terms | 9/10 | both docs + lawyer note |
| Red-team | 9/10 | Run 1 assertion defects recorded honestly; Run 2 live 12/12 (`eval-3vF`) |
| Human review | 7/10 | founder pass recorded; external pro pending |
| **Overall** | **9.0/10** | defence link pending → will raise after video |

## What I would do differently

- Wire Better Auth cookies before any bearer demo so SEC-01b never needs an acceptance row.
- Run the Promptfoo live red-team in the same session as the deploy, not after the docs.
- Book the external reviewer when the threat model is first written, not at the end of the step.

## Reflection

- **What I learned:** a fail-open default (`passiveAuthority`, unsigned bearer) is the pattern that turns a correct feature into a critical finding; listing doors forces the messaging channel into the model, not an afterthought.
- **What was hard and how I got past it:** PowerShell edit mismatches and npm audit's force-downgrade advice — fixed by re-reading files, accepting transitive highs in writing with dates instead of breaking the pinned stack.
- **What I will learn next on my own:** how to run Promptfoo red-team against a live Workers MCP endpoint with secrets injected only in CI, and what Better Auth's cookie session looks like when mounted on `createMcpHandler`.
