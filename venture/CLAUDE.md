# Ledger Desk

The working name of this venture is **Ledger Desk**.

## Version pins

The following exact package versions are pinned for this venture. Claude Code or Codex must not guess APIs or update versions without your review.

- `agents` 0.34.x
- `@earendil-works/pi-durable` 1.6.x
- `@earendil-works/pi-ai` 1.6.x

## AI instructions

Before using any API from the installed packages, read the installed Pi Durable and pi-ai documentation. The docs are in `node_modules/@earendil-works/pi-durable/README.md` and `node_modules/@earendil-works/pi-ai/README.md`. This stops Claude Code or Codex from making up behaviours that could lose data or cost money.

Do not `commit` or `push` from this repository. Review, commit and push in GitHub Desktop.

## Venture-specific rules

- This venture is a **Universal AI Application**: one product with a shared core the founder owns and two faces (standalone AI Worker and MCP Apps inside Claude/ChatGPT).
- The core (sign-in, tenant module, Neon under row-level security) is owned; the faces are hosted by the AI apps.
- MCP and skills are core (steps 4 and 21). The product is an MCP connector (step 21).
- Durable Objects need Workers Paid ($5/mo); Neon free tier is enough for this venture's data.
- All customer records stay in Neon; never move customer data to the AI app.

## Daily work

- Every step opens with `> 🦄 **One human and AI: the three roles Claude Code or Codex plays in this step.**`
- Talk it through with your co-founder before big changes.
- Improve, check and commit only after the step's "Done when" is met.
- Record decisions in `venture/docs/decision-log.md`.
- Never commit or push without reviewing.

## Reference stacks

The academy teaches on the **reference stack**: Pi Durable, Cloudflare Workflows and Neon. Your memo chooses your **production stack**. If it chooses Claude Managed Agents or the OpenAI Agents SDK, you may build on that instead from step 18 on, keeping each step's tests. Graders grade the behaviour the tests prove and your reasoning in the memo, never the library.
