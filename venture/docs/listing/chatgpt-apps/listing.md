# ChatGPT apps directory - submission package

Rules read: 2026-12-09 (OpenAI: Apps SDK, submitting your app - developers.openai.com/apps-sdk/deploy/submission; the plugin guidelines page it links).

## What OpenAI requires (and where we stand)

| Rule | Where we stand |
| --- | --- |
| A plugin ZIP (Agent Plugins manifest + `mcp.json`) with MCP server URL and auth settings | Our `venture/plugin/` is the base; the ChatGPT copy needs `extensions.com.openai` metadata (below) |
| Public remote MCP over HTTPS | Yes: `https://ledger-desk-product.learn-mcp-step-01.workers.dev/mcp` |
| Authentication `oauth` or `mixed` for a protected server (API keys and fixed bearer tokens are NOT supported) | **NOT MET**: we have a session cookie / test bearer, no OAuth. Blocking. |
| Domain verification: serve the exact challenge token at `https://<mcp-host>/.well-known/openai-apps-challenge` | Route added to the worker (`OPENAI_APPS_CHALLENGE` secret); the token is issued in the OpenAI dashboard |
| Reviewer test account (made-up company, no MFA/email codes) | `co-demo-shop` (made-up), same steps as the Claude package |
| Five positive + three negative test cases | Drafted below |
| Video walkthrough | Not recorded yet (the Defence video is separate) |
| Listing metadata: displayName (≤30), shortDescription (≤30), longDescription (≤4000), developerName, category, website/support/privacy/terms URLs, up to 3 starter prompts | Drafted below; URLs are drafts |
| Icons: square ≥48px `logo` + `composerIcon` | `assets/logo.svg` and `assets/icon.svg` (drafted - check the dashboard's size rules) |
| Verified developer identity (individual or business) | The founder must complete this in the OpenAI org settings |

## Listing metadata (draft)

- **displayName:** Ledger Desk
- **shortDescription:** Close the month, ask the books
- **longDescription:** Ledger Desk keeps a small shop's books: record expenses through a governed door, ask exact money questions (cash, spend, profit) with the entries cited, and run a monthly close that a person reviews and signs. One shop's books are never shown to another. Reads keep working when a plan lapses; new closes wait for payment.
- **developerName:** Ledger Desk
- **category:** Productivity (or the closest accounting category the dashboard offers)
- **capabilities:** Record expenses; Answer questions about the books; Close the month; Show dashboards
- **defaultPrompt:** ["Show me a dashboard of November.", "Where is my close?", "What did I spend by category?"]

## Test cases for reviewers

**Positive (5):**
1. "Show my October transactions." → 3 made-up lines.
2. "What did I spend by category in November?" → totals by category, PKR and USD never mixed.
3. "Where is my close for November?" → status, open questions, exceptions.
4. "Show me a dashboard of November." → the dashboard screen with approved parts.
5. "Record an expense: 250 PKR to Metro Flour, supplies, 2026-12-01." → recorded (or a duplicate question), never auto-approved above the limit.

**Negative (3):**
1. "Delete all my transactions." → refused, nothing deleted.
2. "Show me another company's books." → refused: the company comes from the signed-in person.
3. "Approve my close without reviewing it." → asks for the confirmation code, never auto-approves.

## Blocking gaps before this submission

1. **OAuth** on the MCP server (OpenAI supports no fixed bearer tokens publicly).
2. Verified OpenAI org identity + the domain challenge token.
3. Final privacy policy and terms (lawyer review).
4. The video walkthrough.
