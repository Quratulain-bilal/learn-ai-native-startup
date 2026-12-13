import type { Key, Question } from "./extract";

export const PROPORTIONS = [2, 4, 2, 17, 3, 2, 4, 1] as const;

export interface Drawn {
  n: number;
  step: number;
  number: number;
  domain: number;
}

function hashSeed(seed: string): number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return (h ^ (h >>> 16)) >>> 0;
}

function mulberry32(a: number): () => number {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function draw(keys: Key[], seed: string): Drawn[] {
  const rand = mulberry32(hashSeed(seed));
  const picked: Omit<Drawn, "n">[] = [];
  for (let d = 1; d <= 8; d++) {
    const pool = keys.filter((k) => k.domain === d);
    const want = PROPORTIONS[d - 1];
    if (pool.length < want) {
      throw new Error(`domain ${d}: need ${want} questions, have ${pool.length}`);
    }
    const arr = [...pool];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    for (let i = 0; i < want; i++) {
      picked.push({ step: arr[i].step, number: arr[i].number, domain: d });
    }
  }
  for (let i = picked.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }
  return picked.map((p, i) => ({ n: i + 1, ...p }));
}

export function formatDiagnostic(drawn: Drawn[], questions: Map<string, Question>, seed: string): string {
  const lines: string[] = [];
  lines.push(`# Diagnostic ${seed} — 35 questions, 60 minutes`);
  lines.push("");
  lines.push("Closed book, no AI app open. Answer on paper or in a plain text file.");
  lines.push("");
  for (const d of drawn) {
    const q = questions.get(`${d.step}.${d.number}`);
    if (!q) throw new Error(`question ${d.step}.${d.number} not found`);
    lines.push(`**${d.n}.** ${q.text}`);
    lines.push("");
    for (const o of q.options) lines.push(`- **${o}**`);
    lines.push("");
  }
  return lines.join("\n");
}
