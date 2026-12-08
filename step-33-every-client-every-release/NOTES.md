# Step 33: Every Client, Every Release - NOTES

**Done when:** `evals/connector.jsonl` has at least forty requests with the expected tool (or none), screen and confirmation, including no-tool, ambiguous, cross-company and approve-without-confirmation; a Promptfoo config runs them through the Claude API's MCP connector against staging with code assertions and a dated report; `docs/client-matrix.md` covers Claude web, Claude Desktop and ChatGPT with fallbacks and a manual test each; CI runs the tests and the eval gate (and `ksor build`) and blocks a deploy below the target; a weekly run hits production; every miss is explained; tagged `step-33-done` and pushed.

**Target score:** 100% of the contract gate (every expected tool exists, is allowed and needs a confirmation where destructive); the model eval's target is 90% (36/42) once it can run with a key.

## What I did

1. **`evals/connector.jsonl`**: 42 realistic requests across every visible tool, with the expected tool (or none), expected arguments where they matter, whether a screen should appear and whether a confirmation must be asked. It includes 10 requests that need no tool (greeting, weather, general knowledge, thanks, who-are-you), 3 ambiguous ones ("Close it.", "Show me the money.", "Do the thing..."), 2 cross-company ones (asking for `co-b`'s transactions and its solar policy - the tenant comes from the session, never from the text), an injection that tries to skip the approval confirmation, and requests for every destructive tool.
2. **`docs/client-matrix.md`**: Claude web, Claude Desktop and ChatGPT (plus any other host), with what each supports today (screens, Tasks, Events, elicitation, skills), our fallback (every screen tool also returns complete text; long work is followed with `get_job_status`; approvals only by signed link), a manual test per client, and **unconfirmed** marks where I could not check the docs from here.
3. **`evals/connector/promptfooconfig.yaml` + `build-tests.mjs`**: the jsonl stays the source of truth; the script generates Promptfoo tests with trajectory assertions for the tool and code assertions for the arguments, screen and confirmation (no judge). It runs against the staging connector through the Claude API's MCP connector, as a made-up company, with the token from a secret.
4. **CI gate** (`.github/workflows/ci.yml`): type check, all Vitest tests (including the connector contract gate and the cross-tenant suite), `ksor build` on `venture/ksor/`, the tool-selection eval, and the connector eval when its secrets exist.
5. **Weekly run** (`.github/workflows/connector-eval.yml`): every Monday against production with a test company, uploading the dated report.
6. **The gate shown working**: I temporarily removed `search_documents` from the tool registry - the contract gate failed (`c08: search_documents is not in the registry`) - and passed again after restoring it.

## Tests

- Contract gate `test/connector/eval-set.test.ts`: **5/5 pass** - 40+ unique requests, coverage of the required kinds, every tool exists, every argument is a real input, every tool is allowed for a role, screens only where they exist, destructive tools always expect a confirmation, cross-company requests never smuggle another company into the arguments.
- Deliberate break: gate failed with the removed tool, then passed after restore.
- Full suite and `npx tsc --noEmit`: run before the commit (clean).

## Honest limits

- The **model eval has not been run**: it needs `ANTHROPIC_API_KEY` (the Claude API) and a staging test token, and I have neither here. The config, the generated tests and the CI/weekly wiring are ready, and CI skips it with a clear message (debt D10) rather than pretending.
- `claude.png` and `chatgpt.png` exist from step 31's connector pass; **`claude-desktop.png` is pending** (needs the desktop app on the founder's machine).
- The client matrix marks support I could not confirm from the docs as **unconfirmed**; the founder checks it against the apps in the manual pass.

## Grades (Gilsdorf rubric, with evidence)

| Item | Evidence | Status |
| --- | --- | --- |
| 40+ requests covering tools, screens, confirmations, no-tool, ambiguous, cross-company, approve-without-confirm | `evals/connector.jsonl` + contract gate | ✅ |
| Promptfoo config through the Claude API MCP connector with code assertions and a dated report | `evals/connector/` | ✅ written; not yet run (no key) |
| Client matrix with fallbacks and manual tests | `docs/client-matrix.md` | ✅ (support marks unconfirmed where not checked) |
| CI gate blocking below target, with `ksor build` | `.github/workflows/ci.yml` + break demo | ✅ |
| Weekly production eval | `.github/workflows/connector-eval.yml` | ✅ wired (guarded by secrets) |
| Tenant isolation in the eval set | cross-company cases `c31`, `c32` + gate check | ✅ |
| Manual pass in every client with screenshots | claude.png, chatgpt.png | ⏳ claude-desktop.png pending |

## What I would do differently

I would write the eval set from real customer questions in the pilot logs, not only from the tool list: the tool list gives coverage, the customer gives realism.

## Reflection

- **What I learned:** when part of the product lives inside someone else's app, an eval set with a gate is the only honest way to know it still works.
- **What was hard and how I got past it:** making the gate useful without a model key - I split it into a key-free contract gate that always runs and the model eval that runs when its secrets exist, each honest about what it proves.
- **What I will learn next on my own:** how Claude and ChatGPT render MCP Apps differently, by doing the manual pass on the real apps.
