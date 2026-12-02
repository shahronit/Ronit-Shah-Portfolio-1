import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { certifications } from "@/content/certifications";

describe("portfolio content invariants", () => {
  it("lists seven Salesforce certifications on resume (subset marked Salesforce authority)", () => {
    const salesforceCerts = certifications.filter((c) => c.authority === "Salesforce");
    expect(salesforceCerts.length).toBe(7);
  });

  it("has at least three featured work items", () => {
    expect(projects.filter((p) => p.featured).length).toBeGreaterThanOrEqual(3);
  });

  it("does not attach invented defect or test-count metrics to case studies", () => {
    for (const project of projects) {
      const blob = [...project.outcomes, ...project.contribution].join(" ").toLowerCase();
      expect(blob).not.toMatch(/\b\d{2,}%|\broi\b|defect density/);
    }
  });
});