import { ArrowUpRight } from "lucide-react";
import { SocialLinks } from "@/components/ui/SocialLinks";

/**
 * Hero action bar with orbiting-beam Hire me pill, borderless social tiles,
 * hairline divider, and Resume link in a single mobile row.
 */
export function HeroActions() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-1 min-[360px]:flex-nowrap sm:justify-start sm:gap-2.5">
      <a
        href="mailto:ktejeshnaidu@gmail.com"
        className="hire-beam-border group inline-flex shrink-0 rounded-full p-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100"
      >
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-neutral-900 transition-colors duration-300 group-hover:bg-neutral-950 group-hover:text-white dark:bg-[#0A0A0A] dark:text-neutral-100 dark:group-hover:bg-white dark:group-hover:text-neutral-950 sm:px-5 sm:py-2 sm:text-sm">
          <span>Hire me</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </a>

      <SocialLinks variant="hero" />
    </div>
  );
}
