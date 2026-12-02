import Image from "next/image";
import Link from "next/link";
import { Code2 } from "lucide-react";
import { githubProfile, portfolioGithubRepo } from "@/content/github";
import { getGithubRepo, getGithubRepos } from "@/lib/github";
import { GithubRepoCard } from "@/components/github/github-repo-card";
import type { PortfolioProject } from "@/types";

export function GithubCaseStudyPanel({ project }: { project: PortfolioProject }) {
  const primary = project.githubRepo ? getGithubRepo(project.githubRepo) : null;
  const related = project.relatedGithubRepos
    ? getGithubRepos(project.relatedGithubRepos)
  : [];

  const showPortfolio =
    project.category === "AI & QA Innovation" ||
    project.slug === "mcp-playwright-lightning" ||
    project.slug === "salesforce-qa-studio";

  return (
    <section className="mt-12 rounded-2xl border border-charcoal/10 bg-gradient-to-br from-charcoal via-charcoal to-violet/80 p-8 text-ivory">
      <div className="flex flex-wrap items-center gap-4">
        <Image
          src={githubProfile.avatarUrl}
          alt=""
          width={56}
          height={56}
          className="rounded-full border-2 border-lime/60"
        />
        <div>
          <h2 className="font-heading text-2xl font-semibold">GitHub & repositories</h2>
          <p className="mt-1 text-sm text-ivory/70">
            Employer delivery is often proprietary; public repos and this portfolio site show how Ronit
            builds and documents QA work.
          </p>
        </div>
        <Link
          href={githubProfile.url}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-2 rounded-full border border-ivory/25 px-4 py-2 text-sm font-medium hover:bg-ivory/10"
        >
          <Code2 className="size-4" /> @{githubProfile.username}
        </Link>
      </div>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {primary ? (
          <li className="text-charcoal">
            <GithubRepoCard repo={primary} />
          </li>
        ) : null}
        {showPortfolio ? (
          <li>
            <a
              href={portfolioGithubRepo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full flex-col rounded-2xl border border-lime/40 bg-ivory p-5 text-charcoal transition hover:shadow-md"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-violet">This portfolio</p>
              <p className="mt-2 font-heading text-lg font-semibold">QA portfolio (Next.js)</p>
              <p className="mt-2 flex-1 text-sm text-muted">{portfolioGithubRepo.description}</p>
              <p className="mt-3 text-sm font-medium text-violet">View source on GitHub →</p>
            </a>
          </li>
        ) : null}
        {related.map((repo) => (
          <li key={repo.fullName} className="text-charcoal">
            <GithubRepoCard repo={repo} />
          </li>
        ))}
      </ul>

      {!primary && related.length === 0 && !showPortfolio && (
        <p className="mt-6 text-sm text-ivory/75">
          No public repository mapped yet for this initiative. Browse{" "}
          <Link href={githubProfile.url} className="text-lime underline">
            github.com/{githubProfile.username}
          </Link>{" "}
          for open-source and learning repos.
        </p>
      )}
    </section>
  );
}