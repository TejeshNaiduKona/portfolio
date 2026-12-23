"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

/**
 * Editorial italic Newsreader brand wordmark with zero-width baseline-aligned
 * soft-feathered full-name reveal on hover/focus and smooth scroll-to-top on home.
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
      className="group inline-flex shrink-0 items-baseline justify-self-start whitespace-nowrap rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100"
    >
      <span className="font-serif-display text-[28px] italic leading-none tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-[30px]">
        Tejesh
        <span className="text-emerald-500 dark:text-lime-300">.</span>
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none hidden w-0 overflow-visible whitespace-nowrap lg:block"
      >
        <span className="brand-reveal-mask ml-2.5 hidden font-sans text-[14px] font-normal leading-none text-neutral-600 dark:text-neutral-300 lg:inline-block">
          Tejesh Naidu Kona
        </span>
      </span>
    </Link>
  );
}
