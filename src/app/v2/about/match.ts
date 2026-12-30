/*
 * Manchester United's match to show: the one that's on, today's, or the last
 * one, in whichever competition it was. v1's own football.ts only looks at the
 * league and Europe, and is left as it is. From ESPN's public schedules.
 */

const API = "https://site.api.espn.com/apis/site/v2/sports/soccer";
export const UNITED = "360";
const IST = "Asia/Kolkata";

export type Cup = "league" | "europe" | "fa" | "other";
export type Team = { id: string; abbr: string; name: string; score: string };
export type Match = {
  cup: Cup;
  competition: string;
  state: "live" | "today" | "last";
  // "Sun 20 Dec", and what a scoreboard's clock would say: the minute, the
  // kick-off, or that it's over
  day: string;
  clock: string;
  home: Team;
  away: Team;
  result: "win" | "draw" | "lose";
};

type Side = {
  homeAway: "home" | "away";
  winner?: boolean;
  score?: { displayValue?: string } | string;
  team: {
    id: string;
    abbreviation?: string;
    shortDisplayName?: string;
    displayName: string;
  };
};
export type Event = {
  date: string;
  league?: { name?: string };
  competitions: {
    status: {
      displayClock?: string;
      type: {
        state: "pre" | "in" | "post";
        completed?: boolean;
        shortDetail?: string;
      };
    };
    competitors: Side[];
  }[];
};

const get = async <T>(path: string, every: number): Promise<T | null> => {
  try {
    const r = await fetch(`${API}/${path}`, { next: { revalidate: every } });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null;
  }
};
export const schedule = async (path: string) =>
  (await get<{ events?: Event[] }>(path, 60))?.events ?? [];

const show = (iso: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: IST, ...o })
    .format(new Date(iso))
    .replace(",", "")
    .replace("Sept", "Sep");
const dayOf = (iso: string) =>
  show(iso, { weekday: "short", day: "numeric", month: "short" });

// ESPN has its own short names for the two clubs in Manchester
const SHORT: Record<string, string> = { [UNITED]: "MUN", "382": "MCI" };
const team = ({ team: t, score }: Side): Team => ({
  id: t.id,
  abbr:
    SHORT[t.id] ?? (t.abbreviation ?? t.displayName).slice(0, 3).toUpperCase(),
  name: t.shortDisplayName ?? t.displayName,
  score: (typeof score === "string" ? score : score?.displayValue) ?? "",
});
const cupOf = (name: string): Cup =>
  /premier league/i.test(name)
    ? "league"
    : /champions/i.test(name)
      ? "europe"
      : /\bfa cup/i.test(name)
        ? "fa"
        : "other";
export const stateOf = (e: Event) => e.competitions[0].status.type.state;

// a cup tie can also end after extra time, or on penalties
const over = (s = "") =>
  /pen/i.test(s) ? "Pens" : /aet/i.test(s) ? "AET" : "FT";

export function match(e: Event): Match {
  const { competitors, status } = e.competitions[0];
  const home = competitors.find((c) => c.homeAway === "home")!;
  const away = competitors.find((c) => c.homeAway === "away")!;
  const [us, them] = home.team.id === UNITED ? [home, away] : [away, home];
  const now = stateOf(e);
  const competition = e.league?.name ?? "";
  return {
    cup: cupOf(competition),
    competition: competition.replace(/^(English|UEFA) /, ""),
    state: now === "in" ? "live" : now === "pre" ? "today" : "last",
    day: dayOf(e.date),
    clock:
      now === "in"
        ? (status.type.shortDetail ?? "Live")
        : now === "pre"
          ? show(e.date, { hour: "2-digit", minute: "2-digit" })
          : over(status.type.shortDetail),
    home: team(home),
    away: team(away),
    result: us.winner ? "win" : them.winner ? "lose" : "draw",
  };
}

const PLAYED = ["eng.1", "uefa.champions", "eng.fa", "eng.league_cup"];
const byDate = (a: Event, b: Event) => +new Date(a.date) - +new Date(b.date);
export const finished = async () =>
  (
    await Promise.all(
      PLAYED.map((l) => schedule(`${l}/teams/${UNITED}/schedule`)),
    )
  )
    .flat()
    // one that was called off is "post" too, without being completed
    .filter((e) => e.competitions[0].status.type.completed)
    .sort(byDate);

export async function matchNow(): Promise<Match | null> {
  const [played, ahead] = await Promise.all([
    finished(),
    schedule(`all/teams/${UNITED}/schedule?fixture=true`),
  ]);
  const today = dayOf(new Date().toISOString());
  const e =
    ahead.find((x) => stateOf(x) === "in") ??
    ahead.find((x) => stateOf(x) === "pre" && dayOf(x.date) === today) ??
    played.at(-1);
  return e ? match(e) : null;
}

// a club's colour, for the edges of the Champions League's box
export async function colours(ids: string[]): Promise<string[]> {
  type Teams = {
    sports: {
      leagues: { teams: { team: { id: string; color?: string } }[] }[];
    }[];
  };
  const all = await get<Teams>("uefa.champions/teams", 86400);
  const list = all?.sports?.[0]?.leagues?.[0]?.teams ?? [];
  return ids.map((id) => {
    const c = list.find((t) => t.team.id === id)?.team.color;
    return c && /^[0-9a-f]{6}$/i.test(c) ? `#${c}` : "#8f9bff";
  });
}
