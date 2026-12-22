import { cacheLife } from "next/cache";

export type ContributionNumericLevel = 0 | 1 | 2 | 3 | 4;

type GraphQLContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export interface ContributionDay {
  count: number;
  level: ContributionNumericLevel;
  date: string;
  weekday: number;
}

export interface ContributionWeek {
  days: readonly ContributionDay[];
}

export interface GitHubStatsData {
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  bestDay: {
    count: number;
    label: string;
  };
  mostActiveWeekday: string;
  publicRepos: number;
  memberSinceYear: number;
  weeks: readonly ContributionWeek[];
}

interface GraphQLResponse {
  data?: {
    user?: {
      createdAt: string;
      repositories: {
        totalCount: number;
      };
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{
              contributionCount: number;
              contributionLevel: GraphQLContributionLevel;
              date: string;
              weekday: number;
            }>;
          }>;
        };
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
}

const GITHUB_USERNAME = "TejeshNaiduKona";

const LEVEL_MAP: Record<GraphQLContributionLevel, ContributionNumericLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const WEEKDAY_PLURALS = [
  "Sundays",
  "Mondays",
  "Tuesdays",
  "Wednesdays",
  "Thursdays",
  "Fridays",
  "Saturdays",
] as const;

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const GITHUB_GRAPHQL_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      createdAt
      repositories(privacy: PUBLIC, ownerAffiliations: OWNER) {
        totalCount
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              contributionLevel
              date
              weekday
            }
          }
        }
      }
    }
  }
`;

function formatShortDayLabel(dateIso: string, count: number): string {
  if (count === 0) return "0";
  const parsed = new Date(`${dateIso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return String(count);
  const day = parsed.getUTCDate();
  const month = SHORT_MONTHS[parsed.getUTCMonth()] ?? "";
  return `${count} on ${day} ${month}`;
}

/**
 * Fetches live GitHub GraphQL contribution stats strictly server-side
 * using `GITHUB_TOKEN`. Returns `null` on missing token or API failure.
 */
export async function getGitHubStats(): Promise<GitHubStatsData | null> {
  "use cache";
  cacheLife("hours");

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return null;
  }

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "kona-tejesh-naidu-portfolio",
      },
      body: JSON.stringify({
        query: GITHUB_GRAPHQL_QUERY,
        variables: { login: GITHUB_USERNAME },
      }),
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return null;
    }

    const json = (await response.json()) as GraphQLResponse;
    const user = json.data?.user;
    if (!user || (json.errors && json.errors.length > 0)) {
      return null;
    }

    const calendar = user.contributionsCollection.contributionCalendar;
    const weeks: ContributionWeek[] = calendar.weeks.map((week) => ({
      days: week.contributionDays.map((day) => ({
        count: day.contributionCount,
        level: LEVEL_MAP[day.contributionLevel] ?? 0,
        date: day.date,
        weekday: day.weekday,
      })),
    }));

    const flatDays = weeks
      .flatMap((week) => week.days)
      .sort((a, b) => a.date.localeCompare(b.date));

    // Current streak: allow today (latest day) to be unfinished (count === 0)
    // without resetting an active streak ending yesterday.
    let currentStreak = 0;
    if (flatDays.length > 0) {
      let idx = flatDays.length - 1;
      if (flatDays[idx].count === 0) {
        idx -= 1;
      }
      while (idx >= 0 && flatDays[idx].count > 0) {
        currentStreak += 1;
        idx -= 1;
      }
    }

    // Longest streak & best day & weekday aggregation
    let longestStreak = 0;
    let runningStreak = 0;
    let bestDayRecord: ContributionDay = {
      count: 0,
      level: 0,
      date: "",
      weekday: 0,
    };
    const weekdayTotals = [0, 0, 0, 0, 0, 0, 0];

    for (const day of flatDays) {
      if (day.count > 0) {
        runningStreak += 1;
        if (runningStreak > longestStreak) {
          longestStreak = runningStreak;
        }
      } else {
        runningStreak = 0;
      }

      if (day.count > bestDayRecord.count) {
        bestDayRecord = day;
      }

      if (day.weekday >= 0 && day.weekday <= 6) {
        weekdayTotals[day.weekday] += day.count;
      }
    }

    let bestWeekdayIndex = 0;
    for (let i = 1; i < weekdayTotals.length; i += 1) {
      if (weekdayTotals[i] > weekdayTotals[bestWeekdayIndex]) {
        bestWeekdayIndex = i;
      }
    }

    return {
      totalContributions: calendar.totalContributions,
      currentStreak,
      longestStreak,
      bestDay: {
        count: bestDayRecord.count,
        label: formatShortDayLabel(bestDayRecord.date, bestDayRecord.count),
      },
      mostActiveWeekday: WEEKDAY_PLURALS[bestWeekdayIndex] ?? "Mondays",
      publicRepos: user.repositories.totalCount,
      memberSinceYear: new Date(user.createdAt).getUTCFullYear(),
      weeks,
    };
  } catch {
    return null;
  }
}
