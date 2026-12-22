"use client";

import { useCallback } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";

interface ViewTransitionHandle {
  ready: Promise<void>;
}

type StartViewTransitionFn = (
  callback: () => void | Promise<void>
) => ViewTransitionHandle;

/**
 * Toggles light/dark theme using a 550ms View Transitions vertical clip-path wipe,
 * falling back cleanly when reduced motion or View Transitions are unavailable.
 */
export function useThemeWipe() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleThemeWithWipe = useCallback(() => {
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
        const clipPath =
          nextTheme === "dark"
            ? ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
            : ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"];

        document.documentElement.animate(
          { clipPath },
          {
            duration: 550,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // Ignore AbortError when a rapid toggle interrupts an active transition.
      });
  }, [resolvedTheme, setTheme]);

  return {
    resolvedTheme,
    toggleThemeWithWipe,
  };
}
