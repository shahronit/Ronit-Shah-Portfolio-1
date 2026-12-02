import { experience } from "@/content/experience";
import type { DateRange } from "@/types";

const MARKETING_ROLE_IDS = new Set([
  "freelance-social",
  "kosmonk",
  "business-bazigar",
  "digifinity",
]);

function parseMonth(value: string): number {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + (month || 1) - 1;
}

function rangeToMonths(range: DateRange, asOf: Date = new Date()): number {
  const start = parseMonth(range.start);
  let end: number;
  if (range.end === "present") {
    end = asOf.getFullYear() * 12 + asOf.getMonth();
  } else if (range.end.length === 10) {
    const d = new Date(range.end);
    end = d.getFullYear() * 12 + d.getMonth();
  } else {
    end = parseMonth(range.end);
  }
  return Math.max(0, end - start + 1);
}

export type MergedTenure = {
  totalMonths: number;
  label: string;
};

/**
 * Merge overlapping marketing tenure windows (Digifinity, WeBridgify, Kosmonk, freelance).
 */
export function calculateMarketingTenure(asOf: Date = new Date("2026-12-03")): MergedTenure {
  const ranges = experience
    .filter((e) => MARKETING_ROLE_IDS.has(e.id))
    .map((e) => e.period);

  const intervals = ranges
    .map((r) => {
      const start = parseMonth(r.start);
      let end: number;
      if (r.end === "present") {
        end = asOf.getFullYear() * 12 + asOf.getMonth();
      } else if (r.end.length === 10) {
        const d = new Date(r.end);
        end = d.getFullYear() * 12 + d.getMonth();
      } else {
        end = parseMonth(r.end);
      }
      return { start, end };
    })
    .sort((a, b) => a.start - b.start);

  let mergedMonths = 0;
  let currentStart = -1;
  let currentEnd = -1;

  for (const { start, end } of intervals) {
    if (currentStart < 0) {
      currentStart = start;
      currentEnd = end;
      continue;
    }
    if (start <= currentEnd + 1) {
      currentEnd = Math.max(currentEnd, end);
    } else {
      mergedMonths += currentEnd - currentStart + 1;
      currentStart = start;
      currentEnd = end;
    }
  }
  if (currentStart >= 0) {
    mergedMonths += currentEnd - currentStart + 1;
  }

  return {
    totalMonths: mergedMonths,
    label: `${mergedMonths} months of client-facing marketing work`,
  };
}

export function formatPeriod(range: DateRange): string {
  const format = (key: string) => {
    if (key.length === 10) {
      return new Date(key).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
        day: "numeric",
      });
    }
    const [y, m] = key.split("-");
    const date = new Date(Number(y), Number(m) - 1);
    return date.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
  };
  const start = format(range.start);
  const end = range.end === "present" ? "Present" : format(range.end);
  return `${start} – ${end}`;
}

export { rangeToMonths };