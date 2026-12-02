"use client";

import Link from "next/link";
import { profile } from "@/content/profile";
import { Panel3D } from "@/components/3d/panel-3d";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MotionFadeUp } from "@/components/animations/motion-primitives";

export function HomeCta() {
  return (
    <section className="bg-dark px-4 py-16 text-ivory sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <MotionFadeUp>
          <Panel3D depth="lg" tilt={4} innerClassName="border-ivory/15 bg-charcoal/50 p-8 sm:p-12">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
                  Quality assurance you can trace from requirements through production
                </h2>
                <p className="mt-3 max-w-lg text-ivory/75">
                  Open to consulting, lead QA, and test automation engagements. Further detail is available
                  under Experience and Work, or via the contact page.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className={cn(buttonVariants({ size: "lg" }), "bg-lime text-charcoal hover:bg-lime/90")}
                >
                  Contact
                </Link>
                <a
                  href={profile.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                    "border-ivory/40 bg-transparent text-ivory shadow-none hover:bg-ivory/10 hover:text-ivory"
                  )}
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </Panel3D>
        </MotionFadeUp>
      </div>
    </section>
  );
}