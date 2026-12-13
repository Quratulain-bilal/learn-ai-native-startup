import { DurableObject } from "cloudflare:workers";
import { BACKGROUND_CONTEXT } from "@earendil-works/chord/context";
import { fauxProvider } from "@earendil-works/pi-ai";
import { createModels } from "@earendil-works/pi-ai/models";
import { groqProvider } from "@earendil-works/pi-ai/providers/groq";
import {
  AssistantEntry,
  Harness,
  createRegistry,
  defineExtension,
  defineTool,
  section,
} from "@earendil-works/pi-durable";
import { openDurableObjectSqliteStorage } from "@earendil-works/pi-durable/storage/sqlite/cloudflare";
import { obj, str } from "@earendil-works/pi-schema";
import { conversationObjectName, parseConversationObjectName as parseName } from "./conversation";
import { spendOnSupplies } from "./supplies";
import { createFakeDoor, type DsorDoor, type TenantContext } from "./dsor";
import { defaultControls } from "./ksor/controls";
import { applyFlowWithModel, MemoryPlaceholderStore, type FlowResult } from "./privacy";
import { httpFilter } from "./privacy/filter";
import { NeonPlaceholderStore } from "./privacy/neon-store";
import { neonHttpQuery } from "./neon/http-sql";

/**
 * One Durable Object per conversation. The name encodes company and
 * conversation, so state can never claim a company other than the one
 * in the name. No conversation data lives at module scope (33.8 #5).
 */

export interface Env {
  PI_WORKER: DurableObjectNamespace;
  MODEL_PROVIDER?: string;
  PI_MODEL_ID?: string;
  /** Fixed test company until step 20 wires the verified token. */
  TEST_COMPANY_ID?: string;
  /** The privacy filter service (step 31); when set, conversation input is masked before the model. */
  PRIVACY_FILTER_URL?: string;
  NEON_DATABASE_URL?: string;
}

/** Look up the stub for one conversation (name from company + conversation). */
export function getConversationStub(
  ns: DurableObjectNamespace,
  companyId: string,
  conversationId: string,
): DurableObjectStub {
  return ns.get(ns.idFromName(conversationObjectName({ companyId, conversationId })));
}

