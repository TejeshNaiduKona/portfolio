"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useLenis } from "lenis/react";
import { EASE_SWISS } from "@/lib/motion";

const DEFAULT_SECTIONS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

type SectionId = (typeof DEFAULT_SECTIONS)[number]["id"];

interface SectionMetric {
  id: SectionId;
  label: string;
  offsetTop: number;
  triggerProgress: number;
}

interface RailMeasurements {
  docHeight: number;
  winHeight: number;
  sections: readonly SectionMetric[];
}

const RAIL_HEIGHT = 220;
const THUMB_HEIGHT = 28;
const TRAVEL_RANGE = RAIL_HEIGHT - THUMB_HEIGHT;
const ANCHOR_OFFSET = 80;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function hasMeasurementsChanged(
  prev: RailMeasurements,
  next: RailMeasurements
): boolean {
  if (prev.docHeight !== next.docHeight || prev.winHeight !== next.winHeight) {
    return true;
  }
  return prev.sections.some(
    (section, idx) => section.offsetTop !== next.sections[idx]?.offsetTop
  );
}

function computeActiveSection(
  latestY: number,
  docHeight: number,
  winHeight: number,
  sections: readonly SectionMetric[]
): SectionId {
  const maxScroll = docHeight - winHeight;

  if (latestY <= 20 || maxScroll <= 0) {
    return sections[0].id;
  }

  if (latestY > 20 && latestY >= maxScroll - 24) {
    return sections[sections.length - 1].id;
  }

  const progress = clamp01(latestY / maxScroll);
  const probeY = latestY + 120 + progress * Math.max(0, winHeight - 220);

  let current: SectionId = sections[0].id;
  for (const section of sections) {
    if (probeY >= section.offsetTop) {
      current = section.id;
    }
  }

  return current;
}

/**
 * Right-edge section-synced scroll rail with guarded ResizeObserver ticks,
 * progressive viewport probe, GPU-composited pill thumb, and Caveat label.
 */
export function ScrollRail() {
  const lenis = useLenis();
  const shouldReduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();

  const rawY = useTransform(scrollYProgress, [0, 1], [0, TRAVEL_RANGE]);
  const springY = useSpring(rawY, {
    stiffness: 280,
    damping: 32,
    mass: 0.4,
  });
  const thumbY = shouldReduceMotion ? rawY : springY;

  const initialMeasurements: RailMeasurements = {
    docHeight: 1000,
    winHeight: 800,
    sections: DEFAULT_SECTIONS.map((section, idx) => ({
      id: section.id,
      label: section.label,
      offsetTop: 0,
      triggerProgress: idx / Math.max(1, DEFAULT_SECTIONS.length - 1),
    })),
  };

  const [measurements, setMeasurements] =
    useState<RailMeasurements>(initialMeasurements);
  const measurementsRef = useRef<RailMeasurements>(initialMeasurements);
  const [activeId, setActiveId] = useState<SectionId>("about");

  const updateActiveSection = useCallback(
    (latestY?: number) => {
      const y = latestY ?? window.scrollY;
      const { docHeight, winHeight, sections } = measurementsRef.current;

      if (y === 0) {
        springY.jump(0);
      }

      const nextActive = computeActiveSection(y, docHeight, winHeight, sections);
      setActiveId((prev) => (prev === nextActive ? prev : nextActive));
    },
    [springY]
  );

  useEffect(() => {
    if (window.scrollY === 0) {
      springY.jump(0);
    }

    const measureSections = () => {
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const denominator = Math.max(1, docHeight - 220);

      const nextSections: SectionMetric[] = DEFAULT_SECTIONS.map(
        (section, idx) => {
          const element = document.getElementById(section.id);
          const offsetTop = element ? element.offsetTop : 0;
          const triggerProgress =
            idx === 0 ? 0 : clamp01((offsetTop - 120) / denominator);

          return {
            id: section.id,
            label: section.label,
            offsetTop,
            triggerProgress,
          };
        }
      );

      const next: RailMeasurements = {
        docHeight,
        winHeight,
        sections: nextSections,
      };

      if (hasMeasurementsChanged(measurementsRef.current, next)) {
        measurementsRef.current = next;
        setMeasurements(next);
      }

      updateActiveSection();
    };

    const rafId = window.requestAnimationFrame(measureSections);
    const resizeObserver = new ResizeObserver(measureSections);
    resizeObserver.observe(document.body);
    window.addEventListener("resize", measureSections, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", measureSections);
    };
  }, [springY, updateActiveSection]);

  useMotionValueEvent(scrollY, "change", (latestY) => {
    updateActiveSection(latestY);
  });

  const activeMetric =
    measurements.sections.find((section) => section.id === activeId) ??
    measurements.sections[0];

  const handleJump = (id: SectionId) => {
    const hash = `#${id}`;
    if (lenis) {
      lenis.scrollTo(id === "about" ? 0 : hash, {
        offset: id === "about" ? 0 : -ANCHOR_OFFSET,
      });
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <aside
      aria-label="Section scroll progress"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 select-none lg:block 2xl:right-10"
    >
      <div
        className="relative flex w-6 justify-center"
        style={{ height: RAIL_HEIGHT }}
      >
        {/* 1px vertical guide line */}
        <div
          aria-hidden="true"
          className="z-0 h-full w-px bg-black/10 dark:bg-white/15"
        />

        {/* Dynamic section tick marks centered behind the thumb */}
        {measurements.sections.map((section) => {
          const isActive = section.id === activeId;
          const topPx =
            section.triggerProgress * TRAVEL_RANGE + THUMB_HEIGHT / 2;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => handleJump(section.id)}
              aria-label={`Jump to ${section.label}`}
              title={section.label}
              style={{ top: topPx }}
              className="group absolute left-1/2 z-0 flex h-4 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100"
            >
              <span
                className={`block h-px transition-all duration-200 ${
                  isActive
                    ? "w-3.5 bg-neutral-900 dark:bg-neutral-100"
                    : "w-2 bg-black/25 group-hover:w-3 group-hover:bg-black/60 dark:bg-white/25 dark:group-hover:bg-white/70"
                }`}
              />
            </button>
          );
        })}

        {/* GPU-composited gliding pill thumb */}
        <motion.div
          aria-hidden="true"
          style={{ y: thumbY, height: THUMB_HEIGHT }}
          className="pointer-events-none absolute left-1/2 top-0 z-10 w-[5px] -translate-x-1/2 rounded-full bg-neutral-900 dark:bg-neutral-100"
        />

        {/* Floating Caveat handwriting active label */}
        <motion.div
          aria-hidden="true"
          style={{ y: thumbY, height: THUMB_HEIGHT }}
          className="pointer-events-none absolute right-6 top-0 z-10 flex items-center"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={activeMetric.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_SWISS }}
              className="whitespace-nowrap font-handwriting text-lg font-semibold leading-none text-neutral-600 dark:text-neutral-300"
            >
              {activeMetric.label}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      </div>
    </aside>
  );
}
