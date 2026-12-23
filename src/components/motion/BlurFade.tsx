"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_SWISS } from "@/lib/motion";

const EASE_FOCUS_PULL = [0.25, 0.1, 0.25, 1] as const;

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  blur?: string;
  inView?: boolean;
}

/**
 * Staggered blur-to-sharp entrance wrapper with reduced-motion opacity fallback.
 */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.62,
  yOffset = 12,
  blur = "8px",
  inView = false,
}: BlurFadeProps) {
  const shouldReduceMotion = useReducedMotion();

  const initial = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: yOffset, filter: `blur(${blur})` };

  const target = shouldReduceMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0, filter: "blur(0px)" };

  const transition = shouldReduceMotion
    ? { duration: 0.18, delay, ease: EASE_SWISS }
    : { duration, delay, ease: EASE_FOCUS_PULL };

  return (
    <motion.div
      className={className}
      initial={initial}
      {...(inView
        ? {
            whileInView: target,
            viewport: { once: true, amount: 0.15 },
          }
        : { animate: target })}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
