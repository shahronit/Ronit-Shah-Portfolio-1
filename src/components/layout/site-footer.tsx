import Link from "next/link";
import { profile } from "@/content/profile";
import { siteNav } from "@/lib/site-nav";

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="mt-auto border-t border-ivory/10 bg-dark text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <p className="font-heading text-2xl font-semibold tracking-tight">{profile.fullName}</p>
          <p className="mt-2 max-w-md text-sm text-ivory/70">{profile.designation}</p>
          <p className="mt-4 text-sm text-ivory/55">{profile.location}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-lime/80">Tabs</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {siteNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ivory/80 hover:text-lime">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-lime/80">Connect</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={profile.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lime hover:underline"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-ivory/80 hover:text-ivory">
                  GitHub
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="text-ivory/80 hover:text-ivory">
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-ivory/10 px-4 py-4 text-center text-xs text-ivory/45">
        © {year} {profile.fullName}. 3D portfolio · resume-verified content.
      </div>
    </footer>
  );
}