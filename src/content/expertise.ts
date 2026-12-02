import type { ExpertiseCard } from "@/types";

export const expertise: ExpertiseCard[] = [
  {
    id: "social-strategy",
    title: "Social content strategy",
    description:
      "Plan platform-native calendars and narratives that match brand voice and business goals.",
    capabilities: [
      "Content ideation and scripting",
      "Reel-first planning",
      "Multi-client pipeline management",
    ],
    value: "Keeps accounts consistent without losing creative edge.",
    tools: ["CapCut", "Canva", "ChatGPT"],
    relatedProjectSlugs: ["kosmonk-social", "webridgify"],
  },
  {
    id: "brand-storytelling",
    title: "Brand communication & storytelling",
    description:
      "Translate positioning into hooks, scripts, and on-camera moments audiences remember.",
    capabilities: [
      "Brand positioning support",
      "Scriptwriting",
      "On-camera delivery",
    ],
    value: "Makes brands feel human on feed and on stage.",
    tools: ["Canva", "CapCut"],
    relatedProjectSlugs: ["webridgify", "freelance-reel-growth"],
  },
  {
    id: "content-production",
    title: "Content production",
    description:
      "Direct shoots, collaborate in post, and ship polished assets on deadline.",
    capabilities: [
      "Shoot direction",
      "Editor and designer collaboration",
      "Graphic and video finishing",
    ],
    value: "One accountable owner from brief to published file.",
    tools: ["CapCut", "Canva"],
    relatedProjectSlugs: ["kosmonk-social", "freelance-reel-growth"],
  },
  {
    id: "client-development",
    title: "Client development",
    description:
      "Research prospects, nurture leads, and support campaigns that convert interest into clients.",
    capabilities: ["Lead research", "Pipeline follow-through", "Brief interpretation"],
    value: "Connects creative output to commercial outcomes.",
    tools: ["MS Excel", "ChatGPT"],
    relatedProjectSlugs: ["webridgify"],
  },
  {
    id: "event-production",
    title: "Event production & logistics",
    description:
      "Concept, vendor, budget, and on-ground execution for institutional and live events.",
    capabilities: [
      "Production lead",
      "Vendor and logistics coordination",
      "Attendee flow and stage support",
    ],
    value: "Delivers experiences that match the marketing story.",
    tools: ["Microsoft Office"],
    relatedProjectSlugs: [],
  },
];