import Link from "next/link";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { formatPeriod } from "@/lib/experience";
import { buildMetadata } from "@/lib/seo";
import { BrandLogo } from "@/components/brands/brand-logo";
import { PageShell3D } from "@/components/layout/page-shell-3d";
import { EmployerLogosSection } from "@/components/sections/employer-logos";
import { ImpactMetricsSection } from "@/components/sections/impact-metrics";
import { Panel3D } from "@/components/3d/panel-3d";

export const metadata = buildMetadata({
  title: "Experience",
  description:
    "Professional experience: Astound Digital, Tech Mahindra, and Lodestone Software Services.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageShell3D
        eyebrow="Experience"
        title="Employment history and delivery scope"
        description="Salesforce quality assurance, e-commerce integrations, and QA leadership across enterprise programs."
        width="narrow"
      >
        <Panel3D innerClassName="border-charcoal/10 bg-lime/15 p-6" tilt={4}>
          <p className="font-medium">Résumé</p>
          <p className="mt-1 text-sm text-muted">Verified PDF · 30 November 2026</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={profile.resumePath}
              download
              className="rounded-lg bg-violet px-4 py-2 text-sm font-medium text-white hover:bg-violet/90"
            >
              Download PDF
            </a>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-charcoal/20 px-4 py-2 text-sm font-medium"
            >
              Preview
            </a>
          </div>
        </Panel3D>
        <ol className="relative mt-12 space-y-8 border-l border-charcoal/15 pl-8">
          {experience.map((entry, index) => (
            <li key={entry.id} className="relative">
              <span
                className="absolute -left-[9px] top-1 size-4 rounded-full border-2 border-ivory bg-violet"
                aria-hidden
              />
              <Panel3D
                innerClassName="border-charcoal/10 bg-white p-6"
                tilt={5}
                depth="sm"
                revealDelay={index * 0.08}
              >
                <p className="text-xs font-medium uppercase tracking-wide text-violet">Employment</p>
                <h2 className="mt-1 font-heading text-xl font-semibold">{entry.role}</h2>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  {entry.brandLogo ? (
                    <BrandLogo src={entry.brandLogo} alt={entry.organization} size="md" />
                  ) : null}
                  <p className="text-muted">{entry.organization}</p>
                </div>
                <p className="mt-1 text-sm">{formatPeriod(entry.period)}</p>
                <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-charcoal/85">
                  {entry.highlights.map((h) => (
                    <li key={h.slice(0, 40)}>{h}</li>
                  ))}
                </ul>
                {entry.tools?.length ? (
                  <p className="mt-2 text-xs text-muted">Tools: {entry.tools.join(", ")}</p>
                ) : null}
              </Panel3D>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-sm text-muted">
          Additional background and education on{" "}
          <Link href="/about" className="text-violet hover:underline">
            About
          </Link>
          .
        </p>
      </PageShell3D>
      <EmployerLogosSection />
      <ImpactMetricsSection />
    </>
  );
}