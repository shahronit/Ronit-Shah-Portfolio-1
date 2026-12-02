import Image from "next/image";
import { profile, education, awards } from "@/content/profile";
import { ProfileOverviewVideo } from "@/components/sections/profile-overview-video";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description: profile.summaryNarrative.slice(0, 155),
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet">About</p>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          Quality engineered for the Salesforce stack
        </h1>
        <figure className="mt-10 overflow-hidden rounded-2xl border border-charcoal/10">
          <Image
            src={profile.profileImage}
            alt={`${profile.fullName}, professional headshot`}
            width={682}
            height={1024}
            className="h-auto w-full max-h-[420px] object-cover object-top"
            sizes="(max-width: 768px) 100vw, 672px"
          />
        </figure>
        <ProfileOverviewVideo />
        <div className="mt-12 space-y-4 text-lg leading-relaxed text-charcoal/90">
          {profile.summaryNarrative.split("\n\n").map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-semibold">Education</h2>
          <ul className="mt-6 divide-y divide-charcoal/10">
            {education.map((entry) => (
              <li key={entry.course + entry.period} className="py-6">
                <p className="font-medium">{entry.course}</p>
                <p className="text-sm text-muted">{entry.institute}</p>
                <p className="mt-1 text-sm">
                  {entry.period}
                  {entry.specialization ? ` · ${entry.specialization}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="font-heading text-2xl font-semibold">Awards</h2>
          <ul className="mt-6 space-y-4">
            {awards.map((award) => (
              <li key={award.title} className="rounded-xl border border-charcoal/10 p-5">
                <p className="font-medium">{award.title}</p>
                <p className="text-sm text-violet">{award.organization}</p>
                <p className="mt-1 text-sm text-muted">{award.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="font-heading text-2xl font-semibold">Languages</h2>
          <p className="mt-3 text-muted">{profile.languages.join(" · ")}</p>
        </section>
      </div>
    </div>
  );
}