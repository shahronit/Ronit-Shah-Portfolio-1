import { profile } from "@/content/profile";
import { ContactForm } from "@/components/contact/contact-form";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Connect with Ronit N. Shah for Salesforce QA roles, consulting, and test automation engagements.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Need Salesforce quality you can trace from req to prod?
          </h1>
          <p className="mt-4 text-lg text-muted">Let&apos;s connect.</p>
          <dl className="mt-10 space-y-4 text-sm">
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
        </div>
        <div className="rounded-2xl border border-charcoal/10 bg-white p-8 shadow-sm">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}