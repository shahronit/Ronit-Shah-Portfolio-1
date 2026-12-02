import type { Award, EducationEntry, ImpactMetric, Profile } from "@/types";

export const profile: Profile = {
  siteLabel: "Ronit Shah Portfolio",
  brandMark: "RONIT N. SHAH",
  fullName: "Ronit N. Shah",
  designation: "Senior Salesforce QA Engineer · Salesforce QA Consultant",
  headline: "Traceable quality across every Salesforce release.",
  valueProposition:
    "End-to-end Salesforce quality assurance—from requirements analysis and traceable test design through Lightning, Experience Cloud, B2B Commerce, and Field Service validation, production sign-off, and AI-assisted regression.",
  summaryNarrative: `Ronit N. Shah is a Salesforce quality assurance professional based in Ahmedabad, with more than six years in software testing and Salesforce-focused delivery since 2022 across Sales Cloud, Service Cloud, Experience Cloud, B2B Commerce/SFCC, and Field Service Lightning.

He applies disciplined STLC execution with hands-on platform validation—workflow rules, integrations, storefront flows, and data reconciliation—and has led quality assurance at scale: growing a delivery team from two to more than twenty-five engineers and directing fourteen members across concurrent product lines. Seven Salesforce certifications and ISTQB Foundation Level underpin his work in test planning, API testing, user acceptance testing partnership, and MCP-assisted Playwright automation for Lightning regression.

His practice is to make quality visible, traceable, and repeatable so stakeholders can release with confidence.`,
  location: "Ahmedabad, Gujarat, India",
  email: "ronit.shah2010@gmail.com",
  phone: "+91 76009 72891",
  linkedIn: "https://www.linkedin.com/in/ronitshah20",
  github: "https://github.com/shahronit",
  resumePath: "/documents/Ronit-Shah-Resume.pdf",
  profileImage: "/images/profile/ronit-shah-headshot.jpg",
  languages: ["English", "Hindi", "Gujarati", "Marathi"],
  hobbies: [],
};

export const education: EducationEntry[] = [
  {
    course: "Master of Computer Applications (MCA)",
    institute: "Charotar University of Science & Technology (CHARUSAT)",
    board: "CHARUSAT",
    score: "Completed",
    period: "2020",
  },
  {
    course: "Bachelor of Science — Information Technology (BSc IT)",
    institute: "K.J. Somaiya College of Science & Commerce, Mumbai",
    board: "K.J. Somaiya",
    score: "Completed",
    period: "2018",
  },
];

export const awards: Award[] = [
  {
    title: "Pat on Back Award",
    organization: "Tech Mahindra",
    description: "Awarded for delivery excellence and cross-functional coordination.",
  },
  {
    title: "Bravo Award",
    organization: "Tech Mahindra",
    description: "Awarded for sustained quality outcomes and client-facing delivery.",
  },
];

export const impactMetrics: ImpactMetric[] = [
  {
    label: "Software testing experience",
    value: "6+",
    detail: "Résumé-verified professional tenure",
  },
  {
    label: "Salesforce QA focus",
    value: "2022",
    detail: "Salesforce-focused delivery since 2022",
  },
  {
    label: "Salesforce certifications",
    value: "7",
    detail: "Active Salesforce credentials (résumé-verified)",
  },
  {
    label: "Team scale-up",
    value: "25+",
    detail: "QA organization growth at Tech Mahindra (from 2) within 18 months",
  },
  {
    label: "Concurrent leadership",
    value: "14",
    detail: "Engineers led across two concurrent product lines",
  },
  {
    label: "ISTQB",
    value: "Foundation",
    detail: "ISTQB Foundation Level certified",
  },
];