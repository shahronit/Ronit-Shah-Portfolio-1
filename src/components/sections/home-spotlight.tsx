"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { impactMetrics, profile } from "@/content/profile";
import { calculateQaTenure } from "@/lib/experience";
import { projects } from "@/content/projects";
import { Panel3D } from "@/components/3d/panel-3d";
import { ProjectCard } from "@/components/portfolio/project-card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  MotionFadeUp,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/animations/motion-primitives";

export function HomeSpotlight() {
  const tenure = calculateQaTenure();
  const metricHighlights = impactMetrics
    .filter((m) =>
      ["Salesforce certifications", "Software testing experience", "Team scale-up"].includes(m.label)
    )
    .map((m) =>
      m.label === "Software testing experience"
        ? {
            ...m,
            value: tenure.totalMonths >= 72 ? "6+" : String(Math.floor(tenure.totalMonths / 12)),
          }
        : m
    );
  const spotlightProjects = projects.slice(0, 3);

  return (
    <section className="border-t border-charcoal/10 bg-ivory px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <MotionFadeUp className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Credentials at a glance
            </h2>
            <p className="mt-2 max-w-xl text-muted">
              Résumé-verified indicators and three representative repositories. Additional detail is provided
              on Experience, Work, and Expertise.
            </p>
          </div>
          <a
            href={profile.resumePath}
            download
            className={cn(buttonVariants({ variant: "outline" }), "border-charcoal/20")}
          >
            Download résumé
          </a>
        </MotionFadeUp>
        <MotionStagger as="ul" className="mt-10 grid gap-4 sm:grid-cols-3" stagger={0.08}>
          {metricHighlights.map((m, i) => (
            <MotionStaggerItem as="li" key={m.label}>
              <Panel3D
                innerClassName="border-charcoal/10 bg-white p-6"
                tilt={5}
                depth="sm"
                reveal={false}
                revealDelay={i * 0.05}
              >
                <p className="font-heading text-4xl font-semibold text-violet">{m.value}</p>
                <p className="mt-2 text-sm font-medium text-charcoal">{m.label}</p>
              </Panel3D>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
        <MotionFadeUp className="mt-14 flex items-end justify-between gap-4" delay={0.08}>
          <h3 className="font-heading text-xl font-semibold sm:text-2xl">Featured open-source work</h3>
          <Link href="/work" className="text-sm font-medium text-violet hover:underline">
            Complete work gallery
          </Link>
        </MotionFadeUp>
        <MotionStagger as="ul" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
          {spotlightProjects.map((p) => (
            <MotionStaggerItem as="li" key={p.slug}>
              <ProjectCard project={p} />
            </MotionStaggerItem>
          ))}
        </MotionStagger>
        <MotionFadeUp delay={0.12}>
          <Link
            href="/work"
            className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-violet hover:underline"
          >
            View all {projects.length} case studies <ArrowUpRight className="size-4" />
          </Link>
        </MotionFadeUp>
      </div>
    </section>
  );
}