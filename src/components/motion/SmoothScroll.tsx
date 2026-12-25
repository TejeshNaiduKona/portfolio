"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";

interface SmoothScrollProps {
  children: ReactNode;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Disables native scroll restoration, snaps immediately to top on initial load
 * and pathname changes without a hash, and keeps Lenis synced on body resize.
 */
function LenisRouteAndResizeSync() {
  const pathname = usePathname();
  const lenis = useLenis();
  const nativeSnappedPathRef = useRef<string | null>(null);
  const lenisSnappedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      nativeSnappedPathRef.current = pathname;
      if (lenis) {
        lenisSnappedPathRef.current = pathname;
      }
      return;
    }

    if (nativeSnappedPathRef.current !== pathname) {
      nativeSnappedPathRef.current = pathname;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    if (lenis && lenisSnappedPathRef.current !== pathname) {
      lenisSnappedPathRef.current = pathname;
      lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, lenis]);

  useEffect(() => {
    if (!lenis) return;

    const observer = new ResizeObserver(() => {
      lenis.resize();
    });
    observer.observe(document.body);

    return () => observer.disconnect();
  }, [lenis]);

  return null;
}

/**
 * Client-side smooth scroll and motion configuration boundary.
 * Respects `prefers-reduced-motion: reduce` for both Lenis and Motion.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  if (prefersReducedMotion) {
    return (
      <MotionConfig reducedMotion="user">
        <LenisRouteAndResizeSync />
        {children}
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          autoRaf: true,
          autoResize: true,
          lerp: 0.08,
          duration: 1.2,
          smoothWheel: true,
        }}
      >
        <LenisRouteAndResizeSync />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
