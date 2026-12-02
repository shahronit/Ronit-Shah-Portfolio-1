import { expertise } from "@/content/expertise";
import { toolCategories } from "@/content/tools";
import { certifications } from "@/content/certifications";
import { buildMetadata } from "@/lib/seo";
import { PageShell3D } from "@/components/layout/page-shell-3d";
import { Panel3D } from "@/components/3d/panel-3d";
import { ImpactMetricsSection } from "@/components/sections/impact-metrics";

export const metadata = buildMetadata({
  title: "Expertise",
  description:
    "Salesforce quality assurance expertise: platform testing, automation, integrations, and leadership.",
  path: "/expertise",
});

export default function ExpertisePage() {
  return (
    <>
      <PageShell3D
        eyebrow="Expertise"
        title="Skills, tools, and credentials"
        description="Salesforce clouds, STLC discipline, API validation, automation, and résumé-verified certifications."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {expertise.map((card) => (
            <Panel3D key={card.id} innerClassName="h-full border-charcoal/10 bg-white p-8" tilt={6}>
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
            </Panel3D>
          ))}
        </div>
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-semibold">Tools & technology</h2>
          <ToolCategoryGrid />
        </section>
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-semibold">Certifications</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {certifications.map((cert) => (
              <li key={cert.name}>
                <Panel3D innerClassName="border-charcoal/10 bg-white p-5" tilt={4} depth="sm">
                  <p className="font-medium">{cert.name}</p>
                  <p className="text-sm text-violet">{cert.authority}</p>
                  <p className="mt-2 text-sm text-muted">{cert.description}</p>
                </Panel3D>
              </li>
            ))}
          </ul>
        </section>
      </PageShell3D>
      <ImpactMetricsSection />
    </>
  );
}

function ToolCategoryGrid() {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {toolCategories.map((cat) => (
        <Panel3D key={cat.category} innerClassName="border-charcoal/10 bg-white p-5" tilt={3} depth="sm">
          <p className="text-sm font-medium">{cat.category}</p>
          <p className="mt-2 text-sm text-muted">{cat.tools.join(" · ")}</p>
        </Panel3D>
      ))}
    </div>
  );
}