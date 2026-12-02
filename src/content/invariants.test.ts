import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";

const NAMED_CLIENT_SLUGS = new Set([
  "shaka-cafe",
  "gulabo",
  "social-sphere-girls-pg",
  "jk-hospital-reel",
]);

describe("portfolio content invariants", () => {
  it("does not attach view-count metrics to individual named clients", () => {
    for (const project of projects) {
      if (!NAMED_CLIENT_SLUGS.has(project.slug)) continue;
      const blob = [...project.outcomes, ...project.contribution].join(" ").toLowerCase();
      expect(blob).not.toMatch(/500k|10k|views/);
    }
  });

  it("keeps view metrics only on freelance aggregate project", () => {
    const aggregate = projects.find((p) => p.slug === "freelance-reel-growth");
    expect(aggregate?.outcomes.some((o) => /500K|10K/.test(o))).toBe(true);
  });
});