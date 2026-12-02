import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { Panel3D } from "@/components/3d/panel-3d";

const chapters = [
  {
    step: "01",
    title: "Introduction",
    summary: "Who I am, how I deliver traceable Salesforce QA, and why stakeholders trust the process.",
    href: "/about",
    accent: "from-violet/90 to-charcoal",
  },
  {
    step: "02",
    title: "Experience",
    summary: "Astound Digital, Tech Mahindra, Lodestone—roles, scale, and employer logos.",
    href: "/experience",
    accent: "from-charcoal to-violet/80",
  },
  {
    step: "03",
    title: "Expertise",
    summary: "Multicloud stacks, STLC discipline, APIs, and MCP Playwright automation.",
    href: "/expertise",
    accent: "from-violet/70 to-dark",
  },
  {
    step: "04",
    title: "Selected work",
    summary: "Ten public GitHub repos as case studies—agents, studio tooling, and regression kits.",
    href: "/work",
    accent: "from-charcoal via-violet/60 to-charcoal",
  },
  {
    step: "05",
    title: "Impact",
    summary: "Certifications, team leadership, and resume-backed metrics—not vanity numbers.",
    href: "/expertise",
    accent: "from-dark to-violet",
  },
  {
    step: "06",
    title: "Connect",
    summary: "Resume download, email, phone, and consulting inquiries.",
    href: "/contact",
    accent: "from-violet to-lime/30",
  },
] as const;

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
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-lime">3D portfolio</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            Six depth layers—pick a chapter below
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ivory/78">
            {profile.headline} Use the header to jump anywhere; these panels are the story arc from intro to
            contact.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((ch) => (
            <li key={ch.step}>
              <Link href={ch.href} className="block h-full focus-visible:outline-none">
                <Panel3D
                  depth="lg"
                  tilt={11}
                  className="h-full"
                  innerClassName="flex h-full min-h-[172px] flex-col overflow-hidden border-ivory/10 bg-charcoal/45 p-0"
                >
                  <div className={`h-2 w-full bg-gradient-to-r ${ch.accent}`} aria-hidden />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-lime/90">{ch.step}</p>
                    <h3 className="mt-2 font-heading text-lg font-semibold text-ivory">{ch.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ivory/65">{ch.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-violet-300">
                      Explore <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Panel3D>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}