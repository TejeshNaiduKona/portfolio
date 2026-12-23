import { IstClock } from "@/components/ui/IstClock";

/**
 * Minimal footer aligned to max-w-3xl with dashed hairline and live IST clock.
 */
export function Footer() {
  return (
    <footer className="mx-auto mt-8 w-full max-w-3xl px-5 pb-12 pt-4 sm:px-6">
      <div className="flex flex-col justify-between gap-3 border-t border-dashed border-neutral-200 pt-6 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400 sm:flex-row sm:items-center">
        <p>
          Built by{" "}
          <span className="font-medium text-neutral-900 dark:text-neutral-100">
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
    </footer>
  );
}
