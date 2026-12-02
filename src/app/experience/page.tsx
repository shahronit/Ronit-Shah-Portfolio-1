import Link from "next/link";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { formatPeriod } from "@/lib/experience";
import { buildMetadata } from "@/lib/seo";
import { BrandLogo } from "@/components/brands/brand-logo";

export const metadata = buildMetadata({
  title: "Experience",
  description:
    "Professional experience for Ronit N. Shah — Astound Digital, Tech Mahindra, and Lodestone Software Services.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          Experience
        </h1>
        <p className="mt-4 text-lg text-muted">
          Salesforce QA, e-commerce integrations, and QA leadership across enterprise delivery.
        </p>
        <div className="mt-8 rounded-2xl border border-charcoal/10 bg-lime/20 p-6">
          <p className="font-medium">Resume</p>
          <p className="mt-1 text-sm text-muted">Download or preview the latest PDF (30 Nov 2026).</p>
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
              Preview in browser
            </a>
          </div>
        </div>
        <ol className="relative mt-12 space-y-10 border-l border-charcoal/15 pl-8">
          {experience.map((entry) => (
            <li key={entry.id} className="relative">
              <span
                className="absolute -left-[9px] top-1 size-4 rounded-full border-2 border-ivory bg-violet"
                aria-hidden
              />
              <p className="text-xs font-medium uppercase tracking-wide text-violet">{entry.type}</p>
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
            </li>
          ))}
        </ol>
        <p className="mt-12 text-sm text-muted">
          Need the full narrative?{" "}
          <Link href="/about" className="text-violet hover:underline">
            Read about me
          </Link>
          .
        </p>
      </div>
    </div>
  );
}