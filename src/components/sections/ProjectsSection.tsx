import { getFeaturedProjects } from "@/data/projects";
import { ProjectsFeed } from "@/components/sections/ProjectsFeed";

/**
 * Projects showcase aligned inside max-w-3xl directly below Hero.
 */
export function ProjectsSection() {
  const projects = getFeaturedProjects();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto mt-16 w-full max-w-3xl scroll-mt-20 px-5 sm:px-6"
    >
      <ProjectsFeed projects={projects} />
    </section>
  );
}
