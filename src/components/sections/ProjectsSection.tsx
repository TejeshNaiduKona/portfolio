import { getFeaturedProjects } from "@/data/projects";
import { BlurFade } from "@/components/motion/BlurFade";
import { ProjectsFeed } from "@/components/sections/ProjectsFeed";

/**
 * Projects showcase aligned inside #projects.
 */
export function ProjectsSection() {
  const projects = getFeaturedProjects();

  return (
    <BlurFade inView delay={0.12}>
      <div
        aria-labelledby="projects-heading"
        className="mx-auto mt-16 w-full max-w-3xl px-5 sm:px-6"
      >
        <ProjectsFeed projects={projects} />
      </div>
    </BlurFade>
  );
}
