import { describe, expect, it } from "vitest";
import { calculateMarketingTenure } from "@/lib/experience";

describe("calculateMarketingTenure", () => {
  it("returns 12 months overlap-adjusted as of Dec 2026", () => {
    const result = calculateMarketingTenure(new Date("2026-12-03"));
    expect(result.totalMonths).toBe(12);
    expect(result.label).toContain("12");
  });
});