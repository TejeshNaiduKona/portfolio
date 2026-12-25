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
 * Syncs Lenis document height via ResizeObserver and resets scroll to top on
 * route pathname changes without a URL hash target.
 */
function LenisRouteAndResizeSync() {
  const pathname = usePathname();
  const lenis = useLenis();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (window.location.hash) return;
    lenis?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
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
