import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlurFade } from "@/components/motion/BlurFade";
import {
  TechIcon,
  getProjectTechIconKey,
} from "@/components/ui/TechIcon";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Kona Tejesh Naidu`,
    description: project.tagline,
    openGraph: {
      title: `${project.title} — Kona Tejesh Naidu`,
      description: project.summary,
      ...(project.coverImage
        ? {
            images: [
              {
                url: project.coverImage,
                width: 1600,
                height: 1000,
                alt: project.coverAlt,
              },
            ],
          }
        : {}),
    },
  };
}

function isVideoAsset(src: string): boolean {
  return src.endsWith(".mp4") || src.endsWith(".webm");
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 dark:bg-[#0A0A0A] dark:text-neutral-100">
      <Navbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-12 pt-28 sm:px-6">
        <BlurFade delay={0.05}>
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/projects"
              scroll={true}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Projects</span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              scroll={true}
              className="group inline-flex min-w-0 items-center gap-1.5 text-[13.5px] font-medium text-neutral-950 transition-colors hover:text-neutral-600 dark:text-neutral-50 dark:hover:text-neutral-300 sm:text-[15px]"
            >
              <span className="truncate">Next &middot; {nextProject.title}</span>
              <ArrowRight
                className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <header className="mt-6">
            <p className="font-mono text-xs text-neutral-500 tabular-nums dark:text-neutral-400">
              {project.role} &middot; {project.year}
            </p>

            <h1 className="mt-3 font-serif-display text-4xl font-normal not-italic tracking-tight text-neutral-950 dark:text-neutral-50 sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-[17px]">
              {project.tagline}
            </p>
          </header>
        </BlurFade>

        <BlurFade delay={0.16}>
          <figure className="mt-10">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-neutral-200/80 bg-neutral-100 dark:border-white/[0.08] dark:bg-neutral-900">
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
                  className="h-full w-full object-cover"
                />
              ) : project.coverImage ? (
                <Image
                  src={project.coverImage}
                  alt={project.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200/70 p-6 sm:p-8 dark:from-neutral-900 dark:via-[#111111] dark:to-neutral-950">
                  <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    {project.categoryLabel}
                  </span>
                  <span className="font-serif-display text-3xl font-normal not-italic tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-4xl">
                    {project.title}
                  </span>
                </div>
              )}
            </div>
            {project.coverCaption && (
              <figcaption className="mt-2.5 text-xs text-neutral-500 dark:text-neutral-400">
                {project.coverCaption}
              </figcaption>
            )}
          </figure>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200 dark:border-white/15 dark:bg-white/[0.06] dark:text-neutral-100 dark:hover:bg-white/[0.12]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    project.liveUrl
                      ? "inline-flex items-center gap-1.5 rounded-md border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-white/10 dark:text-neutral-300 dark:hover:bg-white/[0.06]"
                      : "inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200 dark:border-white/15 dark:bg-white/[0.06] dark:text-neutral-100 dark:hover:bg-white/[0.12]"
                  }
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </BlurFade>

        <div className="mt-14 space-y-14">
          {project.sections.map((section) => (
            <BlurFade key={section.heading} inView delay={0.08}>
              <section>
                <h2 className="text-xl font-medium tracking-tight text-neutral-950 dark:text-neutral-50 sm:text-2xl">
                  {section.heading}
                </h2>
                <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {section.body}
                </p>

                {section.media && (
                  <figure className="mt-6">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-neutral-200/80 bg-neutral-100 dark:border-white/[0.08] dark:bg-neutral-900">
                      {isVideoAsset(section.media) ? (
                        <video
                          src={section.media}
                          aria-label={section.caption ?? section.heading}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Image
                          src={section.media}
                          alt={section.caption ?? section.heading}
                          fill
                          sizes="(max-width: 768px) 100vw, 720px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    {section.caption && (
                      <figcaption className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                        {section.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </section>
            </BlurFade>
          ))}
        </div>

        <div className="mt-14 border-t border-dashed border-neutral-200 pt-6 dark:border-neutral-800">
          <p className="font-mono text-xs uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Stack
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
            {project.stack.map((tech) => {
              const iconKey = getProjectTechIconKey(tech);
              return (
                <span
                  key={tech}
                  className="group inline-flex items-center gap-1.5 rounded-md border border-neutral-200/90 bg-neutral-100/60 px-2.5 py-1 text-[13px] font-medium text-neutral-700 transition-all duration-200 hover:-translate-y-[1px] hover:border-neutral-300 hover:bg-white hover:text-neutral-950 dark:border-neutral-800/90 dark:bg-neutral-900/60 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/90 dark:hover:text-neutral-50 sm:gap-2 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-[14px]"
                >
                  {iconKey && (
                    <TechIcon
                      iconKey={iconKey}
                      className="text-neutral-500 dark:text-neutral-500"
                    />
                  )}
                  <span>{tech}</span>
                </span>
              );
            })}
          </div>
        </div>

        <nav
          aria-label="Project navigation"
          className="mt-16 flex items-center justify-between gap-4 border-t border-neutral-200/80 py-8 dark:border-neutral-800/80"
        >
          <Link
            href="/projects"
            scroll={true}
            className="text-[15px] font-medium text-neutral-950 transition-colors hover:text-neutral-600 dark:text-neutral-50 dark:hover:text-neutral-300"
          >
            All projects
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            scroll={true}
            className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-neutral-950 transition-colors hover:text-neutral-600 dark:text-neutral-50 dark:hover:text-neutral-300"
          >
            <span>Next &middot; {nextProject.title}</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </main>

      <Footer />
    </div>
  );
}
