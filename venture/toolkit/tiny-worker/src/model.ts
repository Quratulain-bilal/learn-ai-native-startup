// The model boundary: one interface, two implementations.
// Real: Anthropic Messages API (needs a key, costs money).
// Fixture: recorded answers (no key, no network, used by tests).

export type ToolCall = {
  id: string;
  name: string;
  input: unknown;
};

export type ModelTurn =
  | { kind: "text"; text: string; inputTokens: number; outputTokens: number; costUsd: number }
  | { kind: "tool_use"; tool: ToolCall; inputTokens: number; outputTokens: number; costUsd: number };

export type ModelCall = (messages: unknown[]) => Promise<ModelTurn>;

// Pricing used only to score cost in fixtures and the real run (USD per token).
const INPUT_PRICE = 3 / 1_000_000;
const OUTPUT_PRICE = 15 / 1_000_000;

export function costOf(inputTokens: number, outputTokens: number): number {
  return inputTokens * INPUT_PRICE + outputTokens * OUTPUT_PRICE;
}

// Fixture factory: feed a script of turns in order; ignores messages.
export function fixtureModel(script: ModelTurn[]): ModelCall {
  let i = 0;
  return async () => {
    const turn = script[i];
    if (!turn) throw new Error("Fixture script exhausted before the loop stopped.");
    i += 1;
    return turn;
  };
}
