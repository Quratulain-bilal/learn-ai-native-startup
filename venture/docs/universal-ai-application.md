# Ledger Desk against the five tests of a Universal AI Application (step 50)

Each test, the evidence, and whether we pass it today.

| # | Test | Evidence | Pass? |
| --- | --- | --- | --- |
| 1 | **Works where customers work**: the core job from Claude and from ChatGPT through our MCP connector and apps | The remote MCP server (`src/mcp/server.ts`), OAuth through Better Auth, the tools registry, MCP App screens (`src/screens/`), connector evals (`evals/connector/`), `client-matrix.md` | ✅ in Claude; ChatGPT is documented through standard MCP but its live check is listed in `client-matrix.md` |
| 2 | **Works on its own**: the standalone AI Worker does the job with no AI app open, people approve through signed links, email or our site | The Pi Durable worker (`pi-worker.ts`), the WhatsApp channel (`channels/whatsapp.ts`), signed approval links (`approval.ts`), the web sign-in and API (`/api/v1`) | ✅ |
| 3 | **One core**: both faces call the same tool layer, rules and database | One registry (`src/tools/index.ts`), one door (`src/dsor/`), one tenant module; the MCP server and the worker both call `executeTool` | ✅ |
| 4 | **You own it**: logic, knowledge, data and customers on accounts we control; a model or host can change without rewriting the core | Our Cloudflare/Neon accounts, the KSoR in our repo, the DSoR port with swappable adapters (Xero live-tested), the model behind a provider interface (`sdk-worker.ts`) | ✅ (a new model or host still means rerunning evals) |
| 5 | **Safe for every company, in every channel**: the same sign-in, roles, tenant walls and checks from every door; a cross-tenant leak fails the step | The cross-tenant suite (CI), RLS with a non-bypass role, the role contract in code, approvals by signed link, the webhook per-company isolation test | ✅ |

## Not yet passed, named plainly

- Test 1's ChatGPT live check: the connector follows standard MCP, but the live run inside ChatGPT is the remaining check (`client-matrix.md`).
- The external adapter's sandbox run exists for Xero; QuickBooks is not available in Pakistan.
