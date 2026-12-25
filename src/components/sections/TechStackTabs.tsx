"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { StackCategory, TechItem } from "@/data/stack";
import { EASE_SWISS } from "@/lib/motion";
import { TechIcon } from "@/components/ui/TechIcon";

interface TechStackTabsProps {
  categories: readonly StackCategory[];
  items: readonly TechItem[];
}

/**
 * Interactive category filter tabs and staggered blur-fade chip grid.
 */
export function TechStackTabs({ categories, items }: TechStackTabsProps) {
  const [activeCategory, setActiveCategory] = useState<StackCategory>("All");
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  return (
    <div>
      <div className="-mx-5 mb-4 mt-4 overflow-x-auto overflow-y-hidden px-5 sm:mx-0 sm:mb-6 sm:mt-5 sm:px-0 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          role="tablist"
          aria-label="Filter tech stack by category"
          className="relative isolate inline-flex flex-nowrap items-center gap-1.5 py-0.5 sm:gap-2"
        >
          {categories.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={(e) => {
                  setActiveCategory(category);
                  e.currentTarget.scrollIntoView({
                    behavior: shouldReduceMotion ? "auto" : "smooth",
                    inline: "center",
                    block: "nearest",
                  });
                }}
                className={`relative shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100 sm:px-3 sm:py-1.5 sm:text-[14px] ${
                  isActive
                    ? "text-neutral-950 dark:text-neutral-50"
                    : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stack-active-tab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="pointer-events-none absolute inset-0 z-0 rounded-md border border-neutral-200/90 bg-neutral-100 dark:border-neutral-700/80 dark:bg-neutral-800"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeCategory}
          role="tabpanel"
          aria-label={`${activeCategory} technologies`}
          className="flex flex-wrap gap-1.5 sm:gap-2"
        >
          {filteredItems.map((item, index) => (
            <motion.span
              key={item.name}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, filter: "blur(5px)", y: 4 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1, transition: { duration: 0.12 } }
                  : {
                      opacity: 1,
                      filter: "blur(0px)",
                      y: 0,
                      transition: {
                        duration: 0.24,
                        delay: Math.min(index * 0.016, 0.18),
                        ease: EASE_SWISS,
                      },
                    }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0, transition: { duration: 0.1 } }
                  : {
                      opacity: 0,
                      filter: "blur(4px)",
                      y: -2,
                      transition: {
                        duration: 0.14,
                        ease: EASE_SWISS,
                      },
                    }
              }
              className="group inline-flex items-center gap-1.5 rounded-md border border-neutral-200/90 bg-neutral-100/60 px-2.5 py-1 text-[13px] font-medium text-neutral-700 transition-all duration-200 hover:-translate-y-[1px] hover:border-neutral-300 hover:bg-white hover:text-neutral-950 dark:border-neutral-800/90 dark:bg-neutral-900/60 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/90 dark:hover:text-neutral-50 sm:gap-2 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-[14px]"
            >
              <TechIcon
                iconKey={item.iconKey}
                className="text-neutral-500 dark:text-neutral-500"
              />
              <span>{item.name}</span>
            </motion.span>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
