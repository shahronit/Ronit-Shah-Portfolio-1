"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Panel3D } from "@/components/3d/panel-3d";
import { MotionStagger, MotionStaggerItem } from "@/components/animations/motion-primitives";

export type Chapter = {
  step: string;
  title: string;
  summary: string;
  href: string;
  accent: string;
};

export function PortfolioChapterGrid({ chapters }: { chapters: readonly Chapter[] }) {
  return (
    <MotionStagger as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
      {chapters.map((ch) => (
        <MotionStaggerItem as="li" key={ch.step}>
          <Link href={ch.href} className="block h-full focus-visible:outline-none">
            <Panel3D
              depth="lg"
              tilt={11}
              className="h-full"
              reveal={false}
              innerClassName="flex h-full min-h-[172px] flex-col overflow-hidden border-ivory/10 bg-charcoal/45 p-0"
            >
              <div className={`h-2 w-full bg-gradient-to-r ${ch.accent}`} aria-hidden />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-lime/90">{ch.step}</p>
                <h3 className="mt-2 font-heading text-lg font-semibold text-ivory">{ch.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ivory/65">{ch.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-violet-300">
                  Explore <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Panel3D>
          </Link>
        </MotionStaggerItem>
      ))}
    </MotionStagger>
  );
}