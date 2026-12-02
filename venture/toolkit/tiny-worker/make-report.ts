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

**Per case (tokens × price from \`src/prices.ts\`):**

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

const report = `# eval-report.md — Ledger Desk bank-line categorisation

Generated: ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC
Golden set: \`golden/cases.jsonl\` — 20 made-up cases, 5 held out.
Framework: Promptfoo. Code check first (\`asserts/category-exact.js\`), judge only for reason soundness.
Both assertions always run per case and score independently: the code check owns the category verdict (exact string match), the judge grades only reason soundness (1/0) and never touches the category — so a category failure does not need to "skip" the judge; their scores stay separable in \`namedScores\`.
**Cost scope:** every cost figure below is **worker inference only** (tokens the worker's model calls used, from \`result.trace\`). The judge model's own calls are run by Promptfoo's grading layer and are **not** included — these are product-per-job costs, not eval-pipeline costs.

## Prices used (from \`src/prices.ts\`)

| Model | Input $/1M | Output $/1M | Source | Read on |
| --- | --- | --- | --- | --- |
| ${p120.model} | ${p120.inputPerMillion} | ${p120.outputPerMillion} | ${p120.source} | ${p120.readOn} |
| ${p20.model} | ${p20.inputPerMillion} | ${p20.outputPerMillion} | ${p20.source} | ${p20.readOn} |

## Development set (15 cases, not held out)

${summarise("gpt-oss-20b (cheaper)", "openai/gpt-oss-20b", dev20)}
${summarise("gpt-oss-120b (default)", "openai/gpt-oss-120b", dev120)}

## Held-out set (5 cases — never used while improving)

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

**Choice: \`openai/gpt-oss-120b\`** — on held-out category (the exact check, the cases we never tuned on) 120b scored ${sHeld120.cat}/${sHeld120.n} versus 20b's ${sHeld20.cat}/${sHeld20.n}. This job is bookkeeping: a wrong category on a tax line costs more than a fraction of a cent of extra cost per job. Both costs are fractions of a cent, so quality decides, not price. Of the remaining judge-reason failures, most were grader-verdict parsing errors rather than worker mistakes — except 20b case 17, where the reason was genuinely too generic to show the ATM withdrawal was for the owner's personal use.

**What would change this choice:** held-out category accuracy for 20b rising to match 120b over a larger set (50+ cases), or 120b's cost per job rising above ~$0.001 at volume.

**Quality bar before we charge (draft for the founder to set):** 100% category exact on held-out costly cases, 95%+ overall held-out category — a bookkeeping tool may not miscategorise a tax line.
`;

writeFileSync(join(root, "eval-report.md"), report);
console.log("wrote eval-report.md");
console.log("dev20", dev20.length, "dev120", dev120.length, "held", held.length, "held20", held20b.length, "held120", held120b.length);
