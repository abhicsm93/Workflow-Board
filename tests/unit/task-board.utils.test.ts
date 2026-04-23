import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createId,
  isOverdue,
  normalizeDueDate,
  normalizeLabels,
  normalizeStageName,
  todayIsoDate
} from "@/features/task-board/utils/task-board.utils";

describe("task-board utils", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("normalizes labels by trimming, lower-casing, removing blanks, and deduping", () => {
    expect(normalizeLabels([" API ", "api", "", " Billing "])).toEqual(["api", "billing"]);
  });

  it("normalizes stage names by trimming and collapsing whitespace", () => {
    expect(normalizeStageName("  In    Review  ")).toBe("In Review");
  });

  it("creates ids with the requested prefix", () => {
    expect(createId("task")).toMatch(/^task-/);
  });

  it("returns today for invalid due dates", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-04-23T12:00:00.000Z"));

    expect(todayIsoDate()).toBe("2026-04-23");
    expect(normalizeDueDate("not-a-date")).toBe("2026-04-23");
  });

  it("detects dates before today as overdue", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-04-23T12:00:00.000Z"));

    expect(isOverdue("2026-04-22")).toBe(true);
    expect(isOverdue("2026-04-23")).toBe(false);
    expect(isOverdue("not-a-date")).toBe(false);
  });
});

