# The connector and the plugin

Ledger Desk works inside the AI apps you already use, and on WhatsApp.

## The MCP connector (Claude, ChatGPT and other hosts)

- The product is a remote **MCP server** at `/mcp` - standard MCP only, so it works in Claude, ChatGPT and any other host that speaks MCP.
- **Sign-in is OAuth** through our own door (Better Auth): the host discovers the authorization server from `/.well-known/oauth-protected-resource`, you sign in once, and the host keeps the token. The same company and role rules apply as on the web.
- **The tools** are the worker's: ask the books, record an expense, a sale, a repayment, a bank statement import, the close, the review screen, the dashboard. Each tool's description is written for the model; the role check runs on the server.
- **Skills over MCP**: the expert's method is served as a skill the host can load, so the model follows the shop's approved way of working.
- **Apps (screens)**: in hosts that support MCP Apps, the review and dashboard screens render inside the chat; every screen also has a text answer.

## WhatsApp

The shop's channel: a message or a receipt photo goes to the worker, and the answer comes back in the chat. A phone number is linked to one verified member by a one-time code, and approvals only happen through signed links - never by a WhatsApp message alone.

## The plugin

For hosts with a plugin directory (Claude Code plugins and similar), the package in `venture/plugin/` bundles the connector and the skill. The plugin is host-neutral: it carries no host-specific auth metadata.
