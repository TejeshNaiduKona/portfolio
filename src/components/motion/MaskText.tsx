"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import {
  DURATION,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
  maskRevealVariants,
} from "@/lib/motion";

type MaskElement = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface MaskTextProps {
  children: ReactNode;
  as?: MaskElement;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

const MOTION_ELEMENTS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} as const;

/**
 * Reveals text from an overflow-hidden mask using compositor-only transforms.
 * Use `immediate` for above-the-fold hero headings so LCP is not delayed.
 */
export function MaskText({
  children,
  as = "div",
  className,
  delay = 0,
  immediate = false,
}: MaskTextProps) {
  const MotionTag = MOTION_ELEMENTS[as];
  const transition = {
    duration: DURATION.slow,
    ease: EASE_EDITORIAL,
    delay,
  };

  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <MotionTag
        className={className}
        variants={maskRevealVariants}
        initial="hidden"
        {...(immediate
          ? { animate: "visible" }
          : { whileInView: "visible", viewport: VIEWPORT_ONCE })}
        transition={transition}
      >
        {children}
      </MotionTag>
    </span>
  );
}
