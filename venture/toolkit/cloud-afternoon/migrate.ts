// Run the migration and show the result. Local/dev only.
import { readFileSync } from "node:fs";
import pg from "pg";

const vars = readFileSync(".dev.vars", "utf8");
const url = vars.match(/DATABASE_URL=(.+)/)?.[1]?.trim();
if (!url) throw new Error("DATABASE_URL missing in .dev.vars");

const sql = readFileSync("migrations/0001_notes.sql", "utf8");

const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  await client.query(sql);
  const rows = await client.query("SELECT company_id, body FROM notes ORDER BY company_id, body");
  console.log("rows:", JSON.stringify(rows.rows, null, 2));
  const rls = await client.query(
    "SELECT relrowsecurity, relforcerowsecurity FROM pg_class WHERE relname = 'notes'",
  );
  console.log("RLS enabled/forced:", rls.rows[0]);
} finally {
  await client.end();
}
