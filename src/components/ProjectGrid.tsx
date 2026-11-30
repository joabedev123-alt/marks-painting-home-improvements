"use client";

import { useState } from "react";
// Type-only import: unpublished project data must not reach the browser bundle.
import type { Project } from "@/data/projects";
import { ProjectCard } from "./blocks";

/** Filters appear only when there is enough work to justify them. */
const FILTER_MIN_PROJECTS = 6;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("all");
  const categories = [...new Map(projects.map((p) => [p.service, p.categoryLabel]))];
  const showFilters = projects.length >= FILTER_MIN_PROJECTS && categories.length > 1;
  const shown = filter === "all" ? projects : projects.filter((p) => p.service === filter);

  return (
    <>
      {showFilters && (
        <div className="filters" role="group" aria-label="Filter projects by category">
          {[["all", "All"], ...categories].map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" role="status">
        Showing {shown.length} projects
      </p>
      <div className="grid grid-2">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} headingLevel="h2" />
        ))}
      </div>
    </>
  );
}
