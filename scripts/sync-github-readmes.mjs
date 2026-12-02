#!/usr/bin/env node
/**
 * Fetches public README files from GitHub and writes src/content/repo-readmes.ts
 * Run: npm run sync:github-readmes
 */
import { writeFileSync, readFileSync } from "node:fs";
import path from "node:path";

const username = process.env.GITHUB_USERNAME ?? "shahronit";

/** @type {string[]} */
const defaultRepos = [
  "SF-QA-WEB",
  "salesforce-permission-intelligence",
  "API-SF-QA-Agent",
  "UTAM-AI-Agent",
  "data-layer-agent",
  "AI-Accessibility-Agent",
  "AI-Performance-Agent",
  "Accessibility-Ai-Voice-Scanner",
  "magento-automation",
  "Coal-ERP-Web",
];

function stripMd(text) {
  return text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

/** @param {string} md */
function parseReadme(md) {
  const lines = md.split(/\r?\n/);
  let title = "";
  let tagline = "";
  /** @type {string[]} */
  const summary = [];
  /** @type {string[]} */
  const highlights = [];
  /** @type {{ id: string; title: string; body: string[] }} */
  let currentSection = null;
  /** @type {{ id: string; title: string; body: string[] }[]} */
  const sections = [];

  const flushSection = () => {
    if (currentSection && currentSection.body.length > 0) {
      sections.push(currentSection);
    }
    currentSection = null;
  };

  const highlightTitles = new Set([
    "highlights",
    "key features",
    "features",
    "what it does",
    "overview",
  ]);

  for (const raw of lines) {
    const line = raw.trimEnd();
    const h1 = line.match(/^#\s+(.+)/);
    if (h1 && !title) {
      title = stripMd(h1[1]);
      continue;
    }
    const h2 = line.match(/^##\s+(.+)/);
    if (h2) {
      flushSection();
      const heading = stripMd(h2[1]);
      currentSection = {
        id: heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        title: heading,
        body: [],
      };
      continue;
    }
  }
  for (const raw of lines) {
    const line = raw.trimEnd();
    const h1 = line.match(/^#\s+(.+)/);
    if (h1 && !title) {
      title = stripMd(h1[1]);
      continue;
    }
  }

  // second pass with state
  title = "";
  let inCode = false;
  let afterTitle = false;
  let activeHighlight = false;

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.startsWith("```")) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;

    const h1 = line.match(/^#\s+(.+)/);
    if (h1) {
      title = stripMd(h1[1]);
      afterTitle = true;
      activeHighlight = false;
      flushSection();
      continue;
    }

    const h2 = line.match(/^##\s+(.+)/);
    if (h2) {
      flushSection();
      const heading = stripMd(h2[1]);
      activeHighlight = highlightTitles.has(heading.toLowerCase());
      currentSection = {
        id: heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        title: heading,
        body: [],
      };
      continue;
    }

    const h3 = line.match(/^###\s+(.+)/);
    if (h3 && currentSection) {
      currentSection.body.push(stripMd(h3[1]));
      continue;
    }

    const quote = line.match(/^>\s*(.*)/);
    if (quote && !tagline) {
      const q = stripMd(quote[1]);
      if (q) tagline = q;
      continue;
    }

    const bullet = line.match(/^[-*]\s+(.+)/);
    if (bullet) {
      const item = stripMd(bullet[1]);
      if (activeHighlight) highlights.push(item);
      else if (currentSection) currentSection.body.push(item);
      continue;
    }

    if (line && !line.startsWith("|") && !line.startsWith("---")) {
      const plain = stripMd(line);
      if (!plain) continue;
      if (afterTitle && summary.length < 3 && !currentSection && !plain.startsWith(">")) {
        if (/^companion docs/i.test(plain)) continue;
        summary.push(plain);
      } else if (currentSection && currentSection.body.length < 8) {
        currentSection.body.push(plain);
      }
    }
  }
  flushSection();

  return {
    title: title || "Repository",
    tagline,
    summary: summary.slice(0, 3),
    highlights: highlights.slice(0, 12),
    sections: sections
      .filter(
        (s) =>
          ![
            "setup",
            "clone-and-run",
            "quick-start",
            "quick-start-windows-one-liner",
            "manual-development-setup",
            "environment",
            "requirements",
            "connect-salesforce",
            "docker",
            "key-api-endpoints",
            "adobe-cloud-optional",
            "cursor-accessibility-mcp-optional",
          ].includes(s.id)
      )
      .slice(0, 4)
      .map((s) => ({ ...s, body: s.body.slice(0, 6) })),
  };
}

/** @param {string} name */
async function fetchRepoMeta(name) {
  const res = await fetch(`https://api.github.com/repos/${username}/${name}`);
  if (!res.ok) return null;
  return res.json();
}

/** @param {string} name */
async function fetchReadme(name) {
  const url = `https://api.github.com/repos/${username}/${name}/readme`;
  const res = await fetch(url, {
    headers: { Accept: "application/vnd.github.raw+json" },
  });
  if (res.ok) {
    const md = await res.text();
    return parseReadme(md);
  }
  const meta = await fetchRepoMeta(name);
  if (!meta) return null;
  return {
    title: meta.name,
    tagline: meta.description ?? "",
    summary: meta.description ? [meta.description] : [],
    highlights: [],
    sections: [],
  };
}

const projectFile = path.join(process.cwd(), "src/content/projects.ts");
const projectSrc = readFileSync(projectFile, "utf8");
const fromProjects = [...projectSrc.matchAll(/githubRepo:\s*"([^"]+)"/g)].map((m) =>
  m[1].replace(`${username}/`, "")
);
const related = [...projectSrc.matchAll(/relatedGithubRepos:\s*\[([^\]]+)\]/g)].flatMap((m) =>
  [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1].replace(`${username}/`, ""))
);
const repoNames = [...new Set([...defaultRepos, ...fromProjects, ...related])];

/** @type {Record<string, ReturnType<typeof parseReadme> & { fullName: string; readmeUrl: string; syncedAt: string } | { fullName: string; readmeUrl: string; syncedAt: string; missing: true }>} */
const entries = {};

const syncedAt = new Date().toISOString();

for (const name of repoNames) {
  const fullName = `${username}/${name}`;
  const readmeUrl = `https://github.com/${fullName}#readme`;
  const parsed = await fetchReadme(name);
  if (!parsed) {
    entries[fullName] = { fullName, readmeUrl, syncedAt, missing: true };
  } else {
    entries[fullName] = { fullName, readmeUrl, syncedAt, ...parsed };
  }
}

const outPath = path.join(process.cwd(), "src/content/repo-readmes.ts");
const header = `/** Auto-generated by scripts/sync-github-readmes.mjs — do not edit by hand */
export type RepoReadmeEntry = {
  fullName: string;
  readmeUrl: string;
  syncedAt: string;
  missing?: true;
  title?: string;
  tagline?: string;
  summary?: string[];
  highlights?: string[];
  sections?: { id: string; title: string; body: string[] }[];
};

export const repoReadmes: Record<string, RepoReadmeEntry> = `;

writeFileSync(outPath, header + JSON.stringify(entries, null, 2) + ";\n", "utf8");
console.log(`Wrote ${Object.keys(entries).length} README entries to ${outPath}`);