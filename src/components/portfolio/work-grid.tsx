"use client";

import { useMemo, useState } from "react";
import { projects, projectCategories } from "@/content/projects";
import { ProjectCard } from "@/components/portfolio/project-card";
import { cn } from "@/lib/utils";

export function WorkGrid({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [category, setCategory] = useState<string>("All");
  const list = useMemo(() => {
    let items = featuredOnly ? projects.filter((p) => p.featured) : projects;
    if (category !== "All") {
      items = items.filter((p) => p.category === category);
    }
    return items;
  }, [category, featuredOnly]);

  return (
    <div>
      {!featuredOnly && (
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          <FilterChip
            active={category === "All"}
            onClick={() => setCategory("All")}
            label="All"
          />
          {projectCategories.map((cat) => (
            <FilterChip
              key={cat}
              active={category === cat}
              onClick={() => setCategory(cat)}
              label={cat}
            />
          ))}
        </div>
      )}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet",
        active
          ? "bg-charcoal text-ivory"
          : "border border-charcoal/15 text-muted hover:border-violet hover:text-charcoal"
      )}
    >
      {label}
    </button>
  );
}