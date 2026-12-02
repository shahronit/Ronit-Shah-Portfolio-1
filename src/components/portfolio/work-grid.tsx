"use client";

import { useMemo, useState } from "react";
import { projects, projectCategories } from "@/content/projects";
import { ProjectCard } from "@/components/portfolio/project-card";
import { cn } from "@/lib/utils";
import {
  MotionFadeUp,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/animations/motion-primitives";

export function WorkGrid({
  featuredOnly = false,
  limit,
}: {
  featuredOnly?: boolean;
  limit?: number;
}) {
  const [category, setCategory] = useState<string>("All");
  const list = useMemo(() => {
    let items = featuredOnly ? projects.filter((p) => p.featured) : projects;
    if (category !== "All") {
      items = items.filter((p) => p.category === category);
    }
    if (limit) items = items.slice(0, limit);
    return items;
  }, [category, featuredOnly, limit]);

  return (
    <div>
      {!featuredOnly && (
        <MotionFadeUp>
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
        </MotionFadeUp>
      )}
      <MotionStagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
        {list.map((project) => (
          <MotionStaggerItem as="li" key={project.slug}>
            <ProjectCard project={project} />
          </MotionStaggerItem>
        ))}
      </MotionStagger>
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
        "rounded-full px-4 py-2 text-sm transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet",
        active
          ? "scale-[1.02] bg-charcoal text-ivory shadow-md"
          : "border border-charcoal/15 text-muted hover:-translate-y-px hover:border-violet hover:text-charcoal"
      )}
    >
      {label}
    </button>
  );
}