import { ExternalLink, GitFork, Star } from "lucide-react";
import { getRepoReadme } from "@/lib/readme";
import type { GithubRepoMeta } from "@/types";

export function GithubRepoCard({ repo }: { repo: GithubRepoMeta }) {
  const readme = getRepoReadme(repo.fullName);
  const blurb =
    readme?.tagline ||
    readme?.summary?.[0] ||
    repo.description ||
    "Open repository on GitHub for implementation details.";

  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-2xl border border-charcoal/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet/40 hover:shadow-md"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-heading text-base font-semibold text-charcoal group-hover:text-violet">
          {repo.name}
        </span>
        <ExternalLink className="size-4 shrink-0 text-muted" />
      </div>
      <p className="mt-2 flex-1 text-sm text-muted line-clamp-3">{blurb}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted">
        {repo.language ? (
          <span className="rounded-full bg-violet/10 px-2 py-0.5 text-violet">{repo.language}</span>
        ) : null}
        <span className="inline-flex items-center gap-1">
          <Star className="size-3.5" /> {repo.stars}
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork className="size-3.5" /> {repo.forks}
        </span>
      </div>
    </a>
  );
}