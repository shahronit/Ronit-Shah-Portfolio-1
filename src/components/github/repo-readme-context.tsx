import Link from "next/link";
import type { RepoReadmeEntry } from "@/content/repo-readmes";

export function RepoReadmeContext({ entries }: { entries: RepoReadmeEntry[] }) {
  if (entries.length === 0) return null;

  return (
  <section className="mt-10 space-y-10 border-t border-charcoal/10 pt-10">
    <div>
      <h2 className="font-heading text-xl font-semibold">Repository context</h2>
      <p className="mt-2 text-sm text-muted">
        Summaries synced from public README files on GitHub. Run{" "}
        <code className="rounded bg-charcoal/5 px-1.5 py-0.5 text-xs">npm run sync:github-readmes</code>{" "}
        to refresh.
      </p>
    </div>
    {entries.map((entry) => (
      <article
        key={entry.fullName}
        className="rounded-2xl border border-charcoal/10 bg-ivory/60 p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-heading text-lg font-semibold text-charcoal">{entry.title}</h3>
          <Link
            href={entry.readmeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-violet hover:underline"
          >
            {entry.fullName} README →
          </Link>
        </div>
        {entry.tagline ? (
          <p className="mt-3 text-sm font-medium text-violet/90">{entry.tagline}</p>
        ) : null}
        {entry.summary && entry.summary.length > 0 ? (
          <div className="mt-4 space-y-3 text-charcoal/90">
            {entry.summary.map((para) => (
              <p key={para.slice(0, 48)} className="leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        ) : null}
        {entry.highlights && entry.highlights.length > 0 ? (
          <div className="mt-6">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-muted">Highlights</h4>
            <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-charcoal/90">
              {entry.highlights.map((item) => (
                <li key={item.slice(0, 64)}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {entry.sections && entry.sections.length > 0 ? (
          <div className="mt-8 space-y-6">
            {entry.sections.map((section) => (
              <div key={section.id}>
                <h4 className="font-heading text-base font-semibold">{section.title}</h4>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-charcoal/85">
                  {section.body.map((line) => (
                    <li key={line.slice(0, 64)}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : null}
      </article>
    ))}
  </section>
  );
}