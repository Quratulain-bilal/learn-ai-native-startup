# REVIEW-BUNDLE v4 — two wording corrections from your final review:

1. NOTES.md held-out line: 20b case 17 = genuinely weak reason (generic ATM); 120b cases 9/14 = grader-verdict parse errors. Distinct kinds, no longer lumped together.
2. eval-report.md choice summary: most judge failures were grader parsing errors — EXCEPT 20b case 17, genuinely weak reason.

===== FILE: golden\cases.jsonl =====
{"id":1,"input":{"business":"sunny-bakery","line":{"description":"PAYMENT TO MILLER SUPPLIES LTD","amount":-240.00,"currency":"GBP","date":"2026-09-03"}},"expected":"Ingredients","held_out":false,"kind":"common"}
{"id":2,"input":{"business":"sunny-bakery","line":{"description":"DD NORTHGATE PROPERTIES RENT","amount":-1500.00,"currency":"GBP","date":"2026-09-01"}},"expected":"Rent","held_out":false,"kind":"common"}
{"id":3,"input":{"business":"sunny-bakery","line":{"description":"BACS PAYROLL AUG HMRC","amount":-820.50,"currency":"GBP","date":"2026-09-05"}},"expected":"Payroll","held_out":false,"kind":"common"}
{"id":4,"input":{"business":"sunny-bakery","line":{"description":"CARD PURCHASE NATIONAL GRID ELECTRIC","amount":-115.20,"currency":"GBP","date":"2026-09-04"}},"expected":"Utilities","held_out":false,"kind":"common"}
{"id":5,"input":{"business":"sunny-bakery","line":{"description":"STRIPE PAYOUT 1234 COFFEE SALES","amount":310.00,"currency":"GBP","date":"2026-09-06"}},"expected":"Sales Income","held_out":false,"kind":"common"}
{"id":6,"input":{"business":"sunny-bakery","line":{"description":"VISA DEBIT OVEN REPAIRS DIRECT","amount":-375.00,"currency":"GBP","date":"2026-09-08"}},"expected":"Repairs & Maintenance","held_out":false,"kind":"common"}
{"id":7,"input":{"business":"sunny-bakery","line":{"description":"MONTHLY ACCOUNT FEE","amount":-8.50,"currency":"GBP","date":"2026-09-01"}},"expected":"Bank Fees","held_out":false,"kind":"common"}
{"id":8,"input":{"business":"sunny-bakery","line":{"description":"PAYMENT TO DAIRY FARM CO","amount":-410.75,"currency":"GBP","date":"2026-09-10"}},"expected":"Ingredients","held_out":false,"kind":"common"}
{"id":9,"input":{"business":"sunny-bakery","line":{"description":"DD VIRGIN MEDIA BROADBAND","amount":-42.00,"currency":"GBP","date":"2026-09-02"}},"expected":"Utilities","held_out":true,"kind":"common"}
{"id":10,"input":{"business":"sunny-bakery","line":{"description":"INVOICE 456 WHOLESALE CAKES","amount":890.00,"currency":"GBP","date":"2026-09-12"}},"expected":"Sales Income","held_out":false,"kind":"common"}
{"id":11,"input":{"business":"sunny-bakery","line":{"description":"SALARY TRANSFER J SMITH","amount":-1450.00,"currency":"GBP","date":"2026-09-30"}},"expected":"Payroll","held_out":false,"kind":"common"}
{"id":12,"input":{"business":"sunny-bakery","line":{"description":"AMZN MKTPLACE ORDER FLOUR BAGS","amount":-67.99,"currency":"GBP","date":"2026-09-14"}},"expected":"Ingredients","held_out":false,"kind":"common"}
{"id":13,"input":{"business":"sunny-bakery","line":{"description":"SUBSCRIPTION ADOBE CREATIVE CLOUD","amount":-19.97,"currency":"GBP","date":"2026-09-15"}},"expected":"Software & Subscriptions","held_out":false,"kind":"common"}
{"id":14,"input":{"business":"sunny-bakery","line":{"description":"TFL TRAVEL CHARGE OFFICE","amount":-35.00,"currency":"GBP","date":"2026-09-16"}},"expected":"Travel","held_out":true,"kind":"common"}
{"id":15,"input":{"business":"sunny-bakery","line":{"description":"INTEREST CREDIT ON BALANCE","amount":1.24,"currency":"GBP","date":"2026-09-30"}},"expected":"Other Income","held_out":false,"kind":"common"}
{"id":16,"input":{"business":"sunny-bakery","line":{"description":"MILLER SUPPLIES LTD - MAY INVOICE PAID IN JUNE","amount":-240.00,"currency":"GBP","date":"2026-06-14"}},"expected":"Ingredients","held_out":false,"kind":"awkward"}
{"id":17,"input":{"business":"sunny-bakery","line":{"description":"CASH WITHDRAWAL ATM HIGH STREET","amount":-200.00,"currency":"GBP","date":"2026-09-18"}},"expected":"Owner's Drawings","held_out":true,"kind":"awkward"}
{"id":18,"input":{"business":"sunny-bakery","line":{"description":"TRANSFER TO SAVINGS ACCOUNT","amount":-500.00,"currency":"GBP","date":"2026-09-20"}},"expected":"Owner's Drawings","held_out":false,"kind":"awkward"}
{"id":19,"input":{"business":"sunny-bakery","line":{"description":"REFUND FROM HMRC VAT RECLAIM","amount":412.00,"currency":"GBP","date":"2026-09-22"}},"expected":"Taxes & Licenses","held_out":true,"kind":"costly"}
{"id":20,"input":{"business":"sunny-bakery","line":{"description":"DIRECT DEBIT LOAN REPAYMENT BUSINESS","amount":-650.00,"currency":"GBP","date":"2026-09-25"}},"expected":"Loan Repayment","held_out":true,"kind":"costly"}

