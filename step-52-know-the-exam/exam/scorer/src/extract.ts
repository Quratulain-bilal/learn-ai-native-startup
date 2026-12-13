import { z } from "zod";

export const LetterSchema = z.enum(["A", "B", "C", "D"]);

export const KeySchema = z.object({
  step: z.number().int().min(1).max(51),
  number: z.number().int().min(1),
  key: z.array(LetterSchema).min(1).max(2),
  domain: z.number().int().min(1).max(8),
  objective: z.string().regex(/^\d+\.\d+$/),
});

export type Key = z.infer<typeof KeySchema>;

export interface Question {
  step: number;
  number: number;
  text: string;
  options: string[];
}

const ANSWER_LINE = /^\*\*(\d+)\.\s+([A-D](?:,\s*[A-D])?)\.\*\*/;
const DOMAIN_LINE = /\*Domain\s+(\d+),[^*]*\((\d+\.\d+)\s/;
const QUESTION_LINE = /^\*\*(\d+)\.\*\*\s*(.*)$/;
const OPTION_LINE = /^-\s+\*\*([A-D])\.\*\*\s+(.*)$/;

export function answersSection(md: string): string {
  const i = md.indexOf("### Answers");
  if (i < 0) return "";
  const rest = md.slice(i);
  const j = rest.search(/\n## /);
  return j < 0 ? rest : rest.slice(0, j);
}

export function questionsSection(md: string): string {
  const i = md.indexOf("## Practice questions");
  if (i < 0) return "";
  const rest = md.slice(i);
  const j = rest.search(/\n### Answers/);
  return j < 0 ? rest : rest.slice(0, j);
}

export function parseAnswersSection(section: string, step: number): Key[] {
  const out: Key[] = [];
  for (const line of section.split(/\r?\n/)) {
    const m = line.match(ANSWER_LINE);
    if (!m) continue;
    const number = Number(m[1]);
    const key = m[2].split(/,\s*/).map((s) => s.trim());
    const d = line.match(DOMAIN_LINE);
    if (!d) throw new Error(`step ${step} q${number}: answer line has no domain/objective`);
    const parsed = KeySchema.safeParse({
      step,
      number,
      key,
      domain: Number(d[1]),
      objective: d[2],
    });
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message ?? "invalid";
      throw new Error(`step ${step} q${number}: ${msg}`);
    }
    out.push(parsed.data);
  }
  return out;
}

export function parseQuestionsSection(section: string, step: number): Question[] {
  const out: Question[] = [];
  let cur: Question | null = null;
  for (const line of section.split(/\r?\n/)) {
    const q = line.match(QUESTION_LINE);
    if (q) {
      if (cur) out.push(cur);
      cur = { step, number: Number(q[1]), text: q[2].trim(), options: [] };
      continue;
    }
    const o = line.match(OPTION_LINE);
    if (o && cur) cur.options.push(`${o[1]}. ${o[2].trim()}`);
  }
  if (cur) out.push(cur);
  return out;
}
