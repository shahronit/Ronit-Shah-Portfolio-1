import type { PortfolioProject } from "@/types";

const cover = (slug: string) => `/images/work-covers/${slug}.svg`;

export const projects: PortfolioProject[] = [
  {
    slug: "salesforce-qa-studio",
    name: "Salesforce QA Studio",
    clientOrBrand: "shahronit/SF-QA-WEB",
    category: "AI & QA Innovation",
    period: { start: "2024-01", end: "present" },
    coverLabel: "QA Studio",
    coverImage: cover("salesforce-qa-studio"),
    githubRepo: "shahronit/SF-QA-WEB",
    objective:
      "STLC artifact generator: requirements, plans, cases, automation guidance, RTM, and closure reports from Jira and project docs.",
    channels: ["FastAPI + React", "17 AI agents", "RAG", "Jira · Xray · Zephyr"],
    contribution: ["STLC agent workflows, Jira integration, and Salesforce-aware prompt modes."],
    outcomes: ["Single deployable stack for team QA experiments."],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "QA Studio produces full STLC deliverables from short prompts grounded in uploaded documents and Jira context.",
          "Manual and advanced QA agents share one UI with streaming output and export to Markdown, CSV, Excel, or PDF.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "permission-set-intelligence",
    name: "Permission Set Intelligence",
    clientOrBrand: "shahronit/salesforce-permission-intelligence",
    category: "AI & QA Innovation",
    period: { start: "2024-06", end: "present" },
    coverLabel: "SPI",
    coverImage: cover("permission-set-intelligence"),
    githubRepo: "shahronit/salesforce-permission-intelligence",
    objective:
      "Read-only Salesforce permission audits with org comparison and spreadsheet exports—no metadata changes.",
    channels: ["Node.js", "Salesforce CLI", "Excel · CSV · ZIP"],
    contribution: ["Local operator console for permission pulls and org diff."],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "Validates object, field, and record-type access for security reviews before release.",
          "Connects via standard Salesforce login; all pulls and downloads stay read-only.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "api-testing-agent",
    name: "API Testing Agent",
    clientOrBrand: "shahronit/API-SF-QA-Agent",
    category: "Test Automation",
    period: { start: "2024-08", end: "present" },
    coverLabel: "API QA",
    coverImage: cover("api-testing-agent"),
    githubRepo: "shahronit/API-SF-QA-Agent",
    objective:
      "Story-to-suite API QA for Salesforce: classify, propose tests, approve, execute, validate data, and report with traceability.",
    channels: ["Node.js", "Jira", "Salesforce API", "PDF · Excel reports"],
    contribution: ["End-to-end approve-execute-validate loop with masked credentials."],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "Ingests Jira work, proposes API cases for human review, runs approved suites, and validates persisted records field by field.",
          "Includes a chat console for one-off scenarios under the same safety rules as scheduled runs.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "utam-ai-agent",
    name: "UTAM AI Agent",
    clientOrBrand: "shahronit/UTAM-AI-Agent",
    category: "Test Automation",
    period: { start: "2024-03", end: "present" },
    coverLabel: "UTAM",
    coverImage: cover("utam-ai-agent"),
    githubRepo: "shahronit/UTAM-AI-Agent",
    objective:
      "Plain-English Salesforce UI scenarios → UTAM page-object projects, live execution, and Pass/Fail mission control.",
    channels: ["UTAM", "Java + JS targets", "Browser recorder", "SQLite history"],
    contribution: ["Scenario parsing, UTAM catalog resolution, and live Chromium playback."],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "Maps natural-language steps to UTAM methods, scaffolds java-utam-selenium or js-utam-wdio projects, and streams screenshots per step.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "data-layer-layerlens",
    name: "LayerLens",
    clientOrBrand: "shahronit/data-layer-agent",
    category: "Test Automation",
    period: { start: "2024-05", end: "present" },
    coverLabel: "LayerLens",
    coverImage: cover("data-layer-layerlens"),
    githubRepo: "shahronit/data-layer-agent",
    objective:
      "Playwright audits of dataLayer, GTM, and Adobe Analytics collection—with prioritized remediation.",
    channels: ["Next.js", "Playwright", "Gemini narrative", "CSV · HTML dossier"],
    contribution: ["Headless tag-layer verification and P1–P4 issue ranking."],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "LayerLens snapshots analytics tags, scores health, and exports issue queues for analytics QA alongside Experience Platform Debugger checks.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "ai-accessibility-agent",
    name: "A11yAgent",
    clientOrBrand: "shahronit/AI-Accessibility-Agent",
    category: "AI & QA Innovation",
    period: { start: "2024-01", end: "present" },
    coverLabel: "A11y",
    coverImage: cover("ai-accessibility-agent"),
    githubRepo: "shahronit/AI-Accessibility-Agent",
    objective:
      "axe-core scans with LLM explanations (Gemini, Claude, AssemblyAI) and optional voice-assisted review.",
    channels: ["Next.js", "axe-core", "Puppeteer", "TOON payloads"],
    contribution: ["Scan → explain → remediate workflow for public URLs."],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "Runs accessibility rules in headless Chromium, explains findings with your chosen LLM, and supports Web Speech for hands-free review.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "ai-performance-agent",
    name: "AI Performance Agent",
    clientOrBrand: "shahronit/AI-Performance-Agent",
    category: "Test Automation",
    period: { start: "2024-02", end: "present" },
    coverLabel: "Perf",
    coverImage: cover("ai-performance-agent"),
    githubRepo: "shahronit/AI-Performance-Agent",
    objective:
      "LLM-assisted JMeter plan design for smoke, load, peak, and stress profiles across web and API targets.",
    channels: ["Express + TypeScript", "React UI", "JMeter", "Electron · Chrome extension"],
    contribution: ["Generated .jmx plans and multi-surface runners sharing one backend."],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "Configure tests in the web UI or extension, discover flows, run JMeter in the background, and review artifacts from a single port in dev.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "accessibility-voice-scanner",
    name: "Accessibility Voice Scanner",
    clientOrBrand: "shahronit/Accessibility-Ai-Voice-Scanner",
    category: "AI & QA Innovation",
    period: { start: "2024-01", end: "present" },
    coverLabel: "Voice A11y",
    coverImage: cover("accessibility-voice-scanner"),
    githubRepo: "shahronit/Accessibility-Ai-Voice-Scanner",
    objective:
      "Accessibility scanning with AI explainability and voice interaction for rapid manual follow-up.",
    channels: ["Next.js", "axe-core", "Gemini · Claude", "Web Speech API"],
    contribution: ["Voice agent plus AI chat on top of automated axe scans."],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "Companion to A11yAgent focused on voice-driven exploration and AI chat while reviewing scan results.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "coal-erp-web",
    name: "VK Trading ERP (Web)",
    clientOrBrand: "shahronit/Coal-ERP-Web",
    category: "Web & ERP",
    period: { start: "2023-06", end: "present" },
    coverLabel: "Coal ERP",
    coverImage: cover("coal-erp-web"),
    githubRepo: "shahronit/Coal-ERP-Web",
    objective:
      "Browser ERP for coal trading: purchases, sales, FIFO inventory, GST, payments, and operational reports.",
    channels: ["React 19", "Express", "PostgreSQL", "Docker"],
    contribution: ["Web edition of desktop ERP with unified API + SPA deploy."],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "Full-stack trading CRM with migrations, role-based access, and single-port production serve after Vite build.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "magento-automation",
    name: "Magento Automation",
    clientOrBrand: "shahronit/magento-automation",
    category: "E-commerce",
    period: { start: "2023-01", end: "present" },
    coverLabel: "Magento",
    coverImage: cover("magento-automation"),
    githubRepo: "shahronit/magento-automation",
    objective:
      "Automation helpers for Magento storefront and checkout flows—supporting e-commerce regression practice.",
    channels: ["Magento", "Test automation", "E-commerce QA"],
    contribution: ["Reusable automation assets for catalog and checkout validation."],
    outcomes: [],
    sections: [
      {
        id: "what-it-is",
        title: "What it is",
        body: [
          "Public automation repo aligned with Salesforce-integrated e-commerce QA experience at Tech Mahindra.",
          "Useful reference for catalog, cart, and checkout regression patterns.",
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
  "Web & ERP",
  "E-commerce",
] as const;