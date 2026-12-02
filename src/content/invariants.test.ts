import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { certifications } from "@/content/certifications";
import { githubRepos, githubProfile } from "@/content/github";

describe("portfolio content invariants", () => {
  it("uses shahronit as the GitHub profile", () => {
    expect(githubProfile.username).toBe("shahronit");
    expect(githubProfile.url).toBe("https://github.com/shahronit");
  });

  it("lists seven Salesforce certifications on resume (subset marked Salesforce authority)", () => {
    const salesforceCerts = certifications.filter((c) => c.authority === "Salesforce");
    expect(salesforceCerts.length).toBe(7);
  });

  it("maps case study githubRepo slugs to synced public repos", () => {
    const names = new Set(githubRepos.map((r) => r.fullName));
    for (const project of projects) {
      if (project.githubRepo) {
        expect(names.has(project.githubRepo)).toBe(true);
      }
      for (const related of project.relatedGithubRepos ?? []) {
        expect(names.has(related)).toBe(true);
      }
    }
  });

  it("maps every synced public repo to exactly one selected work entry", () => {
    const repoNames = new Set(githubRepos.map((r) => r.fullName));
    const mapped = projects.map((p) => p.githubRepo).filter(Boolean);
    expect(mapped.length).toBe(githubRepos.length);
    for (const fullName of mapped) {
      expect(repoNames.has(fullName!)).toBe(true);
    }
    expect(new Set(mapped).size).toBe(mapped.length);
  });

  it("does not attach invented defect or test-count metrics to case studies", () => {
    for (const project of projects) {
      const blob = [...project.outcomes, ...project.contribution].join(" ").toLowerCase();
      expect(blob).not.toMatch(/\b\d{2,}%|\broi\b|defect density/);
    }
  });
});