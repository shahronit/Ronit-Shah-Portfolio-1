"use client";

import { impactMetrics } from "@/content/profile";
import { calculateQaTenure } from "@/lib/experience";
import { Panel3D } from "@/components/3d/panel-3d";
import {
  MotionFadeUp,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/animations/motion-primitives";

export function ImpactMetricsSection() {
  const tenure = calculateQaTenure();
  const metrics = impactMetrics.map((m) =>
    m.label === "Software testing experience"
      ? {
          ...m,
          value: tenure.totalMonths >= 72 ? "6+" : String(Math.floor(tenure.totalMonths / 12)),
          detail: `${tenure.label} (overlap-adjusted, Dec 2026)`,
        }
      : m
  );

  return (
    <section className="scene-3d bg-dark px-4 py-16 text-ivory sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <MotionFadeUp>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Proof, not guesswork
          </h2>
          <p className="mt-3 max-w-2xl text-ivory/70">
            Metrics trace directly to the resume—no invented test counts, defect rates, or client logos.
          </p>
        </MotionFadeUp>
        <MotionStagger as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {metrics.map((metric) => (
            <MotionStaggerItem as="li" key={metric.label}>
              <Panel3D tilt={6} depth="md" reveal={false} innerClassName="border-ivory/10 bg-ivory/5 p-6 text-ivory">
                <p className="font-heading text-4xl font-semibold text-lime">{metric.value}</p>
                <p className="mt-2 font-medium">{metric.label}</p>
                {metric.detail ? (
                  <p className="mt-1 text-sm text-ivory/60">{metric.detail}</p>
                ) : null}
              </Panel3D>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
}