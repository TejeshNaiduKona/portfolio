"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { BackgroundEntry } from "@/data/experience";
import { EASE_SWISS } from "@/lib/motion";

type BackgroundTab = "experience" | "education";

interface ExperienceEducationTabsProps {
  experience: readonly BackgroundEntry[];
  education: readonly BackgroundEntry[];
}

const TABS: readonly { id: BackgroundTab; label: string }[] = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
] as const;

/**
 * Header with sliding segmented tab switcher and blur-fade entry list.
 */
export function ExperienceEducationTabs({
  experience,
  education,
}: ExperienceEducationTabsProps) {
  const [activeTab, setActiveTab] = useState<BackgroundTab>("experience");
  const shouldReduceMotion = useReducedMotion();

  const items = activeTab === "experience" ? experience : education;

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-dashed border-neutral-200 pb-3 dark:border-neutral-800">
        <h2
          id="experience-heading"
          className="font-serif-display text-[28px] font-normal not-italic tracking-tight text-neutral-950 dark:text-neutral-50 sm:text-[34px]"
        >
          Background
        </h2>

        <div
          role="tablist"
          aria-label="Background view"
          className="relative isolate flex items-center gap-1"
        >
          {TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-md px-3 py-1 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100 ${
                  isActive
                    ? "text-neutral-950 dark:text-neutral-50"
                    : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="background-active-tab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="pointer-events-none absolute inset-0 z-0 rounded-md border border-neutral-200/90 bg-neutral-100 dark:border-neutral-700/80 dark:bg-neutral-800"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          role="tabpanel"
          aria-label={activeTab === "experience" ? "Experience" : "Education"}
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, filter: "blur(5px)", y: 4 }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1, transition: { duration: 0.14 } }
              : {
                  opacity: 1,
                  filter: "blur(0px)",
                  y: 0,
                  transition: { duration: 0.24, ease: EASE_SWISS },
                }
          }
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.1 } }
              : {
                  opacity: 0,
                  filter: "blur(4px)",
                  y: -2,
                  transition: { duration: 0.14, ease: EASE_SWISS },
                }
          }
          className="divide-y divide-black/10 dark:divide-white/10"
        >
          {items.map((entry) => (
            <article key={`${entry.role}-${entry.organization}`} className="py-5">
              <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-[16px] font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
                    {entry.role}
                  </h3>
                  <p className="text-[15px] text-neutral-700 dark:text-neutral-300">
                    {entry.organization} &middot; {entry.location}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 font-mono text-xs text-neutral-500 tabular-nums sm:flex-col sm:items-end sm:gap-0.5">
                  <span className="whitespace-nowrap">{entry.period}</span>
                  {entry.meta && (
                    <span className="text-[11px] text-neutral-500">
                      {entry.meta}
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                {entry.summary}
              </p>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
