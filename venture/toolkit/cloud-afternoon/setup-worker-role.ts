// Give ledger_worker a password (dev only) and grant it what the Worker needs.
import { readFileSync } from "node:fs";
import pg from "pg";

const url = readFileSync(".dev.vars", "utf8").match(/DATABASE_URL=(.+)/)?.[1]?.trim()!;
const PASSWORD = process.env.WORKER_PASSWORD!;
if (!PASSWORD) throw new Error("WORKER_PASSWORD not set");

const c = new pg.Client({ connectionString: url });
await c.connect();
try {
  // ALTER ROLE does not accept parameters; password is a generated dev secret.
  await c.query(`ALTER ROLE ledger_worker WITH LOGIN PASSWORD '${PASSWORD.replace(/'/g, "''")}'`);
  await c.query("GRANT USAGE ON SCHEMA public TO ledger_worker");
  await c.query("GRANT SELECT, INSERT ON notes TO ledger_worker");
  const r = await c.query(
    "SELECT rolname, rolbypassrls, rolsuper FROM pg_roles WHERE rolname = 'ledger_worker'",
  );
  console.log("ledger_worker:", r.rows[0]);
} finally {
  await c.end();
}
