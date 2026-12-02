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
        <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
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
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-between p-6 text-ivory">
            {project.brandLogo ? (
              <BrandLogo src={project.brandLogo} alt="" size="sm" />
            ) : (
              <span className="text-xs uppercase tracking-widest text-lime/90">{project.category}</span>
            )}
            <div className="flex items-end justify-between gap-2">
              <span className="font-heading text-2xl font-semibold drop-shadow-sm">{project.coverLabel}</span>
              <span className="text-xs uppercase tracking-widest text-ivory/80">{project.category}</span>
            </div>
          </div>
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
    </Wrapper>
  );
}