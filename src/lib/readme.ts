import { repoReadmes, type RepoReadmeEntry } from "@/content/repo-readmes";

export function getRepoReadme(fullName: string): RepoReadmeEntry | undefined {
  return repoReadmes[fullName];
}

export function getReadmesForProject(
  primary?: string,
  related?: string[]
): RepoReadmeEntry[] {
  const names = [primary, ...(related ?? [])].filter(Boolean) as string[];
  return names
    .map((fullName) => getRepoReadme(fullName))
    .filter((entry): entry is RepoReadmeEntry => Boolean(entry && !entry.missing));
}