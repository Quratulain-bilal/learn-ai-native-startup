import type { Key } from "./extract";

export interface Score {
  correct: number;
  total: number;
  missing: number;
}

export interface Report {
  byStep: Map<number, Score>;
  byDomain: Map<number, Score>;
  byObjective: Map<string, Score>;
  missingSteps: number[];
  answered: number;
  total: number;
}

function bump(map: Map<number | string, Score>, k: number | string, hit: boolean, miss: boolean): void {
  let s = map.get(k);
  if (!s) {
    s = { correct: 0, total: 0, missing: 0 };
    map.set(k, s);
  }
  s.total += 1;
  if (miss) s.missing += 1;
  else if (hit) s.correct += 1;
}

export function scoreKeys(keys: Key[], answers: Map<string, string[]>): Report {
  const byStep = new Map<number, Score>();
  const byDomain = new Map<number, Score>();
  const byObjective = new Map<string, Score>();
  const answeredSteps = new Set<number>();

  for (const k of keys) {
    const id = `${k.step}.${k.number}`;
    const a = answers.get(id);
    if (!a) {
      bump(byStep, k.step, false, true);
      bump(byDomain, k.domain, false, true);
      bump(byObjective, k.objective, false, true);
      continue;
    }
    answeredSteps.add(k.step);
    const hit =
      a.length === k.key.length &&
      [...a].sort().join(",") === [...k.key].sort().join(",");
    bump(byStep, k.step, hit, false);
    bump(byDomain, k.domain, hit, false);
    bump(byObjective, k.objective, hit, false);
  }

  const stepsWithKeys = [...new Set(keys.map((k) => k.step))].sort((a, b) => a - b);
  const missingSteps = stepsWithKeys.filter((s) => !answeredSteps.has(s));

  let answered = 0;
  let total = 0;
  for (const s of byStep.values()) {
    answered += s.total - s.missing;
    total += s.total;
  }

  return { byStep, byDomain, byObjective, missingSteps, answered, total };
}

function pct(s: Score): string {
  const done = s.total - s.missing;
  if (done === 0) return "missing";
  return `${Math.round((100 * s.correct) / done)}% (${s.correct}/${done})`;
}

export function formatReadiness(report: Report): string {
  const lines: string[] = [];
  lines.push("# Readiness — practice-question scores from steps 1 to 51");
  lines.push("");
  lines.push(
    `Overall: **${report.answered}/${report.total}** answered` +
      (report.missingSteps.length > 0
        ? `, missing steps: ${report.missingSteps.map((s) => String(s).padStart(2, "0")).join(", ")}`
        : ", no missing steps"),
  );
  lines.push("");
  lines.push("## Per step");
  lines.push("");
  lines.push("| Step | Score |");
  lines.push("| --- | --- |");
  for (let s = 1; s <= 51; s++) {
    const score = report.byStep.get(s);
    lines.push(`| ${String(s).padStart(2, "0")} | ${score ? pct(score) : "missing"} |`);
  }
  lines.push("");
  lines.push("## Per domain");
  lines.push("");
  lines.push("| Domain | Score |");
  lines.push("| --- | --- |");
  for (let d = 1; d <= 8; d++) {
    const score = report.byDomain.get(d);
    lines.push(`| ${d} | ${score ? pct(score) : "missing"} |`);
  }
  lines.push("");
  lines.push("## Per objective");
  lines.push("");
  lines.push("| Objective | Score |");
  lines.push("| --- | --- |");
  const objs = [...report.byObjective.keys()].sort((a, b) => {
    const [aM, aN] = a.split(".").map(Number);
    const [bM, bN] = b.split(".").map(Number);
    return aM - bM || aN - bN;
  });
  for (const o of objs) {
    lines.push(`| ${o} | ${pct(report.byObjective.get(o)!)} |`);
  }
  lines.push("");
  return lines.join("\n");
}
