import { ArrowUpRight } from "lucide-react";

const CONTACT_LINKS = [
  { label: "Email", href: "mailto:ktejeshnaidu@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ktejeshnaidu" },
  { label: "X", href: "https://x.com/ktejeshnaidu" },
  { label: "GitHub", href: "https://github.com/TejeshNaiduKona" },
  { label: "Resume", href: "/resume.pdf" },
] as const;

/**
 * Minimal footer aligned to max-w-3xl.
 */
export function Footer() {
  return (
    <footer
      id="contact"
      className="mx-auto mt-16 w-full max-w-3xl scroll-mt-20 px-5 pb-12 pt-8 sm:px-6"
    >
      <div className="flex flex-col justify-between gap-6 border-t border-black/10 pt-8 dark:border-white/10 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
            Kona Tejesh Naidu
          </p>
          <p className="font-mono text-xs text-neutral-500 tabular-nums">
            Visakhapatnam, India · &copy; 2026
          </p>
        </div>

        <ul className="flex flex-wrap items-center gap-5">
          {CONTACT_LINKS.map((link) => {
            const isNewTab =
              link.href.startsWith("http") || link.href === "/resume.pdf";
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={isNewTab ? "_blank" : undefined}
                  rel={isNewTab ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
