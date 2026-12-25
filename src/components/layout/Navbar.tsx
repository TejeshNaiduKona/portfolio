"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { EASE_SWISS } from "@/lib/motion";
import { LetterSwap } from "@/components/motion/LetterSwap";
import { BrandWordmark } from "@/components/motion/BrandWordmark";
import { useThemeWipe } from "@/hooks/useThemeWipe";

const CommandPalette = dynamic(
  () =>
    import("@/components/layout/CommandPalette").then(
      (mod) => mod.CommandPalette
    ),
  { ssr: false }
);

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

const HOME_SECTION_IDS = ["about", "projects", "experience", "contact"] as const;
type HomeSectionId = (typeof HOME_SECTION_IDS)[number];

const emptySubscribe = () => () => { };

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/**
 * Sticky glass navbar with section links, active section tracking,
 * lazy-loaded Ctrl/Cmd+K Command Palette, and radial theme toggle.
 */
export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const { resolvedTheme, toggleThemeWithWipe } = useThemeWipe();
  const mounted = useIsMounted();

  const headerRef = useRef<HTMLElement>(null);
  const themeButtonRef = useRef<HTMLButtonElement>(null);
  const toggleThemeRef = useRef(toggleThemeWithWipe);

  const [paletteMounted, setPaletteMounted] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHomeSection, setActiveHomeSection] =
    useState<HomeSectionId>("about");

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const startScrollY = window.scrollY;

    const handleScroll = () => {
      if (Math.abs(window.scrollY - startScrollY) > 12) {
        setMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > 16;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    const rafId = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    toggleThemeRef.current = toggleThemeWithWipe;
  }, [toggleThemeWithWipe]);

  useEffect(() => {
    if (pathname !== "/") return;

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      let current: HomeSectionId = "about";
      if (scrollY <= 20 || maxScroll <= 0) {
        current = "about";
      } else if (scrollY > 20 && scrollY >= maxScroll - 24) {
        current = "contact";
      } else {
        const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
        const probeY =
          scrollY + 120 + progress * Math.max(0, window.innerHeight - 220);

        for (const id of HOME_SECTION_IDS) {
          const el = document.getElementById(id);
          if (el && probeY >= el.offsetTop) {
            current = id;
          }
        }
      }

      setActiveHomeSection((prev) => (prev === current ? prev : current));
    };

    const rafId = window.requestAnimationFrame(updateActiveSection);
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  const isMac = mounted
    ? /Mac|iPhone|iPad|iPod/i.test(navigator.platform)
    : false;

  const openPalette = useCallback(() => {
    setPaletteMounted(true);
    setPaletteOpen(true);
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteMounted(true);
        setPaletteOpen((prev) => !prev);
        setMobileMenuOpen(false);
      } else if (event.key === "Escape") {
        setPaletteOpen(false);
        setMobileMenuOpen(false);
      } else if (
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !event.repeat &&
        event.key.toLowerCase() === "d"
      ) {
        const target = event.target as HTMLElement | null;
        if (
          target?.isContentEditable ||
          target?.closest(
            "input, textarea, select, [contenteditable='true'], [contenteditable='']"
          )
        ) {
          return;
        }
        event.preventDefault();
        const rect = themeButtonRef.current?.getBoundingClientRect();
        if (rect && rect.width > 0 && rect.height > 0) {
          toggleThemeRef.current({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          });
        } else {
          toggleThemeRef.current();
        }
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const navigateToSection = useCallback(
    (hash: string) => {
      setPaletteOpen(false);
      setMobileMenuOpen(false);
      if (pathname === "/") {
        if (lenis) {
          lenis.scrollTo(hash, { offset: -80 });
        } else {
          document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push(`/${hash}`);
      }
    },
    [lenis, pathname, router]
  );

  const isNavItemActive = (href: string): boolean => {
    if (pathname === "/contact") return href === "#contact";
    if (pathname === "/") {
      return href === `#${activeHomeSection}`;
    }
    if (pathname === "/projects" || pathname.startsWith("/projects/")) {
      return href === "#projects";
    }
    return false;
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 isolate transform-gpu border-b backdrop-blur-md backdrop-saturate-150 transition-colors duration-200 ${isScrolled
          ? "border-neutral-200/80 bg-white/75 shadow-xs dark:border-white/[0.1] dark:bg-[#0A0A0A]/75"
          : "border-neutral-200/60 bg-white/60 dark:border-white/[0.06] dark:bg-[#0A0A0A]/60"
          }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
          <BrandWordmark />

          <nav
            aria-label="Primary"
            className="hidden items-center justify-self-center gap-7 whitespace-nowrap md:flex xl:gap-8"
          >
            {NAV_LINKS.map((item) => {
              const isHash = item.href.startsWith("#");
              const href = isHash ? `/${item.href}` : item.href;
              const active = isNavItemActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={(event) => {
                    if (isHash && pathname === "/") {
                      event.preventDefault();
                      navigateToSection(item.href);
                    }
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-sm text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100 ${active
                    ? "font-medium text-neutral-950 dark:text-white"
                    : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                    }`}
                >
                  <LetterSwap text={item.label} />
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center justify-self-end gap-1 md:gap-3">
            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-black/10 bg-white/70 px-2.5 py-1 text-xs text-neutral-600 transition-colors hover:border-black/20 hover:text-neutral-950 dark:border-white/10 dark:bg-neutral-900/70 dark:text-neutral-300 dark:hover:border-white/20 dark:hover:text-white md:inline-flex"
            >
              <Search className="size-3.5 shrink-0" aria-hidden="true" />
              <span>Search</span>
              <kbd className="rounded border border-black/10 bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500 dark:border-white/10 dark:bg-neutral-800 dark:text-neutral-400">
                {isMac ? "⌘ K" : "Ctrl K"}
              </kbd>
            </button>

            <button
              ref={themeButtonRef}
              type="button"
              onClick={(e) => toggleThemeWithWipe(e)}
              title={
                mounted
                  ? resolvedTheme === "dark"
                    ? "Switch to light theme (D)"
                    : "Switch to dark theme (D)"
                  : "Switch theme (D)"
              }
              aria-label="Toggle color theme"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-neutral-700 transition-colors hover:bg-black/[0.09] hover:text-neutral-950 dark:bg-white/[0.08] dark:text-neutral-300 dark:hover:bg-white/[0.14] dark:hover:text-white"
            >
              {mounted ? (
                resolvedTheme === "dark" ? (
                  <Sun className="size-4" aria-hidden="true" />
                ) : (
                  <Moon className="size-4" aria-hidden="true" />
                )
              ) : (
                <span className="size-4" aria-hidden="true" />
              )}
            </button>

            <span
              aria-hidden="true"
              className="mx-1 h-5 w-px bg-black/10 dark:bg-white/15 md:hidden"
            />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-black/[0.05] hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-white/[0.08] dark:hover:text-white md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Mobile"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: EASE_SWISS }}
              className="border-t border-black/5 bg-white/95 px-5 py-3 backdrop-blur-md dark:border-white/10 dark:bg-[#0A0A0A]/95 sm:px-8 md:hidden"
            >
              <ul className="mx-auto flex max-w-6xl flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isHash = item.href.startsWith("#");
                  const href = isHash ? `/${item.href}` : item.href;
                  const active = isNavItemActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        onClick={(event) => {
                          if (isHash && pathname === "/") {
                            event.preventDefault();
                            navigateToSection(item.href);
                          } else {
                            setMobileMenuOpen(false);
                          }
                        }}
                        className={`block rounded-md py-2 text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100 ${active
                          ? "font-medium text-neutral-950 dark:text-white"
                          : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                          }`}
                      >
                        <LetterSwap text={item.label} />
                      </Link>
                    </li>
                  );
                })}
                <li className="mt-1 border-t border-black/5 pt-2 dark:border-white/10">
                  <button
                    type="button"
                    onClick={openPalette}
                    className="flex w-full items-center gap-2 rounded-md py-2 text-left text-[15px] text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                  >
                    <Search
                      className="size-4 text-neutral-500"
                      aria-hidden="true"
                    />
                    <span>Search / Command Palette</span>
                  </button>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {paletteMounted && (
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          navLinks={NAV_LINKS}
          onNavigateSection={navigateToSection}
          resolvedTheme={resolvedTheme}
          onToggleTheme={() => toggleThemeRef.current()}
        />
      )}
    </>
  );
}
