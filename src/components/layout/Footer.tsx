import type { CSSProperties } from "react";
import { AtmosphericGlow } from "@/components/ui/AtmosphericGlow";
import { SocialLinks } from "@/components/ui/SocialLinks";

const CHRISTMAS_THEME = true;

interface SnowflakeSpec {
  left: string;
  sizeClass: string;
  duration: string;
  delay: string;
  drift: string;
  opacity: string;
}

const SNOWFLAKES: readonly SnowflakeSpec[] = [
  { left: "4%", sizeClass: "h-1 w-1", duration: "8.4s", delay: "-1.2s", drift: "12px", opacity: "0.6" },
  { left: "11%", sizeClass: "h-1.5 w-1.5", duration: "10.8s", delay: "-5.6s", drift: "-14px", opacity: "0.75" },
  { left: "18%", sizeClass: "h-1 w-1", duration: "7.6s", delay: "-3.1s", drift: "10px", opacity: "0.5" },
  { left: "25%", sizeClass: "h-1.5 w-1.5", duration: "11.4s", delay: "-7.8s", drift: "16px", opacity: "0.7" },
  { left: "33%", sizeClass: "h-1 w-1", duration: "9.2s", delay: "-2.4s", drift: "-10px", opacity: "0.55" },
  { left: "41%", sizeClass: "h-1.5 w-1.5", duration: "8.9s", delay: "-6.3s", drift: "14px", opacity: "0.8" },
  { left: "48%", sizeClass: "h-1 w-1", duration: "12.1s", delay: "-4.5s", drift: "-16px", opacity: "0.5" },
  { left: "56%", sizeClass: "h-1.5 w-1.5", duration: "9.7s", delay: "-0.8s", drift: "12px", opacity: "0.75" },
  { left: "63%", sizeClass: "h-1 w-1", duration: "7.9s", delay: "-5.1s", drift: "-12px", opacity: "0.6" },
  { left: "71%", sizeClass: "h-1.5 w-1.5", duration: "10.5s", delay: "-8.4s", drift: "18px", opacity: "0.7" },
  { left: "78%", sizeClass: "h-1 w-1", duration: "8.6s", delay: "-2.9s", drift: "-10px", opacity: "0.55" },
  { left: "85%", sizeClass: "h-1.5 w-1.5", duration: "11.2s", delay: "-6.7s", drift: "14px", opacity: "0.75" },
  { left: "91%", sizeClass: "h-1 w-1", duration: "9.4s", delay: "-3.8s", drift: "-14px", opacity: "0.6" },
  { left: "96%", sizeClass: "h-1.5 w-1.5", duration: "10.1s", delay: "-1.9s", drift: "10px", opacity: "0.65" },
] as const;

const FESTIVE_LIGHT_CLASSES = [
  "bg-rose-500/80 ring-2 ring-rose-500/20 dark:bg-rose-400/85 dark:ring-rose-400/25",
  "bg-emerald-500/80 ring-2 ring-emerald-500/20 dark:bg-emerald-400/85 dark:ring-emerald-400/25",
  "bg-amber-400/85 ring-2 ring-amber-400/25 dark:bg-amber-300/85 dark:ring-amber-300/25",
] as const;

/**
 * Minimal Server Component footer with social links and optional seasonal
 * Christmas frost gradient, micro-lights, CSS snowfall, and pill badge.
 */
export function Footer() {
  return (
    <footer className="relative mt-3 w-full overflow-hidden border-t border-dashed border-neutral-200 dark:border-neutral-800">
      <AtmosphericGlow position="bottom" />

      {CHRISTMAS_THEME && (
        <>
          {/* Soft winter bottom gradient tint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sky-500/[0.06] via-transparent to-transparent dark:from-sky-400/[0.07]"
          />

          {/* 12 festive micro-light dots spaced along the top hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1.5 mx-auto flex max-w-3xl items-center justify-between px-6 sm:px-8"
          >
            {Array.from({ length: 12 }, (_, index) => (
              <span
                key={index}
                className={`h-1.5 w-1.5 rounded-full ${
                  FESTIVE_LIGHT_CLASSES[index % FESTIVE_LIGHT_CLASSES.length]
                }`}
              />
            ))}
          </div>

          {/* 14 deterministic GPU-composited snowfall particles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
          >
            {SNOWFLAKES.map((flake, index) => {
              const flakeStyle = {
                left: flake.left,
                top: 0,
                "--flake-duration": flake.duration,
                "--flake-delay": flake.delay,
                "--flake-drift": flake.drift,
                "--flake-opacity": flake.opacity,
              } as CSSProperties;

              return (
                <span
                  key={index}
                  style={flakeStyle}
                  className={`animate-snowfall absolute rounded-full bg-sky-400/50 dark:bg-white/75 ${flake.sizeClass}`}
                />
              );
            })}
          </div>
        </>
      )}

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center justify-center gap-4 px-5 py-8 text-center sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-left">
        <div className="sm:order-2">
          <SocialLinks variant="footer" />
        </div>

        <p className="text-xs text-neutral-600 dark:text-neutral-300 sm:order-1">
          Built by{" "}
          <span className="font-medium text-neutral-950 dark:text-neutral-100">
            Tejesh Naidu Kona
          </span>{" "}
          &middot; &copy; 2026
        </p>
      </div>
    </footer>
  );
}
