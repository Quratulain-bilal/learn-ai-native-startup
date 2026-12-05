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
import { spendOnSupplies } from "./supplies";

let toolCalls = 0;

export function resetToolCalls(): void {
  toolCalls = 0;
}

export function getToolCalls(): number {
  return toolCalls;
}

const suppliesTool = defineTool({
  name: "spend_on_supplies",
  description:
    "Read what this shop spent on supplies in one month (format YYYY-MM). Read-only.",
  parameters: obj({ month: str() }),
  replay: "safe",
  execute: async (args) => {
    toolCalls += 1;
    return {
      output: [{ type: "text", text: JSON.stringify(spendOnSupplies(args.month)) }],
    };
  },
});

const suppliesExtension = defineExtension({
  name: "supplies",
  tools: [suppliesTool],
  sections: [
    section(
      "preamble",
      () =>
        "You answer one question from a small shop's made-up records: what it spent on supplies in a month. Use the spend_on_supplies tool. Refuse anything outside that job in one sentence.",
      { tag: false },
    ),
  ],
});

export interface Env {
  PI_WORKER: DurableObjectNamespace;
  MODEL_PROVIDER?: string;
  PI_MODEL_ID?: string;
}

export class PiWorker extends DurableObject<Env> {
  #harness: Harness | undefined;
  #root: any;
  #faux: ReturnType<typeof fauxProvider> | undefined;
  #model = { provider: "groq", modelId: "openai/gpt-oss-120b" };

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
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

    const registry = createRegistry();
    registry.install(suppliesExtension);

    const storage = await openDurableObjectSqliteStorage(this.ctx.storage);
    const harness = await Harness.open(storage, { models, registry }, BACKGROUND_CONTEXT);
    const root = await harness.root(BACKGROUND_CONTEXT, { agent: { model: this.#model } });
    harness.resume();
    this.#harness = harness;
    this.#root = root;
  }

  async ask(text: string, requestId: string): Promise<string> {
    const submission = await this.#requireRoot().submit(
      { type: "input", content: text, requestId },
      BACKGROUND_CONTEXT,
    );
    return this.#settle(submission);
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
