"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteNav } from "@/lib/site-nav";
import { cn } from "@/lib/utils";

/** Sticky quick links — primary tabs for the 3D portfolio */
export function HomeQuickNav() {
  const pathname = usePathname();
  return (
    <section
      className="sticky top-16 z-40 border-b border-charcoal/10 bg-ivory/90 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8"
      aria-label="Quick navigation"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
          Navigate the portfolio
        </p>
        <nav className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {siteNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.blurb}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-[box-shadow,transform,background-color] duration-200",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet",
                  active
                    ? "bg-charcoal text-ivory shadow-[0_8px_24px_-8px_rgba(112,71,235,0.45)]"
                    : "border border-charcoal/12 bg-white text-charcoal hover:-translate-y-px hover:border-violet/35 hover:shadow-md"
                )}
              >
                {item.short}
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}