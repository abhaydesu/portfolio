// The sky behind the About page: the street's utility poles and wires against
// it, with a moon or a sun. Drawn the way the home page's street is (town.mjs):
// flat opaque shapes, one thin line round everything, a darker side, and the
// pole itself to the same measurements, only in blues instead of greys. And
// like that street it never moves.
//
// It lives inside #blue, the blue that opens out of the About sign and slides
// away to Work, so it comes and goes with the page and needs no timing of its
// own. 900 units are the height of the window; x is measured from the right.

const n = (v: number) => +v.toFixed(1);
type At = [number, number];

const path = (c: string, d: string) => `<path class="${c}" d="${d}"/>`;
const poly = (c: string, ...pts: At[]) =>
  path(c, `M${pts.map((p) => p.map(n).join(" ")).join("L")}Z`);
const rect = (c: string, x0: number, x1: number, y0: number, y1: number) =>
  poly(c, [x0, y0], [x1, y0], [x1, y1], [x0, y1]);
const line = (c: string, ...pts: At[]) =>
  path(c, `M${pts.map((p) => p.map(n).join(" ")).join("L")}`);

// ---- poles: metres up a pole, at so many units a metre ----------------------
const HORIZON = 715;
const EYE = 1.5;
const TOP = 12.2;
const ARMS: At[] = [
  [11.7, 1],
  [11, 1],
  [9.9, 0.75],
];
type Pole = { x: number; m: number };
const NEAR: Pole = { x: -176, m: 62 };
const FAR: Pole = { x: -392, m: 51 };

const up = (p: Pole, y: number) => HORIZON - (y - EYE) * p.m;
const pins = (w: number) => [-w, -w * 0.45, w];
// the top of an insulator, where a wire is tied
const tie = (p: Pole, arm: number, pin: number): At => [
  p.x + pins(ARMS[arm][1])[pin] * p.m,
  up(p, ARMS[arm][0] + 0.22),
];

function pole(p: Pole, foot: number, kit: boolean) {
  const X = (x: number) => p.x + x * p.m;
  const Y = (y: number) => up(p, y);
  const w = (y: number) => 0.125 + (TOP - y) * 0.0052;
  const shaft = (c: string, k: number) =>
    poly(
      c,
      [X(w(foot) * k), Y(foot)],
      [X(w(foot)), Y(foot)],
      [X(w(TOP)), Y(TOP)],
      [X(w(TOP) * k), Y(TOP)],
    );
  let out = shaft("w", -1) + shaft("e", 0.25);
  if (kit)
    for (let y = 2.6, i = 0; y < 8.4; y += 0.45, i++) {
      const s = i % 2 ? 1 : -1;
      out += line("l", [X(s * w(y)), Y(y)], [X(s * 0.3), Y(y)]);
    }
  for (const [y, a] of ARMS) {
    out +=
      line("l", [X(-0.5), Y(y)], [X(0), Y(y - 0.45)], [X(0.5), Y(y)]) +
      rect("w", X(-a - 0.1), X(a + 0.1), Y(y + 0.1), Y(y));
    for (const k of pins(a))
      out +=
        rect("w", X(k - 0.05), X(k + 0.05), Y(y + 0.26), Y(y + 0.1)) +
        line("l", [X(k - 0.07), Y(y + 0.17)], [X(k + 0.07), Y(y + 0.17)]);
  }
  if (!kit) return out;
  // transformer and junction box
  const x = 0.46;
  const y = 8.55;
  out +=
    rect("w", X(x - 0.3), X(x + 0.3), Y(y + 0.95), Y(y)) +
    rect("e", X(x + 0.08), X(x + 0.3), Y(y + 0.95), Y(y));
  for (const h of [0.12, 0.82])
    out += line("l", [X(x - 0.3), Y(y + h)], [X(x + 0.3), Y(y + h)]);
  out += rect("w", X(x - 0.22), X(x + 0.22), Y(y + 1.03), Y(y + 0.95));
  for (const k of [-0.14, 0.14])
    out += rect("w", X(x + k - 0.04), X(x + k + 0.04), Y(y + 1.2), Y(y + 1.03));
  return out + rect("w", X(-0.5), X(-0.14), Y(7.3), Y(6.7));
}

// ---- wires ------------------------------------------------------------------
type Wire = [At, At, At];
const hang = (a: At, b: At, sag: number): Wire => [
  a,
  [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag],
  b,
];
const wire = ([a, q, b]: Wire) =>
  path("y", `M${a.map(n).join(" ")}Q${q.map(n).join(" ")} ${b.map(n).join(" ")}`);
