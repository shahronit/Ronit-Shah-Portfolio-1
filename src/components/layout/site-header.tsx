"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/content/profile";
import { siteNav } from "@/lib/site-nav";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { easeOut } from "@/components/animations/motion-primitives";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory/88 shadow-[0_1px_0_rgba(112,71,235,0.06)] backdrop-blur-md"
      initial={reduce ? false : { opacity: 0, y: -12 }}
      animate={reduce ? false : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: easeOut }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-heading text-xs font-semibold tracking-[0.14em] text-charcoal transition-opacity hover:opacity-80 sm:text-sm"
        >
          {profile.brandMark}
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {siteNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm transition-all duration-200",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet",
                  active
                    ? "bg-charcoal font-medium text-ivory shadow-[0_6px_20px_-8px_rgba(112,71,235,0.5)]"
                    : "text-muted hover:-translate-y-px hover:bg-white hover:text-charcoal hover:shadow-sm"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={profile.resumePath}
            download
            className={cn(
              buttonVariants({ size: "sm" }),
              "ml-2 bg-violet text-white shadow-md transition-transform hover:scale-[1.02] hover:bg-violet/90"
            )}
          >
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={profile.resumePath}
            download
            className={cn(buttonVariants({ size: "sm" }), "bg-violet text-white")}
          >
            Resume
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-ivory">
              <SheetHeader>
                <SheetTitle className="font-heading text-left">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
                {siteNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 transition-colors",
                      pathname === item.href
                        ? "bg-charcoal font-medium text-ivory"
                        : "text-muted hover:bg-lime/25"
                    )}
                  >
                    <span className="block font-medium">{item.label}</span>
                    <span className="text-xs text-muted">{item.blurb}</span>
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}