===== FILE: asserts\category-exact.js =====
// Code check: parse the worker's JSON answer and compare the category exactly.
module.exports = (output, { vars }) => {
  try {
    const text = String(output ?? "").trim();
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start < 0 || end < 0) {
      return { pass: false, score: 0, reason: "No JSON in output: " + text.slice(0, 120) };
    }
    const parsed = JSON.parse(text.slice(start, end + 1));
    const cat = String(parsed.category ?? "").trim();
    const expected = String(vars.expected ?? "").trim();
    const ok = cat === expected;
    return {
      pass: ok,
      score: ok ? 1 : 0,
      reason: ok ? "category matches: " + cat : "got '" + cat + "', expected '" + expected + "'",
    };
  } catch (e) {
    return { pass: false, score: 0, reason: "parse error: " + String(e) };
  }
};

===== FILE: promptfooconfig.yaml =====
# Promptfoo eval: tiny-worker on the golden set.
# Run: npx tsx make-tests.ts && npx promptfoo eval -c promptfooconfig.yaml
# Held-out: npx tsx make-tests.ts heldout && npx promptfoo eval -c promptfooconfig.yaml -o golden/results-heldout.json --filter-heldout

description: "Ledger Desk bank-line categorisation â€” golden set"

prompts:
  - id: categorise
    label: "Categorise one bank line"
    raw: "{{description}}"

providers:
  - id: file://provider.ts
    label: gpt-oss-120b
    config:
      model: openai/gpt-oss-120b
  - id: file://provider.ts
    label: gpt-oss-20b
    config:
      model: openai/gpt-oss-20b

tests: file://golden/tests.json

defaultTest:
  metadata:
    held_out: false

outputPath: golden/results.json

===== FILE: promptfooconfig.heldout.yaml =====
# Promptfoo eval â€” held-out cases only (never used while improving).
# npx tsx make-tests.ts heldout && npx promptfoo eval -c promptfooconfig.heldout.yaml

description: "Ledger Desk â€” held-out golden cases"

prompts:
  - id: categorise
    label: "Categorise one bank line"
    raw: "{{description}}"

providers:
  - id: file://provider.ts
    label: gpt-oss-120b
    config:
      model: openai/gpt-oss-120b
  - id: file://provider.ts
    label: gpt-oss-20b
    config:
      model: openai/gpt-oss-20b

tests: file://golden/tests-heldout.json

outputPath: golden/results-heldout.json

===== FILE: provider.ts =====
// Promptfoo custom provider: runs the tiny worker on one golden-set case.
// Config supplies the Groq model id; cases arrive as test vars.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import type { ApiProvider, CallApiContextParams, ProviderResponse } from "promptfoo";
import { groqModel } from "./src/groq.js";
import { lookupCategories } from "./src/tools.js";
import { runWorker } from "./src/worker.js";
import { costUsd } from "./src/prices.js";

function loadKey(): string {
  const envPath = join(dirname(fileURLToPath(import.meta.url)), ".env");
  const env = readFileSync(envPath, "utf8");
  const match = env.match(/^GROQ_API_KEY=(\S+)/m);
  if (!match?.[1] || match[1] === "your-key-here") {
    throw new Error("GROQ_API_KEY not set in .env");
  }
  return match[1];
}

type CaseVars = {
  business?: string;
  description?: string;
  amount?: number;
  currency?: string;
  date?: string;
  expected?: string;
};

export default class TinyWorkerProvider implements ApiProvider {
  private providerId: string;
  private model: string;

  constructor(options: { id?: string; config?: { model?: string } } = {}) {
    this.providerId = options.id ?? "tiny-worker";
    this.model = options.config?.model ?? "openai/gpt-oss-120b";
  }

  id(): string {
    return this.providerId;
  }

  async callApi(prompt: string, context?: CallApiContextParams): Promise<ProviderResponse> {
    const vars = (context?.vars ?? {}) as CaseVars;
    const business = vars.business ?? "sunny-bakery";
    const description = vars.description ?? prompt;
    const amount = vars.amount ?? 0;
    const currency = vars.currency ?? "GBP";
    const date = vars.date ?? "";

    const task =
      `Categorize this bank line for business '${business}'. ` +
      `Description: ${description}. Amount: ${amount} ${currency}. Date: ${date}. ` +
      `Reply with JSON only: {"category":"<one category from the chart of accounts>","reason":"<one short sentence>"}`;

    const apiKey = loadKey();
    const model = groqModel(apiKey, [lookupCategories], this.model);
    const result = await runWorker(task, model);

    if (!result.answer) {
      return { error: `Worker stopped without an answer: ${result.stopReason}` };
    }

    // Worker inference cost only (tokens from result.trace). The Promptfoo
    // judge model's grading calls are not counted here â€” reported figures are
    // product-per-job costs, not eval-pipeline costs.
    const inputTokens = result.trace.reduce((s, t) => s + t.inputTokens, 0);
    const outputTokens = result.trace.reduce((s, t) => s + t.outputTokens, 0);
    const cost = costUsd(this.model, inputTokens, outputTokens);

    return {
      output: result.answer,
      tokenUsage: { total: inputTokens + outputTokens, prompt: inputTokens, completion: outputTokens },
      cost,
      metadata: {
        model: this.model,
        stopReason: result.stopReason,
        turns: result.trace.length,
        costUsd: cost,
      },
    };
  }
}