const along = ([a, q, b]: Wire, t: number): At => [
  (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * q[0] + t * t * b[0],
  (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * q[1] + t * t * b[1],
];

const span: Wire[] = [];
const wires: Wire[] = [];
for (const arm of [0, 1, 2])
  for (const pin of [0, 1, 2]) {
    const near = tie(NEAR, arm, pin);
    const far = tie(FAR, arm, pin);
    span.push(hang(far, near, 34 + pin * 5));
    // off to the right, and away over the words to a pole nearer than either
    wires.push(
      hang(near, [near[0] + 420, near[1] - 54 + pin * 12], 44 + pin * 5),
      hang(far, [-2300 + pin * 40, -34 + arm * 30 - pin * 20], 66 - pin * 4),
    );
  }

// ---- what's in the sky ------------------------------------------------------
// flat-bottomed, in one line, with the shade gathered along the foot of it
const cloud = (x: number, y: number, k: number, flip = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k * flip} ${k})">${path(
    "k",
    "M-92 0C-108 0 -112 -20 -96 -25C-98 -46 -72 -56 -58 -44C-52 -76 -6 -84 8 -54C24 -68 52 -58 50 -36C68 -44 88 -30 83 -17C100 -18 102 0 86 0Z",
  )}${path("h", "M-58 -44C-50 -40 -46 -34 -46 -28M8 -54C0 -52 -6 -46 -8 -40M50 -36C44 -36 38 -32 36 -28")}</g>`;

const bird = ([x, y]: At, flip: number, k: number) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${k * flip} ${k})">${path("b", "M-1.6 0V-3M1.6 0V-3")}${path(
    "f",
    "M-9 -11.6L-6.6 -13C-6 -15.6 -1.8 -15.8 -.8 -12.6C3.4 -11.8 5.6 -8.4 6.4 -5.6L12.6 -1.8L10.8 -.6L5 -3.2C1.6 -1.6 -4.4 -1.8 -6.2 -5.6C-7 -7.4 -7 -9.4 -6.8 -10.8Z",
  )}</g>`;

// the top wire, away over the words, is where they sit
const run = wires[1];

const MOON = `${path("f", "M5 -20A21 21 0 1 0 20 8A17 17 0 0 1 5 -20Z")}`;
const STARS = [
  [-552, 84, 1.5],
  [-468, 48, 1.2],
  [-296, 64, 1.5],
  [-790, 66, 1.2],
]
  .map(([x, y, r]) => `<circle class="f" cx="${x}" cy="${y}" r="${r}"/>`)
  .join("");

// the poles go off into nothing low down, where the car hides them once it's parked
const HAZE = `<defs><linearGradient id="haze-fall" gradientUnits="userSpaceOnUse" x1="0" y1="560" x2="0" y2="740"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="haze" maskUnits="userSpaceOnUse" x="-1440" y="0" width="1440" height="900"><rect x="-1440" width="1440" height="900" fill="url(#haze-fall)" stroke="none"/></mask></defs>`;

const sky = (day: boolean) =>
  `<svg id="sky" viewBox="-1440 0 1440 900" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">${HAZE}${
    day ? "" : STARS
  }<g transform="translate(-372 104)">${day ? `<circle class="f" r="20"/>` : MOON}</g>${cloud(-664, 132, 0.62)}${cloud(-96, 206, 0.95, -1)}${cloud(-322, 372, 1.25)}${wires.map(wire).join("")}${span.map(wire).join("")}<g mask="url(#haze)">${pole(FAR, 0, false)}${pole(NEAR, 0, true)}</g>${bird(along(run, 0.062), 1, 0.95)}${bird(along(run, 0.074), -1, 0.88)}</svg>`;

const STYLE = `<style>
#sky{display:none}
@media (min-width:900px) and (min-aspect-ratio:1/1){
 #sky{position:absolute;top:0;right:0;display:block;width:160svh;height:100svh;overflow:visible;pointer-events:none;will-change:transform;stroke:#5b80dd;stroke-width:1.25;stroke-linejoin:round;stroke-linecap:round;fill:none;transition:opacity .26s}
 #sky .w{fill:#2353ca}#sky .e{fill:#1a45b4;stroke:none}#sky .l{stroke-width:.95}#sky .y{stroke:#4f76d9;stroke-width:1.1}
 #sky .k{fill:#2151c9;stroke:#3f69d3;stroke-width:1.1}#sky .h{stroke:#3a64d0;stroke-width:.9}#sky .f{fill:#6f90e4;stroke:none}#sky .b{stroke:#6f90e4;stroke-width:1.1}
 /* once the page has arrived the blue stays, under the car, while the rest of the home page around it is hidden */
 #blue{overflow:hidden;pointer-events:none}
 html[data-view=about]:not([data-moving]) #blue{display:block;visibility:visible;z-index:0}
 [data-open] #sky{opacity:0}[data-peek] #sky{opacity:.4}
}
@media (prefers-reduced-motion:reduce){#sky{transition:none}}
</style>`;

// daylight in Bangalore, by the clock if the forecast didn't come
const daylight = () => {
  const hour = (new Date().getUTCHours() + 5.5) % 24;
  return hour >= 6 && hour < 18.5;
};

export const withSky = (html: string, day = daylight()) =>
  html
    .replace("</head>", () => `${STYLE}</head>`)
    .replace('<div id="blue"></div>', () => `<div id="blue">${sky(day)}</div>`);
