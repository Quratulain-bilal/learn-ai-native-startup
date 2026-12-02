// Builds promptfoo test cases from golden/cases.jsonl.
// Usage: npx tsx make-tests.ts          -> golden/tests.json (not held out)
//        npx tsx make-tests.ts heldout  -> golden/tests-heldout.json

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const heldOutOnly = process.argv.includes("heldout");
const root = process.cwd();
const cases = readFileSync(join(root, "golden", "cases.jsonl"), "utf8")
  .replace(/^﻿/, "")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l) as {
    id: number;
    input: {
      business: string;
      line: { description: string; amount: number; currency: string; date: string };
    };
    expected: string;
    held_out: boolean;
    kind: string;
  });

const picked = cases.filter((c) => (heldOutOnly ? c.held_out : !c.held_out));

const tests = picked.map((c) => ({
  description: `case-${c.id}-${c.kind}${c.held_out ? "-heldout" : ""}`,
  vars: {
    case_id: c.id,
    kind: c.kind,
    held_out: c.held_out,
    business: c.input.business,
    description: c.input.line.description,
    amount: c.input.line.amount,
    currency: c.input.line.currency,
    date: c.input.line.date,
    expected: c.expected,
  },
  assert: [
    {
      // Code check first: parse the worker's JSON and compare the category exactly.
      type: "javascript",
      value: "file://asserts/category-exact.js",
      metric: "category_exact",
    },
    {
      // Judge only for what code cannot decide: is the reason sound?
      type: "llm-rubric",
      value:
        "The reason soundly justifies categorising this bank line as '" +
        c.expected +
        "' given the description. Grade: 1 if sound, 0 if weak or wrong.",
      metric: "reason_soundness",
      threshold: 1,
      provider: "groq:openai/gpt-oss-120b",
    },
  ],
}));

const outName = heldOutOnly ? "tests-heldout.json" : "tests.json";
writeFileSync(join(root, "golden", outName), JSON.stringify(tests, null, 2));
console.log(`wrote golden/${outName}: ${tests.length} tests`);
