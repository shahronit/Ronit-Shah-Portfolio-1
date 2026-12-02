import { impactMetrics } from "@/content/profile";
import { calculateMarketingTenure } from "@/lib/experience";

export function ImpactMetricsSection() {
  const tenure = calculateMarketingTenure();
  const metrics = impactMetrics.map((m) =>
    m.label === "Client-facing marketing"
      ? { ...m, value: String(tenure.totalMonths), detail: tenure.label }
      : m
  );

  return (
    <section className="bg-dark px-4 py-16 text-ivory sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Proof, not guesswork
        </h2>
        <p className="mt-3 max-w-2xl text-ivory/70">
          Every number below maps to the resume — no invented ROAS, budgets, or client logos.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((metric) => (
            <li
              key={metric.label}
              className="rounded-2xl border border-ivory/10 bg-ivory/5 p-6 transition-transform hover:-translate-y-0.5"
            >
              <p className="font-heading text-4xl font-semibold text-lime">{metric.value}</p>
              <p className="mt-2 font-medium">{metric.label}</p>
              {metric.detail ? (
                <p className="mt-1 text-sm text-ivory/60">{metric.detail}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}