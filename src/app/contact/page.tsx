import { profile } from "@/content/profile";
import { buildMetadata } from "@/lib/seo";
import { PageShell3D } from "@/components/layout/page-shell-3d";
import { Panel3D } from "@/components/3d/panel-3d";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Ronit N. Shah regarding Salesforce QA roles, consulting, and test automation engagements.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageShell3D
      eyebrow="Contact"
      title="Begin with a direct conversation"
      description="Consulting, lead QA, and test automation engagements. Based in Ahmedabad; available for remote collaboration."
      width="narrow"
    >
      <Panel3D innerClassName="border-charcoal/10 bg-white p-8 md:p-10" tilt={4} depth="md">
        <h2 className="font-serif text-lg text-charcoal">Contact information</h2>
        <dl className="mt-6 space-y-5 text-sm">
          <div>
            <dt className="font-medium text-charcoal">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${profile.email}`} className="text-violet hover:underline">
                {profile.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-medium text-charcoal">Telephone</dt>
            <dd className="mt-1">
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="text-muted">
                {profile.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-medium text-charcoal">Location</dt>
            <dd className="mt-1 text-muted">{profile.location}</dd>
          </div>
          <div>
            <dt className="font-medium text-charcoal">LinkedIn</dt>
            <dd className="mt-1">
              <a
                href={profile.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet hover:underline"
              >
                linkedin.com/in/ronitshah20
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-medium text-charcoal">GitHub</dt>
            <dd className="mt-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet hover:underline"
              >
                github.com/shahronit
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-medium text-charcoal">Résumé</dt>
            <dd className="mt-1">
              <Link href={profile.resumePath} className="text-violet hover:underline">
                Download PDF
              </Link>
            </dd>
          </div>
        </dl>
      </Panel3D>
    </PageShell3D>
  );
}