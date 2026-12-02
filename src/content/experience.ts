import type { ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    id: "astound",
    brandLogo: "/images/brands/astound.svg",
    organization: "Astound Digital India Pvt. Ltd.",
    role: "QA Consultant – Salesforce QA",
    period: { start: "2025-06", end: "present" },
    type: "employment",
    highlights: [
      "Own full-cycle Salesforce QA across Sales, Service, Experience Cloud, B2B Commerce/SFCC, FSL and platform configuration.",
      "Design traceable test cases for Leads, Accounts, Contacts, Opportunities, Quotes, Work Orders and Service Appointments.",
      "Test Experience Cloud portals and B2B Commerce storefronts: catalog, pricing, checkout, orders, entitlements.",
      "Validate bidirectional integration sync, error handling and data reconciliation; support UAT with Product Owners.",
      "Implement MCP-assisted Playwright automation for Salesforce Lightning regression workflows.",
    ],
    tools: ["Playwright", "Jira", "Postman"],
  },
  {
    id: "tech-mahindra",
    brandLogo: "/images/brands/tech-mahindra.png",
    organization: "Tech Mahindra",
    role: "Senior Test Engineer (QA Lead)",
    period: { start: "2022-01", end: "2025-05" },
    type: "employment",
    highlights: [
      "Led QA for Salesforce-integrated e-commerce: catalog, cart, checkout, payments and order management.",
      "Scaled QA team from 2 to 25+ members within 1.5 years; managed 14 engineers across two concurrent product lines.",
      "Validated Salesforce and third-party integrations using Postman and GraphQL.",
      "Defined QA standards for test planning, defect management and production release compliance.",
      "Built reusable regression suites with Selenium (Java).",
    ],
    tools: ["Selenium", "Java", "Postman", "GraphQL", "Jira"],
  },
  {
    id: "lodestone",
    brandLogo: "/images/brands/lodestone.svg",
    organization: "Lodestone Software Services",
    role: "QA Analyst",
    period: { start: "2020-10", end: "2022-01" },
    type: "employment",
    highlights: [
      "End-to-end functional, BDD, integration, regression and UAT for enterprise e-commerce and web applications.",
      "SQL-backed backend data validation; requirement-to-test traceability.",
      "Documented quality issues and supported production defect resolution.",
    ],
    tools: ["SQL", "Selenium"],
  },
];