import Link from "next/link";
import { HeroSection } from "@/components/sections/hero";
import { Portfolio3DShowcase } from "@/components/sections/portfolio-3d-showcase";
import { EmployerLogosSection } from "@/components/sections/employer-logos";
import { ImpactMetricsSection } from "@/components/sections/impact-metrics";
import { GithubShowcaseSection } from "@/components/sections/github-showcase";
import { WorkGrid } from "@/components/portfolio/work-grid";
import { expertise } from "@/content/expertise";
import { projects } from "@/content/projects";
import { buttonVariants } from "@/components/ui/button";
import { Panel3D } from "@/components/3d/panel-3d";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Portfolio3DShowcase />
      <EmployerLogosSection />
      <ImpactMetricsSection />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                Selected work
              </h2>
              <p className="mt-2 max-w-xl text-muted">
                All {projects.length} public GitHub repositories as case studies. Employer delivery is on
                Experience.
              </p>
            </div>
            <Link
              href="/work"
              className={cn(buttonVariants({ variant: "outline" }), "border-charcoal/20")}
            >
              View all projects
            </Link>
          </div>
          <div className="mt-10">
            <WorkGrid featuredOnly />
          </div>
        </div>
      </section>
      <GithubShowcaseSection />
      <section className="border-y border-charcoal/10 bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">Expertise</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {expertise.slice(0, 3).map((item) => (
              <li key={item.id}>
                <Panel3D innerClassName="p-6" tilt={5} depth="sm">
                  <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.description}</p>
                </Panel3D>
              </li>
            ))}
          </ul>
          <Link href="/expertise" className="mt-6 inline-block text-sm font-medium text-violet hover:underline">
            Explore all expertise →
          </Link>
        </div>
      </section>
    </>
  );
}