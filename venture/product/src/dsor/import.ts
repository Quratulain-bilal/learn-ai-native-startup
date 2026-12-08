/**
 * Importing a shop's existing records through the governed door.
 *
 * A bank export is data, never instructions: every row is validated first
 * (exact-decimal money, a real date, a known currency, a named account),
 * and only a fully valid file is posted. A malformed file writes nothing
 * and comes back with the reasons, one per bad row.
 */

import type { DsorDoor } from "./door";
import type { JournalEntry, PostResult, TenantContext } from "./port";

export const IMPORT_HEADER = ["date", "vendor", "amount", "currency", "account"] as const;

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DECIMAL = /^\d+(\.\d{1,2})?$/;
const CURRENCIES = ["PKR", "USD"] as const;

export type ImportParse =
  | { ok: true; entries: JournalEntry[] }
  | { ok: false; errors: string[] };

const splitLine = (line: string): string[] => {
  const cells: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]!;
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') {
        cell += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (ch === "," && !quoted) {
      cells.push(cell.trim());
      cell = "";
    } else {
      cell += ch;
    }
  }
  cells.push(cell.trim());
  return cells;
};

const isRealDate = (value: string): boolean => {
  if (!DATE.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
};

export function parseBankCsv(csv: string): ImportParse {
  const lines = csv
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  const errors: string[] = [];

  if (lines.length === 0) {
    return { ok: false, errors: ["The file is empty."] };
  }

  const header = splitLine(lines[0]!).map((h) => h.toLowerCase());
  if (header.length !== IMPORT_HEADER.length || IMPORT_HEADER.some((h, i) => header[i] !== h)) {
    return {
      ok: false,
      errors: [
        `Header must be exactly: ${IMPORT_HEADER.join(",")}. Got: ${lines[0]}`,
      ],
    };
  }

  const entries: JournalEntry[] = [];
  for (let i = 1; i < lines.length; i++) {
    const rowNo = i + 1;
    const cells = splitLine(lines[i]!);
    if (cells.length !== IMPORT_HEADER.length) {
      errors.push(`Row ${rowNo}: expected ${IMPORT_HEADER.length} columns, got ${cells.length}.`);
      continue;
    }
    const [date, vendor, amount, currency, account] = cells as [
      string,
      string,
      string,
      string,
      string,
    ];

    if (!isRealDate(date)) errors.push(`Row ${rowNo}: date '${date}' is not a real YYYY-MM-DD date.`);
    if (!vendor) errors.push(`Row ${rowNo}: vendor is empty.`);
    if (!DECIMAL.test(amount)) {
      errors.push(`Row ${rowNo}: amount '${amount}' is not an exact decimal (e.g. 4250.00).`);
    } else if (Number(amount) <= 0) {
      errors.push(`Row ${rowNo}: amount must be greater than zero.`);
    }
    if (!CURRENCIES.includes(currency as (typeof CURRENCIES)[number])) {
      errors.push(`Row ${rowNo}: currency '${currency}' must be one of ${CURRENCIES.join(", ")}.`);
    }
    if (!account) errors.push(`Row ${rowNo}: account is empty.`);

    entries.push({
      date,
      vendor,
      account,
      debit: amount,
      currency: currency as JournalEntry["currency"],
    });
  }

  if (lines.length === 1) {
    errors.push("The file has a header but no rows.");
  }

  return errors.length > 0 ? { ok: false, errors } : { ok: true, entries };
}

export interface DuplicateCandidate {
  /** CSV line of the row we are unsure about (header is line 1). */
  line: number;
  vendor: string;
  amount: string;
  currency: string;
  /** Why we are asking: it repeats in this file, or it is already recorded. */
  reason: "twice_in_file" | "already_recorded";
  /** The earlier line it matches, for twice_in_file. */
  matchesLine?: number;
}

export type ImportOutcome =
  | { posted: false; errors: string[] }
  | { posted: false; needsConfirmation: true; duplicates: DuplicateCandidate[] }
  | { posted: true; result: PostResult };

export interface ImportOptions {
  /**
   * The owner has seen the duplicate list and said yes. Only then do the rows
   * post. The default is to ask, never to decide alone.
   */
  confirmDuplicates?: boolean;
}

const duplicateKey = (vendor: string, amount: string, currency: string): string =>
  `${vendor}\u0000${amount}\u0000${currency}`;

/**
 * Validate the whole file, then either ask about likely duplicates or post
 * it once as a single journal through the door. A malformed file never
 * reaches the door, so it writes no rows.
 *
 * A likely duplicate is the same vendor, amount and currency - not the same
 * date, because a real repeat purchase often has another date. The owner
 * decides; this function never treats a repeat as an error on its own.
 */
export async function importBankCsv(
  door: DsorDoor,
  ctx: TenantContext,
  period: string,
  csv: string,
  idempotencyKey: string,
  options: ImportOptions = {},
): Promise<ImportOutcome> {
  const parsed = parseBankCsv(csv);
  if (!parsed.ok) {
    return { posted: false, errors: parsed.errors };
  }

  if (!options.confirmDuplicates) {
    const existing = await door.listTransactions(ctx, period);
    const seen = new Map<string, number>();
    const duplicates: DuplicateCandidate[] = [];

    parsed.entries.forEach((entry, i) => {
      const line = i + 2;
      const amount = entry.debit ?? entry.credit ?? "";
      const key = duplicateKey(entry.vendor ?? entry.account, amount, entry.currency);
      const earlier = seen.get(key);
      if (earlier !== undefined) {
        duplicates.push({
          line,
          vendor: entry.vendor ?? entry.account,
          amount,
          currency: entry.currency,
          reason: "twice_in_file",
          matchesLine: earlier,
        });
      } else {
        seen.set(key, line);
      }
      const already = existing.some(
        (t) => t.vendor === (entry.vendor ?? entry.account) && t.amount === amount,
      );
      if (already) {
        duplicates.push({
          line,
          vendor: entry.vendor ?? entry.account,
          amount,
          currency: entry.currency,
          reason: "already_recorded",
        });
      }
    });

    if (duplicates.length > 0) {
      return { posted: false, needsConfirmation: true, duplicates };
    }
  }

  const result = await door.postEntries(ctx, period, parsed.entries, idempotencyKey);
  return { posted: true, result };
}
