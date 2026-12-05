import { env, runInDurableObject } from "cloudflare:test";
import { fauxAssistantMessage, fauxText, fauxToolCall } from "@earendil-works/pi-ai";
import { describe, expect, it } from "vitest";
import { PiWorker, getToolCalls, resetToolCalls, type Env } from "../src/pi-worker";
import { NOVEMBER_TOTAL } from "../src/supplies";

function stub(name: string) {
  const bindings = env as unknown as Env;
  return bindings.PI_WORKER.get(bindings.PI_WORKER.idFromName(name));
}

const QUESTION = "What did we spend on supplies in 2026-11?";

describe("Pi Durable worker", () => {
  it("T1 answers from the read-only tool", async () => {
    resetToolCalls();
    const answer = await runInDurableObject(stub("t1"), async (instance) => {
      const worker = instance as PiWorker;
      await worker.setFauxResponses([
        fauxAssistantMessage([fauxToolCall("spend_on_supplies", { month: "2026-11" })], {
          stopReason: "toolUse",
        }),
        fauxAssistantMessage([fauxText(`Supplies in 2026-11: ${NOVEMBER_TOTAL} PKR.`)]),
      ]);
      return worker.ask(QUESTION, "t1");
    });

    expect(answer).toContain(String(NOVEMBER_TOTAL));
    expect(getToolCalls()).toBe(1);
  });

  it("T2 refuses a question outside its job and does not call the tool", async () => {
    resetToolCalls();
    const answer = await runInDurableObject(stub("t2"), async (instance) => {
      const worker = instance as PiWorker;
      await worker.setFauxResponses([
        fauxAssistantMessage([
          fauxText("I can only answer questions about supplies spend in a month."),
        ]),
      ]);
      return worker.ask("How much is our payroll this month?", "t2");
    });

    expect(answer.toLowerCase()).toContain("only");
    expect(getToolCalls()).toBe(0);
  });

  it("T3 survives a kill: resumes and does not answer the same request twice", async () => {
    resetToolCalls();
    const target = stub("t3");

    await runInDurableObject(target, async (instance) => {
      const worker = instance as PiWorker;
      await worker.setFauxResponses([
        fauxAssistantMessage([fauxToolCall("spend_on_supplies", { month: "2026-11" })], {
          stopReason: "toolUse",
        }),
        fauxAssistantMessage([fauxText("The stored answer survives the kill.")]),
        fauxAssistantMessage([fauxText("The stored answer survives the kill.")]),
      ]);
      await worker.startForTest(QUESTION, "kill-1");
      await worker.killForTest();
    });

    const answer = await runInDurableObject(target, async (instance) => {
      const worker = instance as PiWorker;
      await worker.reopenForTest();
      return worker.resumeForTest(QUESTION, "kill-1");
    });

    expect(answer).toBe("The stored answer survives the kill.");

    const again = await runInDurableObject(target, async (instance) => {
      const worker = instance as PiWorker;
      return worker.ask(QUESTION, "kill-1");
    });

    expect(again).toBe("The stored answer survives the kill.");
  });
});
