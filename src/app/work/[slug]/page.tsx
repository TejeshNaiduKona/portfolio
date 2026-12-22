import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { MaskText } from "@/components/motion/MaskText";
import { RevealBlock } from "@/components/motion/RevealBlock";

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
      ...(project.cover.ready
        ? {
            images: [
              {
                url: project.cover.src,
                width: project.cover.width,
                height: project.cover.height,
                alt: project.cover.alt,
              },
            ],
          }
        : {}),
    },
  };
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

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-12 pt-24">
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </div>

        <header className="space-y-6 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-3 font-mono text-xs uppercase tracking-widest text-neutral-500 tabular-nums dark:border-white/10">
            <span>
              {project.index} / {project.role}
            </span>
            <span>{project.year}</span>
          </div>

          <div className="space-y-4">
            <MaskText
              as="h1"
              immediate
              className="text-3xl font-semibold tracking-tight text-neutral-900 leading-[1.08] dark:text-neutral-100 sm:text-4xl"
            >
              {project.title}
            </MaskText>
            <RevealBlock immediate delay={0.08}>
              <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                {project.summary}
              </p>
            </RevealBlock>

            <RevealBlock
              immediate
              delay={0.14}
              className="flex flex-wrap items-center justify-between gap-4 pt-1"
            >
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>

              {(project.links.live || project.links.repo) && (
                <div className="flex flex-wrap items-center gap-4">
                  {project.links.live && (
                    <a
                      href={project.links.live.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-900 transition-opacity hover:opacity-70 dark:text-neutral-100"
                    >
                      <span>{project.links.live.label}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.links.repo && (
                    <a
                      href={project.links.repo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-900 transition-opacity hover:opacity-70 dark:text-neutral-100"
                    >
                      <span>{project.links.repo.label}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </RevealBlock>
          </div>
        </header>

        <RevealBlock immediate delay={0.18} className="mb-10">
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
                className="h-full w-full object-cover"
              />
            ) : project.cover.ready ? (
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between p-6 font-mono text-xs text-neutral-500">
                <div className="flex items-center justify-between tabular-nums">
                  <span>
                    {project.index} / {project.title}
                  </span>
                  <span>16:10 Frame</span>
                </div>
                <div className="space-y-1">
                  <p className="text-neutral-900 dark:text-neutral-100">
                    Preview asset pending
                  </p>
                  <p className="truncate">{project.cover.src}</p>
                </div>
              </div>
            )}
          </div>
        </RevealBlock>

        <RevealBlock className="mb-12">
          <div className="grid grid-cols-1 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="px-0 py-5 sm:px-5 sm:first:pl-0"
              >
                <p className="font-mono text-2xl font-medium tracking-tight text-neutral-900 tabular-nums dark:text-neutral-100">
                  {metric.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </RevealBlock>

        <section aria-label="Case study details" className="space-y-12 pb-14">
          <RevealBlock>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-6">
              <div className="sm:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  01 / Problem
                </h2>
              </div>
              <div className="sm:col-span-8">
                <p className="text-sm leading-relaxed text-neutral-800 dark:text-neutral-200 sm:text-base">
                  {project.problem}
                </p>
              </div>
            </div>
          </RevealBlock>

          <Divider />

          <RevealBlock>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-6">
              <div className="sm:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  02 / Architecture
                </h2>
              </div>
              <div className="sm:col-span-8">
                <p className="text-sm leading-relaxed text-neutral-800 dark:text-neutral-200 sm:text-base">
                  {project.architecture}
                </p>
              </div>
            </div>
          </RevealBlock>

          <Divider />

          <RevealBlock>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-6">
              <div className="sm:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  03 / Key Challenges
                </h2>
              </div>
              <div className="sm:col-span-8">
                <ol className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
                  {project.challenges.map((challenge, index) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-neutral-800 dark:text-neutral-200"
                    >
                      <span className="pt-0.5 font-mono text-xs text-neutral-500 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </RevealBlock>

          <Divider />

          <RevealBlock>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-6">
              <div className="sm:col-span-4">
                <h2 className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  04 / Outcome
                </h2>
              </div>
              <div className="sm:col-span-8">
                <p className="text-sm leading-relaxed text-neutral-800 dark:text-neutral-200 sm:text-base">
                  {project.outcome}
                </p>
              </div>
            </div>
          </RevealBlock>
        </section>

        <nav
          aria-label="Next project"
          className="border-t border-black/10 pt-10 dark:border-white/10"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-neutral-500">
            Next Project
          </p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex flex-col justify-between gap-4 rounded-lg border border-black/10 bg-neutral-50 p-5 transition-colors hover:border-black/20 dark:border-white/10 dark:bg-neutral-950 dark:hover:border-white/20 sm:flex-row sm:items-center sm:p-6"
          >
            <div className="space-y-1">
              <span className="block font-mono text-[11px] text-neutral-500 tabular-nums">
                {nextProject.index} / {nextProject.role}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-neutral-900 transition-opacity group-hover:opacity-75 dark:text-neutral-100">
                {nextProject.title}
              </h3>
              <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                {nextProject.tagline}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-neutral-900 dark:text-neutral-100">
              <span>View</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        </nav>
      </main>

      <Footer />
    </div>
  );
}
