import { STACK_CATEGORIES, TECH_STACK } from "@/data/stack";
import { TechStackTabs } from "@/components/sections/TechStackTabs";

/**
 * Interactive monochrome Tech Stack section aligned inside max-w-3xl.
 */
export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto mt-16 w-full max-w-3xl scroll-mt-20 px-5 sm:px-6"
    >
      <div className="border-b border-neutral-200 pb-3 dark:border-neutral-800">
        <h2
          id="stack-heading"
          className="font-serif-display text-2xl not-italic tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-[28px]"
        >
          Tech Stack
        </h2>
      </div>

      <TechStackTabs categories={STACK_CATEGORIES} items={TECH_STACK} />
    </section>
  );
}
