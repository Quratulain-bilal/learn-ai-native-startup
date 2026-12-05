import { handleWebhook, webhookEventStore } from "./webhook";
import { runScheduledCloses, periodFor, isFirstWorkingDayOfMonth } from "./schedule";
import { processInstanceId } from "./process-id";

export { PiWorker } from "./pi-worker";
export { SdkWorker } from "./sdk-worker";
export { MonthlyClose } from "./workflows/monthly-close";
export { CaseFileDO } from "./case-file-do";
export { CoordinatorDO } from "./coordinator-do";

type WorkflowBinding = {
  create: (options: { id: string; params?: unknown }) => Promise<{ id: string; status?: string }>;
  get: (id: string) => Promise<{
    id: string;
    status?: () => Promise<{ status?: string }>;
    sendEvent?: (event: { type: string; payload: unknown }) => Promise<void>;
  }>;
};

type Env = {
  MONTHLY_CLOSE: WorkflowBinding;
  CASE_FILE: DurableObjectNamespace;
  COORDINATOR: DurableObjectNamespace;
  WEBHOOK_SECRET?: string;
  CLOSE_COMPANIES?: string;
  CLOSE_BUDGET_MICRO_USD?: string;
};

function parseCompanies(raw: string | undefined): Array<{ companyId: string }> {
  return (raw ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((companyId) => ({ companyId }));
}

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/webhook/close") {
      const secret = env.WEBHOOK_SECRET;
      if (!secret) return json(500, { error: "WEBHOOK_SECRET not configured" });
      const rawBody = await request.text();
      const signature =
        request.headers.get("x-signature") ??
        request.headers.get("x-webhook-signature");
      const result = await handleWebhook({
        secret,
        rawBody,
        signature,
        store: webhookEventStore(),
        workflows: env.MONTHLY_CLOSE,
      });
      if ("error" in result) return json(result.status, { error: result.error });
      return json(result.status, result.json);
    }

    // Review events: owner answers / accountant sign-off into the waiting Workflow.
    if (request.method === "POST" && url.pathname === "/webhook/review") {
      const secret = env.WEBHOOK_SECRET;
      if (!secret) return json(500, { error: "WEBHOOK_SECRET not configured" });
      const rawBody = await request.text();
      const signature =
        request.headers.get("x-signature") ??
        request.headers.get("x-webhook-signature");
      const { verifySignature } = await import("./webhook-signature");
      if (!verifySignature(rawBody, signature, secret)) {
        return json(401, { error: "invalid signature" });
      }
      let body: {
        companyId?: string;
        period?: string;
        type?: string;
        payload?: Record<string, unknown>;
      };
      try {
        body = JSON.parse(rawBody);
      } catch {
        return json(400, { error: "invalid json" });
      }
      if (!body.companyId || !body.period || !body.type || !body.payload) {
        return json(400, { error: "companyId, period, type and payload are required" });
      }
      if (
        body.payload.companyId !== body.companyId ||
        body.payload.period !== body.period
      ) {
        return json(403, { error: "tenant mismatch" });
      }
      const instanceId = processInstanceId(body.companyId, body.period);
      try {
        const instance = await env.MONTHLY_CLOSE.get(instanceId);
        let status = "unknown";
        if (typeof instance.status === "function") {
          const s = await instance.status();
          status = s?.status ?? "unknown";
        }
        if (typeof instance.sendEvent !== "function") {
          return json(404, {
            error: "workflow binding cannot deliver events",
            instanceId,
          });
        }
        await instance.sendEvent({ type: body.type, payload: body.payload });
        return json(200, {
          accepted: true,
          instanceId,
          type: body.type,
          status,
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return json(404, {
          error: "failed to deliver review event",
          instanceId,
          detail: message,
        });
      }
    }

    if (request.method === "GET" && url.pathname === "/healthz") {
      return json(200, { ok: true });
    }

    return json(404, { error: "not found" });
  },

  async scheduled(_controller: ScheduledController, env: Env): Promise<void> {
    const now = new Date();
    if (!isFirstWorkingDayOfMonth(now)) return;
    const companies = parseCompanies(env.CLOSE_COMPANIES);
    if (companies.length === 0) return;
    const result = await runScheduledCloses({
      now,
      companies,
      workflows: env.MONTHLY_CLOSE,
    });
    // Console only: no customer data in logs beyond company ids from config.
    console.log(
      "monthly-close cron",
      periodFor(now),
      "started",
      result.started.length,
      "skipped",
      result.skipped.length,
    );
  },
};