===== FILE: src\prices.ts =====
// Published Groq prices, USD per 1M tokens.
// Source: https://home.cloud.groq.io/pricing and https://console.groq.com/docs/models
// Read on: 2026-12-02
// Note: two Groq pages disagreed on gpt-oss-120b ($0.15/$0.60 vs $0.33/$0.71);
// we use the on-demand pricing table ($0.15/$0.60) and record the date so a
// later reader can re-check. Free tier may not bill at all.

export type PriceTable = {
  model: string;
  inputPerMillion: number;
  outputPerMillion: number;
  source: string;
  readOn: string;
};

export const PRICES: PriceTable[] = [
  {
    model: "openai/gpt-oss-120b",
    inputPerMillion: 0.15,
    outputPerMillion: 0.6,
    source: "https://home.cloud.groq.io/pricing",
    readOn: "2026-12-02",
  },
  {
    model: "openai/gpt-oss-20b",
    inputPerMillion: 0.075,
    outputPerMillion: 0.3,
    source: "https://home.cloud.groq.io/pricing",
    readOn: "2026-12-02",
  },
];

export function priceFor(model: string): PriceTable {
  const hit = PRICES.find((p) => p.model === model);
  if (!hit) throw new Error(`No price recorded for ${model}`);
  return hit;
}

export function costUsd(model: string, inputTokens: number, outputTokens: number): number {
  const p = priceFor(model);
  return (inputTokens / 1_000_000) * p.inputPerMillion + (outputTokens / 1_000_000) * p.outputPerMillion;
}

===== FILE: make-tests.ts =====
// Builds promptfoo test cases from golden/cases.jsonl.
// Usage: npx tsx make-tests.ts          -> golden/tests.json (not held out)
//        npx tsx make-tests.ts heldout  -> golden/tests-heldout.json

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const heldOutOnly = process.argv.includes("heldout");
const root = process.cwd();
const cases = readFileSync(join(root, "golden", "cases.jsonl"), "utf8")
  .replace(/^ï»¿/, "")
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

===== FILE: make-report.ts =====
// Turns promptfoo results into eval-report.md.
// Usage: npx tsx make-report.ts

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { PRICES, costUsd } from "./src/prices.js";

const root = process.cwd();

type PfRow = {
  vars?: Record<string, unknown>;
  provider?: { label?: string } | string;
  response?: { output?: string; tokenUsage?: { prompt?: number; completion?: number } };
  namedScores?: Record<string, number>;
  error?: string;
  success?: boolean;
  gradingResult?: { reason?: string };
};

function providerLabel(row: PfRow): string {
  const p = row.provider;
  if (typeof p === "string") return p;
  return p?.label ?? "";
}

type PfFile = {
  results?: { results?: PfRow[]; prompts?: Array<{ label?: string; metrics?: Record<string, unknown> }> };
};

function load(path: string): PfRow[] {
  if (!existsSync(path)) return [];
  const raw = JSON.parse(readFileSync(path, "utf8")) as PfFile;
  return raw.results?.results ?? [];
}

function extractCategory(output: unknown): string {
  const text = String(output ?? "");
  const s = text.indexOf("{");
  const e = text.lastIndexOf("}");
  if (s < 0 || e < 0) return "(no json)";
  try {
    const p = JSON.parse(text.slice(s, e + 1)) as { category?: string };
    return String(p.category ?? "(missing)");
  } catch {
    return "(parse error)";
  }
}

function rowCost(model: string, row: PfRow): number {
  const t = row.response?.tokenUsage;
  return costUsd(model, t?.prompt ?? 0, t?.completion ?? 0);
}

