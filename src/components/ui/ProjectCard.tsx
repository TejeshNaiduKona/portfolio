import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

/**
 * Borderless media-first 16:10 gallery card linking to external project
 * live/repo URLs and `/projects/[slug]` editorial case studies.
 */
export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const externalUrl = project.liveUrl ?? project.githubUrl;

  return (
    <article className="flex flex-col">
      <Link
        href={`/projects/${project.slug}`}
        scroll={true}
        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-neutral-200/80 bg-neutral-100 dark:border-white/[0.08] dark:bg-neutral-900"
      >
        {project.previewVideo ? (
          <video
            src={project.previewVideo}
            poster={project.coverImage}
            aria-label={project.coverAlt}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
          />
        ) : project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 360px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200/70 p-5 transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100 dark:from-neutral-900 dark:via-[#111111] dark:to-neutral-950">
            <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
              {project.categoryLabel}
            </span>
            <span className="font-serif-display text-2xl font-normal not-italic tracking-tight text-neutral-900 dark:text-neutral-100">
              {project.title}
            </span>
          </div>
        )}
      </Link>

      <div className="mt-3">
        <div className="flex items-baseline justify-between gap-4">
          {externalUrl ? (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/title inline-flex items-center gap-1 text-[16px] font-medium tracking-tight text-neutral-950 transition-opacity hover:opacity-75 dark:text-neutral-50"
            >
              <span>{project.title}</span>
              <ArrowUpRight
                className="size-3.5 text-neutral-500 transition-transform duration-200 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 dark:text-neutral-400"
                aria-hidden="true"
              />
            </a>
          ) : (
            <Link
              href={`/projects/${project.slug}`}
              scroll={true}
              className="text-[16px] font-medium tracking-tight text-neutral-950 transition-opacity hover:opacity-75 dark:text-neutral-50"
            >
              {project.title}
            </Link>
          )}

          <Link
            href={`/projects/${project.slug}`}
            scroll={true}
            className="group/case inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[13px] text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            <span>Case study</span>
            <ArrowRight
              className="size-3.5 transition-transform duration-200 group-hover/case:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <p className="mt-1 line-clamp-2 text-[14px] leading-relaxed text-neutral-600 dark:text-neutral-400">
          {project.tagline}
        </p>
      </div>
    </article>
  );
}
