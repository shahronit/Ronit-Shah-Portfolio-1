import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { githubProfile, githubRepos } from "@/content/github";
import { GithubRepoCard } from "@/components/github/github-repo-card";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

export function GithubShowcaseSection() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              GitHub profile
            </h2>
            <p className="mt-2 max-w-xl text-muted">
              Public repositories from{" "}
              <Link href={githubProfile.url} className="text-violet hover:underline">
                @{githubProfile.username}
              </Link>
              , cross-linked from portfolio case studies.
            </p>
          </div>
          <Link
            href={githubProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-violet hover:underline"
          >
            View profile <ArrowUpRight className="size-4" />
          </Link>
        </ScrollReveal>
        <div className="mt-10 flex items-center gap-4 rounded-2xl border border-charcoal/10 bg-lime/15 p-5">
          <Image
            src={githubProfile.avatarUrl}
            alt=""
            width={48}
            height={48}
            className="rounded-full"
          />
          <div>
            <p className="font-medium">{githubProfile.username}</p>
            <p className="text-sm text-muted">
              {githubRepos.length} public repositories · Salesforce QA agents and studio tooling
            </p>
          </div>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {githubRepos.map((repo, i) => (
            <ScrollReveal key={repo.fullName} delay={i * 0.05}>
              <GithubRepoCard repo={repo} />
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}