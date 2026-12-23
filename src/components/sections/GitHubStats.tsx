import { ArrowUpRight } from "lucide-react";
import { getGitHubStats } from "@/lib/github";
import { BlurFade } from "@/components/motion/BlurFade";
import { ContributionGrid } from "@/components/ui/ContributionGrid";

const GITHUB_PROFILE_URL = "https://github.com/TejeshNaiduKona";

/**
 * Minimal Suspense fallback skeleton matching the borderless GitHub Activity block.
 */
export function GitHubStatsSkeleton() {
  return (
    <div
      aria-label="Loading GitHub activity"
      className="mx-auto mt-14 w-full max-w-3xl px-5 sm:px-6"
    >
      <div className="flex items-baseline justify-between border-b border-dashed border-neutral-200 pb-3 dark:border-neutral-800">
        <div className="h-7 w-36 animate-pulse rounded bg-neutral-200/80 dark:bg-neutral-800" />
        <div className="h-4 w-24 animate-pulse rounded bg-neutral-200/80 dark:bg-neutral-800" />
      </div>
      <div className="mt-5 h-[118px] w-full animate-pulse rounded-md bg-neutral-100 dark:bg-neutral-900" />
      <div className="mt-3 flex items-center justify-between">
        <div className="h-3.5 w-44 animate-pulse rounded bg-neutral-200/80 dark:bg-neutral-800" />
        <div className="h-3.5 w-28 animate-pulse rounded bg-neutral-200/80 dark:bg-neutral-800" />
      </div>
    </div>
  );
}

/**
 * Borderless full-width GitHub Activity block rendered inside #projects.
 */
export async function GitHubStats() {
  const stats = await getGitHubStats();

  return (
    <BlurFade inView delay={0.12}>
      <div
        aria-labelledby="open-source-heading"
        className="mx-auto mt-14 w-full max-w-3xl px-5 sm:px-6"
      >
        <div className="flex items-baseline justify-between border-b border-dashed border-neutral-200 pb-3 dark:border-neutral-800">
          <h2
            id="open-source-heading"
            className="font-serif-display text-[28px] font-normal not-italic tracking-tight text-neutral-950 dark:text-neutral-50 sm:text-[34px]"
          >
            GitHub Activity
          </h2>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            <span>View GitHub</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        {stats ? (
          <ContributionGrid
            totalContributions={stats.totalContributions}
            weeks={stats.weeks}
          />
        ) : (
          <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
            Contribution calendar is available once{" "}
            <code className="font-mono">GITHUB_TOKEN</code> is configured.
          </p>
        )}
      </div>
    </BlurFade>
  );
}
