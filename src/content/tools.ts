import type { ToolCategory } from "@/types";

export const toolCategories: ToolCategory[] = [
  {
    category: "Salesforce & domains",
    tools: [
      "Sales Cloud",
      "Service Cloud",
      "Experience Cloud",
      "B2B Commerce / SFCC",
      "Field Service Lightning",
    ],
  },
  {
    category: "Test management",
    tools: ["Jira", "TestRail", "Zephyr", "Xray"],
  },
  {
    category: "Automation & APIs",
    tools: ["Playwright", "Selenium (Java)", "Postman", "GraphQL", "SQL"],
  },
  {
    category: "Methods",
    tools: ["Agile / Scrum", "SDLC", "STLC", "BDD"],
  },
];