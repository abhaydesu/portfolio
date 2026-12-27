import { safe } from "../work";
import type { Match, Team } from "./match";

/*
 * The score, drawn as the box in the corner of the television is for that
 * competition, but for the clock. Each is one SVG, so it can be any size.
 */

const art = (name: string) => `/v2/scores/${name}.png`;
type At = {
  size: number;
  fill?: string;
  weight?: number;
  font?: string;
  gap?: number;
};
const text = (x: number, y: number, s: string, o: At) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="${o.font ?? "Figtree, Satoshi"}, sans-serif" font-weight="${o.weight ?? 800}" font-size="${o.size}" fill="${o.fill ?? "#fff"}"${o.gap ? ` letter-spacing="${o.gap}" dx="${o.gap / 2}"` : ""}>${safe(s)}</text>`;
const svg = (
  kind: string,
  w: number,
  h: number,
  inside: string,
  x = 0,
  y = 0,
) =>
  `<svg class="box ${kind}" style="--i:1;--bw:${w};--bh:${h}" viewBox="${x} ${y} ${w} ${h}" aria-hidden="true">${inside}</svg>`;

// the league's clubs: the bar, its lettering, and the bolt at its end
const CLUBS: Record<string, [string, string, string]> = {
  ARS: ["#e20a17", "#fff", "#8f0410"],
  AVL: ["#4b0f24", "#fff", "#94c6ec"],
  BHA: ["#fff", "#0a4fb0", "#3f97ea"],
  BOU: ["#d5121e", "#000", "#000"],
  BRE: ["#bb1730", "#fff", "#000"],
  CHE: ["#1a1a9c", "#fff", "#5aa2ff"],
  COV: ["#86cbee", "#0c2340", "#fff"],
  CRY: ["#1c3fa6", "#fff", "#e0202d"],
  EVE: ["#1d3f97", "#fff", "#6f9cf0"],
  FUL: ["#fff", "#000", "#000"],
  HUL: ["#f7941d", "#000", "#000"],
  IPS: ["#3f74f5", "#fff", "#e0202d"],
  LEE: ["#fff", "#1d3f97", "#ffd21f"],
  LIV: ["#d30f22", "#fff", "#84000f"],
  MCI: ["#6fb2e4", "#fff", "#b7dcf6"],
  MUN: ["#da1a22", "#fff", "#000"],
  NEW: ["#fff", "#000", "#000"],
  NFO: ["#dc1226", "#fff", "#84000f"],
  SUN: ["#e01b2b", "#fff", "#000"],
  TOT: ["#f3f4f8", "#12204d", "#a9b0c2"],
};

// the bar on the left; the other side's is the same, turned round
const BOLT = "M80 13H102L95 27H103L89 49H76L85 33H74Z";
const bar = (t: Team, side: 1 | -1) => {
  const [bg, ink, bolt] = CLUBS[t.abbr] ?? ["#5b2a9c", "#fff", "#8a4bdc"];
  const turn = side > 0 ? "" : ' transform="matrix(-1 0 0 1 300 0)"';
  return `<g${turn}><path d="M14 13H94L86 27H94L80 49H14Q10 49 10 45V17Q10 13 14 13Z" fill="${bg}"/><path d="${BOLT}" fill="${bolt}"/></g>${text(side > 0 ? 44 : 256, 40, t.abbr, { size: 25, fill: ink, weight: 900 })}`;
};
const league = (m: Match) =>
  svg(
    "pl",
    280,
    48,
    `<path d="M92 7H208V55H92Z" fill="#37003c"/>
${bar(m.home, 1)}${bar(m.away, -1)}
<image href="${art("lion")}" x="133" y="10" width="34" height="42.300"/>
${m.home.score && text(117, 45.5, m.home.score, { size: 40, weight: 900 })}${m.away.score && text(183, 45.5, m.away.score, { size: 40, weight: 900 })}`,
    10,
    7,
  );

const europe = (m: Match, [home, away]: string[]) =>
  svg(
    "ucl",
    254,
    44,
    `<defs><linearGradient id="ucl"><stop stop-color="#3a0ca8"/><stop offset=".5" stop-color="#1b0560"/><stop offset="1" stop-color="#3a0ca8"/></linearGradient></defs>
<path d="M0 0H44V44H0Z" fill="#2b1fd0"/><image href="${art("ball")}" x="6" y="6" width="32" height="32"/>
<g transform="translate(-82 0)"><path d="M126 0H336V44H126Z" fill="url(#ucl)"/><path d="M126 0H132V44H126Z" fill="${home}"/><path d="M330 0H336V44H330Z" fill="${away}"/>
${m.home.score ? "" : text(231, 30, "v", { size: 22, weight: 600 })}<path d="M231 11V33" ${m.home.score ? "" : 'opacity="0"'} stroke="#fff" stroke-opacity=".28" stroke-width="1.500"/><path d="M199 14Q205 22 199 30M263 14Q257 22 263 30" fill="none" stroke="#8d7bff" stroke-opacity=".6" stroke-width="1.500"/>
${text(166, 31, m.home.abbr, { size: 24, weight: 600, gap: 1 })}${text(297, 31, m.away.abbr, { size: 24, weight: 600, gap: 1 })}
${text(216, 31, m.home.score, { size: 26, weight: 700 })}${text(246, 31, m.away.score, { size: 26, weight: 700 })}</g>`,
  );

// no real one to go by: the cup's board at the side of the pitch, as a box.
// The other cups get it too, in the League Cup's green and without the trophy
const cup = (m: Match) => {
  const fa = m.cup === "fa";
  const [dark, light] = fa ? ["#0c1c55", "#d3121f"] : ["#0a3b2a", "#0f8a5a"];
  const x = fa ? 0 : -52;
  return svg(
    "cup",
    282 + x,
    44,
    `<g transform="translate(${x} 0)"><rect x="${fa ? 0 : 52}" y="8" width="${fa ? 282 : 230}" height="44" rx="5" fill="#fff"/><rect x="55" y="11" width="224" height="38" rx="2.500" fill="${light}"/>
${fa ? `<path d="M5.500 11H52V49H5.500Q3 49 3 46.500V13.500Q3 11 5.500 11Z" fill="${dark}"/><image href="${art("cup")}" x="13.500" y="13" width="28" height="35"/>` : ""}
<rect x="135" y="11" width="64" height="38" fill="#fff"/><path d="M167 17V43" ${m.home.score ? "" : 'opacity="0"'} stroke="${dark}" stroke-opacity=".25" stroke-width="1.500"/>
${text(95, 39, m.home.abbr, { size: 25 })}${text(239, 39, m.away.abbr, { size: 25 })}
${m.home.score ? "" : text(167, 39, "v", { size: 25, fill: dark, weight: 700 })}${text(151, 41, m.home.score, { size: 31, fill: dark, weight: 900 })}${text(183, 41, m.away.score, { size: 31, fill: dark, weight: 900 })}</g>`,
    0,
    8,
  );
};

export const scorebox = (m: Match, edges: string[]) =>
  m.cup === "league"
    ? league(m)
    : m.cup === "europe"
      ? europe(m, edges)
      : cup(m);
