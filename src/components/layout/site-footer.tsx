import Link from "next/link";
import { profile } from "@/content/profile";

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="mt-auto border-t border-ivory/10 bg-dark text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-heading text-2xl font-semibold tracking-tight">{profile.fullName}</p>
          <p className="mt-2 max-w-sm text-sm text-ivory/70">{profile.designation}</p>
          <p className="mt-2 text-sm text-ivory/55">{profile.location}</p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <Link href="/contact" className="text-lime hover:underline">
            Contact
          </Link>
          <a
            href={profile.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory/80 hover:text-ivory"
          >
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-ivory/80 hover:text-ivory">
            GitHub
          </a>
          <a href={`mailto:${profile.email}`} className="text-ivory/80 hover:text-ivory">
            {profile.email}
          </a>
        </div>
      </div>
      <div className="border-t border-ivory/10 px-4 py-4 text-center text-xs text-ivory/45">
        © {year} {profile.fullName}. Professional portfolio aligned to verified résumé.
      </div>
    </footer>
  );
}