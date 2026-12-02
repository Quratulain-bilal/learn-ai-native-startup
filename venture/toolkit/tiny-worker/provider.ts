// Promptfoo custom provider: runs the tiny worker on one golden-set case.
// Config supplies the Groq model id; cases arrive as test vars.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import type { ApiProvider, CallApiContextParams, ProviderResponse } from "promptfoo";
import { groqModel } from "./src/groq.js";
import { lookupCategories } from "./src/tools.js";
import { runWorker } from "./src/worker.js";
import { costUsd } from "./src/prices.js";

function loadKey(): string {
  const envPath = join(dirname(fileURLToPath(import.meta.url)), ".env");
  const env = readFileSync(envPath, "utf8");
  const match = env.match(/^GROQ_API_KEY=(\S+)/m);
  if (!match?.[1] || match[1] === "your-key-here") {
    throw new Error("GROQ_API_KEY not set in .env");
  }
  return match[1];
}

type CaseVars = {
  business?: string;
  description?: string;
  amount?: number;
  currency?: string;
  date?: string;
  expected?: string;
};

export default class TinyWorkerProvider implements ApiProvider {
  private providerId: string;
  private model: string;

  constructor(options: { id?: string; config?: { model?: string } } = {}) {
    this.providerId = options.id ?? "tiny-worker";
    this.model = options.config?.model ?? "openai/gpt-oss-120b";
  }

  id(): string {
    return this.providerId;
  }

  async callApi(prompt: string, context?: CallApiContextParams): Promise<ProviderResponse> {
    const vars = (context?.vars ?? {}) as CaseVars;
    const business = vars.business ?? "sunny-bakery";
    const description = vars.description ?? prompt;
    const amount = vars.amount ?? 0;
    const currency = vars.currency ?? "GBP";
    const date = vars.date ?? "";

    const task =
      `Categorize this bank line for business '${business}'. ` +
      `Description: ${description}. Amount: ${amount} ${currency}. Date: ${date}. ` +
      `Reply with JSON only: {"category":"<one category from the chart of accounts>","reason":"<one short sentence>"}`;

    const apiKey = loadKey();
    const model = groqModel(apiKey, [lookupCategories], this.model);
    const result = await runWorker(task, model);

    if (!result.answer) {
      return { error: `Worker stopped without an answer: ${result.stopReason}` };
    }

    // Worker inference cost only (tokens from result.trace). The Promptfoo
    // judge model's grading calls are not counted here — reported figures are
    // product-per-job costs, not eval-pipeline costs.
    const inputTokens = result.trace.reduce((s, t) => s + t.inputTokens, 0);
    const outputTokens = result.trace.reduce((s, t) => s + t.outputTokens, 0);
    const cost = costUsd(this.model, inputTokens, outputTokens);

    return {
      output: result.answer,
      tokenUsage: { total: inputTokens + outputTokens, prompt: inputTokens, completion: outputTokens },
      cost,
      metadata: {
        model: this.model,
        stopReason: result.stopReason,
        turns: result.trace.length,
        costUsd: cost,
      },
    };
  }
}
