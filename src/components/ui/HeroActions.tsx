import { ArrowUpRight } from "lucide-react";
import { SocialLinks } from "@/components/ui/SocialLinks";

/**
 * Hero action bar with orbiting-beam Hire me pill, borderless social tiles,
 * hairline divider, and Resume link in a single mobile row.
 */
export function HeroActions() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-1 min-[360px]:flex-nowrap sm:justify-start sm:gap-3">
      <a
        href="mailto:ktejeshnaidu@gmail.com"
        className="hire-beam-border group inline-flex shrink-0 rounded-full p-[1px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100"
      >
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-[14.5px] font-medium text-neutral-900 transition-colors duration-300 group-hover:bg-neutral-950 group-hover:text-white dark:bg-[#0A0A0A] dark:text-neutral-100 dark:group-hover:bg-white dark:group-hover:text-neutral-950 min-[390px]:px-4 sm:px-5 sm:py-2.5 sm:text-[15.5px]">
          <span>Hire me</span>
          <ArrowUpRight className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
        </span>
      </a>

      <SocialLinks variant="hero" />
    </div>
  );
}
