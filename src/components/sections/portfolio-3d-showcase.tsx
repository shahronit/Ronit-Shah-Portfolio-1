import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { Panel3D } from "@/components/3d/panel-3d";

const chapters = [
  {
    step: "01",
    title: "Introduction",
    summary: "Salesforce QA consultant · Ahmedabad · traceable STLC",
    href: "/about",
    accent: "from-violet/90 to-charcoal",
  },
  {
    step: "02",
    title: "Experience",
    summary: "Astound · Tech Mahindra · Lodestone — roles & employer logos",
    href: "/experience",
    accent: "from-charcoal to-violet/80",
  },
  {
    step: "03",
    title: "Skills",
    summary: "Multicloud validation · APIs · MCP Playwright automation",
    href: "/expertise",
    accent: "from-violet/70 to-dark",
  },
  {
    step: "04",
    title: "Credentials",
    summary: "7× Salesforce · ISTQB · MCA & BSc IT",
    href: "/expertise",
    accent: "from-dark to-violet",
  },
  {
    step: "05",
    title: "Open source",
    summary: "10 public GitHub repos · QA agents & studio tools",
    href: "/work",
    accent: "from-charcoal via-violet/60 to-charcoal",
  },
  {
    step: "06",
    title: "Connect",
    summary: "Resume · email · LinkedIn · consulting inquiries",
    href: "/contact",
    accent: "from-violet to-lime/30",
  },
] as const;

export function Portfolio3DShowcase() {
  return (
    <section className="relative overflow-hidden bg-dark px-4 py-16 text-ivory sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(112,71,235,0.45), transparent), radial-gradient(ellipse 60% 40% at 100% 80%, rgba(216,243,106,0.12), transparent)",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-lime">3D portfolio</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Explore my practice in six depth layers
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/75 sm:text-base">
              Same narrative arc as a professional walkthrough—intro through connect—built as
              interactive panels you can open, not a single locked video.
            </p>
            <Link
              href="/work"
              className="mt-8 inline-flex items-center gap-1 rounded-lg bg-violet px-4 py-2.5 text-sm font-medium text-white hover:bg-violet/90"
            >
              Jump to case studies <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <PresenterPortrait />
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((ch) => (
            <li key={ch.step} className="relative">
              <Link href={ch.href} className="block h-full focus-visible:outline-none">
                <Panel3D
                  depth="lg"
                  className="relative h-full"
                  innerClassName="flex h-full min-h-[168px] flex-col overflow-hidden bg-charcoal/40 p-0"
                >
                  <div
                    className={`h-2 w-full bg-gradient-to-r ${ch.accent}`}
                    aria-hidden
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium tracking-widest text-lime/90">{ch.step}</p>
                    <h3 className="mt-2 font-heading text-lg font-semibold text-ivory">{ch.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ivory/65">{ch.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-violet-300">
                      Open <ArrowUpRight className="size-4" />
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

function PresenterPortrait() {
  return (
    <Panel3D tilt={8} depth="lg" className="relative mx-auto max-w-sm lg:max-w-none">
      <div className="relative overflow-hidden rounded-2xl border border-ivory/15 bg-charcoal/60">
        <div className="absolute inset-0 bg-gradient-to-br from-violet/30 via-transparent to-lime/10" />
        <Image
          src={profile.profileImage}
          alt=""
          width={420}
          height={560}
          className="relative aspect-[3/4] w-full object-cover object-top"
          sizes="(max-width: 1024px) 80vw, 360px"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent p-5 pt-20">
          <p className="font-heading text-lg font-semibold text-ivory">{profile.fullName}</p>
          <p className="text-sm text-lime">Presenter view · {profile.designation}</p>
        </div>
      </div>
    </Panel3D>
  );
}