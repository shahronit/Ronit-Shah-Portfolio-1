import type { PortfolioProject } from "@/types";

export const projects: PortfolioProject[] = [
  {
    slug: "webridgify",
    name: "WeBridgify",
    clientOrBrand: "NBS Business Bazigar competition",
    category: "Entrepreneurship",
    period: { start: "2026-03", end: "2026-04" },
    coverLabel: "WeBridgify",
    objective:
      "Launch and operate a digital marketing agency from zero inside a live entrepreneurship competition.",
    channels: ["Social media", "Content creation", "Client servicing"],
    contribution: [
      "Founded and operated the agency with real clients, briefs, and deadlines.",
      "Developed end-to-end social strategies for cafe, real estate, and skincare brands.",
      "Led content ideation, reel scripting, and brand positioning.",
    ],
    outcomes: [
      "Achieved the highest revenue in the Business Bazigar competition.",
      "Built long-term client relationships from a standing start.",
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "WeBridgify was Siddharth's competition-format agency at Narayana Business School, serving cafe, real estate, and skincare clients with full social and content delivery.",
        ],
      },
      {
        id: "contribution",
        title: "Individual contribution",
        body: [
          "Founder-operator: strategy, creative direction, client handling, and execution across every account in the competition window.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "kosmonk-social",
    name: "Multi-client social operations",
    clientOrBrand: "Kosmonk IT Pvt. Ltd. (8 clients)",
    category: "Social Media Campaigns",
    period: { start: "2026-07", end: "2026-09" },
    coverLabel: "Kosmonk × 8",
    objective:
      "Deliver consistent, high-quality social content and on-camera storytelling across eight client accounts.",
    channels: ["Instagram", "Reels", "On-camera content", "Post-production"],
    contribution: [
      "Campaign ideation, reel scripts, and shoot direction for eight accounts.",
      "On-camera presence and direction through editing and design handoff.",
    ],
    outcomes: [
      "End-to-end account management across all eight clients for the engagement period.",
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Social Media Executive role managing parallel client pipelines: creative, production, and delivery with editors and designers.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "freelance-reel-growth",
    name: "Freelance content & reel delivery",
    clientOrBrand: "Shaka Cafe, Gulabo, Social Sphere Girls PG, JK Hospital",
    category: "Freelance",
    period: { start: "2026-06", end: "present" },
    coverLabel: "Freelance",
    objective:
      "Produce graphics and video content for independent clients with strong organic performance.",
    channels: ["Reels", "Graphic design", "Video editing"],
    contribution: [
      "End-to-end editing and design for Shaka Cafe, Gulabo, and Social Sphere Girls PG.",
      "Reel production for JK Hospital.",
    ],
    outcomes: [
      "Freelance reels crossed 10K+ views; one reel reached 500K+ views (practice-level metric, not assigned to a single brand).",
    ],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: [
          "Independent creator engagement spanning hospitality, lifestyle, and healthcare reel work.",
        ],
      },
    ],
    featured: true,
  },
  {
    slug: "shaka-cafe",
    name: "Shaka Cafe",
    clientOrBrand: "Shaka Cafe",
    category: "Content Creation",
    period: { start: "2026-07", end: "present" },
    coverLabel: "Shaka Cafe",
    objective: "Ongoing graphics and video support for cafe brand social presence.",
    channels: ["Social content", "Video", "Design"],
    contribution: ["End-to-end editing and design delivery."],
    outcomes: [],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: ["Freelance content partnership for cafe brand creative."],
      },
    ],
    featured: false,
  },
  {
    slug: "gulabo",
    name: "Gulabo",
    clientOrBrand: "Gulabo",
    category: "Content Creation",
    period: { start: "2026-07", end: "present" },
    coverLabel: "Gulabo",
    objective: "Visual and video content for brand social channels.",
    channels: ["Social content", "Video", "Design"],
    contribution: ["End-to-end editing and design delivery."],
    outcomes: [],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: ["Freelance creative support for Gulabo."],
      },
    ],
    featured: false,
  },
  {
    slug: "social-sphere-girls-pg",
    name: "Social Sphere Girls PG",
    clientOrBrand: "Social Sphere Girls PG",
    category: "Content Creation",
    period: { start: "2026-07", end: "present" },
    coverLabel: "Social Sphere",
    objective: "Content and design for PG accommodation brand marketing.",
    channels: ["Social content", "Video", "Design"],
    contribution: ["End-to-end editing and design delivery."],
    outcomes: [],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: ["Freelance partnership for Social Sphere Girls PG."],
      },
    ],
    featured: false,
  },
  {
    slug: "jk-hospital-reel",
    name: "JK Hospital reel",
    clientOrBrand: "JK Hospital",
    category: "Content Creation",
    period: { start: "2026-06", end: "present" },
    coverLabel: "JK Hospital",
    objective: "Single reel deliverable for healthcare brand.",
    channels: ["Reels"],
    contribution: ["Reel concept through final export."],
    outcomes: [],
    sections: [
      {
        id: "overview",
        title: "Project overview",
        body: ["One-off reel production for JK Hospital."],
      },
    ],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectCategories = [
  "Social Media Campaigns",
  "Brand Campaigns",
  "Content Creation",
  "Entrepreneurship",
  "Freelance",
] as const;