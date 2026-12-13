import { describe, expect, it } from "vitest";
import { parseAnswersSection, parseQuestionsSection } from "../src/extract";
import { parseMyAnswers } from "../src/answers";
import { scoreKeys } from "../src/score";
import { PROPORTIONS, draw, type Drawn } from "../src/draw";
import type { Key } from "../src/extract";

const ANSWERS_FIXTURE = `
### Answers

<details>
<summary>Open the answers</summary>

**1. B.** A diff shows exactly what changed. (A) summary; (C) backup. *Domain 1, The AI-Native Founder's Toolkit (1.1 Working with an AI Teammate Under Human Control).* Re-read: [Key concepts](#key-concepts)

**4. C, D.** Two habits prevented it. (A) strictness. *Domain 4, Building Universal AI Applications (4.6 The Three Governed Records).* Re-read: [Key concepts](#key-concepts)

**7. D.** Door before action. (A) late. *Domain 5, Trust: Security, Compliance and Honest Evidence (5.1 Security Review and Threats).* Re-read: [Key concepts](#key-concepts)

</details>

## Submission checklist
`;

const QUESTIONS_FIXTURE = `
## Practice questions

**1.** First question text. *Choose one.*

- **A.** option a
- **B.** option b
- **C.** option c
- **D.** option d

**4.** Fourth question text. *Choose two.*

- **A.** option a
- **B.** option b
- **C.** option c
- **D.** option d

### Answers
`;

describe("parseAnswersSection", () => {
  it("extracts a choose-one key with its domain and objective", () => {
    const keys = parseAnswersSection(ANSWERS_FIXTURE, 7);
    const one = keys.find((k) => k.number === 1)!;
    expect(one).toMatchObject({ step: 7, number: 1, key: ["B"], domain: 1, objective: "1.1" });
  });

  it("extracts a choose-two key as two letters", () => {
    const keys = parseAnswersSection(ANSWERS_FIXTURE, 17);
    const two = keys.find((k) => k.number === 4)!;
    expect(two.key).toEqual(["C", "D"]);
    expect(two.objective).toBe("4.6");
    expect(two.domain).toBe(4);
  });

  it("stops at the next h2 so checklist lines are never read as answers", () => {
    const keys = parseAnswersSection(ANSWERS_FIXTURE, 24);
    expect(keys).toHaveLength(3);
    expect(keys.map((k) => k.number)).toEqual([1, 4, 7]);
  });

  it("throws when an answer line has no domain or objective", () => {
    const bad = "**2. A.** No domain here.";
    expect(() => parseAnswersSection(bad, 1)).toThrow(/no domain/);
  });
});

describe("parseQuestionsSection", () => {
  it("extracts question text and four options", () => {
    const qs = parseQuestionsSection(QUESTIONS_FIXTURE, 1);
    expect(qs).toHaveLength(2);
    expect(qs[0].number).toBe(1);
    expect(qs[0].options).toHaveLength(4);
    expect(qs[0].options[0]).toMatch(/^A\./);
    expect(qs[1].number).toBe(4);
  });
});

describe("parseMyAnswers", () => {
  it("parses one line per question in the declared format", () => {
    const map = parseMyAnswers("Format: <step>.<question>: <letters>\n1.11: A\n4.4: B, D\n");
    expect(map.get("1.11")).toEqual(["A"]);
    expect(map.get("4.4")).toEqual(["B", "D"]);
  });

  it("reports a malformed line instead of guessing", () => {
    expect(() => parseMyAnswers("1.1: A\nnot an answer line\n")).toThrow(/line 2/);
    expect(() => parseMyAnswers("1.1: X\n")).toThrow(/line 1/);
    expect(() => parseMyAnswers("1.1: A, E\n")).toThrow(/line 1/);
  });

  it("keeps choose-two letters in either written order", () => {
    const map = parseMyAnswers("7.3: D, B\n");
    expect(map.get("7.3")).toEqual(["D", "B"]);
  });
});

describe("scoreKeys", () => {
  const keys: Key[] = [
    { step: 1, number: 1, key: ["B"], domain: 1, objective: "1.1" },
    { step: 1, number: 4, key: ["C", "D"], domain: 1, objective: "1.1" },
    { step: 2, number: 1, key: ["A"], domain: 4, objective: "4.6" },
  ];

  it("marks a step with no answers as missing", () => {
    const answers = new Map([["1.1", ["B"]], ["1.4", ["C", "D"]]]);
    const report = scoreKeys(keys, answers);
    expect(report.missingSteps).toEqual([2]);
    expect(report.byStep.get(2)!.missing).toBe(1);
  });

  it("scores choose-two right only when both letters match, in any order", () => {
    const right = new Map([["1.4", ["D", "C"]]]);
    const wrong = new Map([["1.4", ["C", "B"]]]);
    expect(scoreKeys(keys, right).byStep.get(1)!.correct).toBe(1);
    expect(scoreKeys(keys, wrong).byStep.get(1)!.correct).toBe(0);
  });

  it("aggregates by domain and objective", () => {
    const answers = new Map([["1.1", ["B"]], ["1.4", ["C", "D"]], ["2.1", ["A"]]]);
    const report = scoreKeys(keys, answers);
    expect(report.byDomain.get(4)).toMatchObject({ correct: 1, total: 1 });
    expect(report.byObjective.get("4.6")).toMatchObject({ correct: 1, total: 1 });
  });
});

describe("draw", () => {
  const keys: Key[] = [];
  for (let d = 1; d <= 8; d++) {
    for (let i = 1; i <= 20; i++) {
      keys.push({ step: d, number: i, key: ["A"], domain: d, objective: `${d}.1` });
    }
  }

  it("draws 35 questions in the guide's domain proportions", () => {
    const drawn = draw(keys, "seed-one");
    expect(drawn).toHaveLength(35);
    const counts = new Array(8).fill(0);
    for (const x of drawn) counts[x.domain - 1]++;
    expect(counts).toEqual([...PROPORTIONS]);
  });

  it("renumbers 1 to 35 with every number used once", () => {
    const drawn = draw(keys, "seed-one");
    expect(drawn.map((x) => x.n)).toEqual(Array.from({ length: 35 }, (_, i) => i + 1));
  });

  it("is deterministic for the same seed and different for another", () => {
    const a = draw(keys, "seed-one").map((x: Drawn) => `${x.step}.${x.number}`);
    const b = draw(keys, "seed-one").map((x: Drawn) => `${x.step}.${x.number}`);
    const c = draw(keys, "seed-two").map((x: Drawn) => `${x.step}.${x.number}`);
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
  });

  it("throws when a domain has fewer questions than its proportion", () => {
    const thin = keys.filter((k) => k.domain !== 4);
    expect(() => draw(thin, "seed-one")).toThrow(/domain 4/);
  });
});
