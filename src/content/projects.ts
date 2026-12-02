import type { PortfolioProject } from "@/types";

export const projects: PortfolioProject[] = [
  {
    slug: "astound-salesforce-multicloud",
    name: "Multicloud Salesforce QA delivery",
    clientOrBrand: "Astound Digital India Pvt. Ltd.",
    category: "Salesforce QA",
    period: { start: "2025-06", end: "present" },
    coverLabel: "Astound",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    brandLogo: "/images/brands/astound.svg",
    relatedGithubRepos: ["shahronit/SF-QA-WEB", "shahronit/API-SF-QA-Agent"],
    objective:
      "Deliver full-cycle Salesforce QA from requirements through production sign-off across Sales, Service, Experience Cloud, B2B Commerce/SFCC, and FSL.",
    channels: [
      "Sales Cloud",
      "Service Cloud",
      "Experience Cloud",
      "B2B Commerce / SFCC",
      "Field Service Lightning",
    ],
    contribution: [
      "Requirement analysis, traceable test design, and in-sprint functional, integration and regression testing.",
      "Lightning UI and configuration validation including workflow, validation and assignment rules.",
      "UAT partnership with stakeholders and Product Owners; defect management in Jira.",
    ],
    outcomes: [
      "End-to-end ownership from requirement analysis through production sign-off (current role).",
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Consulting engagement covering Salesforce platform configuration, commerce storefronts, and integration quality for enterprise releases.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "tech-mahindra-salesforce-ecommerce",
    name: "Salesforce-integrated e-commerce QA",
    clientOrBrand: "Tech Mahindra",
    category: "Leadership",
    period: { start: "2022-01", end: "2025-05" },
    coverLabel: "Tech Mahindra",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    brandLogo: "/images/brands/tech-mahindra.png",
    relatedGithubRepos: ["shahronit/magento-automation", "shahronit/Coal-ERP-Web"],
    objective:
      "Lead quality for Salesforce-integrated e-commerce workflows while scaling QA capacity and release discipline.",
    channels: [
      "Salesforce integrations",
      "E-commerce catalog & checkout",
      "API / GraphQL",
      "Agile releases",
    ],
    contribution: [
      "QA leadership across catalog, cart, checkout, payments and order management.",
      "Team growth from 2 to 25+; concurrent leadership of 14 engineers on two product lines.",
      "Regression automation with Selenium (Java).",
    ],
    outcomes: [
      "Defined QA standards for test planning, case design, defect management and release compliance.",
      "Pat on Back and Bravo awards for delivery quality and cross-team coordination.",
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Multi-year Salesforce-linked e-commerce quality program with offshore–onshore Agile coordination.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "salesforce-qa-studio",
    name: "Salesforce QA Studio",
    clientOrBrand: "AI & QA innovation initiative",
    category: "AI & QA Innovation",
    period: { start: "2022-01", end: "present" },
    coverLabel: "QA Studio",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    githubRepo: "shahronit/SF-QA-WEB",
    objective:
      "STLC-based AI portal supporting requirement analysis, test design, QA workflows and test documentation.",
    channels: ["STLC", "Test documentation", "AI-assisted workflows"],
    contribution: ["Concept and build of STLC-aligned AI portal for QA workflow support."],
    outcomes: [],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Public repository SF-QA-WEB: AI-powered Salesforce QA Studio (React + FastAPI) per GitHub profile.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "permission-set-intelligence",
    name: "Permission Set Intelligence Agent",
    clientOrBrand: "AI & QA innovation initiative",
    category: "AI & QA Innovation",
    period: { start: "2022-01", end: "present" },
    coverLabel: "PermSet IA",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    githubRepo: "shahronit/salesforce-permission-intelligence",
    objective:
      "Analyze object, field and record type permissions to streamline access validation and permission documentation.",
    channels: ["Salesforce security", "Access validation"],
    contribution: ["Agent to analyze permission sets and support access validation."],
    outcomes: [],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Read-only Salesforce permission intelligence agent — see repository for implementation details.",
        ],
      },
    ],
    featured: false,
  },
  {
    slug: "api-testing-agent",
    name: "API Testing Agent",
    clientOrBrand: "AI & QA innovation initiative",
    category: "Test Automation",
    period: { start: "2022-01", end: "present" },
    coverLabel: "API Agent",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    githubRepo: "shahronit/API-SF-QA-Agent",
    objective: "Support API test design and execution for Salesforce integrations.",
    channels: ["Postman", "GraphQL", "Integration QA"],
    contribution: ["AI-assisted API test design and execution support."],
    outcomes: [],
    sections: [],
    featured: false,
  },
  {
    slug: "mcp-playwright-lightning",
    name: "MCP-assisted Playwright regression",
    clientOrBrand: "Astound Digital India Pvt. Ltd.",
    category: "Test Automation",
    period: { start: "2025-06", end: "present" },
    coverLabel: "Playwright",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    brandLogo: "/images/brands/astound.svg",
    githubRepo: "shahronit/UTAM-AI-Agent",
    relatedGithubRepos: ["shahronit/data-layer-agent"],
    objective:
      "Automate Salesforce Lightning regression using MCP-assisted Playwright script generation and maintenance.",
    channels: ["Playwright", "Salesforce Lightning", "MCP / AI"],
    contribution: [
      "Generate and maintain reusable regression scripts with AI assistance for Lightning workflows.",
    ],
    outcomes: [],
    sections: [],
    featured: false,
  },
  {
    slug: "accessibility-performance-agents",
    name: "Accessibility & Performance Testing Agents",
    clientOrBrand: "AI & QA innovation initiative",
    category: "AI & QA Innovation",
    period: { start: "2022-01", end: "present" },
    coverLabel: "A11y / Perf",
    coverImage: "/images/graphics/salesforce-cloud.svg",
    githubRepo: "shahronit/AI-Accessibility-Agent",
    relatedGithubRepos: [
      "shahronit/AI-Performance-Agent",
      "shahronit/Accessibility-Ai-Voice-Scanner",
    ],
    objective:
      "Support accessibility checks and performance testing activities to expand QA coverage.",
    channels: ["Accessibility", "Performance testing"],
    contribution: ["Agent initiatives to extend coverage beyond functional paths."],
    outcomes: [],
    sections: [],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectCategories = [
  "Salesforce QA",
  "Test Automation",
  "AI & QA Innovation",
  "Leadership",
] as const;