# Step 40 notes

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** `venture/plugin/` packages the shared skill, the commands (`/close-status`, `/open-questions`) and the connector with a version and CHANGELOG and no paid content (a test proves an unpaid company gets no paid work through any part of it), `venture/docs/distribution.md` separates the four deliverables, a dated listing package exists for the Claude connector directory and the ChatGPT apps directory, `customer-setup.md` is walked through, submissions (or the reason for skipping) are recorded here, and the work is committed and tagged `step-39-done`.

## What I did

- Lessons read: 16.5 (what a plugin bundles), 16.6 (shipping a version), 16.7 (one skill, three bundles); directory rules read 2026-12-09 from Anthropic's directory FAQ (moved to claude.com/docs/connectors) and OpenAI's plugin submission docs.
- venture/plugin/ v0.1.0: plugin.json (Agent Plugins 1.0.0 manifest), mcp.json (the connector only, no secrets), CHANGELOG.md, the shared skill ledger-desk-business-or-personal, the commands /close-status and /open-questions, and SVG icons for the directory.
- Paid path test (venture/product/test/plugin/plugin.test.ts, 5 tests): the manifest is well formed with a changelog entry; no secret in any file; the plugin carries no code and no paid content; an unpaid made-up company gets no paid work through any tool (a write and a close start both refused with the plans link) while reads still work; the same calls as a paid company work.
- venture/docs/distribution.md: the four deliverables separated, each with its host's rules, what it does not include, and where we stand.
- Listing packages: venture/docs/listing/claude-connector/ and venture/docs/listing/chatgpt-apps/ - listing text, screenshots to take, privacy statements from the step 33 documents, a made-up test account with reviewer steps, and a rules checklist with the date read and gaps marked.
- venture/docs/customer-setup.md: install (plugin, app, or URL), sign-in, administrator approval, first work, updates - walked through with the made-up company, and where it broke.
- Worker: the OpenAI domain-verification route /.well-known/openai-apps-challenge (env OPENAI_APPS_CHALLENGE), with a test.

## Submissions

**Not submitted yet - both deferred, with reasons (2026-12-10).**

- **Claude connector directory: deferred.** Submission goes through the developer portal (claude.ai/directory/manage) and requires a paid Claude plan, which I do not have. Everything else is ready: OAuth works (durable), the listing package is drafted, the connector was tested in Claude, privacy/terms/support pages are live.
- **ChatGPT apps directory: deferred.** OpenAI requires a payment method for organization verification (domain challenge token), which I do not have. The listing package is drafted.

**Direct installation by URL works today** (no directory needed): customers add `https://ledger-desk-product.learn-mcp-step-01.workers.dev/mcp` as a custom connector.

## What changed after the first deploy (2026-12-10)

- **OAuth "Unknown app" fixed:** the OAuth store was memory-only, so a client registered in one request was lost in the next (different Worker isolate). It is now `OAuthStoreDO`, a Durable Object (wrangler migration v4), shared by every isolate; the OAuth test runs against the real binding.
- **Consent form fixed:** `response_type` and `code_challenge_method` were missing from the hidden fields, so Allow failed with `unsupported_response_type`; the test now posts the form exactly as the browser does.
- **Dashboard amounts readable:** the payload keeps millionths for the screen but adds a `text` field (exact decimal) and an `amountUnit` note, so the model does not misread 18,000 as 18,000,000,000.
- **Support contact** added to /support and the listings (placeholder in the repo; the real email goes in only when submitting, never committed).
- Still open: the consent page uses the demo sign-in fields (OAUTH_DEMO) until Better Auth sign-in is connected.

## What I would do differently

- Build OAuth into the connector earlier (step 18/20 era), so this step ends with a submission instead of a blocked one.

## Gilsdorf grades

| Area | Grade | Evidence |
| --- | --- | --- |
| Plugin packaging | 9/10 | Standard manifest, version, changelog, commands, connector, no secrets (tested) |
| Paid path | 9/10 | Unpaid refused with the plans link, reads open, paid works - all tested |
| Listing packages | 8/10 | Both directories drafted with dated rules and gaps marked; screenshots and video pending |
| Customer setup | 8/10 | Full walkthrough with a made-up company; three breaks recorded |
| Real submissions | 2/10 | Blocked: OAuth, verified identity, lawyer-reviewed terms |
| Overall | 7.5/10 | The packages are real and tested; the directory submissions wait on OAuth and founder actions |


## Practice questions

- Score: 10/11 - answered on my own, without AI (13 Dec 2026).
- Miss: Q6 - Domain 4, Building Universal AI Applications (4.11 Search with pgvector, Skills over MCP and Distribution); re-read "Key concepts".

## Reflection

- What I learned: a plugin is a free door to paid work - the paid check must stay on the server, and the plugin must carry no code that could do the work itself.
- What was hard and how I got past it: the two directories' rules are long and move; I read them from their official pages, dated them, and marked every rule we do not meet instead of pretending.
- What I will learn next on my own: OAuth for MCP (so the directories can accept us) and how each host's review process actually behaves.
