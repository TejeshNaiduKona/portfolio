import { EDUCATION_ITEMS, EXPERIENCE_ITEMS } from "@/data/experience";
import { ExperienceEducationTabs } from "@/components/sections/ExperienceEducationTabs";

/**
 * Combined Experience & Education section aligned inside #experience.
 */
export function ExperienceEducation() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto w-full max-w-3xl scroll-mt-20 px-5 py-12 sm:px-6"
    >
      <ExperienceEducationTabs
        experience={EXPERIENCE_ITEMS}
        education={EDUCATION_ITEMS}
      />
    </section>
  );
}
