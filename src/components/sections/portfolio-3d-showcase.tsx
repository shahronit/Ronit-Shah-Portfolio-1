import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { Panel3D } from "@/components/3d/panel-3d";
import { siteNav } from "@/lib/site-nav";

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
            One home screen. Six depth layers. Everything else is a tab away.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ivory/78">
            {profile.headline} Hover any panel for parallax depth, then open the chapter that matters—work
            history, skills, repos, or contact.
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

        <QuickLinkRibbon />
      </div>
    </section>
  );
}

function QuickLinkRibbon() {
  const links = siteNav.filter((n) => n.href !== "/");
  return (
    <Panel3D
      className="mt-12"
      depth="md"
      tilt={3}
      innerClassName="border-ivory/10 bg-ivory/5 p-6 sm:p-8"
    >
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-ivory/55">Quick links</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {links.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-flex rounded-full border border-ivory/20 bg-charcoal/40 px-4 py-2 text-sm text-ivory transition-colors hover:border-lime/40 hover:bg-charcoal/70"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </Panel3D>
  );
}