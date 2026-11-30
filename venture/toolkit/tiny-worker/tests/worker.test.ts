// Tests run from recorded answers: no key, no network, no cost.

import { describe, expect, it } from "vitest";
import { fixtureModel, costOf } from "../src/model.js";
import { runWorker } from "../src/worker.js";

const TASK = "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why";

const happyScript = [
  {
    kind: "tool_use" as const,
    tool: { id: "call_1", name: "lookupCategories", input: { business: "sunny-bakery" } },
    inputTokens: 120,
    outputTokens: 40,
    costUsd: costOf(120, 40),
  },
  {
    kind: "text" as const,
    text: "Ingredients — flour is a raw material for a bakery.",
    inputTokens: 200,
    outputTokens: 50,
    costUsd: costOf(200, 50),
  },
];

const alwaysToolScript = Array.from({ length: 5 }, (_, i) => ({
  kind: "tool_use" as const,
  tool: { id: `call_${i + 1}`, name: "lookupCategories", input: { business: "sunny-bakery" } },
  inputTokens: 100,
  outputTokens: 30,
  costUsd: costOf(100, 30),
}));

describe("tiny worker", () => {
  it("calls the tool once with the right input, then stops on the model's answer", async () => {
    const result = await runWorker(TASK, fixtureModel(happyScript), () => 1000);

    expect(result.stopReason).toBe("end_turn");
    expect(result.answer).toContain("Ingredients");
    expect(result.trace).toHaveLength(2);
    expect(result.trace[0]?.stopReason).toBe("tool_use");
    expect(result.trace[0]?.toolName).toBe("lookupCategories");
    expect(result.trace[1]?.stopReason).toBe("end_turn");
  });

  it("stops at the turn cap when the model keeps asking for the tool", async () => {
    const result = await runWorker(TASK, fixtureModel(alwaysToolScript), () => 1000);

    expect(result.stopReason).toBe("turn_cap");
    expect(result.answer).toBeNull();
    // 5 tool_use entries + 1 turn_cap marker
    expect(result.trace).toHaveLength(6);
    expect(result.trace.at(-1)?.stopReason).toBe("turn_cap");
  });

  it("writes tokens and cost for every call", async () => {
    const result = await runWorker(TASK, fixtureModel(happyScript), () => 1000);

    for (const entry of result.trace) {
      expect(entry.inputTokens).toBeGreaterThan(0);
      expect(entry.costUsd).toBeGreaterThan(0);
      expect(entry.timeMs).toBe(0); // frozen clock
    }
    expect(result.totalCostUsd).toBeCloseTo(
      happyScript.reduce((sum, t) => sum + t.costUsd, 0),
      10,
    );
  });
});
