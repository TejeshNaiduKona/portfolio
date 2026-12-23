import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";

interface ProjectCardProps {
  project: Project;
  layout?: "list" | "grid";
  priority?: boolean;
}

/**
 * Editorial case-study card linking to `/work/[slug]`.
 */
export function ProjectCard({
  project,
  layout = "list",
  priority = false,
}: ProjectCardProps) {
  const mediaFrame = (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-black/10 bg-neutral-100 dark:border-white/10 dark:bg-neutral-900">
      {project.cover.ready && project.cover.videoSrc ? (
        <video
          src={project.cover.videoSrc}
          poster={project.cover.src}
          aria-label={project.cover.alt}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : project.cover.ready ? (
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          priority={priority}
          sizes={
            layout === "grid"
              ? "(max-width: 640px) 100vw, 360px"
              : "(max-width: 640px) 100vw, 280px"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between p-4 font-mono text-xs text-neutral-500 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <div className="flex items-center justify-between tabular-nums">
            <span>{project.index}</span>
            <span>16:10</span>
          </div>
          <div className="space-y-0.5">
            <p className="text-sm font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
              {project.title}
            </p>
            <p className="truncate text-[11px]">{project.cover.src}</p>
          </div>
        </div>
      )}
    </div>
  );

  if (layout === "grid") {
    return (
      <article className="group flex flex-col rounded-lg border border-black/10 bg-white p-4 transition-colors hover:border-black/20 dark:border-white/10 dark:bg-neutral-950 dark:hover:border-white/20">
        <Link href={`/work/${project.slug}`} className="flex h-full flex-col gap-4">
          {mediaFrame}
          <div className="flex flex-1 flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[11px] text-neutral-500 tabular-nums">
                <span>{project.role}</span>
                <span>{project.year}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[16px] font-semibold tracking-tight text-neutral-900 transition-opacity group-hover:opacity-75 dark:text-neutral-100">
                  {project.title}
                </h3>
                <ArrowUpRight
                  className="size-4 shrink-0 text-neutral-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-900 dark:group-hover:text-neutral-100"
                  aria-hidden="true"
                />
              </div>
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.stack.slice(0, 4).map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group border-b border-black/10 py-6 first:border-t dark:border-white/10">
      <Link
        href={`/work/${project.slug}`}
        className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center sm:gap-6"
      >
        <div className="sm:col-span-5">{mediaFrame}</div>

        <div className="flex flex-col justify-between gap-3 sm:col-span-7">
          <div className="flex items-center justify-between font-mono text-[11px] text-neutral-500 tabular-nums">
            <span>
              {project.index} / {project.role}
            </span>
            <span>{project.year}</span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[16px] font-semibold tracking-tight text-neutral-900 transition-opacity group-hover:opacity-75 dark:text-neutral-100 sm:text-lg">
                {project.title}
              </h3>
              <ArrowUpRight
                className="size-4 shrink-0 text-neutral-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-900 dark:group-hover:text-neutral-100"
                aria-hidden="true"
              />
            </div>

            <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
