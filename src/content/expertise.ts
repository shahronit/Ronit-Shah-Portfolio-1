import type { ExpertiseCard } from "@/types";

export const expertise: ExpertiseCard[] = [
  {
    id: "salesforce-platform-qa",
    title: "Salesforce platform QA",
    description:
      "Validate Sales, Service, Experience Cloud, B2B Commerce/SFCC, and FSL configuration with traceable coverage.",
    capabilities: [
      "CRM object and field mapping validation",
      "Workflow, validation and assignment rules",
      "Lightning UI functional and regression testing",
      "Experience Builder and portal flows",
    ],
    value: "Catches configuration drift before it reaches production.",
    tools: ["Lightning UI", "Experience Cloud", "SFCC"],
    relatedProjectSlugs: ["astound-salesforce-multicloud"],
  },
  {
    id: "test-planning",
    title: "Test planning & design",
    description:
      "Translate requirements into test plans, scenarios, BDD cases and acceptance criteria with full traceability.",
    capabilities: [
      "Test plans and traceability matrices",
      "BDD and acceptance criteria",
      "SIT, E2E, UAT and exploratory coverage",
      "Cross-browser validation",
    ],
    value: "Links every test back to a business requirement.",
    tools: ["TestRail", "Zephyr", "Xray"],
    relatedProjectSlugs: ["tech-mahindra-salesforce-ecommerce"],
  },
  {
    id: "integration-api",
    title: "Integration & API testing",
    description:
      "Verify Salesforce and third-party integrations, including GraphQL and Postman-driven API validation.",
    capabilities: [
      "Bidirectional sync and reconciliation",
      "Integration error handling",
      "GraphQL and REST validation",
    ],
    value: "Protects order, catalog and customer data across systems.",
    tools: ["Postman", "GraphQL", "SQL"],
    relatedProjectSlugs: ["api-testing-agent", "astound-salesforce-multicloud"],
  },
  {
    id: "automation",
    title: "Test automation",
    description:
      "Blend Selenium (Java) suites with MCP-assisted Playwright for Salesforce Lightning regression.",
    capabilities: [
      "Reusable regression suites",
      "In-sprint automated checks",
      "AI-assisted script maintenance",
    ],
    value: "Shortens regression cycles without sacrificing signal.",
    tools: ["Playwright", "Selenium", "Java"],
    relatedProjectSlugs: ["mcp-playwright-lightning", "tech-mahindra-salesforce-ecommerce"],
  },
  {
    id: "qa-leadership",
    title: "QA leadership & delivery",
    description:
      "Scale teams, define standards, and coordinate offshore–onshore Agile releases with stakeholders.",
    capabilities: [
      "Team mentoring and staffing",
      "Defect lifecycle and release compliance",
      "Product Owner collaboration",
    ],
    value: "Aligns quality gates with release velocity.",
    tools: ["Jira", "Agile / Scrum"],
    relatedProjectSlugs: ["tech-mahindra-salesforce-ecommerce"],
  },
];