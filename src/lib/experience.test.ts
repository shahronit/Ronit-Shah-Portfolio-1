import { describe, expect, it } from "vitest";
import { calculateQaTenure } from "@/lib/experience";

describe("calculateQaTenure", () => {
  it("returns continuous employment months as of Dec 2026", () => {
    const result = calculateQaTenure(new Date("2026-12-03"));
    expect(result.totalMonths).toBe(75);
    expect(result.label).toContain("75");
  });
});