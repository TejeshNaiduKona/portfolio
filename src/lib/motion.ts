import type { Transition, Variants } from "motion/react";

/**
 * Unified Swiss editorial easing curve and duration per motion rules.
 */
export const EASE_SWISS = [0.22, 1, 0.36, 1] as const;
export const DURATION_BASE = 0.7;

export const EASE_EDITORIAL = EASE_SWISS;
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_SUBTLE = [0.4, 0, 0.2, 1] as const;

export const DURATION = {
  fast: 0.24,
  base: 0.45,
  slow: DURATION_BASE,
} as const;

/**
 * Default viewport trigger for below-the-fold scroll reveals.
 */
export const VIEWPORT_ONCE = {
  once: true,
  amount: "some",
} as const;

export const TRANSITION_EDITORIAL: Transition = {
  duration: DURATION_BASE,
  ease: EASE_SWISS,
};

export const TRANSITION_FAST: Transition = {
  duration: DURATION.fast,
  ease: EASE_SUBTLE,
};

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_EDITORIAL,
  },
};

export const maskRevealVariants: Variants = {
  hidden: {
    y: "100%",
    opacity: 0,
  },
  visible: {
    y: "0%",
    opacity: 1,
    transition: TRANSITION_EDITORIAL,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const hairlineVariants: Variants = {
  hidden: {
    scaleX: 0,
    originX: 0,
  },
  visible: {
    scaleX: 1,
    originX: 0,
    transition: {
      duration: DURATION_BASE,
      ease: EASE_OUT_EXPO,
    },
  },
};
