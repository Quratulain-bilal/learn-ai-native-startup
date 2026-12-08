# Onboarding — a new pilot company

From invitation to the first finished job. Native-first route (step 7): records are **imported** from what the shop already exports (bank statements, chart of accounts), validated and written through the governed door — never a hand edit in the database.

## Steps

| # | Step | Who | Done when |
| --- | --- | --- | --- |
| 1 | **Invitation** | Founder creates the company + invites the sponsor by email/WhatsApp | Sponsor receives a sign-in link; company exists under RLS |
| 2 | **Sign-in** | Sponsor (and optional reviewer/viewer) | Better Auth session; active company set from the membership, never from a URL |
| 3 | **Data permission** | Sponsor confirms what we may import and for which months | Written yes in the pilot agreement / contract of success |
| 4 | **Bring in existing records** | Founder (or sponsor exports) | Bank CSV + chart of accounts pass the import validator; rows land via the DSoR door with evidence IDs; malformed file is **refused** (test: bad CSV → no rows); a repeated vendor+amount row is **confirmed with the sponsor before it posts**, never decided by the system |
| 5 | **First job** | Sponsor or founder starts a close for a test period | `start_close` runs; usage row with one correlation ID |
| 6 | **Questions and exceptions** | Sponsor answers open questions | Review path works; owner can sign off |
| 7 | **MCP connector (optional)** | If they use Claude or ChatGPT | Connector installed with OAuth; tools role-gated; they never see another tenant |
| 8 | **First finished job** | Sponsor signs the close | Activation signal for `metrics.md` |

## Rules

- Company and role always come from the signed-in session (row-level security).
- Import goes through `src/dsor/` with evidence; a malformed import writes nothing.
- No pilot personal details or book data in Git — only anonymized syntheses in `evidence/pilots/`.
- Feedback after each job goes to the intake table (company ID + kind + correlation ID + short description), not to a shared spreadsheet with names.

## MCP connector (if they use an AI app)

1. Founder gives the connector URL (production).
2. Sponsor authenticates with Better Auth OAuth in Claude or ChatGPT.
3. Tools available match their role (viewer reads; reviewer writes; owner approves).
4. First ask: `list_transactions` for a closed month — proves tenant wall + data import.
