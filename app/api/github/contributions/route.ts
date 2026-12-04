import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export type ContributionDay = { date: string; weekday: number; contributionCount: number };
export type ContributionWeek = { contributionDays: ContributionDay[] };
export type GitHubContributionsPayload = {
  username: string; year: number; totalContributions: number; weeks: ContributionWeek[];
  busiestDay: { date: string; count: number }; activeDays: number;
  longestStreak: number; currentStreak: number; source: "live";
};

export async function GET(request: NextRequest) {
  const params = new URL(request.url).searchParams;
  const username = params.get("username") || "shivengoomer";
  const today = new Date().toISOString().slice(0, 10);
  const currentYear = Number(today.slice(0, 4));
  const year = Number(params.get("year") || currentYear);
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,38})$/.test(username) || !Number.isInteger(year) || year < 2008 || year > currentYear) {
    return NextResponse.json({ error: "Invalid GitHub username or year." }, { status: 400 });
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const url = `https://uvdvlzzjiciqsfkl7u37nnhnsm0sleur.lambda-url.eu-central-1.on.aws?username=${encodeURIComponent(username)}&year=${year}`;
    const response = await fetch(url, { signal: controller.signal, headers: { Accept: "application/json" }, next: { revalidate: 3600 } });
    if (!response.ok) throw new Error("GitHub calendar unavailable");
    const json = await response.json();
    const raw = json?.user?.contributionsCollection?.contributionCalendar;
    if (!Array.isArray(raw?.weeks) || !raw.weeks.length) throw new Error("Invalid calendar");
    const seen = new Set<string>();
    const weeks: ContributionWeek[] = raw.weeks.map((week: ContributionWeek) => {
      if (!Array.isArray(week.contributionDays)) throw new Error("Invalid calendar week");
      return { contributionDays: week.contributionDays.filter(day => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day.date) || !Number.isInteger(day.contributionCount) || day.contributionCount < 0) throw new Error("Invalid contribution day");
        const date = new Date(`${day.date}T12:00:00Z`);
        if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day.date || seen.has(day.date)) throw new Error("Invalid contribution date");
        seen.add(day.date);
        return day.date.startsWith(`${year}-`) && day.date <= today;
      }).map(day => ({ date: day.date, contributionCount: day.contributionCount, weekday: new Date(`${day.date}T12:00:00Z`).getUTCDay() })) };
    }).filter((week: ContributionWeek) => week.contributionDays.length);
    const days = weeks.flatMap(week => week.contributionDays).sort((a, b) => a.date.localeCompare(b.date));
    if (!days.length) throw new Error("Empty calendar");
    let total = 0, activeDays = 0, longestStreak = 0, streak = 0;
    let busiestDay = { date: days[0].date, count: 0 };
    days.forEach((day, index) => {
      total += day.contributionCount;
      const contiguous = index === 0 || new Date(`${day.date}T12:00:00Z`).getTime() - new Date(`${days[index - 1].date}T12:00:00Z`).getTime() === 86400000;
      if (day.contributionCount > 0) { activeDays++; streak = (contiguous ? streak : 0) + 1; longestStreak = Math.max(longestStreak, streak); }
      else streak = 0;
      if (day.contributionCount > busiestDay.count) busiestDay = { date: day.date, count: day.contributionCount };
    });
    const yesterday = new Date(`${today}T12:00:00Z`); yesterday.setUTCDate(yesterday.getUTCDate() - 1);
    const lastActive = [...days].reverse().find(day => day.contributionCount > 0);
    let currentStreak = 0;
    if (year === currentYear && lastActive && lastActive.date >= yesterday.toISOString().slice(0, 10)) {
      const index = days.indexOf(lastActive);
      for (let i = index; i >= 0 && days[i].contributionCount > 0; i--) {
        if (i < index && new Date(`${days[i + 1].date}T12:00:00Z`).getTime() - new Date(`${days[i].date}T12:00:00Z`).getTime() !== 86400000) break;
        currentStreak++;
      }
    }
    const payload: GitHubContributionsPayload = { username, year, totalContributions: total, weeks, busiestDay, activeDays, longestStreak, currentStreak, source: "live" };
    return NextResponse.json(payload, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
  } catch {
    return NextResponse.json({ error: "GitHub activity is temporarily unavailable." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  } finally { clearTimeout(timeout); }
}
