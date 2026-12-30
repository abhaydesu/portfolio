import {
  UNITED,
  type Event,
  finished,
  match,
  schedule,
  stateOf,
} from "../v2/about/match";

/*
 * The football shirt on the shop's balcony. It's out from the day before a
 * match until it's over, and stays out the day after if United won. After a
 * draw or a defeat it's taken in.
 */

const HOUR = 3600_000;
const BEFORE = 24 * HOUR;
const AFTER = 40 * HOUR;

export type Shirt = {
  state: "soon" | "live" | "won";
  // when it kicks off, in milliseconds. The page works out how long that is from now
  at: number;
  them: string;
  us?: string;
  they?: string;
};

const on = (e: Event, state: Shirt["state"]): Shirt => {
  const m = match(e);
  const [us, them] = m.home.id === UNITED ? [m.home, m.away] : [m.away, m.home];
  const at = +new Date(e.date);
  return state === "soon"
    ? { state, at, them: them.name }
    : { state, at, them: them.name, us: us.score, they: them.score };
};

export async function shirt(now = Date.now()): Promise<Shirt | null> {
  try {
    const [ahead, played] = await Promise.all([
      schedule(`all/teams/${UNITED}/schedule?fixture=true`),
      finished(),
    ]);
    const live = ahead.find((e) => stateOf(e) === "in");
    if (live) return on(live, "live");
    const next = ahead.find(
      (e) => stateOf(e) === "pre" && +new Date(e.date) - now < BEFORE,
    );
    if (next) return on(next, "soon");
    const last = played.at(-1);
    if (!last || now - +new Date(last.date) > AFTER) return null;
    return match(last).result === "win" ? on(last, "won") : null;
  } catch {
    return null;
  }
}
