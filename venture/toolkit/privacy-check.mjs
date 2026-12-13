#!/usr/bin/env node
/**
 * privacy-check: list anything personal-looking in the files about to be
 * committed (staged in Git). A second check beside reading your diff, never
 * a replacement for it.
 *
 *   node ../toolkit/privacy-check.mjs        (from your fork's root)
 *
 * Exit code 1 when it finds something, so a hook can stop the commit.
 */
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const PATTERNS = [
  ["email", /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g],
  ["phone", /(?:\+92[\s-]?3\d{2}[\s-]?\d{7}|\b0?3\d{2}[\s-]?\d{7}\b)/g],
  ["cnic/national id", /\b\d{5}-\d{7}-\d\b/g],
  ["account/iban", /\bPK\d{2}[A-Z]{4}\d{16}\b|\b\d{4}-\d{4}-\d{4}\b/g],
  ["secret", /\b(?:sk|pk|whsec|ghp)_[A-Za-z0-9_-]{10,}\b/g],
];

const SKIP = /\.(png|jpg|jpeg|gif|pdf|mp4|onnx|bin|lock)$/i;

const files = execSync("git diff --cached --name-only --diff-filter=ACM", {
  encoding: "utf8",
})
  .split(/\r?\n/)
  .filter(Boolean);

let found = 0;
for (const file of files) {
  if (!existsSync(file) || SKIP.test(file)) continue;
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const [kind, pattern] of PATTERNS) {
      pattern.lastIndex = 0;
      const match = line.match(pattern);
      if (match) {
        found += 1;
        console.log(`${file}:${i + 1} [${kind}] ${match[0]}`);
      }
    }
  });
}

if (found) {
  console.log(`\n${found} personal-looking value(s) in the staged files - read each one in your diff before you commit.`);
  process.exitCode = 1;
} else {
  console.log("No personal-looking values in the staged files.");
}
