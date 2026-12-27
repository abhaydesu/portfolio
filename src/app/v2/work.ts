import { projects, type Project } from "@/constants/projects";
import { pieces, type Piece } from "./pieces";
import { techLogo } from "./stack";

export type { Project };

// left out for now: virtual gallery, throtl, aakar, aetos (8, 9, 10, 11). to
// bring one back, add it here, and what's in its row to pieces.ts
const SHOWN = [1, 2, 3, 4, 5, 7, 6];

export const safe = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const pick = (ids: number[]) =>
  ids.flatMap((id) => projects.find((p) => p.id === id) ?? []);

export const slug = (p: Project) =>
  p.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const image = (src: string, width: number) =>
  `/_next/image?url=${encodeURIComponent(src)}&amp;w=${width}&amp;q=75`;

/** in the order they're shown */
export const order = pick(SHOWN);

const ROOT = "/projects/more";
// they're as tall as --h in home.html, which is at most 380px
const SIZES = "(max-width: 899px) 84vw, 640px";

function piece(p: Piece, landing: boolean) {
  const open = `<div class="screen piece" style="--r:${p.ratio.toFixed(4)}">`;
  if ("sign" in p)
    return `${open}<span class="plate ${p.colour}"><b>${safe(p.sign)}</b><span>${safe(p.of)}</span></span></div>`;
  if ("loop" in p)
    // fetched when it's about to be seen, and played while it is: bend.js
    return `${open}<video muted loop playsinline preload="none"${landing ? ` poster="${ROOT}/loops/${p.loop}.webp"` : ""} data-poster="${ROOT}/loops/${p.loop}.webp" src="${ROOT}/loops/${p.loop}.mp4" aria-label="${safe(p.says)}" tabindex="-1"></video></div>`;
  const src = `${ROOT}/${p.image}`;
  return `${open}<img src="${image(src, 1200)}" srcset="${[640, 828, 1200].map((w) => `${image(src, w)} ${w}w`).join(", ")}" sizes="${SIZES}" alt="${safe(p.says)}" decoding="async" loading="lazy" draggable="false"></div>`;
}

const ARROW =
  '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.500 8.500 8.300 1.700M3 1.500h5.500V7"/></svg>';

/** The name is the way to the live thing, which is what people came for. There
 * are two arrows: when one leaves, the other comes in behind it. */
export const named = (p: Project) => {
  const name = safe(p.title.trim());
  return `<a class="open" href="${safe(p.href)}" target="_blank" rel="noopener" aria-label="${name}, live site" data-tag="${safe(new URL(p.href).host)}" data-at="above"><span>${name}</span><i>${ARROW}${ARROW}</i></a>`;
};

export const code = (p: Project) =>
  `<a class="say" href="${safe(p.github)}" target="_blank" rel="noopener">Code</a>`;

const used = (list: string[]) => {
  const items = list
    .map((t) => techLogo(t))
    .filter((x): x is [string, string] => x !== null)
    .map(
      ([label, logo]) =>
        `<li data-tag="${safe(label)}" data-at="above"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${logo}</svg><span class="sr">${safe(label)}</span></li>`,
    )
    .join("");
  return items ? `<ul class="used" aria-label="Tech stack">${items}</ul>` : "";
};

const words = (p: Project) =>
  `<div class="about"><h2 class="name">${named(p)}</h2><p>${safe(p.description.trim().replace(/\.$/, ""))}. <a class="say" href="/v2/work/${slug(p)}" aria-label="Read more about ${safe(p.title.trim())}">Read more</a></p>${used(p.tech)}</div>`;

function job(p: Project, landing: boolean, soon: boolean) {
  const name = safe(p.title.trim());
  const first = `<div class="screen piece" style="--r:1.8"><img src="${image(p.src, 1200)}" srcset="${[640, 828, 1200].map((w) => `${image(p.src, w)} ${w}w`).join(", ")}" sizes="${SIZES}" alt="${name}" decoding="async" draggable="false"${soon ? "" : ' loading="lazy"'}></div>`;
  const rest = (pieces[slug(p)] ?? []).map((q) => piece(q, landing));
  return `<article class="job" id="${slug(p)}">${words(p)}<div class="strip"><div class="pull">${first}${rest.join("")}</div></div></article>`;
}

export const workList = () =>
  order
    .map((p) => `<a href="#${slug(p)}">${safe(p.title.trim())}</a>`)
    .join("");

// if this is the page you land on, the first two are fetched straight away, and
// the loops have their stills before any script runs
export const workCards = (landing: boolean) =>
  order.map((p, i) => job(p, landing, landing && i < 2)).join("");
