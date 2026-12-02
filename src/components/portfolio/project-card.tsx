"use client";

import Link from "next/link";
import { WorkCoverImage } from "@/components/portfolio/work-cover-image";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/types";
import { formatPeriod } from "@/lib/experience";
import { BrandLogo } from "@/components/brands/brand-logo";
import { Panel3D } from "@/components/3d/panel-3d";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  const href = `/work/${project.slug}`;

  return (
    <Panel3D className="h-full" tilt={8} depth="sm" reveal={false} enableTilt={false}>
      <article className="group/card relative flex h-full flex-col overflow-hidden bg-white">
        <div className="relative aspect-[16/10] min-h-[140px] overflow-hidden bg-charcoal">
          {project.coverImage ? (
            <WorkCoverImage src={project.coverImage} variant="card" />
          ) : (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-charcoal via-violet/90 to-charcoal" />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/10" />
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-end gap-3 p-4 sm:p-5">
            <span className="w-fit max-w-full truncate rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-lime backdrop-blur-sm sm:text-xs">
              {project.category}
            </span>
            <p className="font-heading text-lg font-semibold leading-tight text-ivory drop-shadow-md sm:text-xl line-clamp-2">
              {project.coverLabel}
            </p>
          </div>
          {project.brandLogo ? (
            <div className="pointer-events-none absolute left-4 top-4 sm:left-5 sm:top-5">
              <BrandLogo src={project.brandLogo} alt="" size="sm" />
            </div>
          ) : null}
        </div>
        <div className="relative flex min-w-0 flex-1 flex-col p-5 sm:p-6">
          <p
            className="truncate text-xs font-medium uppercase tracking-wide text-violet"
            title={project.clientOrBrand}
          >
            {project.clientOrBrand}
          </p>
          <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-charcoal sm:text-xl line-clamp-2">
            {project.name}
          </h3>
          <p className="mt-2 text-sm text-muted">{formatPeriod(project.period)}</p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/80 line-clamp-3">
            {project.objective}
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-violet group-hover/card:underline">
            View case study <ArrowUpRight className="size-4 shrink-0" />
          </span>
        </div>
        <Link
          href={href}
          className="absolute inset-0 z-10 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
          aria-label={`View case study: ${project.name}`}
        >
          <span className="sr-only">View case study</span>
        </Link>
      </article>
    </Panel3D>
  );
}