"use client";

import {
  useEffect,
  useMemo,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Hash,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { copyTextToClipboard } from "@/lib/clipboard";
import { EASE_SWISS } from "@/lib/motion";

export interface PaletteNavLink {
  label: string;
  href: string;
}

interface CommandItem {
  id: string;
  group: "Sections" | "Projects" | "Actions";
  label: string;
  hint?: string;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  navLinks: readonly PaletteNavLink[];
  onNavigateSection: (hash: string) => void;
  resolvedTheme: string | undefined;
  onToggleTheme: () => void;
}

/**
 * Lazy-loaded Ctrl/Cmd+K Command Palette modal.
 */
export function CommandPalette({
  open,
  onClose,
  navLinks,
  onNavigateSection,
  resolvedTheme,
  onToggleTheme,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [prevOpen, setPrevOpen] = useState(open);

  if (prevOpen !== open) {
    setPrevOpen(open);
    if (!open) {
      setQuery("");
      setActiveIndex(0);
    }
  }

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = setTimeout(() => setCopiedEmail(false), 2000);
    return () => clearTimeout(timer);
  }, [copiedEmail]);

  const commands = useMemo<readonly CommandItem[]>(() => {
    const sectionItems: CommandItem[] = navLinks.map((item) => ({
      id: `section-${item.label}`,
      group: "Sections",
      label: item.label,
      hint: item.href,
      onSelect: () => {
        onClose();
        if (item.href.startsWith("#")) {
          onNavigateSection(item.href);
        } else {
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
        onClose();
        router.push(`/projects/${project.slug}`);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-send-message",
        group: "Actions",
        label: "Send a message",
        hint: "/contact",
        onSelect: () => {
          onClose();
          router.push("/contact");
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: copiedEmail ? "Email copied" : "Copy email address",
        hint: "ktejeshnaidu@gmail.com",
        onSelect: () => {
          void copyTextToClipboard("ktejeshnaidu@gmail.com").then((ok) => {
            if (ok) setCopiedEmail(true);
          });
        },
      },
      {
        id: "action-resume",
        group: "Actions",
        label: "Open Resume PDF",
        hint: "/resume.pdf",
        onSelect: () => {
          onClose();
          window.open("/resume.pdf", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-x",
        group: "Actions",
        label: "Open X profile",
        hint: "@ktejeshnaidu",
        onSelect: () => {
          onClose();
          window.open(
            "https://x.com/ktejeshnaidu",
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
      {
        id: "action-github",
        group: "Actions",
        label: "Open GitHub profile",
        hint: "TejeshNaiduKona",
        onSelect: () => {
          onClose();
          window.open(
            "https://github.com/TejeshNaiduKona",
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
      {
        id: "action-linkedin",
        group: "Actions",
        label: "Open LinkedIn profile",
        hint: "ktejeshnaidu",
        onSelect: () => {
          onClose();
          window.open(
            "https://www.linkedin.com/in/ktejeshnaidu",
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label:
          resolvedTheme === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode",
        hint: "Theme",
        onSelect: () => {
          onClose();
          onToggleTheme();
        },
      },
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [
    copiedEmail,
    navLinks,
    onClose,
    onNavigateSection,
    onToggleTheme,
    resolvedTheme,
    router,
  ]);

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
      filteredCommands[safeActiveIndex]?.onSelect();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE_SWISS }}
          onClick={onClose}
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
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded border border-black/10 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500 hover:text-neutral-900 dark:border-white/10 dark:hover:text-neutral-100"
              >
                ESC
              </button>
            </div>

            <div data-lenis-prevent className="max-h-72 overflow-y-auto p-2">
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
                              (resolvedTheme === "dark" ? (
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
  );
}
