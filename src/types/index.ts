export type DateRange = {
  start: string;
  end: string | "present";
};

export type Profile = {
  /** Public site title (header, Open Graph site name) */
  siteLabel: string;
  /** Legacy wordmark; optional accent */
  brandMark: string;
  fullName: string;
  designation: string;
  headline: string;
  valueProposition: string;
  summaryNarrative: string;
  location: string;
  email: string;
  phone: string;
  linkedIn: string;
  github: string;
  resumePath: string;
  profileImage: string;
  languages: string[];
  hobbies: string[];
};

export type EducationEntry = {
  course: string;
  specialization?: string;
  institute: string;
  board: string;
  score: string;
  period: string;
};

export type Award = {
  title: string;
  organization: string;
  description: string;
};

export type ExperienceEntry = {
  id: string;
  organization: string;
  role: string;
  period: DateRange;
  highlights: string[];
  type: "internship" | "employment" | "freelance" | "volunteer" | "position";
  tools?: string[];
  brandLogo?: string;
};

export type ExpertiseCard = {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
  value: string;
  tools: string[];
  relatedProjectSlugs?: string[];
};

export type ProjectCategory =
  | "Test Automation"
  | "AI & QA Innovation"
  | "Web & ERP"
  | "E-commerce";

export type CaseStudySection = {
  id: string;
  title: string;
  body: string[];
};

export type PortfolioProject = {
  slug: string;
  name: string;
  clientOrBrand: string;
  category: ProjectCategory;
  period: DateRange;
  coverLabel: string;
  coverImage?: string;
  brandLogo?: string;
  objective: string;
  channels: string[];
  contribution: string[];
  outcomes: string[];
  sections: CaseStudySection[];
  featured: boolean;
  /** GitHub repo full name e.g. ronit-shah/my-repo */
  githubRepo?: string;
  /** Public repos related when main work is proprietary */
  relatedGithubRepos?: string[];
};

export type GithubRepoMeta = {
  fullName: string;
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
};

export type Certification = {
  name: string;
  authority: string;
  description: string;
};

export type ToolCategory = {
  category: string;
  tools: string[];
};

export type ImpactMetric = {
  label: string;
  value: string;
  detail?: string;
};

export type InquiryType =
  | "Full-Time Opportunity"
  | "Contract / Consulting"
  | "Salesforce QA Engagement"
  | "Test Automation Consultation"
  | "General Inquiry";