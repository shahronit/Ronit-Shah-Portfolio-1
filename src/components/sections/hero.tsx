import Link from "next/link";
import { ArrowUpRight, Download, ExternalLink } from "lucide-react";
import { profile } from "@/content/profile";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div className="reveal">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet">
            {profile.designation}
          </p>
          <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-charcoal sm:text-5xl lg:text-6xl xl:text-7xl">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.valueProposition}</p>
          <p className="mt-2 text-sm text-muted">{profile.location}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/work"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-violet text-white hover:bg-violet/90"
              )}
            >
              View my work <ArrowUpRight className="ml-1 size-4" />
            </Link>
            <a
              href={profile.resumePath}
              download
              className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-charcoal/20")}
            >
              <Download className="size-4" /> Download resume
            </a>
            <a
              href={profile.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg", variant: "ghost" }))}
            >
              <ExternalLink className="size-4" /> LinkedIn
            </a>
          </div>
        </div>
        <div className="reveal-delay relative aspect-[4/5] max-h-[420px] w-full overflow-hidden rounded-2xl border border-charcoal/10 bg-gradient-to-br from-violet/15 via-ivory to-lime/30 p-8 lg:max-h-none">
          <div className="flex h-full flex-col justify-between">
            <p className="font-heading text-5xl font-bold text-charcoal/90 sm:text-6xl">
              Salesforce
            </p>
            <div>
              <p className="text-sm text-muted">QA · Automation · Leadership</p>
              <p className="mt-2 font-heading text-2xl text-violet">7× certified</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}