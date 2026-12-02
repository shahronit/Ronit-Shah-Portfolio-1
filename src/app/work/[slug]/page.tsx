import Link from "next/link";
import { WorkCoverImage } from "@/components/portfolio/work-cover-image";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/content/projects";
import { formatPeriod } from "@/lib/experience";
import { buildMetadata, creativeWorkJsonLd } from "@/lib/seo";
import { BrandLogo } from "@/components/brands/brand-logo";
import { GithubCaseStudyPanel } from "@/components/github/github-case-study-panel";

type PageProps = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.name,
    description: project.objective,
    path: `/work/${slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const jsonLd = creativeWorkJsonLd(slug);
  return (
    <article className="px-4 py-16 sm:px-6 lg:px-8">
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      <div className="mx-auto max-w-3xl">
        <Link href="/work" className="text-sm text-violet hover:underline">
          ← Return to work gallery
        </Link>
        <p className="mt-6 text-sm font-medium uppercase tracking-wide text-violet">
          {project.category}
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight">{project.name}</h1>
        <p className="mt-2 text-muted">
          {project.clientOrBrand} · {formatPeriod(project.period)}
        </p>
        {project.brandLogo ? (
          <div className="mt-6">
            <BrandLogo src={project.brandLogo} alt={project.clientOrBrand} />
          </div>
        ) : null}
        <div className="relative mt-10 flex aspect-[16/9] items-end overflow-hidden rounded-2xl bg-charcoal text-ivory">
          {project.coverImage ? (
            <WorkCoverImage
              src={project.coverImage}
              variant="hero"
              sizes="(max-width: 768px) 100vw, 720px"
              priority
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-violet to-charcoal" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
          <span className="relative p-8 font-heading text-4xl font-semibold drop-shadow-md">
            {project.coverLabel}
          </span>
        </div>
        <section className="mt-12">
          <h2 className="font-heading text-xl font-semibold">Objective</h2>
          <p className="mt-2 text-charcoal/90">{project.objective}</p>
        </section>
        {project.channels.length > 0 && (
          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold">Scope & platforms</h2>
            <p className="mt-2 text-muted">{project.channels.join(" · ")}</p>
          </section>
        )}
        {project.contribution.length > 0 && (
          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold">Contribution</h2>
            <ul className="mt-2 list-inside list-disc space-y-1 text-charcoal/90">
              {project.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        {project.outcomes.length > 0 && (
          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold">Outcomes</h2>
            <ul className="mt-2 list-inside list-disc space-y-1 text-charcoal/90">
              {project.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
        {project.sections.map((section) => (
          <section key={section.id} className="mt-10 border-t border-charcoal/10 pt-10">
            <h2 className="font-heading text-xl font-semibold">{section.title}</h2>
            {section.body.map((p) => (
              <p key={p} className="mt-2 text-charcoal/90">
                {p}
              </p>
            ))}
          </section>
        ))}
        <GithubCaseStudyPanel project={project} />
      </div>
    </article>
  );
}