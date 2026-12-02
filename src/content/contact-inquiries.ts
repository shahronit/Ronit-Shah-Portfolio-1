export type ContactInquiry = {
  id: string;
  label: string;
  headline: string;
  details: string[];
  emailSubject: string;
};

export const contactInquiries: ContactInquiry[] = [
  {
    id: "full-time",
    label: "Full-Time",
    headline: "Full-time Salesforce QA roles",
    emailSubject: "Full-Time Opportunity — Ronit N. Shah portfolio",
    details: [
      "Role title, team structure, and whether the role is remote, hybrid, or on-site.",
      "Salesforce clouds in scope (Sales, Service, Experience Cloud, B2B Commerce, FSL).",
      "Expected start window and interview process.",
    ],
  },
  {
    id: "contract",
    label: "Contract",
    headline: "Contract and consulting engagements",
    emailSubject: "Contract / Consulting — Ronit N. Shah portfolio",
    details: [
      "Engagement length, weekly availability, and timezone overlap.",
      "Delivery model: staff aug, embedded QA lead, or advisory.",
      "Procurement or vendor onboarding requirements, if any.",
    ],
  },
  {
    id: "sf-qa",
    label: "SF QA",
    headline: "Salesforce QA program support",
    emailSubject: "Salesforce QA Engagement — Ronit N. Shah portfolio",
    details: [
      "Org context: greenfield, migration, or steady-state release train.",
      "Release cadence, UAT expectations, and environments available.",
      "Integrations, commerce flows, or Field Service areas that need depth.",
    ],
  },
  {
    id: "automation",
    label: "Automation",
    headline: "Test automation consultation",
    emailSubject: "Test Automation Consultation — Ronit N. Shah portfolio",
    details: [
      "Current stack (Playwright, Selenium, UTAM, MCP-assisted flows).",
      "What is automated today versus manual regression pain points.",
      "CI/CD constraints and how you measure automation ROI.",
    ],
  },
  {
    id: "general",
    label: "General",
    headline: "General inquiry",
    emailSubject: "General Inquiry — Ronit N. Shah portfolio",
    details: [
      "What you are exploring and how I can help.",
      "Links to relevant briefs, Jira epics, or architecture notes.",
      "Preferred way to follow up (email, LinkedIn, or call).",
    ],
  },
];