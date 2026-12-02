import type { ReactNode } from "react";
import { AnimatedBackdrop } from "@/components/graphics/animated-backdrop";
import { PageShellIntro } from "@/components/layout/page-shell-intro";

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
        <PageShellIntro eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-10">{children}</div>
      </div>
    </div>
  );
}