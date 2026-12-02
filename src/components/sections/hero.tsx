import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download, ExternalLink } from "lucide-react";
import { profile } from "@/content/profile";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatedBackdrop } from "@/components/graphics/animated-backdrop";
import { Panel3D } from "@/components/3d/panel-3d";

export function HeroSection() {
  return (
    <section className="scene-3d relative overflow-hidden px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8">
      <AnimatedBackdrop />
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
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
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg", variant: "ghost" }))}
            >
              <ExternalLink className="size-4" /> GitHub
            </a>
          </div>
        </div>
        <div className="reveal-delay relative mx-auto w-full max-w-md lg:max-w-none">
          <Panel3D tilt={12} depth="lg" className="w-full">
            <div className="relative aspect-[3/4] max-h-[520px] w-full overflow-hidden">
              <Image
                src={profile.profileImage}
                alt={`${profile.fullName}, professional headshot`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent p-6 pt-16">
                <p className="font-heading text-lg font-semibold text-ivory">{profile.fullName}</p>
                <p className="mt-1 text-sm text-lime">7× Salesforce certified · ISTQB</p>
              </div>
            </div>
          </Panel3D>
        </div>
      </div>
    </section>
  );
}