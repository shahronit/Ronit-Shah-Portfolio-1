import type { Award, EducationEntry, ImpactMetric, Profile } from "@/types";

export const profile: Profile = {
  brandMark: "RONIT N. SHAH",
  fullName: "Ronit N. Shah",
  designation: "Senior Salesforce QA Engineer | Salesforce QA Consultant",
  headline: "Traceable quality across every Salesforce release.",
  valueProposition:
    "I lead full-cycle Salesforce QA—from requirement analysis and traceable test design through Lightning, Experience Cloud, B2B Commerce, and FSL validation, to production sign-off and AI-assisted regression.",
  summaryNarrative: `I'm Ronit N. Shah, a Salesforce QA professional based in Ahmedabad with 6+ years in software testing and Salesforce-focused delivery since 2022 across Sales Cloud, Service Cloud, Experience Cloud, B2B Commerce/SFCC, and Field Service Lightning.

I combine disciplined STLC execution with hands-on platform validation—workflow rules, integrations, storefront flows, and data reconciliation—alongside QA leadership at scale: growing a delivery team from 2 to 25+ engineers and leading 14 members across concurrent product lines. Seven Salesforce certifications and ISTQB Foundation Level back my work in test planning, API testing, UAT partnership, and MCP-assisted Playwright automation for Lightning regression.

My focus is simple: make quality visible, traceable, and repeatable so stakeholders ship with confidence.`,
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
    description: "Recognized for delivery quality and cross-team coordination.",
  },
  {
    title: "Bravo Award",
    organization: "Tech Mahindra",
    description: "Recognized for delivery quality and cross-team coordination.",
  },
];

export const impactMetrics: ImpactMetric[] = [
  {
    label: "Software testing experience",
    value: "6+",
    detail: "Years overall (per resume)",
  },
  {
    label: "Salesforce QA focus",
    value: "2022",
    detail: "Salesforce-focused delivery since 2022",
  },
  {
    label: "Salesforce certifications",
    value: "7",
    detail: "Salesforce credentials listed on resume",
  },
  {
    label: "Team scale-up",
    value: "25+",
    detail: "QA team growth at Tech Mahindra (from 2) within 1.5 years",
  },
  {
    label: "Concurrent leadership",
    value: "14",
    detail: "QA members led across two product lines",
  },
  {
    label: "ISTQB",
    value: "Foundation",
    detail: "ISTQB Foundation Level certified",
  },
];