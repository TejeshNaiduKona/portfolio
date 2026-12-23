import { AtmosphericGlow } from "@/components/ui/AtmosphericGlow";
import { IstClock } from "@/components/ui/IstClock";
import { SocialLinks } from "@/components/ui/SocialLinks";

/**
 * Minimal footer aligned to max-w-3xl with dashed hairline, social links,
 * live IST clock, and full-bleed bottom atmospheric dither gradient.
 */
export function Footer() {
  return (
    <footer className="relative mt-0 w-full overflow-hidden pb-10 pt-5 sm:pb-12 sm:pt-6">
      <AtmosphericGlow position="bottom" />

      <div className="relative z-10 mx-auto w-full max-w-3xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-4 border-t border-dashed border-neutral-300/80 pt-6 text-xs text-neutral-600 dark:border-neutral-700/80 dark:text-neutral-300 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <p>
              Built by{" "}
              <span className="font-medium text-neutral-950 dark:text-neutral-50">
                Kona Tejesh Naidu
              </span>{" "}
              &middot; &copy; 2026
            </p>

            <p className="inline-flex items-center gap-2 font-mono text-xs tabular-nums">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-500"
              />
              <span>
                Visakhapatnam, IN &middot; <IstClock variant="short" />
              </span>
            </p>
          </div>

          <SocialLinks variant="footer" />
        </div>
      </div>
    </footer>
  );
}
