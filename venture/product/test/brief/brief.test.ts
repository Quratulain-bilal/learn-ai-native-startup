import { describe, expect, it } from "vitest";
import {
  THRESHOLDS,
  buildBrief,
  mondayOf,
  type WeeklyNumbers,
} from "../../src/brief/index.ts";

/**
 * Step 41: the weekly brief - the numbers, the one that moved most, the ones
 * over a threshold, and no customer names. Missing numbers are named, never
 * guessed.
 */

function week(over: Partial<WeeklyNumbers> = {}): WeeklyNumbers {
  return {
    week: "2026-12-14",
    shopsClosedOnTime: 4,
    openExceptions: 3,
    costPerCloseUsd: "4.80",
    newCustomersFromChannel: 1,
    payingCustomers: 2,
    ...over,
  };
}

describe("the weekly brief", () => {
  it("finds the number that moved most, in percent", () => {
    const brief = buildBrief(week({ payingCustomers: 3 }), week({ payingCustomers: 1 }));
    expect(brief.movedMost?.name).toBe("paying customers");
    expect(brief.movedMost?.changePct).toBe(200);
  });

  it("says so when there is no previous week", () => {
    const brief = buildBrief(week(), null);
    expect(brief.movedMost).toBeNull();
    expect(brief.text).toContain("no previous week");
  });

  it("never divides by a zero base", () => {
    const brief = buildBrief(
      week({ newCustomersFromChannel: 5 }),
      week({ newCustomersFromChannel: 0 }),
    );
    expect(brief.movedMost?.name).not.toBe("new customers from the channel");
  });

  it("calls out anything over a threshold", () => {
    const brief = buildBrief(week({ openExceptions: THRESHOLDS.openExceptions + 1 }), null);
    expect(brief.overThreshold.join(" ")).toContain("open exceptions");
    const quiet = buildBrief(week(), null);
    expect(quiet.overThreshold).toHaveLength(0);
    expect(quiet.text).toContain("Over the threshold: none");
  });

  it("names a missing number instead of guessing it", () => {
    const brief = buildBrief(week({ openExceptions: null }), null, {
      "open exceptions": "no persisted rows yet",
    });
    expect(brief.text).toContain("open exceptions: no data yet");
    expect(brief.text).toContain("no persisted rows yet");
  });

  it("carries no customer names - only the metrics", () => {
    const brief = buildBrief(week(), week());
    expect(brief.text).toContain("No customer names appear in this brief.");
  });

  it("week starts on Monday", () => {
    expect(mondayOf(new Date("2026-12-10T15:00:00Z"))).toBe("2026-12-07");
    expect(mondayOf(new Date("2026-12-13T01:00:00Z"))).toBe("2026-12-07");
    expect(mondayOf(new Date("2026-12-14T09:00:00Z"))).toBe("2026-12-14");
  });
});
