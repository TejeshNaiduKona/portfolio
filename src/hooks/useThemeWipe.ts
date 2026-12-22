"use client";

import { useCallback, type MouseEvent as ReactMouseEvent } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";

interface ViewTransitionHandle {
  ready: Promise<void>;
}

type StartViewTransitionFn = (
  callback: () => void | Promise<void>
) => ViewTransitionHandle;

export type ThemeWipeTrigger =
  | ReactMouseEvent<HTMLElement>
  | { x: number; y: number };

function resolveOrigin(trigger?: ThemeWipeTrigger): { x: number; y: number } {
  if (trigger && "currentTarget" in trigger) {
    const rect = trigger.currentTarget.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }

  if (trigger && "x" in trigger && "y" in trigger) {
    return { x: trigger.x, y: trigger.y };
  }

  return {
    x: window.innerWidth - 36,
    y: 28,
  };
}

/**
 * Toggles light/dark theme using a 580ms View Transitions circular radial reveal
 * from the trigger point, with a reduced-motion instant fallback.
 */
export function useThemeWipe() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleThemeWithWipe = useCallback(
    (trigger?: ThemeWipeTrigger) => {
      const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const docRecord = document as unknown as {
        startViewTransition?: StartViewTransitionFn;
      };
      const startViewTransition = docRecord.startViewTransition?.bind(document);

      if (!startViewTransition || prefersReducedMotion) {
        setTheme(nextTheme);
        return;
      }

      const { x, y } = resolveOrigin(trigger);
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = startViewTransition(() => {
        flushSync(() => {
          document.documentElement.classList.toggle(
            "dark",
            nextTheme === "dark"
          );
          setTheme(nextTheme);
        });
      });

      void transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 900,
              easing: "cubic-bezier(0.4, 0, 0.2, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {
          // Ignore AbortError when a rapid toggle interrupts an active transition.
        });
    },
    [resolvedTheme, setTheme]
  );

  return {
    resolvedTheme,
    toggleThemeWithWipe,
  };
}