export class PiWorker extends DurableObject<Env> {
  #harness: Harness | undefined;
  #root: any;
  #faux: ReturnType<typeof fauxProvider> | undefined;
  #model = { provider: "groq", modelId: "openai/gpt-oss-120b" };
  /** Company this object serves; from the name, never from tool input. */
  readonly companyId: string;
  readonly conversationId: string;
  /** Tool-call count for this conversation only (test probe). */
  toolCalls = 0;
  /** The company's door; adapter from settings, never from tool input. */
  #door: DsorDoor | undefined;
  #tenant: TenantContext | undefined;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    const parsed = parseName(ctx.id.name ?? "");
    this.companyId = parsed?.companyId ?? env.TEST_COMPANY_ID ?? "test-company";
    this.conversationId = parsed?.conversationId ?? "default";
    void ctx.blockConcurrencyWhile(async () => {
      await this.#open();
    });
  }

  async #open(): Promise<void> {
    const models = createModels();
    if (this.env.MODEL_PROVIDER === "faux") {
      const faux = this.#faux ?? fauxProvider();
      this.#faux = faux;
      models.setProvider(faux.provider);
      const model = faux.getModel();
      this.#model = { provider: model.provider, modelId: model.id };
    } else {
      models.setProvider(groqProvider());
      this.#model = {
        provider: "groq",
        modelId: this.env.PI_MODEL_ID ?? "openai/gpt-oss-120b",
      };
    }

    // One door per object (fake until step 20 picks the adapter from settings).
    if (!this.#door) {
      const { door } = createFakeDoor(
        { companyId: this.companyId, userId: "pi-worker", role: "owner" },
        defaultControls(() => false),
      );
      this.#door = door;
      this.#tenant = { companyId: this.companyId, userId: "pi-worker", role: "owner" };
    }

    const registry = createRegistry();
    registry.install(this.#buildExtension());

    const storage = await openDurableObjectSqliteStorage(this.ctx.storage);
    const harness = await Harness.open(storage, { models, registry }, BACKGROUND_CONTEXT);
    const root = await harness.root(BACKGROUND_CONTEXT, { agent: { model: this.#model } });
    harness.resume();
    this.#harness = harness;
    this.#root = root;
  }

  /**
   * Tools for this conversation. The write tool saves its idempotency
   * key with api.memo() *before* any outside call (33.8 #2), so a crash
   * after the ledger post never posts twice on replay.
   */
  #buildExtension() {
    const self = this;

    const suppliesTool = defineTool({
      name: "spend_on_supplies",
      description:
        "Read what this shop spent on supplies in one month (format YYYY-MM). Read-only.",
      parameters: obj({ month: str() }),
      replay: "safe",
      execute: async (args) => {
        self.toolCalls += 1;
        return {
          output: [{ type: "text", text: JSON.stringify(spendOnSupplies(args.month)) }],
        };
      },
    });

    const postEntriesTool = defineTool({
      name: "post_entries",
      description:
        "Post one approved journal line through the governed door. Requires an idempotency key. Destructive.",
      parameters: obj({
        period: str(),
        date: str(),
        account: str(),
        debit: str(),
        currency: str(),
        idempotencyKey: str(),
      }),
      replay: "safe",
      execute: async (args, api, context) => {
        self.toolCalls += 1;
        // Memo the key BEFORE the outside call: a crash after the post
        // finds the same key on replay and never posts twice.
        const key = await api.memo("post_entries.key", args.idempotencyKey, context);
        if (!self.#door || !self.#tenant) {
          return {
            output: [{ type: "text", text: "The ledger door is not open." }],
            isError: true,
          };
        }
        const result = await self.#door.postEntries(
          self.#tenant,
          args.period,
          [
            {
              date: args.date,
              account: args.account,
              debit: args.debit,
              currency: args.currency as "PKR" | "USD",
            },
          ],
          key,
        );
        return {
          output: [{ type: "text", text: JSON.stringify(result) }],
          isError: result.outcome === "refused",
        };
      },
    });

    return defineExtension({
      name: "supplies",
      tools: [suppliesTool, postEntriesTool],
      sections: [
        section(
          "preamble",
          () =>
            "You answer questions from a small shop's records: spend on supplies in a month (spend_on_supplies), or post one approved line (post_entries). Use the tool for anything that touches the books. Refuse anything outside that job in one sentence.",
          { tag: false },
        ),
      ],
    });
  }

  async ask(text: string, requestId: string): Promise<string> {
    const guarded = await this.#guardInput(text);
    if (!guarded.ok) return `I cannot safely send that message: ${guarded.reason}`;
    const submission = await this.#requireRoot().submit(
      { type: "input", content: guarded.text, requestId },
      BACKGROUND_CONTEXT,
    );
    return this.#settle(submission);
  }

  /**
   * Step 31: before customer text goes to the model, personal spans are
   * replaced with placeholders (the mapping stays in this company's store).
   * Only active when the filter is configured; if it is configured and
   * cannot answer, the flow refuses - the text is never sent unfiltered.
   */
  async #guardInput(text: string): Promise<FlowResult> {
    const url = this.env.PRIVACY_FILTER_URL;
    if (!url) return { ok: true, text, action: "pass" };
    const store = this.env.NEON_DATABASE_URL
      ? new NeonPlaceholderStore(neonHttpQuery(this.env.NEON_DATABASE_URL))
      : new MemoryPlaceholderStore();
    return applyFlowWithModel(
      { flow: "worker-conversation", action: "mask_and_restore", keepLabels: ["private_date"] },
      text,
      store,
      this.companyId,
      httpFilter(url),
    );
  }

  async setFauxResponses(responses: unknown[]): Promise<void> {
    this.#faux?.setResponses(responses as any);
  }

  async startForTest(text: string, requestId: string): Promise<void> {
    await this.#requireRoot().submit(
      { type: "input", content: text, requestId },
      BACKGROUND_CONTEXT,
    );
  }

  async killForTest(): Promise<void> {
    if (this.#harness) {
      await this.#harness.close(BACKGROUND_CONTEXT);
      this.#harness = undefined;
      this.#root = undefined;
    }
  }

  async reopenForTest(): Promise<void> {
    await this.#open();
  }

  async resumeForTest(text: string, requestId: string): Promise<string> {
    const submission = await this.#requireRoot().submit(
      { type: "input", content: text, requestId },
      BACKGROUND_CONTEXT,
    );
    return this.#settle(submission);
  }

  /** Test probe: the door for this conversation's company. */
  doorForTest(): DsorDoor | undefined {
    return this.#door;
  }

  tenantForTest(): TenantContext | undefined {
    return this.#tenant;
  }

  #requireRoot(): any {
    if (!this.#root) throw new Error("the worker is not open");
    return this.#root;
  }

  async #settle(submission: any): Promise<string> {
    const settled = await submission.wait(BACKGROUND_CONTEXT);
    if (settled.status !== "done") {
      throw new Error(`the run ended without an answer: ${settled.reason}`);
    }
    const entry = await this.#root.commit(
      (tx: any) => tx.entry(AssistantEntry, settled.answer),
      BACKGROUND_CONTEXT,
    );
    const message = entry?.model?.[0];
    if (!message || !Array.isArray(message.content)) return "";
    return message.content
      .filter((block: any) => block.type === "text")
      .map((block: any) => block.text)
      .join("");
  }
}
