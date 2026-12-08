import { describe, expect, it } from "vitest";
import { createFakeDoor } from "../../src/dsor";
import { importBankCsv, parseBankCsv } from "../../src/dsor/import";
import type { TenantContext } from "../../src/dsor/port";

/**
 * Step 26: a pilot's existing records come in through the governed door,
 * and a malformed import is refused and writes nothing.
 */

const owner: TenantContext = { companyId: "co-pilot", userId: "user-owner", role: "owner" };

const goodCsv = [
  "date,vendor,amount,currency,account",
  "2026-10-03,Paper supplier,4250.00,PKR,supplies",
  "2026-10-04,Thread merchant,1200.50,PKR,supplies",
].join("\n");

describe("parseBankCsv", () => {
  it("turns a valid export into journal entries", () => {
    const parsed = parseBankCsv(goodCsv);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.entries).toHaveLength(2);
    expect(parsed.entries[0]).toMatchObject({
      date: "2026-10-03",
      vendor: "Paper supplier",
      account: "supplies",
      debit: "4250.00",
      currency: "PKR",
    });
  });

  it("refuses a wrong header", () => {
    const parsed = parseBankCsv("when,who,howmuch,cur,acct\n2026-10-03,x,1.00,PKR,supplies");
    expect(parsed.ok).toBe(false);
    if (parsed.ok) return;
    expect(parsed.errors[0]).toMatch(/Header must be exactly/);
  });

  it("collects one error per bad row and still reports them all", () => {
    const parsed = parseBankCsv(
      [
        "date,vendor,amount,currency,account",
        "2026-13-40,Bad date shop,10.00,PKR,supplies",
        "2026-10-04,,abc,EU,supplies",
      ].join("\n"),
    );
    expect(parsed.ok).toBe(false);
    if (parsed.ok) return;
    expect(parsed.errors.some((e) => e.includes("not a real YYYY-MM-DD date"))).toBe(true);
    expect(parsed.errors.some((e) => e.includes("vendor is empty"))).toBe(true);
    expect(parsed.errors.some((e) => e.includes("not an exact decimal"))).toBe(true);
    expect(parsed.errors.some((e) => e.includes("currency 'EU'"))).toBe(true);
  });

  it("refuses an empty file and a header-only file", () => {
    expect(parseBankCsv("").ok).toBe(false);
    expect(parseBankCsv("date,vendor,amount,currency,account").ok).toBe(false);
  });
});

describe("importBankCsv through the door", () => {
  it("posts a valid file and the rows are visible afterwards", async () => {
    const { door } = createFakeDoor(owner);
    const outcome = await importBankCsv(door, owner, "2026-10", goodCsv, "import-good-0001");
    expect(outcome.posted).toBe(true);

    const rows = await door.listTransactions(owner, "2026-10");
    expect(rows).toHaveLength(2);
  });

  it("a malformed import is refused and writes nothing", async () => {
    const { door, adapter } = createFakeDoor(owner);
    const badCsv = [
      "date,vendor,amount,currency,account",
      "2026-10-03,Paper supplier,not-a-number,PKR,supplies",
      "2026-10-04,Thread merchant,1200.50,PKR,supplies",
    ].join("\n");

    const outcome = await importBankCsv(door, owner, "2026-10", badCsv, "import-bad-0001");
    expect(outcome.posted).toBe(false);

    const rows = await door.listTransactions(owner, "2026-10");
    expect(rows).toHaveLength(0);
    // The door was never reached: no posting decision was recorded.
    const decisions = adapter.decisionsFor(owner.companyId);
    expect(decisions.some((d) => d.command === "postEntries")).toBe(false);
  });

  it("a valid row never sneaks in beside a bad one", async () => {
    const { door } = createFakeDoor(owner);
    const mixed = [
      "date,vendor,amount,currency,account",
      "2026-10-03,Good row,100.00,PKR,supplies",
      "2026-10-03,Bad row,-5.00,PKR,supplies",
    ].join("\n");

    const outcome = await importBankCsv(door, owner, "2026-10", mixed, "import-mixed-001");
    expect(outcome.posted).toBe(false);
    expect(await door.listTransactions(owner, "2026-10")).toHaveLength(0);
  });

  it("re-importing the same file does not double the books", async () => {
    const { door } = createFakeDoor(owner);
    const first = await importBankCsv(door, owner, "2026-10", goodCsv, "import-same-0001");
    const second = await importBankCsv(door, owner, "2026-10", goodCsv, "import-same-0001");
    expect(first.posted).toBe(true);
    expect(second.posted).toBe(true);
    if (!second.posted) return;
    expect(second.result.outcome).toBe("duplicate");
    expect(await door.listTransactions(owner, "2026-10")).toHaveLength(2);
  });
});
