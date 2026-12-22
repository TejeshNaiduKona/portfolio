"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Hash,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { EASE_SWISS } from "@/lib/motion";
import { LetterSwap } from "@/components/motion/LetterSwap";
import { BrandWordmark } from "@/components/motion/BrandWordmark";
import { useThemeWipe } from "@/hooks/useThemeWipe";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "/contact" },
] as const;

const emptySubscribe = () => () => {};

function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface CommandItem {
  id: string;
  group: "Sections" | "Projects" | "Actions";
  label: string;
  hint?: string;
  onSelect: () => void;
}

/**
 * Sticky glass navbar with section links, Cmd/Ctrl+K command palette, and theme toggle.
 */
export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const { resolvedTheme, toggleThemeWithWipe } = useThemeWipe();
  const mounted = useIsMounted();

  const themeButtonRef = useRef<HTMLButtonElement>(null);

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isMac = mounted
    ? /Mac|iPhone|iPad|iPod/i.test(navigator.platform)
    : false;

  useEffect(() => {
    const handleGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
        setMobileMenuOpen(false);
        setQuery("");
        setActiveIndex(0);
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
          target?.closest("input, textarea, select, [contenteditable='true'], [contenteditable='']")
        ) {
          return;
        }
        event.preventDefault();
        const rect = themeButtonRef.current?.getBoundingClientRect();
        if (rect && rect.width > 0 && rect.height > 0) {
          toggleThemeWithWipe({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          });
        } else {
          toggleThemeWithWipe();
        }
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [toggleThemeWithWipe]);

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

  const commands = useMemo<readonly CommandItem[]>(() => {
    const sectionItems: CommandItem[] = NAV_LINKS.map((item) => ({
      id: `section-${item.label}`,
      group: "Sections",
      label: item.label,
      hint: item.href,
      onSelect: () => {
        if (item.href.startsWith("#")) {
          navigateToSection(item.href);
        } else {
          setPaletteOpen(false);
          setMobileMenuOpen(false);
          router.push(item.href);
        }
      },
    }));

    const projectItems: CommandItem[] = PROJECTS.map((project) => ({
      id: `project-${project.slug}`,
      group: "Projects",
      label: project.title,
      hint: project.year,
      onSelect: () => {
        setPaletteOpen(false);
        router.push(`/work/${project.slug}`);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-copy-email",
        group: "Actions",
        label: copiedEmail ? "Email copied" : "Copy email address",
        hint: "ktejeshnaidu@gmail.com",
        onSelect: () => {
          void navigator.clipboard.writeText("ktejeshnaidu@gmail.com");
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 2000);
        },
      },
      {
        id: "action-resume",
        group: "Actions",
        label: "Open Resume PDF",
        hint: "/resume.pdf",
        onSelect: () => {
          setPaletteOpen(false);
          window.open("/resume.pdf", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-x",
        group: "Actions",
        label: "Open X profile",
        hint: "@ktejeshnaidu",
        onSelect: () => {
          setPaletteOpen(false);
          window.open("https://x.com/ktejeshnaidu", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub profile",
        hint: "TejeshNaiduKona",
        onSelect: () => {
          setPaletteOpen(false);
          window.open("https://github.com/TejeshNaiduKona", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Open LinkedIn profile",
        hint: "ktejeshnaidu",
        onSelect: () => {
          setPaletteOpen(false);
          window.open("https://www.linkedin.com/in/ktejeshnaidu", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label:
          mounted && resolvedTheme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode",
        hint: "Theme",
        onSelect: () => {
          setPaletteOpen(false);
          toggleThemeWithWipe();
        },
      },
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [copiedEmail, mounted, navigateToSection, resolvedTheme, router, toggleThemeWithWipe]);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [commands, query]);

  const safeActiveIndex =
    filteredCommands.length === 0
      ? 0
      : Math.min(activeIndex, filteredCommands.length - 1);

  const handlePaletteKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredCommands.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredCommands.length > 0) {
        setActiveIndex(
          (prev) =>
            (prev - 1 + filteredCommands.length) % filteredCommands.length
        );
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      const selected = filteredCommands[safeActiveIndex];
      selected?.onSelect();
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/60 backdrop-blur-md dark:border-white/10 dark:bg-[#0A0A0A]/60">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-5 sm:px-6">
          <BrandWordmark />

          <div className="flex items-center gap-1 sm:gap-3">
            <nav
              aria-label="Primary"
              className="hidden items-center gap-4 sm:flex sm:gap-5"
            >
              {NAV_LINKS.map((item) => {
                const isHash = item.href.startsWith("#");
                const href = isHash ? `/${item.href}` : item.href;
                return (
                  <Link
                    key={item.href}
                    href={href}
                    onClick={(event) => {
                      if (isHash && pathname === "/") {
                        event.preventDefault();
                        navigateToSection(item.href);
                      }
                    }}
                    className="rounded-sm text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 dark:focus-visible:outline-neutral-100"
                  >
                    <LetterSwap text={item.label} />
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => {
                setPaletteOpen(true);
                setMobileMenuOpen(false);
                setQuery("");
                setActiveIndex(0);
              }}
              aria-label="Open command palette"
              className="hidden items-center gap-2 rounded-md border border-black/10 bg-white/70 px-2.5 py-1 text-xs text-neutral-600 transition-colors hover:border-black/20 hover:text-neutral-900 dark:border-white/10 dark:bg-neutral-900/70 dark:text-neutral-400 dark:hover:border-white/20 dark:hover:text-neutral-100 sm:inline-flex"
            >
              <Search className="size-3.5" aria-hidden="true" />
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
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.05] text-neutral-700 transition-colors hover:bg-black/[0.09] hover:text-neutral-900 dark:bg-white/[0.08] dark:text-neutral-300 dark:hover:bg-white/[0.14] dark:hover:text-neutral-100"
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
              className="mx-1 h-5 w-px bg-black/10 dark:bg-white/15 sm:hidden"
            />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-black/[0.05] hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-white/[0.08] dark:hover:text-neutral-100 sm:hidden"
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
              className="border-t border-black/5 bg-white/95 px-5 py-3 backdrop-blur-md dark:border-white/10 dark:bg-[#0A0A0A]/95 sm:hidden"
            >
              <ul className="mx-auto flex max-w-3xl flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isHash = item.href.startsWith("#");
                  const href = isHash ? `/${item.href}` : item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={href}
                        onClick={(event) => {
                          if (isHash && pathname === "/") {
                            event.preventDefault();
                            navigateToSection(item.href);
                          } else {
                            setMobileMenuOpen(false);
                          }
                        }}
                        className="block rounded-md py-2 text-sm text-neutral-700 transition-colors hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100 dark:focus-visible:outline-neutral-100"
                      >
                        <LetterSwap text={item.label} />
                      </Link>
                    </li>
                  );
                })}
                <li className="mt-1 border-t border-black/5 pt-2 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setPaletteOpen(true);
                      setQuery("");
                      setActiveIndex(0);
                    }}
                    className="flex w-full items-center gap-2 rounded-md py-2 text-left text-sm text-neutral-700 transition-colors hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                  >
                    <Search className="size-4 text-neutral-500" aria-hidden="true" />
                    <span>Search / Command Palette</span>
                  </button>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: EASE_SWISS }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-4 pt-24 backdrop-blur-xs dark:bg-black/65"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -8 }}
              transition={{ duration: 0.2, ease: EASE_SWISS }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-xl border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-neutral-950"
            >
              <div className="flex items-center gap-3 border-b border-black/5 px-4 py-3 dark:border-white/10">
                <Search
                  className="size-4 shrink-0 text-neutral-500"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handlePaletteKeyDown}
                  placeholder="Jump to section, project, or action..."
                  className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none dark:text-neutral-100"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  aria-label="Close command palette"
                  className="rounded border border-black/10 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500 hover:text-neutral-900 dark:border-white/10 dark:hover:text-neutral-100"
                >
                  ESC
                </button>
              </div>

              <div
                data-lenis-prevent
                className="max-h-72 overflow-y-auto p-2"
              >
                {filteredCommands.length === 0 ? (
                  <p className="px-3 py-6 text-center text-xs text-neutral-500">
                    No matching commands.
                  </p>
                ) : (
                  <ul role="listbox" className="space-y-0.5">
                    {filteredCommands.map((item, idx) => {
                      const isActive = idx === safeActiveIndex;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={item.onSelect}
                            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                              isActive
                                ? "bg-neutral-100 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
                                : "text-neutral-600 dark:text-neutral-400"
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              {item.group === "Sections" && (
                                <Hash
                                  className="size-3.5 text-neutral-500"
                                  aria-hidden="true"
                                />
                              )}
                              {item.group === "Projects" && (
                                <FolderGit2
                                  className="size-3.5 text-neutral-500"
                                  aria-hidden="true"
                                />
                              )}
                              {item.id === "action-copy-email" &&
                                (copiedEmail ? (
                                  <Check
                                    className="size-3.5 text-emerald-500"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Copy
                                    className="size-3.5 text-neutral-500"
                                    aria-hidden="true"
                                  />
                                ))}
                              {item.id === "action-resume" && (
                                <FileText
                                  className="size-3.5 text-neutral-500"
                                  aria-hidden="true"
                                />
                              )}
                              {(item.id === "action-x" ||
                                item.id === "action-github" ||
                                item.id === "action-linkedin") && (
                                <ArrowUpRight
                                  className="size-3.5 text-neutral-500"
                                  aria-hidden="true"
                                />
                              )}
                              {item.id === "action-theme" &&
                                (mounted && resolvedTheme === "dark" ? (
                                  <Sun
                                    className="size-3.5 text-neutral-500"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Moon
                                    className="size-3.5 text-neutral-500"
                                    aria-hidden="true"
                                  />
                                ))}
                              <span>{item.label}</span>
                            </span>
                            <span className="flex items-center gap-1 font-mono text-[11px] text-neutral-500">
                              {item.hint && <span>{item.hint}</span>}
                              {item.group === "Projects" && (
                                <ArrowUpRight
                                  className="size-3"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
