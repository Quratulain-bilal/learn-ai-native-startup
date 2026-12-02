// Quick demo for Defence 1 video: run one case and print the answer + cost.
import { readFileSync } from "node:fs";
import { runWorker } from "./src/worker.js";
import { groqModel } from "./src/groq.js";
import { lookupCategories } from "./src/tools.js";
import { costUsd } from "./src/prices.js";

const env = readFileSync(".env", "utf8");
const apiKey = env.match(/^GROQ_API_KEY=(\S+)/m)?.[1];
if (!apiKey) throw new Error("GROQ_API_KEY not set in .env");

const task =
  "Categorize this bank line for business 'sunny-bakery'. " +
  "Description: PAYMENT TO SUPPLIER FOR FLOUR. Amount: -120 GBP. Date: 2026-09-01. " +
  'Reply with JSON only: {"category":"<one category from the chart of accounts>","reason":"<one short sentence>"}';

const model = groqModel(apiKey, [lookupCategories], "openai/gpt-oss-120b");
const result = await runWorker(task, model);

console.log("=== WORKER ANSWER ===");
console.log(result.answer);

const prompt = result.trace.reduce((s, t) => s + t.inputTokens, 0);
const completion = result.trace.reduce((s, t) => s + t.outputTokens, 0);
const cost = costUsd("openai/gpt-oss-120b", prompt, completion);

console.log("\n=== COST (gpt-oss-120b) ===");
console.log(`tokens: ${prompt} in / ${completion} out`);
console.log(`cost: $${cost.toFixed(6)}`);
console.log(`total from worker: $${result.totalCostUsd.toFixed(6)}`);
console.log(`stop reason: ${result.stopReason}`);
