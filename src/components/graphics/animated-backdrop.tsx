"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AnimatedBackdrop() {
  const reduce = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "url(/images/graphics/hero-grid.svg)",
          backgroundSize: "cover",
        }}
      />
      {!reduce && (
        <>
          <motion.div
            className="absolute -left-20 top-24 h-64 w-64 rounded-full bg-violet/20 blur-3xl"
            animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-lime/25 blur-3xl"
            animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}
    </div>
  );
}