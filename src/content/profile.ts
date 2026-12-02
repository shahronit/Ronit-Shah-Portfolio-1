import type { EducationEntry, ImpactMetric, Profile } from "@/types";

export const profile: Profile = {
  fullName: "Siddharth Shah",
  designation: "Social media strategist & brand storyteller",
  headline: "Campaigns people watch. Rooms people remember.",
  valueProposition:
    "I turn briefs into scroll-stopping social stories and live experiences that connect brands with the audiences they need to grow.",
  summaryNarrative: `I'm Siddharth Shah — an MBA Marketing student at Narayana Business School who works where creativity meets deadlines. From founding WeBridgify in NBS Business Bazigar to managing eight client accounts at Kosmonk and four freelance brands, I've learned to move from insight to execution: campaign ideas, reel scripts, shoot direction, on-camera presence, and polished delivery with editors and designers.

My philosophy is simple: understand the brand voice first, then build content people actually want to watch. I've coordinated events for 200+ attendees, led production teams, and grown organic reach on reels that crossed 10K and 500K views — always with real clients, real briefs, and measurable momentum.`,
  email: "siddharth.mba25@nbs.edu.in",
  phone: "+919054972891",
  linkedIn: "https://www.linkedin.com/in/siddharth-shah-32b56725a/",
  resumePath: "/documents/Siddharth-Shah-Resume.pdf",
  languages: ["English", "Gujarati", "Hindi", "Marathi"],
  hobbies: ["Football", "Travelling", "Cricket", "Motorcycling"],
};

export const education: EducationEntry[] = [
  {
    course: "MBA + PGPCE",
    specialization: "Marketing",
    institute: "Narayana Business School",
    board: "Gujarat Technological University",
    score: "6.53",
    period: "Jul 2025 – Jul 2027",
  },
  {
    course: "B.Com Honours",
    specialization: "Business & Management",
    institute: "GLS University",
    board: "Gujarat Law Society",
    score: "66%",
    period: "Jul 2022 – Apr 2025",
  },
  {
    course: "12th Commerce",
    institute: "Seventh Day Adventist Higher Secondary School",
    board: "CISCE (ICSE/ISC)",
    score: "72.8%",
    period: "Jul 2021 – Jun 2022",
  },
  {
    course: "10th General Studies",
    institute: "Podar International School",
    board: "CISCE (ICSE/ISC)",
    score: "87.83%",
    period: "Jul 2019 – Jul 2020",
  },
];

export const impactMetrics: ImpactMetric[] = [
  {
    label: "Client-facing marketing",
    value: "12",
    detail: "Months of overlap-adjusted marketing work (Dec 2026)",
  },
  {
    label: "Agency client accounts",
    value: "8",
    detail: "End-to-end social at Kosmonk IT Pvt. Ltd.",
  },
  {
    label: "Freelance clients",
    value: "4",
    detail: "Graphics & video delivery",
  },
  {
    label: "Reel performance",
    value: "500K+",
    detail: "Peak organic views (aggregate freelance practice)",
  },
  {
    label: "Event production",
    value: "200+",
    detail: "Attendees on CulComm flagship events",
  },
  {
    label: "Bazigar competition",
    value: "Highest revenue",
    detail: "WeBridgify at NBS Business Bazigar",
  },
];