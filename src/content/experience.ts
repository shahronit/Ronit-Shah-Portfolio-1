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
      "Lead full-cycle Salesforce QA across Sales, Service, Experience Cloud, B2B Commerce/SFCC, Field Service, and platform configuration.",
      "Design traceable test cases for Leads, Accounts, Contacts, Opportunities, Quotes, Work Orders, and Service Appointments.",
      "Validate Experience Cloud portals and B2B Commerce storefronts: catalog, pricing, checkout, orders, and entitlements.",
      "Verify bidirectional integration sync, error handling, and data reconciliation; partner with Product Owners during UAT.",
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
      "Directed QA for Salesforce-integrated e-commerce: catalog, cart, checkout, payments, and order management.",
      "Scaled the QA organization from two to more than twenty-five members within eighteen months; led fourteen engineers across two concurrent product lines.",
      "Validated Salesforce and third-party integrations using Postman and GraphQL.",
      "Established QA standards for test planning, defect management, and production release compliance.",
      "Built reusable regression suites with Selenium (Java).",
    ],
    tools: ["Selenium", "Java", "Postman", "GraphQL", "Jira"],
  },
  {
    id: "lodestone",
    brandLogo: "/images/brands/lodestone.png",
    organization: "Lodestone Software Services",
    role: "QA Analyst",
    period: { start: "2020-10", end: "2022-01" },
    type: "employment",
    highlights: [
      "Executed functional, BDD, integration, regression, and UAT for enterprise e-commerce and web applications.",
      "Performed SQL-backed backend data validation with requirement-to-test traceability.",
      "Documented quality issues and supported production defect resolution.",
    ],
    tools: ["SQL", "Selenium"],
  },
];