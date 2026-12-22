"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import {
  DURATION,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
  fadeUpVariants,
} from "@/lib/motion";

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Below-the-fold content reveal wrapper using opacity and Y translation.
 */
export function RevealBlock({
  children,
  className,
  delay = 0,
  immediate = false,
}: RevealBlockProps) {
  return (
    <motion.div
      className={className}
      variants={fadeUpVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: VIEWPORT_ONCE })}
      transition={{
        duration: DURATION.base,
        ease: EASE_EDITORIAL,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
