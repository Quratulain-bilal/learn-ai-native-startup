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
    expect(first.posted).toBe(true);

    // The rows are already recorded, so the second import asks first.
    const second = await importBankCsv(door, owner, "2026-10", goodCsv, "import-same-0001");
    expect(second.posted).toBe(false);
    if (second.posted || !("needsConfirmation" in second)) return;
    expect(second.duplicates.every((d) => d.reason === "already_recorded")).toBe(true);

    const confirmed = await importBankCsv(door, owner, "2026-10", goodCsv, "import-same-0001", {
      confirmDuplicates: true,
    });
    expect(confirmed.posted).toBe(true);
    if (!confirmed.posted) return;
    expect(confirmed.result.outcome).toBe("duplicate");
    expect(await door.listTransactions(owner, "2026-10")).toHaveLength(2);
  });

  it("asks before importing a repeated row, then imports it when the owner confirms", async () => {
    const { door } = createFakeDoor(owner);
    const csv = [
      "date,vendor,amount,currency,account",
      "2026-12-01,AUDIT-TEST K-Electric,18500.00,PKR,Bijli",
      "2026-12-02,AUDIT-TEST Mehran Wholesale,42000.00,PKR,Maal khareed",
      "2026-12-03,AUDIT-TEST Rickshaw,600.00,PKR,Transport",
      "2026-12-05,AUDIT-TEST Mehran Wholesale,42000.00,PKR,Maal khareed",
    ].join("\n");

    const asked = await importBankCsv(door, owner, "2026-12", csv, "import-dec-0001");
    expect(asked.posted).toBe(false);
    if (asked.posted || !("needsConfirmation" in asked)) return;
    expect(asked.duplicates).toHaveLength(1);
    expect(asked.duplicates[0]).toMatchObject({
      line: 5,
      vendor: "AUDIT-TEST Mehran Wholesale",
      amount: "42000.00",
      reason: "twice_in_file",
      matchesLine: 3,
    });
    // Nothing was written while we waited for the owner.
    expect(await door.listTransactions(owner, "2026-12")).toHaveLength(0);

    const confirmed = await importBankCsv(door, owner, "2026-12", csv, "import-dec-0001", {
      confirmDuplicates: true,
    });
    expect(confirmed.posted).toBe(true);

    const rows = await door.listTransactions(owner, "2026-12");
    expect(rows).toHaveLength(4);
    const totalPaisa = rows.reduce((sum, r) => sum + BigInt(r.amount.replace(".", "")), 0n);
    expect(totalPaisa).toBe(10_310_000n); // PKR 103,100.00
  });
});
