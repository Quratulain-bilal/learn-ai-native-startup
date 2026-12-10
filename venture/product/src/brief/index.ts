/**
 * The weekly metrics brief (step 41): the numbers that matter, the one that
 * moved most and anything over a threshold - built by the worker on a
 * schedule, read by the founders, and it never shows a customer's name.
 *
 * buildBrief is pure (tested in memory); BriefDO persists the last two weeks
 * so next week knows what moved.
 */

export interface WeeklyNumbers {
  week: string; // YYYY-MM-DD (the Monday)
  shopsClosedOnTime: number | null;
  openExceptions: number | null;
  costPerCloseUsd: string | null; // exact decimal, e.g. "4.80"
  newCustomersFromChannel: number | null;
  payingCustomers: number | null;
}

/** Thresholds: anything over these is called out. Kept in step with metrics.md. */
export const THRESHOLDS = {
  openExceptions: 10,
  costPerCloseUsd: 5,
} as const;

export interface MovedMost {
  name: string;
  from: number;
  to: number;
  changePct: number;
}

export interface Brief {
  week: string;
  numbers: WeeklyNumbers;
  movedMost: MovedMost | null;
  overThreshold: string[];
  text: string;
  /** Why a number is missing, when it is (never a guessed number). */
  missing: Record<string, string>;
}

const METRICS: Array<{ key: keyof Omit<WeeklyNumbers, "week">; label: string }> = [
  { key: "shopsClosedOnTime", label: "shops closed on time" },
  { key: "openExceptions", label: "open exceptions" },
  { key: "costPerCloseUsd", label: "cost per close (USD)" },
  { key: "newCustomersFromChannel", label: "new customers from the channel" },
  { key: "payingCustomers", label: "paying customers" },
];

function asNumber(v: number | string | null): number | null {
  if (v === null) return null;
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : null;
}

function shown(v: number | string | null): string {
  return v === null ? "no data yet" : String(v);
}

export function buildBrief(
  current: WeeklyNumbers,
  previous: WeeklyNumbers | null,
  missing: Record<string, string> = {},
): Brief {
  const movedMost = (() => {
    if (!previous) return null;
    let best: MovedMost | null = null;
    for (const { key, label } of METRICS) {
      const from = asNumber(previous[key]);
      const to = asNumber(current[key]);
      if (from === null || to === null || from === 0) continue;
      const changePct = Math.round(((to - from) / Math.abs(from)) * 1000) / 10;
      if (!best || Math.abs(changePct) > Math.abs(best.changePct)) {
        best = { name: label, from, to, changePct };
      }
    }
    return best;
  })();

  const overThreshold: string[] = [];
  if (current.openExceptions !== null && current.openExceptions > THRESHOLDS.openExceptions) {
    overThreshold.push(`open exceptions ${current.openExceptions} is over ${THRESHOLDS.openExceptions}`);
  }
  const cost = asNumber(current.costPerCloseUsd);
  if (cost !== null && cost > THRESHOLDS.costPerCloseUsd) {
    overThreshold.push(`cost per close $${cost.toFixed(2)} is over $${THRESHOLDS.costPerCloseUsd.toFixed(2)}`);
  }

  const lines = [
    `Ledger Desk - week of ${current.week}`,
    "",
    ...METRICS.map(({ key, label }) => `${label}: ${shown(current[key])}`),
    "",
    movedMost
      ? `Moved most: ${movedMost.name} ${movedMost.from} -> ${movedMost.to} (${movedMost.changePct >= 0 ? "+" : ""}${movedMost.changePct}%)`
      : "Moved most: no previous week to compare yet",
    `Over the threshold: ${overThreshold.length ? overThreshold.join("; ") : "none"}`,
    ...(Object.keys(missing).length
      ? ["", "Missing (never guessed):", ...Object.entries(missing).map(([k, why]) => `- ${k}: ${why}`)]
      : []),
    "",
    "No customer names appear in this brief.",
  ];

  return {
    week: current.week,
    numbers: current,
    movedMost,
    overThreshold,
    text: lines.join("\n"),
    missing,
  };
}

/** Monday of this week, as YYYY-MM-DD. */
export function mondayOf(date: Date): string {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay(); // 0 Sunday .. 6 Saturday
  const back = day === 0 ? 6 : day - 1;
  d.setUTCDate(d.getUTCDate() - back);
  return d.toISOString().slice(0, 10);
}

export interface WhatsAppSendEnv {
  WHATSAPP_ACCESS_TOKEN?: string;
  WHATSAPP_PHONE_ID?: string;
  WHATSAPP_API_VERSION?: string;
  FOUNDER_WHATSAPP?: string;
}

/**
 * Deliver the brief to the founders by the WhatsApp Cloud API when it is
 * configured; false means "stored, not delivered" - never a silent success.
 */
export async function deliverWhatsApp(
  env: WhatsAppSendEnv,
  text: string,
): Promise<boolean> {
  const token = env.WHATSAPP_ACCESS_TOKEN;
  const from = env.WHATSAPP_PHONE_ID;
  const version = env.WHATSAPP_API_VERSION;
  const to = env.FOUNDER_WHATSAPP;
  if (!token || !from || !version || !to) return false;
  const res = await fetch(`https://graph.facebook.com/${version}/${from}/messages`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body: text },
    }),
  });
  return res.ok;
}
