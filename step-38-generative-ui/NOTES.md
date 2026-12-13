# Step 38 notes

**Deployed:** staging `https://ledger-desk-staging.cloud-afternoon.workers.dev` · production `https://ledger-desk-product.learn-mcp-step-01.workers.dev`

**Done when:** the parts library (4-6 approved parts) and a `show_dashboard` tool built with the standard MCP Apps API work in Claude and ChatGPT, the model can choose only approved parts and fixed-list data queries while the server fetches every value as the signed-in person (with tests for injection, cross-tenant isolation, payload size and accessibility), the status screen is rebuilt from the same parts and links to the step 22 review screen and step 23 long work, the 20-intent eval scores at least 17/20 with every miss explained and its intents added to the step 34 eval set, the text answer exists for every screen, and the work is committed and tagged `step-37-done`.

## What I did

## What I would do differently

## Gilsdorf grades

| Area | Grade | Evidence |
| --- | --- | --- |


## Practice questions

- Score: 11/11 - answered on my own, without AI (13 Dec 2026).
- Misses: none.

## Progress 2026-12-09

- Lessons read: 20.10, 20.15, 20.7 (20.4/20.5 refreshed from step 22).
- docs/parts.md: customer questions with no screen, five approved parts (status_board, comparison, trend, action_list, figure) and the fixed query list.
- Built tests-first: src/dashboard/model.ts (enums, pairing rules, zod schema with field descriptions), src/dashboard/fetch.ts (server fetches every value via the tenant-checked tools; spend comparisons computed exactly in code from the company's rows), show_dashboard tool (viewer role, readOnly), execute case with payload budget, screens/dashboard (React parts + MCP App entry), dashboard shell, build script builds both bundles, registered as ui://ledger-desk/dashboard.html + app resource.
- 17 dashboard tests pass (approved lists, no model data, script as text, cross-tenant, click = registered tool, budget, max 4 parts, text answer; a11y source + shell checks). Full suite green after updating the 17-tools test to 18.
- Intent eval: evals/intents.jsonl (20 intents, 3 no-screen) + build-intents.mjs + promptfooconfig.intents.openai.yaml (gpt-4o) and .claude.yaml. Score: **18/20**. Misses explained: (1) 'what to fix before closing' -> model called list_open_questions (the same list as text; the screen adds click-through); (2) 'top 5 suppliers in a table' -> ask_books (it already computes supplier totals as text). Description changes made during tuning: parts/query meanings in the schema, table/board/list preference in the tool description. Added to the weekly eval workflow.
- Deployed staging (multiple) and prod (99647079).
- Pending: claude.png / chatgpt.png / text.png (the founder's pass in Claude and ChatGPT with the screen on and off), then the co-founder question round, commit and tag.

## Reflection

- What I learned: the model chooses only from approved parts and fixed queries, and every value is fetched server-side as the signed-in person - a screen is a view over checked tools, never a new door.
- What was hard and how I got past it: lifting the intent eval to 18/20 took tuning the schema's part/query meanings and the tool description, not a bigger model.
- What I will learn next on my own: how Claude and ChatGPT surface MCP App resources, and how to capture the host screenshots honestly.
