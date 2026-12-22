"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

/**
 * Editorial italic serif brand wordmark with zero-shift soft-feathered
 * full-name reveal on hover/focus and smooth scroll-to-top on home.
 */
export function BrandWordmark() {
  const pathname = usePathname();
  const lenis = useLenis();

  return (
    <Link
      href="/"
      onClick={(event) => {
        if (pathname === "/") {
          event.preventDefault();
          if (lenis) {
            lenis.scrollTo(0);
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }
      }}
      aria-label="Kona Tejesh Naidu — Home"
      className="group relative inline-flex items-baseline rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100"
    >
      <span className="font-serif-display text-2xl italic leading-none tracking-tight text-neutral-900 dark:text-neutral-100">
        Tejesh
        <span className="text-emerald-500 dark:text-lime-300">.</span>
      </span>
      <span
        aria-hidden="true"
        className="brand-reveal-mask pointer-events-none absolute left-full ml-2.5 hidden whitespace-nowrap font-sans text-sm text-neutral-500 dark:text-neutral-400 sm:block"
      >
        Kona Tejesh Naidu
      </span>
    </Link>
  );
}
