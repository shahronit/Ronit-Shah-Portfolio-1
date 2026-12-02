import { PortfolioChapterGrid, type Chapter } from "@/components/sections/portfolio-chapter-grid";
import { PortfolioShowcaseIntro } from "@/components/sections/portfolio-showcase-intro";

const chapters: readonly Chapter[] = [
  {
    step: "01",
    title: "Introduction",
    summary:
      "Professional background, delivery approach, and commitment to traceable Salesforce quality assurance.",
    href: "/about",
    accent: "from-violet/90 to-charcoal",
  },
  {
    step: "02",
    title: "Experience",
    summary: "Astound Digital, Tech Mahindra, and Lodestone—roles, scope, and employer credentials.",
    href: "/experience",
    accent: "from-charcoal to-violet/80",
  },
  {
    step: "03",
    title: "Expertise",
    summary: "Multicloud validation, STLC discipline, integrations, and MCP-assisted Playwright automation.",
    href: "/expertise",
    accent: "from-violet/70 to-dark",
  },
  {
    step: "04",
    title: "Selected work",
    summary: "Nine public GitHub repositories documented as case studies—agents, studio tooling, and regression kits.",
    href: "/work",
    accent: "from-charcoal via-violet/60 to-charcoal",
  },
  {
    step: "05",
    title: "Impact",
    summary: "Certifications, leadership scope, and résumé-verified metrics.",
    href: "/expertise",
    accent: "from-dark to-violet",
  },
  {
    step: "06",
    title: "Contact",
    summary: "Résumé download, email, telephone, and professional profiles.",
    href: "/contact",
    accent: "from-violet to-lime/30",
  },
];

export function Portfolio3DShowcase() {
  return (
    <section className="scene-3d relative overflow-hidden bg-dark px-4 py-16 text-ivory sm:px-6 sm:py-20 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 90% 55% at 20% -10%, rgba(112,71,235,0.5), transparent 55%), radial-gradient(ellipse 70% 45% at 100% 100%, rgba(216,243,106,0.14), transparent 50%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <PortfolioShowcaseIntro />
        <PortfolioChapterGrid chapters={chapters} />
      </div>
    </section>
  );
}