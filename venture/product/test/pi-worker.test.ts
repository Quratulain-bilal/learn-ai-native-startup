import { env, runInDurableObject } from "cloudflare:test";
import { fauxAssistantMessage, fauxText, fauxToolCall } from "@earendil-works/pi-ai";
import { describe, expect, it } from "vitest";
import {
  PiWorker,
  getConversationStub,
  getToolCalls,
  resetToolCalls,
  type Env,
} from "../src/pi-worker";
import { NOVEMBER_TOTAL } from "../src/supplies";

function stub(conversationId: string, companyId = "test-company") {
  const bindings = env as unknown as Env;
  return getConversationStub(bindings.PI_WORKER, companyId, conversationId);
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

  it("T4 one object per conversation: two conversations never share state", async () => {
    resetToolCalls();
    const a = stub("conv-alpha");
    const b = stub("conv-beta");

    await runInDurableObject(a, async (instance) => {
      const worker = instance as PiWorker;
      expect(worker.companyId).toBe("test-company");
      expect(worker.conversationId).toBe("conv-alpha");
      await worker.setFauxResponses([
        fauxAssistantMessage([fauxText("Alpha only.")]),
      ]);
      await worker.ask("Say alpha", "t4-a");
    });

    const answerB = await runInDurableObject(b, async (instance) => {
      const worker = instance as PiWorker;
      expect(worker.conversationId).toBe("conv-beta");
      // B has never seen A's faux responses: it must not echo Alpha.
      await worker.setFauxResponses([
        fauxAssistantMessage([fauxText("Beta only.")]),
      ]);
      return worker.ask("Say beta", "t4-b");
    });

    expect(answerB).toBe("Beta only.");

    // Different companies never share an object either, even with the
    // same conversation id.
    const other = stub("conv-alpha", "co_other");
    await runInDurableObject(other, async (instance) => {
      const worker = instance as PiWorker;
      expect(worker.companyId).toBe("co_other");
      expect(worker.conversationId).toBe("conv-alpha");
    });
  });
});
