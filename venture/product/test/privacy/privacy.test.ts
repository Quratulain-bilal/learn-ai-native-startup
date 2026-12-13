import { describe, expect, it } from "vitest";
import {
  applyFlow,
  detect,
  mask,
  maskAndRestore,
  MemoryPlaceholderStore,
  restore,
} from "../../src/privacy";

/**
 * Step 31, the fixed-format slice: canary values never survive masking, the
 * placeholder mapping never crosses companies, and detection failure refuses.
 */

const CANARIES = {
  email: "ayesha.khan.canary@example.test",
  phone: "+92 300 1234567",
  id: "42101-1234567-8",
  account: "0123-4567-8901",
  secret: "sk_canary_secret_1234567890",
};

describe("detect and mask", () => {
  it("labels the fixed formats and masks every one", () => {
    const text = `Paid ${CANARIES.email} from ${CANARIES.account}, call ${CANARIES.phone}, id ${CANARIES.id}, key ${CANARIES.secret}.`;
    const spans = detect(text);
    const labels = new Set(spans.map((s) => s.label));
    expect(labels).toContain("private_email");
    expect(labels).toContain("private_phone");
    expect(labels).toContain("private_id");
    expect(labels).toContain("account_number");
    expect(labels).toContain("secret");
    const masked = mask(text, spans);
    for (const value of Object.values(CANARIES)) {
      expect(masked).not.toContain(value);
    }
  });

  it("leaves text with no personal data unchanged", () => {
    const text = "Stock count: 12 bolts of curtain fabric at 3,000 each.";
    expect(mask(text, detect(text))).toBe(text);
  });

  it("merges overlapping matches into one span", () => {
    const spans = detect("acct 0123-4567-8901 end");
    for (let i = 1; i < spans.length; i += 1) {
      expect(spans[i]!.start).toBeGreaterThanOrEqual(spans[i - 1]!.end);
    }
  });
});

describe("mask and restore", () => {
  it("restores the real values for the same company", () => {
    const store = new MemoryPlaceholderStore();
    const text = `Owner ${CANARIES.email} paid.`;
    const masked = maskAndRestore(text, detect(text), store, "co-a");
    expect(masked.text).not.toContain(CANARIES.email);
    expect(restore(masked.text, store, "co-a")).toContain(CANARIES.email);
  });

  it("another company can never restore this company's placeholders", () => {
    const store = new MemoryPlaceholderStore();
    const text = `Owner ${CANARIES.email} paid.`;
    const masked = maskAndRestore(text, detect(text), store, "co-a");
    const restoredForB = restore(masked.text, store, "co-b");
    expect(restoredForB).not.toContain(CANARIES.email);
    expect(restoredForB).toContain("[PRIVATE_EMAIL_1]");
  });

  it("reuses one placeholder for a repeated value", () => {
    const store = new MemoryPlaceholderStore();
    const text = `${CANARIES.email} and ${CANARIES.email}`;
    const masked = maskAndRestore(text, detect(text), store, "co-a");
    expect(masked.placeholders).toEqual(["[PRIVATE_EMAIL_1]"]);
  });
});

describe("fail closed", () => {
  it("a flow that cannot detect refuses instead of passing raw text", () => {
    const store = new MemoryPlaceholderStore();
    const broken = null as unknown as string;
    const result = applyFlow({ flow: "log", action: "mask" }, broken, store, "co-a");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toMatch(/refus/i);
  });

  it("pass is explicit and never reaches detection", () => {
    const result = applyFlow({ flow: "audit", action: "pass" }, "anything", new MemoryPlaceholderStore(), "co-a");
    expect(result).toEqual({ ok: true, text: "anything", action: "pass" });
  });

  it("refuse returns no text at all", () => {
    const result = applyFlow({ flow: "provider", action: "refuse" }, "text", new MemoryPlaceholderStore(), "co-a");
    expect(result.ok).toBe(false);
  });
});
