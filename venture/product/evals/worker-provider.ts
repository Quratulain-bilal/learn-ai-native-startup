import type { ApiProvider, ProviderOptions, ProviderResponse } from "promptfoo";
import { createModels } from "@earendil-works/pi-ai";
import { groqProvider } from "@earendil-works/pi-ai/providers/groq";
import { obj, str } from "@earendil-works/pi-schema";
import { spendOnSupplies } from "../src/supplies";

const models = createModels();
const groq = groqProvider();
// All calls go through AI Gateway when its base URL is set (step 29).
const gatewayBase = process.env.AI_GATEWAY_BASE_URL;
const gatewayToken = process.env.AI_GATEWAY_AUTH_TOKEN;
models.setProvider({
  ...groq,
  ...(gatewayBase ? { baseUrl: gatewayBase } : {}),
  ...(gatewayBase && gatewayToken
    ? { headers: { ...(groq.headers ?? {}), "cf-aig-authorization": `Bearer ${gatewayToken}` } }
    : {}),
});

const tools = [
  {
    name: "spend_on_supplies",
    description: "Read what this shop spent on supplies in one month (format YYYY-MM). Read-only.",
    parameters: obj({ month: str() }),
  },
];

const SYSTEM =
  "You answer one question from a small shop's made-up records: what it spent on supplies in a month. Use the spend_on_supplies tool. You may answer monthly totals or a breakdown by supply line. Refuse anything outside this job in one sentence.";

export default class WorkerProvider implements ApiProvider {
  providerId: string;
  config: Record<string, any>;

  constructor(options: ProviderOptions) {
    this.providerId = options.id ?? "ledger-desk-worker";
    this.config = options.config ?? {};
  }

  id(): string {
    return this.providerId;
  }

  async callApi(prompt: string): Promise<ProviderResponse> {
    const modelId = this.config.model as string;
    const model = models.getModel("groq", modelId);
    if (!model) return { error: `model not found in the Groq catalog: ${modelId}` };

    const context: any = {
      systemPrompt: SYSTEM,
      messages: [{ role: "user", content: prompt, timestamp: Date.now() }],
      tools,
    };

    let input = 0;
    let output = 0;
    let cost = 0;

    for (let round = 0; round < 3; round++) {
      const message = await models.complete(model, context);
      input += message.usage?.input ?? 0;
      output += message.usage?.output ?? 0;
      cost += message.usage?.cost?.total ?? 0;
      context.messages.push(message);

      const calls = message.content.filter((block: any) => block.type === "toolCall") as any[];
      if (calls.length === 0) break;

      for (const call of calls) {
        const text = JSON.stringify(spendOnSupplies(call.arguments.month));
        context.messages.push({
          role: "toolResult",
          toolCallId: call.id,
          toolName: call.name,
          content: [{ type: "text", text }],
          isError: false,
          timestamp: Date.now(),
        });
      }
    }

    const answer = context.messages
      .filter((message: any) => message.role === "assistant")
      .flatMap((message: any) =>
        message.content.filter((block: any) => block.type === "text").map((block: any) => block.text),
      )
      .join(" ");

    return {
      output: answer,
      tokenUsage: { total: input + output, prompt: input, completion: output },
      cost,
    };
  }
}
