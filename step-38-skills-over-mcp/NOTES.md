# Step 38 notes

**Done when:** a shared skill and per-company skills are served over MCP with the standard extension (tenant-checked, privately cached), versions are drafts until approved (expert for shared, owner for per-company) with approvals in the audit log, each company's owner decides who may connect (enforced at sign-in, tested), company A's skill is never listed or served to company B (tested), the apps tested are recorded with `skills.png`, and the work is committed and tagged `step-38-done`.

## Client support tested

| App | Skills over MCP supported? | What it did |
| --- | --- | --- |
| Claude (web, connected connector) | No (2026-12-09) | Did not load the skills from the server; searched documents instead and honestly said the approval limits and chart of accounts were not found. The skills ARE served (`skills/list` returns 2, private) - the app just does not load them yet. Fallback: the skill can ship inside the plugin (step 39). |
| ChatGPT (web) | Not observed (2026-12-09) | Answered from general knowledge about fuel expenses; no connector call in the answer, so the skill was not loaded either. |

## What I did

## What I would do differently

## Gilsdorf grades

| Area | Grade | Evidence |
| --- | --- | --- |

## Reflection

- What I learned:
- What was hard and how I got past it:
- What I will learn next on my own:
## Progress 2026-12-09

- Lessons read: 20.11, 20.12, 20.13. Extension id: io.modelcontextprotocol/skills (skills/list, skills/get, resources/read on skill://name/path, manifests with SHA-256, public/private caching, batched versions).
- docs/skills-over-mcp.md: shared skill = expert's business-or-personal method (prefixed name); per-company = chart of accounts, approval limits, owner rules; who approves each; private caching; connection rules by the owner.
- Tests first (test/skills/skills.test.ts, 6): A's skill never listed/served to B, caller-dependent results private (shared reads public), drafts never served, approval in the audit log with version + manifest hash, person outside the owner's rules refused, company skill built only from its own settings.
- Built: src/skills/index.ts (store with versions/drafts/approvals, manifest, company skill builder, connection rules), skills/list + skills/get handlers and a skill:// resource template on the MCP server, extension declared in capabilities, migration 0034_company_skills.sql (RLS), demo seeds in src/index.ts, owner-rules check at sign-in.
- Live on staging: skills/list returns 2 skills (shared v1 + company v1), all private; resources/read of skill://ledger-desk-company-rules/SKILL.md returns the company file with private cacheScope. Full suite: 392 passed / 1 skipped; tsc clean.
- Decision logged (share/keep). Provisional: the shared skill's v1 approval was seeded by the founder; the qualified expert must approve before real customers.
- Pending: testing in Claude/ChatGPT and the skills.png screenshot.
