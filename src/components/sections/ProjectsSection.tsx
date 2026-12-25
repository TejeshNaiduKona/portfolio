import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { BlurFade } from "@/components/motion/BlurFade";
import { ProjectCard } from "@/components/ui/ProjectCard";

/**
 * Borderless 2-column Projects showcase aligned inside #projects.
 */
export function ProjectsSection() {
  const featured = PROJECTS.slice(0, 4);

  return (
    <BlurFade inView delay={0.12}>
      <div
        aria-labelledby="projects-heading"
        className="mx-auto mt-16 w-full max-w-3xl px-5 sm:px-6"
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-neutral-200 pb-3 dark:border-neutral-800">
          <h2
            id="projects-heading"
            className="font-serif-display text-[28px] font-normal not-italic tracking-tight text-neutral-950 dark:text-neutral-50 sm:text-[34px]"
          >
            Projects
          </h2>

          <Link
            href="/projects"
            className="group inline-flex shrink-0 items-center gap-1 text-[13px] text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            <span>View all</span>
            <ArrowRight
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={index < 2}
            />
          ))}
        </div>
      </div>
    </BlurFade>
  );
}
