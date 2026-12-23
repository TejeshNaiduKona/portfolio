"use client";

import { useState } from "react";
import { ArrowRight, LayoutGrid, List } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { RevealBlock } from "@/components/motion/RevealBlock";

interface ProjectsFeedProps {
  projects: readonly Project[];
}

const INITIAL_VISIBLE_COUNT = 3;

/**
 * Interactive projects header (View all + Grid/List toggle) and list/grid feed.
 */
export function ProjectsFeed({ projects }: ProjectsFeedProps) {
  const [layout, setLayout] = useState<"list" | "grid">("list");
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? projects
    : projects.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMore = projects.length > INITIAL_VISIBLE_COUNT;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-dashed border-neutral-200 pb-3 dark:border-neutral-800">
        <h2
          id="projects-heading"
          className="font-serif-display text-2xl font-normal not-italic tracking-tight text-neutral-950 dark:text-neutral-50 sm:text-[28px]"
        >
          Projects
        </h2>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Project layout"
            className="inline-flex items-center rounded-md border border-black/10 p-0.5 dark:border-white/10"
          >
            <button
              type="button"
              onClick={() => setLayout("list")}
              aria-label="List layout"
              aria-pressed={layout === "list"}
              className={`rounded p-1 transition-colors ${
                layout === "list"
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950"
                  : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
              }`}
            >
              <List className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setLayout("grid")}
              aria-label="Grid layout"
              aria-pressed={layout === "grid"}
              className={`rounded p-1 transition-colors ${
                layout === "grid"
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950"
                  : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
              }`}
            >
              <LayoutGrid className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          {hasMore && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <span>{showAll ? "Show fewer" : "View all"}</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {layout === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <RevealBlock key={project.slug} delay={index * 0.05}>
              <ProjectCard project={project} layout="grid" />
            </RevealBlock>
          ))}
        </div>
      ) : (
        <div>
          {visibleProjects.map((project, index) => (
            <RevealBlock key={project.slug} delay={index * 0.05}>
              <ProjectCard project={project} layout="list" />
            </RevealBlock>
          ))}
        </div>
      )}
    </div>
  );
}
