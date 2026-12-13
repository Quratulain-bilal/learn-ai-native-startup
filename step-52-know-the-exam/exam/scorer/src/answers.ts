const ANSWER_LINE = /^(\d{1,2})\.(\d{1,2}):\s*([A-D])(?:\s*,\s*([A-D]))?\s*$/;

export function parseMyAnswers(text: string): Map<string, string[]> {
  const map = new Map<string, string[]>();
  const errors: string[] = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith("#") || line.startsWith("Format:") || line.startsWith(">")) return;
    const m = line.match(ANSWER_LINE);
    if (!m) {
      errors.push(`line ${i + 1}: malformed answer line: "${line}"`);
      return;
    }
    const id = `${Number(m[1])}.${Number(m[2])}`;
    const letters = m[4] ? [m[3], m[4]] : [m[3]];
    map.set(id, letters);
  });
  if (errors.length > 0) {
    throw new Error(`my-answers.md reported, not guessed:\n${errors.join("\n")}`);
  }
  return map;
}

export function parseDiagnosticAnswers(text: string): Map<number, string[]> {
  const map = new Map<number, string[]>();
  const errors: string[] = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith("#") || line.startsWith("Format:") || line.startsWith(">")) return;
    const m = line.match(/^(\d{1,2}):\s*([A-D])(?:\s*,\s*([A-D]))?\s*$/);
    if (!m) {
      errors.push(`line ${i + 1}: malformed answer line: "${line}"`);
      return;
    }
    map.set(Number(m[1]), m[3] ? [m[2], m[3]] : [m[2]]);
  });
  if (errors.length > 0) {
    throw new Error(`diagnostic answers reported, not guessed:\n${errors.join("\n")}`);
  }
  return map;
}
