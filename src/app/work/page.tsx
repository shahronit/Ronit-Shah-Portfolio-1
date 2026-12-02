import { WorkGrid } from "@/components/portfolio/work-grid";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Selected Work",
  description:
    "Open-source Salesforce QA tools and agents built by Ronit N. Shah — QA Studio, API testing, UTAM automation, and accessibility tooling.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          Selected work
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Open-source applications and agents. Employer delivery is covered on the Experience page.
        </p>
        <div className="mt-12">
          <WorkGrid />
        </div>
      </div>
    </div>
  );
}