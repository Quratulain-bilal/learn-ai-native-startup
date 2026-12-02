import { readFileSync } from "node:fs";
import pg from "pg";

const url = readFileSync(".dev.vars", "utf8").match(/DATABASE_URL=(.+)/)?.[1]?.trim()!;
const c = new pg.Client({ connectionString: url });
await c.connect();

const mode = process.argv[2]; // "off" | "on" | "status"
if (mode === "off") {
  await c.query("ALTER TABLE notes DISABLE ROW LEVEL SECURITY");
  await c.query("ALTER TABLE notes NO FORCE ROW LEVEL SECURITY");
} else if (mode === "on") {
  await c.query("ALTER TABLE notes ENABLE ROW LEVEL SECURITY");
  await c.query("ALTER TABLE notes FORCE ROW LEVEL SECURITY");
}
const f = await c.query(
  "SELECT relrowsecurity, relforcerowsecurity FROM pg_class WHERE oid = 'public.notes'::regclass",
);
console.log("flags:", JSON.stringify(f.rows[0]));
await c.end();
