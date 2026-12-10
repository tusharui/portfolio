export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type ContributionsData = {
  total: number;
  contributions: ContributionDay[];
};

export const GITHUB_USERNAME = "tusharui";

const REVALIDATE_SECONDS = 3600;

/**
 * Last-year contribution calendar for tusharui.
 * Never throws — an unreachable API degrades to an empty calendar.
 */
export async function getContributions(): Promise<ContributionsData> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    if (!res.ok) throw new Error(`Contributions API ${res.status}`);

    const json = await res.json();
    const contributions: ContributionDay[] = (json.contributions ?? []).map(
      (c: { date: string; count: number; level: number }) => ({
        date: c.date,
        count: c.count,
        level: c.level,
      }),
    );

    return {
      total:
        json.total?.lastYear ??
        contributions.reduce((sum: number, c) => sum + c.count, 0),
      contributions,
    };
  } catch (error) {
    console.error("Contributions fetch failed:", error);
    return { total: 0, contributions: [] };
  }
}
