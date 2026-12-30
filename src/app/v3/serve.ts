import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { about, withThings } from "../v2/about";
import { withAgentation } from "../v2/agentation";
import { withBar } from "../v2/bar";
import { withSky } from "../v2/sky";
import { songs, withSongOrder } from "../v2/songs";
import { stack } from "../v2/stack";
import { weather } from "../v2/weather";
import { order, slug, workCards } from "../v2/work";
import { withMore } from "./more";
import { shirt } from "./shirt";

const TITLE = { home: "Home", work: "Work", about: "About" };
const BASE = "/v3";

// v2's own pieces link to /, /work and /about. In here those are /v3's
const rebase = (html: string) =>
  html
    .replaceAll('href="/work', `href="${BASE}/work`)
    .replaceAll('href="/about"', `href="${BASE}/about"`)
    .replaceAll('href="/"', `href="${BASE}"`);

const json = (v: unknown) => JSON.stringify(v).replaceAll("<", "\\u003c");

const page = (html: string) =>
  new Response(withAgentation(rebase(html)), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });

// The car on its lift: the home page, and the two pages it takes you to. One
// self-contained file, built elsewhere, so that going from one to another can
// be a single movement; `view` is which you land on, and `project` the one you're
// reading about, if any
export async function car(view: keyof typeof TITLE, project = "") {
  const [html, now, me, cards, list, out] = await Promise.all([
    readFile(join(process.cwd(), "src/app/v3/page.html"), "utf8"),
    weather(),
    about(),
    withMore(workCards(view === "work" && !project), project),
    songs(),
    shirt(),
  ]);
  const title = order.find((p) => slug(p) === project)?.title.trim();
  const filled = html
    .replace(
      'data-view="home" data-side="" data-base=""',
      `data-view="${view}" data-side="${view === "home" ? "" : view}" data-base="${BASE}"${project && ` data-project="${project}"`}`,
    )
    .replace("<title>Home", `<title>${title ?? TITLE[view]}`)
    .replace(
      /<!--(ME|PHOTOS|SKETCHES|BOOKS|CARS|UNITED)-->/g,
      (_, part) => me[part],
    )
    .replace("<!--STACK-->", () => stack)
    .replace("<!--PROJECTS-->", () => cards)
    .replace("/*WEATHER*/null", () => json(now))
    .replace("/*SONGS*/null", () => json(list))
    .replace("/*SHIRT*/null", () => json(out));
  return page(withSongOrder(withSky(withBar(withThings(filled)), now?.day)));
}
