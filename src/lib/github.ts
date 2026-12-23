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
  weeks: readonly ContributionWeek[];
}

interface GraphQLResponse {
  data?: {
    user?: {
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

const GITHUB_GRAPHQL_QUERY = `
  query ($login: String!) {
    user(login: $login) {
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

/**
 * Fetches GitHub GraphQL contribution calendar strictly server-side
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
      signal: AbortSignal.timeout(5000),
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

    return {
      totalContributions: calendar.totalContributions,
      weeks,
    };
  } catch {
    return null;
  }
}