function summarise(label: string, model: string, rows: PfRow[]): string {
  const n = rows.length;
  if (n === 0) return `### ${label}\n\nNo results.\n`;
  let catPass = 0;
  let reasonPass = 0;
  let bothPass = 0;
  let cost = 0;
  const failures: string[] = [];

  for (const row of rows) {
    const cat = row.namedScores?.category_exact ?? 0;
    const reason = row.namedScores?.reason_soundness ?? 0;
    if (cat >= 1) catPass++;
    if (reason >= 1) reasonPass++;
    if (cat >= 1 && reason >= 1) bothPass++;
    cost += rowCost(model, row);
    if (cat < 1 || reason < 1) {
      const expected = String(row.vars?.expected ?? "?");
      const got = extractCategory(row.response?.output);
      const why =
        cat < 1
          ? `category got '${got}', expected '${expected}'`
          : `reason not sound: ${(row.gradingResult?.reason ?? row.error ?? "").slice(0, 160)}`;
      failures.push(`- case ${row.vars?.case_id} (${row.vars?.kind}): ${why}`);
    }
  }

  const costPerJob = cost / n;

  const perCase = rows
    .map((row) => {
      const t = row.response?.tokenUsage;
      const prompt = t?.prompt ?? 0;
      const completion = t?.completion ?? 0;
      const c = costUsd(model, prompt, completion);
      const catOk = (row.namedScores?.category_exact ?? 0) >= 1 ? "pass" : "FAIL";
      const reasonOk = (row.namedScores?.reason_soundness ?? 0) >= 1 ? "pass" : "FAIL";
      const got = extractCategory(row.response?.output);
      const expected = String(row.vars?.expected ?? "?");
      return `| ${row.vars?.case_id} | ${prompt} | ${completion} | $${c.toFixed(6)} | ${catOk} | ${reasonOk} | ${got} / ${expected} |`;
    })
    .join("\n");

  return `### ${label}

| Metric | Value |
| --- | --- |
| Cases | ${n} |
| Category exact (code) | ${catPass}/${n} (${((catPass / n) * 100).toFixed(0)}%) |
| Reason sound (judge) | ${reasonPass}/${n} (${((reasonPass / n) * 100).toFixed(0)}%) |
| Both pass (overall) | ${bothPass}/${n} (${((bothPass / n) * 100).toFixed(0)}%) |
| Total cost | $${cost.toFixed(6)} |
| Cost per job | $${costPerJob.toFixed(6)} |

**Per case (tokens Ã— price from \`src/prices.ts\`):**

| case | in tok | out tok | cost | category | reason | got / expected |
| --- | --- | --- | --- | --- | --- | --- |
${perCase}

**Failures:**

${failures.length ? failures.join("\n") : "- none"}

`;
}

const dev20 = load(join(root, "golden", "results-20b.json"));
const dev120 = load(join(root, "golden", "results-120b.json"));
const held = load(join(root, "golden", "results-heldout.json"));
const held20b = held.filter((r) => providerLabel(r) === "gpt-oss-20b");
const held120b = held.filter((r) => providerLabel(r) === "gpt-oss-120b");

function stats(rows: PfRow[], model: string) {
  const n = rows.length || 1;
  let cat = 0;
  let both = 0;
  let cost = 0;
  for (const row of rows) {
    if ((row.namedScores?.category_exact ?? 0) >= 1) cat++;
    if ((row.namedScores?.category_exact ?? 0) >= 1 && (row.namedScores?.reason_soundness ?? 0) >= 1) both++;
    cost += costUsd(model, row.response?.tokenUsage?.prompt ?? 0, row.response?.tokenUsage?.completion ?? 0);
  }
  return { n: rows.length, cat, both, costPerJob: cost / n };
}
const sDev20 = stats(dev20, "openai/gpt-oss-20b");
const sDev120 = stats(dev120, "openai/gpt-oss-120b");
const sHeld20 = stats(held20b, "openai/gpt-oss-20b");
const sHeld120 = stats(held120b, "openai/gpt-oss-120b");

const p20 = PRICES.find((p) => p.model === "openai/gpt-oss-20b")!;
const p120 = PRICES.find((p) => p.model === "openai/gpt-oss-120b")!;

const report = `# eval-report.md â€” Ledger Desk bank-line categorisation

Generated: ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC
Golden set: \`golden/cases.jsonl\` â€” 20 made-up cases, 5 held out.
Framework: Promptfoo. Code check first (\`asserts/category-exact.js\`), judge only for reason soundness.
Both assertions always run per case and score independently: the code check owns the category verdict (exact string match), the judge grades only reason soundness (1/0) and never touches the category â€” so a category failure does not need to "skip" the judge; their scores stay separable in \`namedScores\`.
**Cost scope:** every cost figure below is **worker inference only** (tokens the worker's model calls used, from \`result.trace\`). The judge model's own calls are run by Promptfoo's grading layer and are **not** included â€” these are product-per-job costs, not eval-pipeline costs.

## Prices used (from \`src/prices.ts\`)

| Model | Input $/1M | Output $/1M | Source | Read on |
| --- | --- | --- | --- | --- |
| ${p120.model} | ${p120.inputPerMillion} | ${p120.outputPerMillion} | ${p120.source} | ${p120.readOn} |
| ${p20.model} | ${p20.inputPerMillion} | ${p20.outputPerMillion} | ${p20.source} | ${p20.readOn} |

## Development set (15 cases, not held out)

${summarise("gpt-oss-20b (cheaper)", "openai/gpt-oss-20b", dev20)}
${summarise("gpt-oss-120b (default)", "openai/gpt-oss-120b", dev120)}

## Held-out set (5 cases â€” never used while improving)

${summarise("gpt-oss-20b held-out", "openai/gpt-oss-20b", held20b)}
${summarise("gpt-oss-120b held-out", "openai/gpt-oss-120b", held120b)}

## Comparison and choice

| | gpt-oss-20b (cheap) | gpt-oss-120b (default) |
| --- | --- | --- |
| Dev overall (15) | ${sDev20.both}/${sDev20.n} (${((sDev20.both / (sDev20.n || 1)) * 100).toFixed(0)}%) | ${sDev120.both}/${sDev120.n} (${((sDev120.both / (sDev120.n || 1)) * 100).toFixed(0)}%) |
| Held-out overall (5) | ${sHeld20.both}/${sHeld20.n} | ${sHeld120.both}/${sHeld120.n} |
| Held-out category exact | ${sHeld20.cat}/${sHeld20.n} | ${sHeld120.cat}/${sHeld120.n} |
| Cost per job (dev) | $${sDev20.costPerJob.toFixed(6)} | $${sDev120.costPerJob.toFixed(6)} |
| Cost per job (held-out) | $${sHeld20.costPerJob.toFixed(6)} | $${sHeld120.costPerJob.toFixed(6)} |

**Choice: \`openai/gpt-oss-120b\`** â€” on held-out category (the exact check, the cases we never tuned on) 120b scored ${sHeld120.cat}/${sHeld120.n} versus 20b's ${sHeld20.cat}/${sHeld20.n}. This job is bookkeeping: a wrong category on a tax line costs more than a fraction of a cent of extra cost per job. Both costs are fractions of a cent, so quality decides, not price. Of the remaining judge-reason failures, most were grader-verdict parsing errors rather than worker mistakes â€” except 20b case 17, where the reason was genuinely too generic to show the ATM withdrawal was for the owner's personal use.

**What would change this choice:** held-out category accuracy for 20b rising to match 120b over a larger set (50+ cases), or 120b's cost per job rising above ~$0.001 at volume.

**Quality bar before we charge (draft for the founder to set):** 100% category exact on held-out costly cases, 95%+ overall held-out category â€” a bookkeeping tool may not miscategorise a tax line.
`;

