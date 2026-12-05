/**
 * KSoR — the expert's approved rules, the only source the worker trusts.
 *
 * Only documents `ksor build` admitted reach here: `status: stable` with a
 * `ksor.approval` by an authorised actor. A draft is never loaded. Each rule
 * keeps its document id and version so a decision can name what it relied on.
 *
 * The admitted set is generated into `admitted.ts` by `scripts/build-ksor.mjs`
 * from `venture/ksor/knowledge/rules/`. Claude never records an approval.
 */

export interface AdmittedRule {
  /** Stable id: the path without `.md`, e.g. `rules/month-close-method`. */
  id: string;
  title: string;
  description: string;
  /** Approval stamp from the frontmatter, e.g. `human:expert@2026-12-03`. */
  approvedBy: string;
  approvedAt: string;
  body: string;
}

import { ADMITTED_RULES } from "./admitted";

/** Every admitted rule, newest approval first. Never contains a draft. */
export function listRules(): readonly AdmittedRule[] {
  return ADMITTED_RULES;
}

/** Look up one rule by its stable id. Returns undefined when not admitted. */
export function getRule(id: string): AdmittedRule | undefined {
  return ADMITTED_RULES.find((r) => r.id === id);
}

/**
 * The citation a decision records: `document@date`.
 * Returns "none" when no rule applies — never invents one.
 */
export function cite(rule: AdmittedRule | undefined): string {
  if (!rule) return "none";
  return `${rule.id}@${rule.approvedAt.slice(0, 10)}`;
}

/**
 * Find the rule that covers a vendor + description for categorisation.
 * A keyword match over admitted rules only; when nothing matches, the caller
 * must send it to the expert — this never guesses.
 */
export function findCategoryRule(vendor: string, description: string): AdmittedRule | undefined {
  const text = `${vendor} ${description}`.toLowerCase();
  const keywords: Record<string, string[]> = {
    "rules/personal-not-business-expense": ["grocery", "household", "personal", "family"],
    "rules/personal-mobile-not-expense": ["mobile", "wifi", "internet", "phone bill"],
    "rules/electricity-business-expense": ["electricity", "utility", "power bill"],
    "rules/helper-salary-expense": ["salary", "wage", "helper", "staff pay"],
    "rules/business-travel-expense": ["fuel", "travel", "vehicle", "petrol", "diesel"],
    "rules/rent-owned-vs-rented": ["rent", "lease"],
    "rules/stock-is-inventory": ["stock purchase", "inventory", "fabric purchase"],
    "rules/furniture-is-asset": ["furniture", "desk", "shelf", "chair"],
  };
  for (const [id, words] of Object.entries(keywords)) {
    if (words.some((w) => text.includes(w))) {
      return getRule(id);
    }
  }
  return undefined;
}
