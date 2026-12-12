# Distribution - four deliverables, not one package

Ledger Desk reaches customers four ways. They are related but not interchangeable; each has its own host, rules and review. Read: 2026-12-09.

| # | Deliverable | What it ships | Who it reaches | Its own rules and review | What it does NOT include |
| --- | --- | --- | --- | --- | --- |
| 1 | **Plugin** (`venture/plugin/`, v0.1.0) | Shared skill `ledger-desk-business-or-personal`, commands `/close-status` and `/open-questions`, the connector address (`mcp.json`) | Customers in Claude apps that install plugins | Agent Plugins 1.0.0 manifest; Claude Code plugin format for commands; no secrets in files | Anything paid: no tools, no books, no rules engine - all of that is on the server behind the paid check |
| 2 | **Claude connector directory listing** | Listing text, screenshots, privacy/data-use statements, test account + steps | Anyone browsing Claude's connector directory | Anthropic's directory policy and submission guide (claude.com/docs/connectors) | The plugin's commands; directory listings review the remote MCP server |
| 3 | **ChatGPT app submission** | The same remote MCP server + its MCP Apps screens, as a plugin ZIP with `extensions.com.openai` metadata | ChatGPT users browsing the apps/plugin directory | OpenAI plugin guidelines: OAuth (`auth.type` oauth/mixed), domain verification, 5 positive + 3 negative review cases, a video walkthrough, reviewer credentials | Bearer-token auth (OpenAI does not support fixed bearer tokens for public remote MCP), the Claude-specific screens' host APIs |
| 4 | **Direct installation by URL** | The connector URL `https://ledger-desk-product.learn-mcp-step-01.workers.dev/mcp` | Customers (or their admins) who add a custom connector themselves | The host's custom-connector rules (user's own Claude/ChatGPT workspace) | Directory review; the listing; the plugin commands |

**The paid path is the same in all four:** every connector call runs the server's paid check (step 37). The plugin and the listings carry no paid content, so a free install is a free door to paid work.

## Where we stand (2026-12-09)

- #1: built and tested (plugin tests: 5/5; unpaid company gets no paid work through any tool).
- #2: listing package drafted (`listing/claude-connector/`); OAuth now implemented (PKCE + DCR + discovery metadata + 401 resource metadata, tested); privacy, terms and support pages served by the worker (`/privacy`, `/terms`, `/support`, drafts until a lawyer reviews them); submission is the founder's, after review.
- #3: listing package drafted (`listing/chatgpt-apps/`); OAuth now implemented; privacy/terms/support URLs served by the worker; still needs the founder's verified OpenAI org, lawyer-reviewed terms, a website URL and the video walkthrough.
- #4: works today (the staging/prod URL) - the walkthrough is `customer-setup.md`.
