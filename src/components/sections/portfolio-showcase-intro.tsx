"use client";

import { profile } from "@/content/profile";
import { MotionFadeUp } from "@/components/animations/motion-primitives";

export function PortfolioShowcaseIntro() {
  return (
    <MotionFadeUp className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-lime">3D portfolio</p>
      <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
        Six depth layers—pick a chapter below
      </h2>
      <p className="mt-4 text-base leading-relaxed text-ivory/78">
        {profile.headline} Use the header to jump anywhere; these panels are the story arc from intro to
        contact.
      </p>
    </MotionFadeUp>
  );
}