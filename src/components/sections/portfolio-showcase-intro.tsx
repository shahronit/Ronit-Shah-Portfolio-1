"use client";

import { profile } from "@/content/profile";
import { MotionFadeUp } from "@/components/animations/motion-primitives";

export function PortfolioShowcaseIntro() {
  return (
    <MotionFadeUp className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-lime">Portfolio structure</p>
      <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
        Six sections—select a chapter to explore
      </h2>
      <p className="mt-4 text-base leading-relaxed text-ivory/78">
        {profile.headline} Use the site navigation for direct access, or follow the chapters below from
        background through contact.
      </p>
    </MotionFadeUp>
  );
}