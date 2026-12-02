import { githubRepos } from "@/content/github";
import type { GithubRepoMeta } from "@/types";

export function getGithubRepo(fullName: string): GithubRepoMeta | undefined {
  return githubRepos.find((r) => r.fullName === fullName);
}

export function getGithubRepos(fullNames: string[]): GithubRepoMeta[] {
  return fullNames
    .map((name) => getGithubRepo(name))
    .filter((r): r is GithubRepoMeta => Boolean(r));
}