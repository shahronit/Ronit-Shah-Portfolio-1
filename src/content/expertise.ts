import type { ExpertiseCard } from "@/types";

export const expertise: ExpertiseCard[] = [
  {
    id: "salesforce-platform-qa",
    title: "Salesforce platform QA",
    description:
      "Structured validation of Sales, Service, Experience Cloud, B2B Commerce/SFCC, and Field Service configuration with traceable coverage.",
    capabilities: [
      "CRM object and field mapping validation",
      "Workflow, validation, and assignment rules",
      "Lightning UI functional and regression testing",
      "Experience Builder and portal flows",
    ],
    value: "Surfaces configuration risk before production release.",
    tools: ["Lightning UI", "Experience Cloud", "SFCC"],
    relatedProjectSlugs: ["salesforce-qa-studio", "permission-set-intelligence"],
  },
  {
    id: "test-planning",
    title: "Test planning and design",
    description:
      "Translates business requirements into test plans, scenarios, BDD cases, and acceptance criteria with full traceability.",
    capabilities: [
      "Test plans and traceability matrices",
      "BDD and acceptance criteria",
      "SIT, end-to-end, UAT, and exploratory coverage",
      "Cross-browser validation",
    ],
    value: "Maintains a clear link from requirement to test execution.",
    tools: ["TestRail", "Zephyr", "Xray"],
    relatedProjectSlugs: ["salesforce-qa-studio"],
  },
  {
    id: "integration-api",
    title: "Integration and API testing",
    description:
      "Validates Salesforce and third-party integrations, including GraphQL and Postman-driven API verification.",
    capabilities: [
      "Bidirectional sync and reconciliation",
      "Integration error handling",
      "GraphQL and REST validation",
    ],
    value: "Protects order, catalog, and customer data across systems.",
    tools: ["Postman", "GraphQL", "SQL"],
    relatedProjectSlugs: ["api-testing-agent", "data-layer-layerlens"],
  },
  {
    id: "automation",
    title: "Test automation",
    description:
      "Combines Selenium (Java) regression suites with MCP-assisted Playwright for Salesforce Lightning.",
    capabilities: [
      "Reusable regression suites",
      "In-sprint automated checks",
      "AI-assisted script maintenance",
    ],
    value: "Reduces regression cycle time while preserving signal quality.",
    tools: ["Playwright", "Selenium", "Java"],
    relatedProjectSlugs: ["utam-ai-agent", "salesforce-qa-studio"],
  },
  {
    id: "qa-leadership",
    title: "QA leadership and delivery",
    description:
      "Scales teams, defines quality standards, and coordinates offshore and onshore Agile releases with stakeholders.",
    capabilities: [
      "Team mentoring and staffing",
      "Defect lifecycle and release compliance",
      "Product Owner collaboration",
    ],
    value: "Aligns quality gates with release cadence and business priorities.",
    tools: ["Jira", "Agile / Scrum"],
    relatedProjectSlugs: ["coal-erp-web"],
  },
];