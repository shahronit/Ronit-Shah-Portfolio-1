#!/usr/bin/env node
import { writeFileSync } from "node:fs";
import path from "node:path";

const username = process.env.GITHUB_USERNAME ?? "shahronit";
const out = path.join(process.cwd(), "src/content/github.ts");

const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
if (!res.ok) {
  console.error(`GitHub API error: ${res.status}`);
  process.exit(1);
}
const repos = await res.json();

const header = `import type { GithubRepoMeta } from "@/types";

/** Synced from https://github.com/${username} */
export const githubProfile = {
  username: "${username}",
  url: "https://github.com/${username}",
  avatarUrl: "https://avatars.githubusercontent.com/u/${repos[0]?.owner?.id ?? 0}?v=4",
};

export const githubRepos: GithubRepoMeta[] = `;

const items = repos.map((r) => ({
  fullName: r.full_name,
  name: r.name,
  url: r.html_url,
  description: r.description,
  language: r.language,
  stars: r.stargazers_count,
  forks: r.forks_count,
  updatedAt: r.updated_at,
}));

const footer = `;

export const portfolioGithubRepo = {
  fullName: "shahronit/Ronit-Shah-Portfolio-1",
  url: "https://github.com/shahronit/Ronit-Shah-Portfolio-1",
  description: "Salesforce QA professional portfolio (Next.js).",
};
`;

writeFileSync(
  out,
  header + JSON.stringify(items, null, 2).replace(/"([^"]+)":/g, "$1:") + footer,
  "utf8"
);
console.log(`Wrote ${items.length} repos to ${out}`);