import { expertise } from "@/content/expertise";
import { toolCategories } from "@/content/tools";
import { certifications } from "@/content/certifications";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Expertise",
  description: "Marketing expertise derived from Siddharth Shah's resume — strategy, content, events, and tools.",
  path: "/expertise",
});

export default function ExpertisePage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">Expertise</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Capabilities grounded in agency work, entrepreneurship, freelance delivery, and campus
          production — no filler categories.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {expertise.map((card) => (
            <article
              key={card.id}
              className="flex flex-col rounded-2xl border border-charcoal/10 bg-white p-8"
            >
              <h2 className="font-heading text-2xl font-semibold">{card.title}</h2>
              <p className="mt-3 text-muted">{card.description}</p>
              <ul className="mt-4 list-inside list-disc text-sm text-charcoal/85">
                {card.capabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-medium text-violet">{card.value}</p>
              {card.tools.length > 0 && (
                <p className="mt-2 text-xs text-muted">Tools: {card.tools.join(", ")}</p>
              )}
            </article>
          ))}
        </div>
        <section className="mt-20">
          <h2 className="font-heading text-2xl font-semibold">Tools & technology</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {toolCategories.map((cat) => (
              <div key={cat.category} className="rounded-xl border border-charcoal/10 p-5">
                <p className="text-sm font-medium">{cat.category}</p>
                <p className="mt-2 text-sm text-muted">{cat.tools.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-semibold">Certifications</h2>
          <ul className="mt-6 space-y-4">
            {certifications.map((cert) => (
              <li key={cert.name} className="rounded-xl border border-charcoal/10 p-5">
                <p className="font-medium">{cert.name}</p>
                <p className="text-sm text-violet">{cert.authority}</p>
                <p className="mt-2 text-sm text-muted">{cert.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}