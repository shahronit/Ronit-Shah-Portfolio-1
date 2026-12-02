import { WorkGrid } from "@/components/portfolio/work-grid";
import { GithubShowcaseSection } from "@/components/sections/github-showcase";
import { buildMetadata } from "@/lib/seo";
import { PageShell3D } from "@/components/layout/page-shell-3d";

export const metadata = buildMetadata({
  title: "Selected Work",
  description:
    "Open-source Salesforce QA tools and agents built by Ronit N. Shah — QA Studio, API testing, UTAM automation, and accessibility tooling.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageShell3D
        eyebrow="Work"
        title="Open-source case studies"
        description="All public GitHub repositories as portfolio evidence. Employer delivery is documented under Experience."
      >
        <WorkGrid />
      </PageShell3D>
      <GithubShowcaseSection />
    </>
  );
}