import type { PortfolioProject } from "@/types";

export const projects: PortfolioProject[] = [
  {
    slug: "salesforce-qa-studio",
    name: "Salesforce QA Studio",
    clientOrBrand: "Open-source · QA Studio (SF-QA-WEB)",
    category: "AI & QA Innovation",
    period: { start: "2024-01", end: "present" },
    coverLabel: "QA Studio",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    githubRepo: "shahronit/SF-QA-WEB",
    objective:
      "Web app that generates the full STLC artifact set—requirements, plans, cases, automation ideas, RTM, UAT packs, and closure reports—from grounded prompts, project docs, and Jira.",
    channels: [
      "FastAPI + React",
      "17 AI agents (manual + advanced QA)",
      "RAG / ChromaDB",
      "Jira · Xray · Zephyr",
      "Salesforce-aware prompts",
    ],
    contribution: [
      "Designed and built the STLC-oriented agent workflow and shared agent UI.",
      "Integrated Jira, test-management push, and document-backed RAG for Salesforce and general QA modes.",
    ],
    outcomes: [
      "Single deployable stack (API + SPA) suitable for team demos and delivery experiments.",
    ],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "QA Studio is a single-process FastAPI + React application that helps QA engineers produce STLC deliverables from short prompts. Output includes requirements analysis, test plans, test cases, bug reports, automation guidance, traceability, UAT material, and execution summaries.",
          "It was co-developed in the spirit of Astound Digital’s QDEC delivery tooling: Salesforce-aware when you need it, product-agnostic when you do not.",
        ],
      },
      {
        id: "how-it-helps",
        title: "How it helps QA",
        body: [
          "Agents share one form shell: project context (RAG), optional chaining from prior agent output, Jira ticket selection, streaming Markdown reports, and export to Markdown, CSV, Excel, or PDF.",
          "Jira Cloud integration supports browsing projects and sprints, pushing bugs back as issues, and disambiguating permission errors for practitioners.",
          "A one-click STLC pack can chain Requirements → Plan → Cases → Execution → Closure in a single streamed run.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "permission-set-intelligence",
    name: "Permission Set Intelligence Agent",
    clientOrBrand: "Open-source · SPI",
    category: "AI & QA Innovation",
    period: { start: "2024-06", end: "present" },
    coverLabel: "PermSet IA",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    githubRepo: "shahronit/salesforce-permission-intelligence",
    objective:
      "Read-only Salesforce permission audits: verify org access, pull metadata, compare orgs, and export spreadsheets—without changing production permissions.",
    channels: ["Salesforce CLI / MCP", "Node.js", "Excel · CSV · ZIP exports"],
    contribution: [
      "Built the local operator console for permission pulls, spreadsheet checks, and org comparisons.",
    ],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "A local web app for analysts who need to validate who can see which objects, fields, and record types. It connects through normal Salesforce login, runs read-only pulls, and never creates, updates, assigns, or deletes permissions.",
        ],
      },
      {
        id: "typical-workflow",
        title: "Typical workflow",
        body: [
          "Connect an org (production or sandbox), run a permission pull, reconcile against a spreadsheet or second org, then download Excel, CSV, or ZIP artifacts for review with security or release teams.",
          "Optional Salesforce DX MCP support keeps smaller SOQL checks and org verification inside the same tool surface.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "api-testing-agent",
    name: "API Testing Agent",
    clientOrBrand: "Open-source · API-SF-QA-Agent",
    category: "Test Automation",
    period: { start: "2024-08", end: "present" },
    coverLabel: "API Agent",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    githubRepo: "shahronit/API-SF-QA-Agent",
    objective:
      "Enterprise-style API QA for Salesforce: story intake, metadata-aware test proposals, human approval, background execution, data validation, and traceable reporting.",
    channels: [
      "Node.js (zero runtime deps for core)",
      "Jira stories",
      "Salesforce sim + live orgs",
      "PDF · Excel · CSV · HTML reports",
    ],
    contribution: [
      "Implemented the classify → propose → approve → execute → validate → report loop with masked credentials.",
    ],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "The platform ingests Jira work, decides whether API testing applies, analyses against Salesforce metadata, and proposes functional, negative, boundary, security, and integration cases for human review.",
          "Approved suites run in the background with live status; persisted Salesforce records are validated field by field. Draft Jira defects are prepared for review, not auto-filed.",
        ],
      },
      {
        id: "agent-console",
        title: "Agent console",
        body: [
          "A chat-style console builds one-off scenarios from plain language (for example, creating a Contact without LastName) under the same safety and masking rules as scheduled runs.",
          "Demo mode ships with a built-in simulator; real orgs and Jira use environment-backed credential prefixes so secrets never land in the UI or exports.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "mcp-playwright-lightning",
    name: "UTAM AI Agent",
    clientOrBrand: "Open-source · UTAM-AI-Agent",
    category: "Test Automation",
    period: { start: "2024-03", end: "present" },
    coverLabel: "UTAM",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    githubRepo: "shahronit/UTAM-AI-Agent",
    relatedGithubRepos: ["shahronit/data-layer-agent"],
    objective:
      "Turn plain-English or recorded Salesforce UI flows into runnable UTAM page-object projects, execute them against a real org, and stream Pass/Fail results to a mission-control UI.",
    channels: [
      "UTAM page objects",
      "java-utam-selenium · js-utam-wdio",
      "Browser recorder",
      "SQLite history",
    ],
    contribution: [
      "Authored scenario parsing, UTAM catalog resolution, live Chromium playback, and project scaffolding for Java and JS UTAM targets.",
    ],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "UTAM AI Agent accepts scenarios like “Click New, type Acme Inc in Name, click Save, verify the success toast” and maps each step to UTAM page object methods.",
          "It drives a live browser session, scaffolds a full UTAM project on disk, and replays runs with screenshots and logs in a React mission-control dashboard.",
        ],
      },
      {
        id: "related-layerlens",
        title: "Related: LayerLens",
        body: [
          "The data-layer-agent repo (LayerLens) complements UI automation with headless Playwright audits of window.dataLayer, digitalData, GTM containers, and Adobe Analytics collection URLs—ranking issues P1–P4 with remediation guidance for analytics QA.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "accessibility-performance-agents",
    name: "Accessibility & Performance Testing Agents",
    clientOrBrand: "Open-source · A11y & performance tooling",
    category: "AI & QA Innovation",
    period: { start: "2024-01", end: "present" },
    coverLabel: "A11y / Perf",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    githubRepo: "shahronit/AI-Accessibility-Agent",
    relatedGithubRepos: [
      "shahronit/AI-Performance-Agent",
      "shahronit/Accessibility-Ai-Voice-Scanner",
    ],
    objective:
      "Expand QA beyond functional paths with axe-core accessibility scans, LLM explanations, voice-assisted review, and JMeter performance plan generation.",
    channels: ["axe-core · Puppeteer", "Gemini · Claude", "JMeter", "Electron + Chrome extension"],
    contribution: [
      "Built scan → explain → remediate loops for accessibility and LLM-assisted JMeter plan design for load, stress, and peak profiles.",
    ],
    outcomes: [],
    sections: [
      {
        id: "accessibility-agent",
        title: "A11yAgent (AI-Accessibility-Agent)",
        body: [
          "Next.js workspace that scans public URLs with axe-core in headless Chromium, explains findings with Gemini, Claude, or AssemblyAI, and adds a Web Speech API voice agent for hands-free review.",
          "Structured prompts use token-efficient TOON payloads for scan rollups, focused issues, and in-app chat context.",
        ],
      },
      {
        id: "performance-agent",
        title: "AI Performance Agent",
        body: [
          "Multi-surface performance tooling: Express + TypeScript API generates JMeter .jmx plans; React/Vite UI configures smoke, load, peak, and stress profiles; Electron and a Chrome extension reuse the same backend.",
          "Designed for teams that need human-like load scripts without hand-editing every thread group.",
        ],
      },
    ],
    featured: true,
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectCategories = [
  "Test Automation",
  "AI & QA Innovation",
] as const;