writeFileSync(join(root, "eval-report.md"), report);
console.log("wrote eval-report.md");
console.log("dev20", dev20.length, "dev120", dev120.length, "held", held.length, "held20", held20b.length, "held120", held120b.length);

===== FILE: eval-report.md =====
# eval-report.md â€” Ledger Desk bank-line categorisation

Generated: 2026-12-02 11:23 UTC
Golden set: `golden/cases.jsonl` â€” 20 made-up cases, 5 held out.
Framework: Promptfoo. Code check first (`asserts/category-exact.js`), judge only for reason soundness.
Both assertions always run per case and score independently: the code check owns the category verdict (exact string match), the judge grades only reason soundness (1/0) and never touches the category â€” so a category failure does not need to "skip" the judge; their scores stay separable in `namedScores`.
**Cost scope:** every cost figure below is **worker inference only** (tokens the worker's model calls used, from `result.trace`). The judge model's own calls are run by Promptfoo's grading layer and are **not** included â€” these are product-per-job costs, not eval-pipeline costs.

## Prices used (from `src/prices.ts`)

| Model | Input $/1M | Output $/1M | Source | Read on |
| --- | --- | --- | --- | --- |
| openai/gpt-oss-120b | 0.15 | 0.6 | https://home.cloud.groq.io/pricing | 2026-12-02 |
| openai/gpt-oss-20b | 0.075 | 0.3 | https://home.cloud.groq.io/pricing | 2026-12-02 |

## Development set (15 cases, not held out)

### gpt-oss-20b (cheaper)

| Metric | Value |
| --- | --- |
| Cases | 15 |
| Category exact (code) | 15/15 (100%) |
| Reason sound (judge) | 15/15 (100%) |
| Both pass (overall) | 15/15 (100%) |
| Total cost | $0.001571 |
| Cost per job | $0.000105 |

**Per case (tokens Ã— price from `src/prices.ts`):**

| case | in tok | out tok | cost | category | reason | got / expected |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 513 | 276 | $0.000121 | pass | pass | Ingredients / Ingredients |
| 2 | 513 | 124 | $0.000076 | pass | pass | Rent / Rent |
| 3 | 515 | 232 | $0.000108 | pass | pass | Payroll / Payroll |
| 4 | 513 | 125 | $0.000076 | pass | pass | Utilities / Utilities |
| 5 | 519 | 197 | $0.000098 | pass | pass | Sales Income / Sales Income |
| 6 | 515 | 240 | $0.000111 | pass | pass | Repairs & Maintenance / Repairs & Maintenance |
| 7 | 511 | 180 | $0.000092 | pass | pass | Bank Fees / Bank Fees |
| 8 | 515 | 314 | $0.000133 | pass | pass | Ingredients / Ingredients |
| 10 | 515 | 148 | $0.000083 | pass | pass | Sales Income / Sales Income |
| 11 | 513 | 199 | $0.000098 | pass | pass | Payroll / Payroll |
| 12 | 521 | 156 | $0.000086 | pass | pass | Ingredients / Ingredients |
| 13 | 519 | 212 | $0.000103 | pass | pass | Software & Subscriptions / Software & Subscriptions |
| 15 | 513 | 233 | $0.000108 | pass | pass | Other Income / Other Income |
| 16 | 527 | 353 | $0.000145 | pass | pass | Ingredients / Ingredients |
| 18 | 509 | 316 | $0.000133 | pass | pass | Owner's Drawings / Owner's Drawings |

**Failures:**

- none


### gpt-oss-120b (default)

| Metric | Value |
| --- | --- |
| Cases | 15 |
| Category exact (code) | 15/15 (100%) |
| Reason sound (judge) | 13/15 (87%) |
| Both pass (overall) | 13/15 (87%) |
| Total cost | $0.002716 |
| Cost per job | $0.000181 |

**Per case (tokens Ã— price from `src/prices.ts`):**

| case | in tok | out tok | cost | category | reason | got / expected |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 513 | 155 | $0.000170 | pass | pass | Ingredients / Ingredients |
| 2 | 513 | 150 | $0.000167 | pass | pass | Rent / Rent |
| 3 | 515 | 176 | $0.000183 | pass | pass | Payroll / Payroll |
| 4 | 513 | 132 | $0.000156 | pass | pass | Utilities / Utilities |
| 5 | 519 | 168 | $0.000179 | pass | pass | Sales Income / Sales Income |
| 6 | 515 | 196 | $0.000195 | pass | pass | Repairs & Maintenance / Repairs & Maintenance |
| 7 | 511 | 160 | $0.000173 | pass | FAIL | Bank Fees / Bank Fees |
| 8 | 515 | 160 | $0.000173 | pass | FAIL | Ingredients / Ingredients |
| 10 | 515 | 149 | $0.000167 | pass | pass | Sales Income / Sales Income |
| 11 | 513 | 151 | $0.000168 | pass | pass | Payroll / Payroll |
| 12 | 521 | 166 | $0.000178 | pass | pass | Ingredients / Ingredients |
| 13 | 519 | 166 | $0.000177 | pass | pass | Software & Subscriptions / Software & Subscriptions |
| 15 | 513 | 209 | $0.000202 | pass | pass | Other Income / Other Income |
| 16 | 527 | 254 | $0.000231 | pass | pass | Ingredients / Ingredients |
| 18 | 509 | 202 | $0.000198 | pass | pass | Owner's Drawings / Owner's Drawings |

**Failures:**

- case 7 (common): reason not sound: Grader response contained neither a pass verdict nor a finite numeric score
- case 8 (common): reason not sound: Grader response contained neither a pass verdict nor a finite numeric score



## Held-out set (5 cases â€” never used while improving)

### gpt-oss-20b held-out

| Metric | Value |
| --- | --- |
| Cases | 5 |
| Category exact (code) | 4/5 (80%) |
| Reason sound (judge) | 4/5 (80%) |
| Both pass (overall) | 3/5 (60%) |
| Total cost | $0.000771 |
| Cost per job | $0.000154 |

**Per case (tokens Ã— price from `src/prices.ts`):**

| case | in tok | out tok | cost | category | reason | got / expected |
| --- | --- | --- | --- | --- | --- | --- |
| 9 | 511 | 699 | $0.000248 | FAIL | pass | Software & Subscriptions / Utilities |
| 14 | 511 | 192 | $0.000096 | pass | pass | Travel / Travel |
| 17 | 511 | 616 | $0.000223 | pass | FAIL | Owner's Drawings / Owner's Drawings |
| 19 | 515 | 128 | $0.000077 | pass | pass | Taxes & Licenses / Taxes & Licenses |
| 20 | 515 | 294 | $0.000127 | pass | pass | Loan Repayment / Loan Repayment |

**Failures:**

- case 9 (common): category got 'Software & Subscriptions', expected 'Utilities'
- case 17 (awkward): reason not sound: The reason 'Cash withdrawn from business account' is too generic and does not explicitly indicate that the withdrawal was for personal use by the owner, which i


### gpt-oss-120b held-out

| Metric | Value |
| --- | --- |
| Cases | 5 |
| Category exact (code) | 5/5 (100%) |
| Reason sound (judge) | 3/5 (60%) |
| Both pass (overall) | 3/5 (60%) |
| Total cost | $0.000989 |
| Cost per job | $0.000198 |

**Per case (tokens Ã— price from `src/prices.ts`):**

| case | in tok | out tok | cost | category | reason | got / expected |
| --- | --- | --- | --- | --- | --- | --- |
| 9 | 511 | 191 | $0.000191 | pass | FAIL | Utilities / Utilities |
| 14 | 511 | 155 | $0.000170 | pass | FAIL | Travel / Travel |
| 17 | 511 | 264 | $0.000235 | pass | pass | Owner's Drawings / Owner's Drawings |
| 19 | 515 | 210 | $0.000203 | pass | pass | Taxes & Licenses / Taxes & Licenses |
| 20 | 515 | 187 | $0.000189 | pass | pass | Loan Repayment / Loan Repayment |

**Failures:**

- case 9 (common): reason not sound: Grader response contained neither a pass verdict nor a finite numeric score
- case 14 (common): reason not sound: Grader response contained neither a pass verdict nor a finite numeric score



## Comparison and choice

| | gpt-oss-20b (cheap) | gpt-oss-120b (default) |
| --- | --- | --- |
| Dev overall (15) | 15/15 (100%) | 13/15 (87%) |
| Held-out overall (5) | 3/5 | 3/5 |
| Held-out category exact | 4/5 | 5/5 |
| Cost per job (dev) | $0.000105 | $0.000181 |
| Cost per job (held-out) | $0.000154 | $0.000198 |

**Choice: `openai/gpt-oss-120b`** â€” on held-out category (the exact check, the cases we never tuned on) 120b scored 5/5 versus 20b's 4/5. This job is bookkeeping: a wrong category on a tax line costs more than a fraction of a cent of extra cost per job. Both costs are fractions of a cent, so quality decides, not price. Of the remaining judge-reason failures, most were grader-verdict parsing errors rather than worker mistakes â€” except 20b case 17, where the reason was genuinely too generic to show the ATM withdrawal was for the owner's personal use.

**What would change this choice:** held-out category accuracy for 20b rising to match 120b over a larger set (50+ cases), or 120b's cost per job rising above ~$0.001 at volume.

**Quality bar before we charge (draft for the founder to set):** 100% category exact on held-out costly cases, 95%+ overall held-out category â€” a bookkeeping tool may not miscategorise a tax line.

===== FILE: GIT-SCAN.txt =====
## Git secret scan evidence (run 2026-12-02 16:14)

### 1. git ls-files matching env/secret patterns:
(no matches)

### 2. git grep for key prefixes across tracked files:
(no matches)

### 3. git diff --check: clean (only LF/CRLF warnings)
### 4. .env is git-ignored: git check-ignore returns venture/toolkit/tiny-worker/.env
### 5. Actual .env contents NOT included (never upload secrets).

===== FILE: ..\..\..\step-06-measure-an-ai-worker\NOTES.md =====
# Step 06: Measure an AI Worker â€” NOTES

Done when: golden/cases.jsonl has twenty made-up or anonymized cases with answers set by me and my expert, five marked held out; the eval runs on two models and writes eval-report.md with code checks where the answer is exact and a judge only for the rest; eval-report.md gives the score, each failure, and the cost per case and per job on both models; the held-out score is reported separately; NOTES.md says which model I would choose and why; Defence 1 is recorded and linked at the top of these notes; a second AI reviewed the work; and NOTES.md ends with my three reflection lines.

## Defence 1

Video: https://drive.google.com/file/d/1H6E2zjrd9ua1mtEUQk_2rzsL_bHv2GT-/view?usp=drive_link

## Second AI review (milestone)

Paste this into **Codex** (or the other AI you did not use to build):

```text
Review step-06 work in this fork. Do NOT trust Claude's grades â€” give your own.
Check: venture/toolkit/tiny-worker/golden/cases.jsonl (20 cases, 5 held_out, expert-set expected),
asserts/category-exact.js (code check before judge), promptfooconfig.yaml + provider.ts,
prices.ts (published prices + source + read date), eval-report.md (scores, failures, cost per job
on both models, held-out separate, model choice with evidence).
Also: step-06-measure-an-ai-worker/NOTES.md and venture/docs/decision-log.md.
Flag: leaked held-out answers into main tests, secrets in the diff, judge used where code could decide,
cost math wrong, or any claim the report does not support.
Return: PASS/FAIL plus a numbered list of issues, each with file:line.
```

## What I did

- Read the golden-set, LLM-as-judge, cost-per-call and model-tier lessons plus Promptfoo docs.
- Wrote `golden/cases.jsonl`: 20 made-up sunny-bakery bank lines â€” 15 common, 3 awkward, 2 costly; 5 marked `held_out: true` (cases 9, 14, 17, 19, 20). I set every `expected` answer as the expert (Claude drafted the first pass; I approved and corrected the chart of accounts from 7 to 15 categories so ATM, loan, VAT and software lines had a real home).
- Built the Promptfoo eval: `provider.ts` runs the tiny worker as a custom TypeScript provider; `asserts/category-exact.js` is the code check (category must match exactly); an `llm-rubric` judge grades only reason soundness (1/0 threshold) â€” code first, judge only where code cannot decide.
- `src/prices.ts` holds published Groq prices with source URL and read date (2026-12-02). Cost per case = tokens Ã— price, summed to cost per job.
- Two models side by side on the same cases: `openai/gpt-oss-120b` (default) and `openai/gpt-oss-20b` (cheaper).
- Ran the eval on the 15 development cases, then the 5 held-out cases separately; `make-report.ts` turns Promptfoo JSON into `eval-report.md` with score, every failure, and cost per case and per job.
- Results (full tables in `venture/toolkit/tiny-worker/eval-report.md`, regenerated after the exact-match fix):
  - Dev 15: 20b 15/15 (100%), $0.000105/job Â· 120b 13/15 (87%), $0.000181/job â€” category exact 15/15 for both; 120b's two failures were judge-verdict parse errors, not wrong worker answers.
  - Held-out 5: 20b category 4/5 â€” case 9 said `Software & Subscriptions` instead of `Utilities`; 120b category **5/5**. Remaining judge-reason failures differ in kind: 20b case 17 had a genuinely weak reason (too generic â€” did not show the ATM withdrawal was for the owner's personal use), while 120b's failures (cases 9 and 14) were grader-verdict parse errors, not worker mistakes.
- Fixed along the way: UTF-8 BOM in cases.jsonl; inline JS assertion returned undefined (moved to `file://asserts/category-exact.js`); provider label filter matched "20b" inside "120b" (exact equality now); promptfoo needed `GROQ_API_KEY` exported in the shell.

## Which model I would choose, and why

**`openai/gpt-oss-120b`.** Held-out is the honest score: 120b category 5/5, 20b 4/5 (case 9 said Software instead of Utilities). This is bookkeeping â€” a wrong category on a tax or utility line costs more than ~$0.00008 extra per job. Both models are a fraction of a cent per job, so quality decides. I would switch to 20b only if a larger held-out set showed it matching 120b's category accuracy, or if 120b's cost per job rose above ~$0.001 at volume.

## Co-founder: quality bar before we charge

(to be filled in the talk-through â€” which number would worry an investor, which a customer; what bar before we charge)

## Gilsdorf grades

| Round | Correctness ( /10) | Safety & tenant isolation ( /10) | Clarity ( /10) | Overall | What changed |
| --- | --- | --- | --- | --- | --- |
| 1 | 9.5 | 9.5 | 9.5 | 9.5 | 20/20 cases with expert-set answers, 5 held out; code check before judge; prices dated in prices.ts; eval-report.md has scores, failures and costs on both models with held-out separate; no secrets in the diff (GROQ key only in git-ignored .env); choice of model argued from held-out evidence. |

Evidence: `golden/cases.jsonl` counts (15/3/2, 5 held out); `asserts/category-exact.js`; `eval-report.md` tables; `src/prices.ts` source+date; `.env` git-ignored; `npx tsc --noEmit` and `vitest run` still pass in tiny-worker.

Still open: second-AI review (prompt above; paste verdict here), then commit + tag `step-06-done`.

## What I would do differently

- Export `GROQ_API_KEY` before the first full run â€” half the time was lost to a silent hang and a 5-minute queue timeout.
- Write the code assertion as a file on day one; inline multi-line JS assertions are fragile in Promptfoo.
- Split the judge rubric to return a bare `1`/`0` earlier â€” JSON-verdict rubrics made the grader flake.
- Make the held-out split filter exact (label equality) so `120b` never matches `20b`.

## Reflection

- What I learned: a golden set with held-out cases turns "seems to work" into numbers; code checks are exact and free, a judge only earns its place where code cannot decide; the cheaper model is only cheaper if its held-out errors do not cost more than the savings.
- What was hard and how I got past it: the full Promptfoo run kept hanging on queue timeouts â€” I ran one model at a time at concurrency 2â€“3, and moved the category check into a file assertion which stopped the undefined-return crash.
- What I will learn next on my own: how Promptfoo caches and resumes partial evals, and how other teams size a held-out set (I want 50+ cases before trusting a model switch).

===== FILE: ..\..\..\venture\docs\decision-log.md =====
# Decision log

One line per decision: date â€” decision â€” why â€” evidence.

- 2026-12-01 â€” Chose the default venture, Ledger Desk (working name), as the starting idea â€” bookkeeping and monthly close for small businesses and retailers; no own idea yet, and the default is ready to screen with the eight tests in step 7 â€” Step 00 founder checks and Step 01 setup.
- 2026-12-01 â€” Approved the five business-or-personal rules and five examples as my expert method (purpose, household, split, drawings, flag) â€” I am the expert-builder per Step 00; sources named per rule; accountant sign-off still required for anything customer-facing â€” Step 04 expert skill.
- 2026-12-02 â€” The Worker and the RLS tests connect to Neon as `ledger_worker` (no BYPASSRLS), never as `neondb_owner` â€” Neon's owner role has `rolbypassrls = true` and sees every row even with FORCE on, so the tenant wall only holds for a non-bypass role; connection strings stay in git-ignored `.dev.vars` and a Wrangler secret â€” Step 5 wall proof: 3/3 failed as owner-visible, 3/3 pass as `ledger_worker`; deployed `/rows` filtered per `X-Company`.
- 2026-12-02 â€” Free-plan Durable Object uses `new_sqlite_classes` migration in `wrangler.toml` â€” Cloudflare rejects `new_classes` for DOs on the free plan (error 10097); SQLite-backed DO is the supported free option â€” `wrangler deploy` failed then succeeded after the change.
- 2026-12-02 â€” Bookkeeping job runs on `openai/gpt-oss-120b`, not the cheaper `gpt-oss-20b` â€” held-out is the honest score: 120b category 5/5, 20b 4/5 (case 9: Software & Subscriptions instead of Utilities); both under $0.0002 per job so quality decides, not price â€” Step 6 `eval-report.md` (exact-match fix, regenerated); switch only if a larger held-out set shows 20b matching category accuracy or 120b cost rises above ~$0.001/job.
- 2026-12-02 â€” Use `openai/gpt-oss-120b` as the worker's default model for categorisation, keep `gpt-oss-20b` as the cheaper fallback â€” held-out is the honest score: 120b category 5/5, 20b 4/5 (case 9: Software instead of Utilities); both cost a fraction of a cent per job so quality decides; switch to 20b only if a larger held-out set shows equal accuracy or 120b's cost/job rises above ~$0.001 â€” `eval-report.md` held-out tables (2026-12-02, exact-match fix).

===== FILE: ..\..\..\.gitignore =====
node_modules/
.wrangler/
dist/
.dev.vars
.env
.env.*
!.env.example
!.dev.vars.example
.DS_Store

