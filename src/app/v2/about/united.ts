import { safe } from "../work";
import { colours, matchNow, type Match } from "./match";
import { scorebox } from "./scorebox";

/*
 * The match, inside the sentence: "I follow [score] Manchester United". The
 * page's own script opens the word's line (.peek), and once it's open the box
 * reacts to how the match went (about-lab/react.js).
 */

// how the box behaves: a win, a draw, a loss, a match that's on, or one to come
export const reaction = (m: Match) =>
  m.state === "last" ? m.result : m.state === "live" ? "live" : "soon";

export const box = async (m: Match) =>
  scorebox(m, m.cup === "europe" ? await colours([m.home.id, m.away.id]) : []);

export async function united() {
  const m = await matchNow().catch(() => null);
  let score = "";
  let says = "Manchester United";
  if (m) {
    score = `<span class="slot" aria-hidden="true"><span class="pics">${await box(m)}</span></span>`;
    const when = {
      live: "playing now",
      today: `today at ${m.clock}`,
      last: m.day,
    };
    says += `. ${m.competition}: ${m.home.name} ${m.home.score || "v"}${m.home.score && "–"}${m.away.score} ${m.away.name}, ${when[m.state]}`;
  }
  return `<button type="button" class="peek united"${m ? ` data-react="${reaction(m)}"` : ""} aria-label="${safe(says)}">${score || `<span class="slot"><span class="pics"></span></span>`}Manchester United</button>`;
}
