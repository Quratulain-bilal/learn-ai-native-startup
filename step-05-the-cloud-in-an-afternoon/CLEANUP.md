# CLEANUP — Step 5 resources and how to delete them

Every resource we created for this step, and how to remove it. **You delete each one yourself, one at a time** — Claude walks you through and confirms each is gone. Nothing is deleted automatically.

## What exists right now

| # | Resource | Where | Why it was made |
|---|---|---|---|
| 1 | Worker `ledger-desk-toolkit` | Cloudflare Workers (account `556511ed0f3173393fa9798f4abb8364`) | Deployed `/hello`, `/count/<company>`, `/rows` |
| 2 | Durable Object namespace `COMPANY_COUNTER` (SQLite class `CompanyCounter`) | Cloudflare, bound to the Worker | One counter object per company |
| 3 | Secret `WORKER_DATABASE_URL` | Cloudflare → Worker → Settings → Variables and Secrets | Neon connection string for the Worker (never in git) |
| 4 | Table `public.notes` (4 fake rows) | Neon database `neondb` | Tenant-isolation demo |
| 5 | Role `ledger_worker` (login, no BYPASSRLS) | Neon | The Worker's database role; RLS applies to it |
| 6 | Local folder `venture/toolkit/cloud-afternoon/` | This repo (including git-ignored `.dev.vars`, `.wrangler/`, `node_modules/`) | Step 5 code and local secrets |

Not deleted (kept for later steps): the Neon **database** itself (`neondb`) and your Cloudflare **account**. Billing alert stays on.

## How to delete each one (in order)

### 1. Delete the Cloudflare Worker (takes the Durable Object with it)

1. Open https://dash.cloudflare.com → left menu **Workers & Pages**
2. Click **ledger-desk-toolkit**
3. **Settings** tab → scroll to the bottom **Delete Worker**
4. Confirm the name when it asks

CLI alternative (run in `venture/toolkit/cloud-afternoon/`):

```bash
npx wrangler delete ledger-desk-toolkit
```

**Confirm it is gone:** `npx wrangler list` should no longer show `ledger-desk-toolkit`.

### 2. Confirm the secret died with the Worker

Secrets belong to the Worker. After step 1 there is nothing to delete separately.

**Confirm:** in the dashboard, Workers & Pages no longer lists the Worker.

### 3. Drop the Neon table `notes`

In the Neon console (https://console.neon.tech) → your project → **SQL Editor**:

```sql
DROP TABLE IF EXISTS public.notes;
```

Run, then:

```sql
SELECT to_regclass('public.notes') AS gone;  -- returns NULL when it is gone
```

### 4. Drop the Neon role `ledger_worker`

Same SQL Editor:

```sql
DROP ROLE IF EXISTS ledger_worker;
```

Confirm:

```sql
SELECT rolname FROM pg_roles WHERE rolname = 'ledger_worker';  -- no rows
```

## Local files (optional, safe to keep)

- `.dev.vars` — git-ignored secrets; delete when you no longer need to run this toolkit locally: delete the file `venture/toolkit/cloud-afternoon/.dev.vars`
- `node_modules/`, `.wrangler/` — build/cache junk; regenerable; also git-ignored

## Rotation (recommended after the step)

The Neon owner string and `ledger_worker` password live only in git-ignored files and the Wrangler secret. After deleting the Worker and the role, you can rotate the owner password in the Neon console if you want them dead everywhere.
