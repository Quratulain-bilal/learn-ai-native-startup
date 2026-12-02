// Prove the tenant wall. Each check runs in its own transaction with its own GUC.
// Run with: npm test

import { describe, expect, it, beforeAll, afterAll } from "vitest";
import { readFileSync } from "node:fs";
import pg from "pg";

const vars = readFileSync(".dev.vars", "utf8");
// Tests run as the worker role: NO BYPASSRLS, so RLS actually applies.
// (The owner role has BYPASSRLS on Neon and would see every row.)
const url = vars.match(/WORKER_DATABASE_URL=(.+)/)?.[1]?.trim();
if (!url) throw new Error("DATABASE_URL missing in .dev.vars");

const client = new pg.Client({ connectionString: url });

beforeAll(async () => {
  await client.connect();
});
afterAll(async () => {
  await client.end();
});

// Read as one company inside a single transaction (GUC is transaction-scoped).
async function readAs(company: string | null): Promise<string[]> {
  await client.query("BEGIN");
  try {
    if (company !== null) {
      await client.query("SELECT set_config('app.company_id', $1, true)", [company]);
    }
    const res = await client.query("SELECT body FROM notes ORDER BY body");
    await client.query("COMMIT");
    return res.rows.map((r) => r.body as string);
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  }
}

describe("row-level security (tenant wall)", () => {
  it("test 1: as company A, returns only A's rows", async () => {
    const rows = await readAs("shop-a");
    expect(rows).toEqual(["A bought flour 4250", "A paid rent for March"]);
    expect(rows.some((r) => r.startsWith("B "))).toBe(false);
  });

  it("test 2: as company A, asking for company B's rows returns nothing", async () => {
    // Even an explicit WHERE company_id = 'shop-b' is filtered by RLS first.
    await client.query("BEGIN");
    try {
      await client.query("SELECT set_config('app.company_id', $1, true)", ["shop-a"]);
      const res = await client.query("SELECT body FROM notes WHERE company_id = 'shop-b'");
      await client.query("COMMIT");
      expect(res.rows).toEqual([]);
    } catch (e) {
      await client.query("ROLLBACK");
      throw e;
    }
  });

  it("test 3: no company set returns nothing, not everything", async () => {
    const rows = await readAs(null);
    expect(rows).toEqual([]);
  });
});
