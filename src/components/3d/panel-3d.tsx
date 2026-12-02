"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  type MouseEvent,
  type ReactNode,
  useCallback,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { easeOut } from "@/components/animations/motion-primitives";

type Panel3DProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  tilt?: number;
  depth?: "sm" | "md" | "lg";
  /** Scroll entrance delay (seconds) */
  revealDelay?: number;
  /** Disable scroll entrance */
  reveal?: boolean;
  /** When false, skip 3D tilt (better for nested links / hit targets) */
  enableTilt?: boolean;
};

const depthShadow = {
  sm: "shadow-[0_12px_40px_-12px_rgba(23,23,23,0.35)]",
  md: "shadow-[0_20px_60px_-16px_rgba(112,71,235,0.35)]",
  lg: "shadow-[0_28px_80px_-20px_rgba(23,23,23,0.45)]",
} as const;

export function Panel3D({
  children,
  className,
  innerClassName,
  tilt = 10,
  depth = "md",
  revealDelay = 0,
  reveal = true,
  enableTilt = true,
}: Panel3DProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );

  const onMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (reduce || !enableTilt || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * tilt).toFixed(2);
      const ry = (px * tilt).toFixed(2);
      setTransform(
        `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(12px)`
      );
    },
    [reduce, enableTilt, tilt]
  );

  const reset = useCallback(() => {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
  }, []);

  const surface = (
    <>
      <div
        className={cn(
          "rounded-2xl border border-charcoal/10 bg-white transition-[transform,box-shadow] duration-300 ease-out group-hover/panel:shadow-[0_24px_64px_-24px_rgba(112,71,235,0.35)]",
          enableTilt && tilt > 0 && "will-change-transform",
          depthShadow[depth],
          innerClassName
        )}
        style={enableTilt && tilt > 0 ? { transform } : undefined}
      >
        {children}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 -bottom-3 h-8 rounded-[100%] bg-charcoal/20 blur-2xl opacity-0 transition-opacity duration-300 group-hover/panel:opacity-100"
      />
    </>
  );

  if (reduce || !reveal) {
    return (
      <div
        ref={ref}
        className={cn("group/panel relative [transform-style:preserve-3d]", className)}
        onMouseMove={onMove}
        onMouseLeave={reset}
      >
        {surface}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={cn("group/panel relative [transform-style:preserve-3d]", className)}
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px 0px -30px 0px" }}
      transition={{ duration: 0.52, delay: revealDelay, ease: easeOut }}
    >
      {surface}
    </motion.div>
  );
}