// The agent loop: model call -> tool if asked -> back to model.
// Stops on: the model's final answer, five turns, or five cents — whichever first.

import type { ModelCall, ModelTurn } from "./model.js";
import { lookupCategories } from "./tools.js";

export type TraceEntry = {
  turn: number;
  stopReason: "tool_use" | "end_turn" | "turn_cap" | "cost_cap";
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  toolName?: string;
  timeMs: number;
};

export type RunResult = {
  answer: string | null;
  stopReason: TraceEntry["stopReason"];
  trace: TraceEntry[];
  totalCostUsd: number;
};

const MAX_TURNS = 5;
const MAX_COST_USD = 0.05;

const TOOLS = [lookupCategories] as const;

export async function runWorker(
  task: string,
  model: ModelCall,
  now: () => number = () => Date.now(),
): Promise<RunResult> {
  const messages: unknown[] = [{ role: "user", content: task }];
  const trace: TraceEntry[] = [];
  let totalCost = 0;

  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    const started = now();
    const result: ModelTurn = await model(messages);

    totalCost += result.costUsd;
    const base = {
      turn,
      inputTokens: result.inputTokens,
      outputTokens: result.outputTokens,
      costUsd: result.costUsd,
      timeMs: now() - started,
    };

    if (totalCost > MAX_COST_USD) {
      trace.push({ ...base, stopReason: "cost_cap" });
      return { answer: null, stopReason: "cost_cap", trace, totalCostUsd: totalCost };
    }

    if (result.kind === "text") {
      trace.push({ ...base, stopReason: "end_turn" });
      return { answer: result.text, stopReason: "end_turn", trace, totalCostUsd: totalCost };
    }

    // Model asked for a tool: run it and send the result back.
    const tool = TOOLS.find((t) => t.name === result.tool.name);
    const output = tool
      ? tool.run(result.tool.input as { business: string })
      : `Unknown tool: ${result.tool.name}`;
    messages.push({ role: "assistant", content: [{ type: "tool_use", ...result.tool }] });
    messages.push({
      role: "user",
      content: [{ type: "tool_result", tool_use_id: result.tool.id, content: output }],
    });
    trace.push({ ...base, stopReason: "tool_use", toolName: result.tool.name });

    if (turn === MAX_TURNS) {
      // Last turn still asked for a tool — the cap stops us.
      trace.push({ ...base, turn: turn + 1, stopReason: "turn_cap", timeMs: 0 });
      return { answer: null, stopReason: "turn_cap", trace, totalCostUsd: totalCost };
    }
  }

  // Unreachable: the loop above always returns.
  return { answer: null, stopReason: "turn_cap", trace, totalCostUsd: totalCost };
}
