import Link from "next/link";
import { profile } from "@/content/profile";
export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="mt-auto border-t border-charcoal/10 bg-dark text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div>
          <p className="font-heading text-2xl font-semibold tracking-tight">
            {profile.fullName}
          </p>
          <p className="mt-2 max-w-sm text-sm text-ivory/70">{profile.designation}</p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <a
            href={profile.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lime hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory/80 hover:text-ivory"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-ivory/80 hover:text-ivory"
          >
            {profile.email}
          </a>
          <Link href="/contact" className="text-ivory/80 hover:text-ivory">
            Start a project
          </Link>
        </div>
      </div>
      <div className="border-t border-ivory/10 px-4 py-4 text-center text-xs text-ivory/50">
        © {year} {profile.fullName}. Built from verified resume data.
      </div>
    </footer>
  );
}