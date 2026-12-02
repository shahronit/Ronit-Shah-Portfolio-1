import { profile } from "@/content/profile";
import { ContactForm } from "@/components/contact/contact-form";
import { buildMetadata } from "@/lib/seo";
import { PageShell3D } from "@/components/layout/page-shell-3d";
import { Panel3D } from "@/components/3d/panel-3d";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Connect with Ronit N. Shah for Salesforce QA roles, consulting, and test automation engagements.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <PageShell3D
      eyebrow="Contact"
      title="Traceable quality starts with a conversation"
      description="Consulting, lead QA, and automation engagements—Ahmedabad and remote-friendly."
      width="wide"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <Panel3D innerClassName="border-charcoal/10 bg-white p-8" tilt={4}>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="font-medium text-charcoal">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="text-violet hover:underline">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-charcoal">Phone</dt>
              <dd>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="text-muted">
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-charcoal">Location</dt>
              <dd className="text-muted">{profile.location}</dd>
            </div>
            <div>
              <dt className="font-medium text-charcoal">LinkedIn</dt>
              <dd>
                <a
                  href={profile.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet hover:underline"
                >
                  Profile
                </a>
              </dd>
            </div>
          </dl>
        </Panel3D>
        <Panel3D innerClassName="border-charcoal/10 bg-white p-8" tilt={5} depth="md">
          <ContactForm />
        </Panel3D>
      </div>
    </PageShell3D>
  );
}