import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  answersSection,
  questionsSection,
  parseAnswersSection,
  parseQuestionsSection,
  type Key,
  type Question,
} from "./extract";
import { parseMyAnswers, parseDiagnosticAnswers } from "./answers";
import { scoreKeys, formatReadiness } from "./score";
import { draw, formatDiagnostic, PROPORTIONS } from "./draw";

const here = dirname(fileURLToPath(import.meta.url));
const examDir = join(here, "..", "..");
const repoRoot = join(here, "..", "..", "..", "..");

function loadAll(): { keys: Key[]; questions: Map<string, Question> } {
  const keys: Key[] = [];
  const questions = new Map<string, Question>();
  const steps = readdirSync(repoRoot, { withFileTypes: true })
    .filter((e) => e.isDirectory() && /^step-\d{2}-/.test(e.name))
    .map((e) => Number(e.name.slice(5, 7)))
    .filter((n) => n >= 1 && n <= 51)
    .sort((a, b) => a - b);
  for (const n of steps) {
    const dir = readdirSync(repoRoot, { withFileTypes: true }).find(
      (e) => e.isDirectory() && e.name.startsWith(`step-${String(n).padStart(2, "0")}-`),
    );
    if (!dir) continue;
    const readme = join(repoRoot, dir.name, "README.md");
    if (!existsSync(readme)) continue;
    const md = readFileSync(readme, "utf8");
    keys.push(...parseAnswersSection(answersSection(md), n));
    for (const q of parseQuestionsSection(questionsSection(md), n)) {
      questions.set(`${q.step}.${q.number}`, q);
    }
  }
  return { keys, questions };
}

function cmdScore(): void {
  const { keys } = loadAll();
  const answersPath = join(examDir, "my-answers.md");
  if (!existsSync(answersPath)) {
    console.error("missing exam/my-answers.md — declare your format at the top, then one line per question");
    process.exit(1);
  }
  const answers = parseMyAnswers(readFileSync(answersPath, "utf8"));
  const report = scoreKeys(keys, answers);
  const out = join(examDir, "readiness.md");
  writeFileSync(out, formatReadiness(report), "utf8");
  console.log(`wrote ${out}`);
  console.log(
    `overall: ${report.answered}/${report.total}` +
      (report.missingSteps.length > 0
        ? ` — missing steps: ${report.missingSteps.join(", ")}`
        : " — no missing steps"),
  );
}

function cmdDraw(seed: string): void {
  const { keys, questions } = loadAll();
  const drawn = draw(keys, seed);
  const out = join(examDir, `diagnostic-${seed}-questions.md`);
  writeFileSync(out, formatDiagnostic(drawn, questions, seed), "utf8");
  const meta = drawn.map((d) => `${d.n}: ${d.step}.${d.number} (domain ${d.domain})`);
  writeFileSync(join(examDir, `diagnostic-${seed}-key.txt`), meta.join("\n") + "\n", "utf8");
  console.log(`wrote ${out} (key alongside for scoring only — do not open while sitting)`);
}

function cmdScoreDiag(seed: string, answersFile: string): void {
  const { keys } = loadAll();
  const metaPath = join(examDir, `diagnostic-${seed}-key.txt`);
  if (!existsSync(metaPath)) {
    console.error(`no diagnostic-${seed}-key.txt — run draw first`);
    process.exit(1);
  }
  const drawn = draw(keys, seed);
  const answers = parseDiagnosticAnswers(readFileSync(answersFile, "utf8"));
  const counts = new Map<number, { correct: number; total: number }>();
  for (const d of drawn) {
    const a = answers.get(d.n);
    const key = keys.find((k) => k.step === d.step && k.number === d.number)!;
    let c = counts.get(d.domain);
    if (!c) {
      c = { correct: 0, total: 0 };
      counts.set(d.domain, c);
    }
    c.total += 1;
    if (a && a.length === key.key.length && [...a].sort().join(",") === [...key.key].sort().join(",")) {
      c.correct += 1;
    }
  }
  let correct = 0;
  let total = 0;
  console.log("| Domain | Score |");
  console.log("| --- | --- |");
  for (let d = 1; d <= 8; d++) {
    const c = counts.get(d) ?? { correct: 0, total: 0 };
    correct += c.correct;
    total += c.total;
    console.log(`| ${d} | ${c.correct}/${c.total} |`);
  }
  console.log(`overall: ${correct}/${total} (${Math.round((100 * correct) / total)}%)`);
}

const [, , cmd, arg1, arg2] = process.argv;
if (cmd === "score") {
  cmdScore();
} else if (cmd === "draw" && arg1) {
  cmdDraw(arg1);
} else if (cmd === "score-diag" && arg1 && arg2) {
  cmdScoreDiag(arg1, arg2);
} else {
  console.error("usage: cli.ts score | draw <seed> | score-diag <seed> <answers-file>");
  console.error(`domain proportions: ${PROPORTIONS.join(",")}`);
  process.exit(1);
}
