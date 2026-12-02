"use client";

import { MotionFadeUp } from "@/components/animations/motion-primitives";

export function PageShellIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <MotionFadeUp>
      {eyebrow ? (
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-violet">{eyebrow}</p>
      ) : null}
      <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
      ) : null}
    </MotionFadeUp>
  );
}