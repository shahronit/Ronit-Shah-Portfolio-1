"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { PortfolioProject } from "@/types";
import { formatPeriod } from "@/lib/experience";
import { BrandLogo } from "@/components/brands/brand-logo";

export function ProjectCard({ project }: { project: PortfolioProject }) {
  const reduce = useReducedMotion();
  const Wrapper = reduce ? "div" : motion.div;
  const wrapperProps = reduce
    ? {}
    : {
        whileHover: { y: -4 },
        transition: { type: "spring" as const, stiffness: 320, damping: 22 },
      };

  return (
    <Wrapper {...wrapperProps}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-sm transition-shadow hover:shadow-xl">
        <div className="relative aspect-[16/10] min-h-[140px] overflow-hidden bg-charcoal">
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-violet/90 to-charcoal" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/10" />
          <div className="absolute inset-0 flex flex-col justify-end gap-3 p-4 sm:p-5">
            <span className="w-fit max-w-full truncate rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-lime backdrop-blur-sm sm:text-xs">
              {project.category}
            </span>
            <p className="font-heading text-lg font-semibold leading-tight text-ivory drop-shadow-md sm:text-xl line-clamp-2">
              {project.coverLabel}
            </p>
          </div>
          {project.brandLogo ? (
            <div className="absolute left-4 top-4 sm:left-5 sm:top-5">
              <BrandLogo src={project.brandLogo} alt="" size="sm" />
            </div>
          ) : null}
        </div>
        <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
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
          <Link
            href={`/work/${project.slug}`}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-violet hover:underline"
          >
            View case study <ArrowUpRight className="size-4 shrink-0" />
          </Link>
        </div>
      </article>
    </Wrapper>
  );
}