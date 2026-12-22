import { ArrowUpRight } from "lucide-react";
import { getGitHubStats } from "@/lib/github";
import { ContributionGrid } from "@/components/ui/ContributionGrid";

const GITHUB_PROFILE_URL = "https://github.com/TejeshNaiduKona";

function GitHubMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-3.5 shrink-0"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

/**
 * Minimal Suspense fallback skeleton matching the GitHubStats card height.
 */
export function GitHubStatsSkeleton() {
  return (
    <section
      aria-label="Loading GitHub open source stats"
      className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-6"
    >
      <div className="overflow-hidden rounded-2xl border border-neutral-200/90 bg-neutral-50/60 dark:border-neutral-800/80 dark:bg-[#111111]">
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 md:flex-row">
          <div className="space-y-3 md:w-[205px]">
            <div className="h-3 w-20 animate-pulse rounded bg-neutral-200/80 dark:bg-neutral-800" />
            <div className="h-12 w-28 animate-pulse rounded bg-neutral-200/80 dark:bg-neutral-800" />
            <div className="h-8 w-44 animate-pulse rounded bg-neutral-200/80 dark:bg-neutral-800" />
          </div>
          <div className="h-[116px] flex-1 animate-pulse rounded-lg bg-neutral-200/60 dark:bg-neutral-800/60" />
        </div>
        <div className="grid grid-cols-2 border-t border-neutral-200/80 dark:border-neutral-800/80 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }, (_, idx) => (
            <div key={idx} className="space-y-2 px-5 py-4">
              <div className="h-2.5 w-16 animate-pulse rounded bg-neutral-200/80 dark:bg-neutral-800" />
              <div className="h-4 w-12 animate-pulse rounded bg-neutral-200/80 dark:bg-neutral-800" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Server Component rendering live GitHub contribution metrics, heatmap,
 * and recently pushed repositories.
 */
export async function GitHubStats() {
  const stats = await getGitHubStats();

  if (!stats) {
    return (
      <section
        id="open-source"
        aria-labelledby="open-source-heading"
        className="mx-auto w-full max-w-3xl scroll-mt-20 px-5 py-12 sm:px-6"
      >
        <div className="flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-neutral-200/90 bg-neutral-50/60 p-6 dark:border-neutral-800/80 dark:bg-[#111111] sm:flex-row sm:items-center sm:p-7">
          <div className="space-y-1.5">
            <h2
              id="open-source-heading"
              className="text-xs text-neutral-500"
            >
              Open source
            </h2>
            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
              View live contributions and repositories on GitHub
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Live contribution telemetry activates automatically when{" "}
              <code className="font-mono">GITHUB_TOKEN</code> is configured.
            </p>
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-200/90 bg-white px-4 py-2 font-mono text-xs font-medium text-neutral-900 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-700"
          >
            <GitHubMark />
            <span>@TejeshNaiduKona</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>
    );
  }

  const statItems = [
    { label: "Current streak", value: `${stats.currentStreak}d` },
    { label: "Longest streak", value: `${stats.longestStreak}d` },
    { label: "Best day", value: stats.bestDay.label },
    { label: "Most active on", value: stats.mostActiveWeekday },
    { label: "Public repos", value: String(stats.publicRepos) },
    { label: "On GitHub since", value: String(stats.memberSinceYear) },
  ] as const;

  return (
    <section
      id="open-source"
      aria-labelledby="open-source-heading"
      className="mx-auto w-full max-w-3xl scroll-mt-20 px-5 py-12 sm:px-6"
    >
      <div className="overflow-hidden rounded-2xl border border-neutral-200/90 bg-neutral-50/60 dark:border-neutral-800/80 dark:bg-[#111111]">
        {/* Band 1: Overview + Contribution Heatmap */}
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 md:flex-row md:items-start">
          <div className="shrink-0 md:w-[205px]">
            <h2 id="open-source-heading" className="text-xs text-neutral-500">
              Open source
            </h2>
            <p className="mt-2 font-serif-display text-5xl not-italic leading-none tracking-tight text-neutral-950 tabular-nums dark:text-neutral-50 sm:text-[52px]">
              {stats.totalContributions.toLocaleString("en-US")}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-neutral-500 dark:text-neutral-400">
              contributions in the last year, building AI &amp; software.
            </p>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-neutral-900 transition-opacity hover:opacity-75 dark:text-neutral-100"
            >
              <GitHubMark />
              <span>@TejeshNaiduKona</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="min-w-0 flex-1">
            <ContributionGrid weeks={stats.weeks} />
          </div>
        </div>

        {/* Band 2: 6-Stat Strip */}
        <div className="grid grid-cols-2 divide-y divide-neutral-200/80 border-t border-neutral-200/80 dark:divide-neutral-800/80 dark:border-neutral-800/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:grid-cols-6">
          {statItems.map((item) => (
            <div key={item.label} className="px-4 py-4">
              <p className="text-[11px] text-neutral-500">{item.label}</p>
              <p className="mt-1 whitespace-nowrap text-sm font-medium text-neutral-900 tabular-nums dark:text-neutral-100">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
