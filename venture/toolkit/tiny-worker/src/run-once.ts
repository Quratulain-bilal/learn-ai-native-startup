// One real run against Groq, writing trace.json. Needs GROQ_API_KEY in .env.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { groqModel } from "./groq.js";
import { lookupCategories } from "./tools.js";
import { runWorker } from "./worker.js";

const TASK =
  "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why";

function loadKey(): string {
  const envPath = join(dirname(fileURLToPath(import.meta.url)), "..", ".env");
  const env = readFileSync(envPath, "utf8");
  const match = env.match(/^GROQ_API_KEY=(\S+)/m);
  if (!match?.[1] || match[1] === "your-key-here") {
    throw new Error("GROQ_API_KEY not set in .env");
  }
  return match[1];
}

const key = loadKey();
const model = groqModel(key, [lookupCategories]);
const result = await runWorker(TASK, model);

const out = {
  task: TASK,
  model: "openai/gpt-oss-120b (Groq)",
  stopReason: result.stopReason,
  answer: result.answer,
  totalCostUsd: Number(result.totalCostUsd.toFixed(6)),
  trace: result.trace,
};

const outPath = join(dirname(fileURLToPath(import.meta.url)), "..", "trace.json");
writeFileSync(outPath, JSON.stringify(out, null, 2));

console.log(JSON.stringify(out, null, 2));
