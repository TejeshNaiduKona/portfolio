import { STACK_CATEGORIES, TECH_STACK } from "@/data/stack";
import { BlurFade } from "@/components/motion/BlurFade";
import { TechStackTabs } from "@/components/sections/TechStackTabs";

/**
 * Interactive monochrome Tech Stack block aligned inside #about.
 */
export function TechStack() {
  return (
    <BlurFade inView delay={0.12}>
      <div
        aria-labelledby="stack-heading"
        className="mx-auto mt-12 w-full max-w-3xl px-5 sm:px-6"
      >
        <div className="border-b border-dashed border-neutral-200 pb-3 dark:border-neutral-800">
          <h2
            id="stack-heading"
            className="font-serif-display text-[28px] font-normal not-italic tracking-tight text-neutral-950 dark:text-neutral-50 sm:text-[34px]"
          >
            Tech Stack
          </h2>
        </div>

        <TechStackTabs categories={STACK_CATEGORIES} items={TECH_STACK} />
      </div>
    </BlurFade>
  );
}
