"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { EASE_SWISS } from "@/lib/motion";

interface LetterSwapProps {
  text: string;
  className?: string;
}

const LETTER_STAGGER = 0.025;
const LETTER_DURATION = 0.35;

const primaryLetterVariants: Variants = {
  rest: { y: "0%" },
  hover: (index: number) => ({
    y: "-110%",
    transition: {
      duration: LETTER_DURATION,
      ease: EASE_SWISS,
      delay: index * LETTER_STAGGER,
    },
  }),
};

const secondaryLetterVariants: Variants = {
  rest: { y: "110%" },
  hover: (index: number) => ({
    y: "0%",
    transition: {
      duration: LETTER_DURATION,
      ease: EASE_SWISS,
      delay: index * LETTER_STAGGER,
    },
  }),
};

/**
 * Staggered per-letter vertical swap reveal on hover, respecting reduced motion.
 */
export function LetterSwap({ text, className = "" }: LetterSwapProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={`leading-[1.25] ${className}`.trim()}>{text}</span>;
  }

  const characters = Array.from(text);

  return (
    <motion.span
      initial="rest"
      whileHover="hover"
      animate="rest"
      className={`relative inline-flex items-center leading-[1.25] ${className}`.trim()}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {characters.map((char, index) => {
          const displayChar = char === " " ? "\u00A0" : char;
          return (
            <span
              key={`${index}-${char}`}
              className="relative inline-block overflow-hidden leading-[1.25]"
            >
              <motion.span
                custom={index}
                variants={primaryLetterVariants}
                transition={{
                  duration: LETTER_DURATION,
                  ease: EASE_SWISS,
                  delay: index * LETTER_STAGGER,
                }}
                className="inline-block"
              >
                {displayChar}
              </motion.span>
              <motion.span
                custom={index}
                variants={secondaryLetterVariants}
                transition={{
                  duration: LETTER_DURATION,
                  ease: EASE_SWISS,
                  delay: index * LETTER_STAGGER,
                }}
                className="absolute inset-0 inline-block"
              >
                {displayChar}
              </motion.span>
            </span>
          );
        })}
      </span>
    </motion.span>
  );
}
