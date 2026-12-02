"use client";

import { useReducedMotion } from "framer-motion";
import {
  type MouseEvent,
  type ReactNode,
  useCallback,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

type Panel3DProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Max tilt in degrees */
  tilt?: number;
  depth?: "sm" | "md" | "lg";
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
}: Panel3DProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );

  const onMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (reduce || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * tilt).toFixed(2);
      const ry = (px * tilt).toFixed(2);
      setTransform(
        `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(12px)`
      );
    },
    [reduce, tilt]
  );

  const reset = useCallback(() => {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
  }, []);

  return (
    <div
      ref={ref}
      className={cn("group/panel relative [transform-style:preserve-3d]", className)}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <div
        className={cn(
          "rounded-2xl border border-charcoal/10 bg-white transition-[transform,box-shadow] duration-300 ease-out will-change-transform group-hover/panel:shadow-[0_24px_64px_-24px_rgba(112,71,235,0.35)]",
          depthShadow[depth],
          innerClassName
        )}
        style={{ transform }}
      >
        {children}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 -bottom-3 h-8 rounded-[100%] bg-charcoal/20 blur-2xl opacity-0 transition-opacity duration-200 group-hover/panel:opacity-100"
      />
    </div>
  );
}