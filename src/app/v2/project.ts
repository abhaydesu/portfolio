import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { details, type Bit, type Figure } from "./projects";
import {
  code,
  image,
  order,
  safe,
  slug,
  named,
  type Project,
} from "./work";

const picture = (
  src: string,
  alt: string,
  [width, height]: [number, number],
  sizes: string,
  widths: number[],
) =>
  `<img src="${image(src, widths[1])}" srcset="${widths.map((w) => `${image(src, w)} ${w}w`).join(", ")}" sizes="${sizes}" width="${width}" height="${height}" alt="${safe(alt)}" loading="lazy" decoding="async">`;

const rows = (list: [string, string][]) =>
  `<dl class="card rows">${list.map(([a, b]) => `<div><dt>${safe(a)}</dt><dd>${safe(b)}</dd></div>`).join("")}</dl>`;

function figure(f: Figure) {
  if ("image" in f)
    return `<div class="card">${picture(f.image, f.alt, [f.width, f.height], "(max-width: 1180px) 90vw, 38vw", [640, 1080, 1920])}</div>`;
  if ("phones" in f)
    return `<div class="phones">${f.phones.map((p) => `<div class="card">${picture(p.image, p.alt, [780, 1560], "(max-width: 899px) 30vw, 13vw", [256, 384, 640])}</div>`).join("")}</div>`;
  if ("rows" in f) return rows(f.rows);
  if ("bars" in f) {
    const most = Math.max(...f.bars.map((b) => b.value));
    return `<div class="card bars">${f.bars.map((b) => `<div><span>${safe(b.label)}</span><i style="--v:${(b.value / most).toFixed(3)}"><b>${safe(b.says)}</b></i></div>`).join("")}</div><small>${safe(f.note)}</small>`;
  }
  if ("chips" in f)
    return `<div class="chips">${f.chips.map((c) => `<span>${safe(c)}</span>`).join("")}</div><small>${safe(f.note)}</small>`;
  return `<pre class="card term">${f.terminal
    .map((line) =>
      line.startsWith("$")
        ? `<b>${safe(line)}</b>`
        : line.startsWith(">")
          ? `<mark>${safe(line)}</mark>`
          : safe(line),
    )
    .join("\n")}</pre>`;
}

const anchor = (title: string) =>
  title
    .toLowerCase()
    .replaceAll("’", "")
    .replace(/[^a-z0-9]+/g, "-");

const bit = (b: Bit) =>
  `<div class="bit" id="${anchor(b.title)}"><div><h3>${safe(b.title)}</h3><p>${safe(b.text)}</p></div><div class="fig">${figure(b.figure)}</div></div>`;

const pairs = (list: [string, string][]) =>
  list.length
    ? `<dl class="pairs">${list.map(([a, b]) => `<div><dt>${safe(a)}</dt><dd>${safe(b)}</dd></div>`).join("")}</dl>`
    : "";

const PLAY =
  '<svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><path d="M2 1.700v10.600a.7.7 0 0 0 1.060.600l8.700-5.300a.7.7 0 0 0 0-1.200L3.060 1.100A.7.7 0 0 0 2 1.700Z" fill="#ffc12e" stroke="#ffc12e" stroke-linejoin="round"/></svg>';

// the same picture as its card on the Work page, so that one becomes the other
function start(p: Project) {
  const name = safe(p.title.trim());
  const { film, play } = details[slug(p)];
  const img = `<img src="${image(p.src, 1200)}" srcset="${[828, 1200, 1920].map((w) => `${image(p.src, w)} ${w}w`).join(", ")}" sizes="(max-width: 899px) 100vw, 67vw" alt="" fetchpriority="high">`;
  if (film)
    return `<button type="button" class="screen" id="start" data-film="${film.src}" aria-label="Play the ${name} film, ${film.length}">${img}<span class="pill">${PLAY}Play the film, ${film.length}</span></button>`;
  const live = `href="${safe(p.href)}" target="_blank" rel="noopener"`;
  if (play)
    return `<a class="screen" id="start" ${live} data-play="${play}" aria-label="Play ${name}">${img}<span class="pill">${PLAY}<span class="full">Play it here</span><span class="slim">Play the game</span></span></a>`;
  return `<a class="screen" id="start" ${live} aria-label="Open ${name}" data-tag="Visit ${safe(new URL(p.href).host)}">${img}</a>`;
}

/** A project's own page, or nothing if there's no such project. */
export async function projectPage(name: string) {
  const at = order.findIndex((p) => slug(p) === name);
  const p = order[at];
  const more = details[name];
  if (!p || !more) return null;
  const next = order[(at + 1) % order.length];
  const title = safe(p.title.trim());
  const first = more.film ? "The film" : more.play ? "The game" : "The site";
  const parts: [string, string, string][] = [
    ["start", first, ""],
    [
      "problem",
      "The problem",
      more.problem.map((t) => `<p>${safe(t)}</p>`).join(""),
    ],
    ["how", "How it works", more.how.map(bit).join("")],
    ["why", "Why this way", pairs(more.why)],
    ["built", "Built with", pairs(more.built)],
  ];
  const told = parts.filter(([, name, inside]) => inside || name === first);
  const list = told
    .map(([id, name]) => `<a href="#${id}">${name}</a>`)
    .join("");
  const head = `<h1>${named(p)}</h1><div id="what"><p>${safe(p.description.trim().replace(/\.$/, ""))}.</p></div><nav class="go" aria-label="${title}">${code(p)}</nav><nav id="list" aria-label="On this page">${list}</nav>`;
  const body = `${start(p)}${told
    .slice(1)
    .map(
      ([id, name, inside]) =>
        `<section class="part" id="${id}"><h2>${name}</h2>${inside}</section>`,
    )
    .join(
      "",
    )}<nav id="next" aria-label="More work"><a href="/v2/work/${slug(next)}"><span>Next</span><b>${safe(next.title.trim())}</b></a></nav>`;

  const html = await readFile(
    join(process.cwd(), "src/app/v2/project.html"),
    "utf8",
  );
  return html
    .replaceAll("<!--UP-->", `/v2/work#${name}`)
    .replace("<!--NAME-->", () => title)
    .replace("<!--HEAD-->", () => head)
    .replace("<!--BODY-->", () => body);
}
