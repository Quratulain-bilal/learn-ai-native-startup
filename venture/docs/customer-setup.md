# Customer setup - one company, end to end

Walked through 2026-12-09 with a made-up company (`co-demo-shop`) standing in for the pilot; the founder marked where it broke.

## 1. Install on the host (three ways in)

- **Plugin (Claude apps that install plugins):** the customer installs the Ledger Desk plugin. It brings the skill, the commands (`/close-status`, `/open-questions`) and the connector address. Free to install.
- **ChatGPT app (once listed):** the customer adds Ledger Desk from the directory. Same connector, same screens.
- **Direct by URL (works today):** Claude/ChatGPT settings -> Connectors -> Add custom connector -> name `Ledger Desk`, URL `https://ledger-desk-product.learn-mcp-step-01.workers.dev/mcp`, and the sign-in the workspace uses.

## 2. Sign in

The person signs in with their work account. The server resolves their company and role from the sign-in (never from anything they type in the chat). If the company's owner has restricted who may connect, a person outside those rules is refused here, before any tool or skill runs.

## 3. Administrator approval

The company's owner (the administrator) decides:
- who may connect (roles or people), in the company settings;
- which of the company's own rules the per-company skill carries (chart of accounts, approval limits, owner rules);
- the plan and its limits (closes a month, expense writes a month, users).

## 4. First work

1. The person asks for something real: "Show my October transactions."
2. Reads work even without a plan. A write or a new close on an unpaid plan returns the payment link - never a checkout inside the chat.
3. Payment happens on the plans page (`/plans`), on our site. Once Stripe confirms, the plan store is updated by the webhook and the same tools work.

## 5. Updates

- The connector updates on the server: nothing for the customer to install.
- The plugin updates as a new version (changelog entry for each); hosts pick it up by their own rules.
- The company skill updates as a new version approved by the company's owner.

## Where this broke in the walkthrough

- Step 1 by URL: the connector connected, but skills from the server were not loaded by Claude or ChatGPT (the extension is Beta) - the customer gets them through the plugin instead.
- Step 2: sign-in for a third party needs OAuth; the test-account path (an operator-enabled bearer) is not something a real customer can use. Recorded as the blocking gap in `distribution.md`.
- Step 5: no way in the chat UI yet for an owner to edit the company skill's rules; the owner would change company settings, and the skill rebuilds - the settings screen is not built.
