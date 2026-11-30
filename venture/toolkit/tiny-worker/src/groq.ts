// Groq (free tier) as the model for the real run.
// OpenAI-compatible chat completions with tools; no key in this file.

import type { ModelCall, ModelTurn } from "./model.js";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "openai/gpt-oss-120b";

// Published Groq prices, USD per token (free tier may not bill).
const INPUT_PRICE = 0.1 / 1_000_000;
const OUTPUT_PRICE = 0.5 / 1_000_000;

type GroqTool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
};

type AnyMessage = {
  role: string;
  content: unknown;
};

// Our worker's message shape -> Groq/OpenAI shape.
function toGroqMessages(messages: AnyMessage[]): unknown[] {
  return messages.map((m) => {
    if (typeof m.content === "string") return { role: m.role, content: m.content };
    const blocks = m.content as Array<Record<string, unknown>>;
    const toolUse = blocks.find((b) => b.type === "tool_use");
    const toolResult = blocks.find((b) => b.type === "tool_result");
    if (toolUse) {
      return {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: toolUse.id,
            type: "function",
            function: {
              name: toolUse.name,
              arguments: JSON.stringify(toolUse.input ?? {}),
            },
          },
        ],
      };
    }
    if (toolResult) {
      return {
        role: "tool",
        tool_call_id: toolResult.tool_use_id,
        content: String(toolResult.content ?? ""),
      };
    }
    return { role: m.role, content: blocks.map((b) => b.text ?? "").join("") };
  });
}

export function groqModel(apiKey: string, tools: readonly GroqTool[]): ModelCall {
  return async (messages) => {
    const res = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: toGroqMessages(messages as AnyMessage[]),
        tools: tools.map((t) => ({
          type: "function",
          function: {
            name: t.name,
            description: t.description,
            parameters: t.inputSchema,
          },
        })),
      }),
    });

    if (!res.ok) {
      throw new Error(`Groq ${res.status}: ${await res.text()}`);
    }

    const data = (await res.json()) as {
      choices: Array<{
        message: {
          content: string | null;
          tool_calls?: Array<{
            id: string;
            function: { name: string; arguments: string };
          }>;
        };
      }>;
      usage?: { prompt_tokens?: number; completion_tokens?: number };
    };

    const message = data.choices[0]?.message;
    if (!message) throw new Error("Groq returned no choices.");

    const inputTokens = data.usage?.prompt_tokens ?? 0;
    const outputTokens = data.usage?.completion_tokens ?? 0;
    const costUsd = inputTokens * INPUT_PRICE + outputTokens * OUTPUT_PRICE;

    const toolCall = message.tool_calls?.[0];
    if (toolCall) {
      const turn: ModelTurn = {
        kind: "tool_use",
        tool: {
          id: toolCall.id,
          name: toolCall.function.name,
          input: JSON.parse(toolCall.function.arguments || "{}"),
        },
        inputTokens,
        outputTokens,
        costUsd,
      };
      return turn;
    }

    const turn: ModelTurn = {
      kind: "text",
      text: message.content ?? "",
      inputTokens,
      outputTokens,
      costUsd,
    };
    return turn;
  };
}
