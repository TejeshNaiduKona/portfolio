import { EDUCATION_ITEMS, EXPERIENCE_ITEMS } from "@/data/experience";
import { BlurFade } from "@/components/motion/BlurFade";
import { ExperienceEducationTabs } from "@/components/sections/ExperienceEducationTabs";

/**
 * Combined Experience & Education section aligned inside #experience.
 */
export function ExperienceEducation() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto w-full max-w-3xl scroll-mt-20 px-5 pb-2 pt-10 sm:px-6 sm:pb-3"
    >
      <BlurFade inView delay={0.12}>
        <ExperienceEducationTabs
          experience={EXPERIENCE_ITEMS}
          education={EDUCATION_ITEMS}
        />
      </BlurFade>
    </section>
  );
}
