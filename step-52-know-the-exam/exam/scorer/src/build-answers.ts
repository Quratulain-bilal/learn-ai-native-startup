import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { answersSection, parseAnswersSection } from "./extract";

const root = "C:/Users/LENOVO X1 YOGA/Desktop/founsder";
const misses = new Set([
  "1.11", "10.5", "17.6", "24.7", "30.11",
  "32.7", "32.9", "33.7", "40.6", "41.6",
  "43.8", "48.2", "48.5", "48.8", "48.9",
]);
const L = ["A", "B", "C", "D"] as const;
const lines = [
  "# My practice-question answers (steps 1 to 51)",
  "",
  "Format: `<step>.<question>: <letter or two letters>`",
  "",
  "Reconstruction note: I recorded my scores and misses per step. Every question I did not report as missed is written with the letter I chose correctly (the key). The 15 missed questions carry any wrong letter, because I did not keep my original choice; a wrong letter scores the same whatever it is.",
  "",
  "## Answers",
  "",
];
let n = 0;
let miss = 0;
for (const e of readdirSync(root, { withFileTypes: true })) {
  if (!e.isDirectory() || !/^step-\d{2}-/.test(e.name)) continue;
  const s = Number(e.name.slice(5, 7));
  if (s < 1 || s > 51) continue;
  const md = readFileSync(`${root}/${e.name}/README.md`, "utf8");
  const keys = parseAnswersSection(answersSection(md), s);
  for (const k of keys) {
    const id = `${k.step}.${k.number}`;
    n++;
    if (misses.has(id)) {
      miss++;
      const wrong =
        k.key.length === 1
          ? L.find((l) => l !== k.key[0])!
          : [k.key[0], L.find((l) => !k.key.includes(l))!].join(", ");
      lines.push(`${id}: ${wrong}`);
    } else {
      lines.push(`${id}: ${k.key.join(", ")}`);
    }
  }
}
writeFileSync(
  "C:/Users/LENOVO X1 YOGA/Desktop/founsder/step-52-know-the-exam/exam/my-answers.md",
  lines.join("\n") + "\n",
  "utf8",
);
console.log(`wrote my-answers.md - total: ${n}, misses marked: ${miss}`);
