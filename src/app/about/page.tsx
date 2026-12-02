import Image from "next/image";
import { profile, education, awards } from "@/content/profile";
import { Panel3D } from "@/components/3d/panel-3d";
import { buildMetadata } from "@/lib/seo";
import { PageShell3D } from "@/components/layout/page-shell-3d";

export const metadata = buildMetadata({
  title: "About",
  description: profile.summaryNarrative.slice(0, 155),
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell3D
      eyebrow="About"
      title="Quality assurance for the Salesforce platform"
      description={profile.designation}
    >
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Panel3D depth="lg" tilt={8}>
          <figure className="overflow-hidden">
            <Image
              src={profile.profileImage}
              alt={`${profile.fullName}, professional headshot`}
              width={682}
              height={1024}
              className="h-auto w-full max-h-[460px] object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 420px"
            />
            <figcaption className="border-t border-charcoal/10 bg-ivory px-5 py-4">
              <p className="font-heading font-semibold">{profile.fullName}</p>
              <p className="mt-1 text-sm text-violet">Seven Salesforce certifications · ISTQB Foundation</p>
            </figcaption>
          </figure>
        </Panel3D>
        <div className="space-y-4 text-lg leading-relaxed text-charcoal/90">
          {profile.summaryNarrative.split("\n\n").map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </div>
      <section className="mt-16">
        <h2 className="font-heading text-2xl font-semibold">Education</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {education.map((entry) => (
            <li key={entry.course + entry.period}>
              <Panel3D innerClassName="border-charcoal/10 bg-white p-6" tilt={4} depth="sm">
                <p className="font-medium">{entry.course}</p>
                <p className="text-sm text-muted">{entry.institute}</p>
                <p className="mt-1 text-sm">{entry.period}</p>
              </Panel3D>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-semibold">Awards</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {awards.map((award) => (
            <li key={award.title}>
              <Panel3D innerClassName="border-charcoal/10 bg-white p-5" tilt={4} depth="sm">
                <p className="font-medium">{award.title}</p>
                <p className="text-sm text-violet">{award.organization}</p>
                <p className="mt-1 text-sm text-muted">{award.description}</p>
              </Panel3D>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-12">
        <h2 className="font-heading text-2xl font-semibold">Languages</h2>
        <p className="mt-3 text-muted">{profile.languages.join(" · ")}</p>
      </section>
    </PageShell3D>
  );
}