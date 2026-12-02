import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/types";
import { formatPeriod } from "@/lib/experience";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-shadow hover:shadow-lg">
      <div
        className="flex aspect-[16/10] items-end justify-between bg-gradient-to-br from-charcoal to-violet p-6 text-ivory"
        aria-hidden
      >
        <span className="font-heading text-2xl font-semibold">{project.coverLabel}</span>
        <span className="text-xs uppercase tracking-widest text-ivory/70">
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-wide text-violet">
          {project.clientOrBrand}
        </p>
        <h3 className="mt-2 font-heading text-xl font-semibold text-charcoal">
          {project.name}
        </h3>
        <p className="mt-2 text-sm text-muted">{formatPeriod(project.period)}</p>
        <p className="mt-3 flex-1 text-sm text-charcoal/80 line-clamp-3">
          {project.objective}
        </p>
        <Link
          href={`/work/${project.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-violet hover:underline"
        >
          View case study <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}