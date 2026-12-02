import type { ReactNode } from "react";
import { AnimatedBackdrop } from "@/components/graphics/animated-backdrop";

type PageShell3DProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  width?: "narrow" | "wide";
};

export function PageShell3D({
  eyebrow,
  title,
  description,
  children,
  width = "wide",
}: PageShell3DProps) {
  const max = width === "narrow" ? "max-w-3xl" : "max-w-6xl";
  return (
    <div className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <AnimatedBackdrop />
      <div className={`relative mx-auto ${max}`}>
        {eyebrow ? (
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-violet">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
        ) : null}
        <div className="mt-10">{children}</div>
      </div>
    </div>
  );
}