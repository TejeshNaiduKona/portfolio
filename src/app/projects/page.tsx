import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BlurFade } from "@/components/motion/BlurFade";
import { ProjectCard } from "@/components/ui/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected AI, computer vision, and full-stack software projects by Kona Tejesh Naidu.",
};

export default function ProjectsArchivePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 dark:bg-[#0A0A0A] dark:text-neutral-100">
      <Navbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-20 pt-28 sm:px-6">
        <BlurFade delay={0.05}>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back</span>
          </Link>

          <h1 className="mt-6 border-b border-dashed border-neutral-200 pb-3 font-serif-display text-3xl font-normal not-italic tracking-tight text-neutral-950 dark:border-neutral-800 dark:text-neutral-50 sm:text-4xl">
            Projects
          </h1>
        </BlurFade>

        <BlurFade delay={0.14}>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={index < 2}
              />
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back</span>
            </Link>
          </div>
        </BlurFade>
      </main>

      <Footer />
    </div>
  );
}
