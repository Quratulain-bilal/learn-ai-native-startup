import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parseAnswersSection, answersSection } from "./extract";
import { draw } from "./draw";
import { parseDiagnosticAnswers } from "./answers";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(here, "..", "..", "..", "..");

const steps = readdirSync(repoRoot, { withFileTypes: true })
  .filter((e) => e.isDirectory() && /^step-\d{2}-/.test(e.name))
  .map((e) => Number(e.name.slice(5, 7)))
  .filter((n) => n >= 1 && n <= 51);

const keys: ReturnType<typeof parseAnswersSection>[number][] = [];
for (const n of steps) {
  const dir = readdirSync(repoRoot, { withFileTypes: true }).find(
    (e) => e.isDirectory() && e.name.startsWith(`step-${String(n).padStart(2, "0")}-`),
  );
  if (!dir) continue;
  const md = readFileSync(join(repoRoot, dir.name, "README.md"), "utf8");
  keys.push(...parseAnswersSection(answersSection(md), n));
}

const drawn = draw(keys, "13");
const answers = parseDiagnosticAnswers(readFileSync(join(here, "..", "answers.txt"), "utf8"));

for (const d of drawn) {
  const a = answers.get(d.n);
  const key = keys.find((k) => k.step === d.step && k.number === d.number)!;
  const ok =
    a && a.length === key.key.length && [...a].sort().join(",") === [...key.key].sort().join(",");
  if (!ok) {
    console.log(
      `MISS position ${d.n}: step ${d.step} Q${d.number} domain ${d.domain} | mine: ${
        a ? a.join(",") : "none"
      } | key: ${key.key.join(",")} | ${(key as { objective?: string }).objective ?? "?"}`,
    );
  }
}
console.log("done");
