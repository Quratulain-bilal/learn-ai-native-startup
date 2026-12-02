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
