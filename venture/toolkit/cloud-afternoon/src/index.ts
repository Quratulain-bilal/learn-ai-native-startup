// Cloud afternoon toolkit Worker:
// /hello          — liveness
// /count/<company> — per-company counter in a Durable Object
// /rows           — reads Neon notes with row-level security (company from test header)

import { DurableObject } from "cloudflare:workers";

// The Durable Object class: one instance per name; the name decides whose state it is.
export class CompanyCounter extends DurableObject {
  async increment(): Promise<number> {
    const value = ((await this.ctx.storage.get<number>("n")) ?? 0) + 1;
    await this.ctx.storage.put("n", value);
    return value;
  }

  async get(): Promise<number> {
    return (await this.ctx.storage.get<number>("n")) ?? 0;
  }
}

type Env = {
  COMPANY_COUNTER: DurableObjectNamespace<CompanyCounter>;
  // The Worker role: NO BYPASSRLS, so row-level security actually applies.
  WORKER_DATABASE_URL: string;
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/hello") {
      return new Response("hello from ledger-desk-toolkit");
    }

    // /count/<company> — id of the DO is "company:<company>", so state is per company.
    const countMatch = url.pathname.match(/^\/count\/([A-Za-z0-9-]+)$/);
    if (countMatch) {
      const company = countMatch[1]!;
      const stub = env.COMPANY_COUNTER.getByName(`company:${company}`);
      const n = request.method === "POST" ? await stub.increment() : await stub.get();
      return Response.json({ company, n });
    }

    // /rows — one transaction, company from the X-Company header (toolkit only).
    if (url.pathname === "/rows") {
      const company = request.headers.get("X-Company") ?? "";
      const rows = await readRows(env.WORKER_DATABASE_URL, company);
      return Response.json({ company: company || null, rows });
    }

    return new Response("not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;

// Set the company GUC inside this transaction only (true = transaction-scoped),
// then SELECT. RLS filters rows to that company; empty company matches nothing.
async function readRows(databaseUrl: string, company: string): Promise<string[]> {
  const { Client } = await import("pg");
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT set_config('app.company_id', $1, true)", [company]);
    const res = await client.query("SELECT body FROM notes");
    await client.query("COMMIT");
    return res.rows.map((r) => r.body as string);
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    await client.end();
  }
}
