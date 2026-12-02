export type DateRange = {
  start: string;
  end: string | "present";
};

export type Profile = {
  fullName: string;
  designation: string;
  headline: string;
  valueProposition: string;
  summaryNarrative: string;
  email: string;
  phone: string;
  linkedIn: string;
  resumePath: string;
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

export type ExperienceEntry = {
  id: string;
  organization: string;
  role: string;
  period: DateRange;
  highlights: string[];
  type: "internship" | "employment" | "freelance" | "volunteer" | "position";
  tools?: string[];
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
  | "Social Media Campaigns"
  | "Brand Campaigns"
  | "Content Creation"
  | "Entrepreneurship"
  | "Freelance";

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
  objective: string;
  channels: string[];
  contribution: string[];
  outcomes: string[];
  sections: CaseStudySection[];
  featured: boolean;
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
  | "Freelance Project"
  | "Brand Collaboration"
  | "Marketing Consultation"
  | "General Inquiry";