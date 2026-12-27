import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { about, withThings } from "./about";
import { withAgentation } from "./agentation";
import { withBar } from "./bar";
import { withSign } from "./sign";
import { withSky } from "./sky";
import { songs, withSongOrder } from "./songs";
import { stack } from "./stack";
import { weather } from "./weather";
import { workCards } from "./work";

// safe to sit inside a script tag
const json = (value: unknown) =>
  JSON.stringify(value).replaceAll("<", "\\u003c");

const TITLE = { home: "Home", work: "Work", about: "About" };

// The street corner home page, and the two pages its signs point to, not for
// finding yet. They're one self-contained file, built elsewhere, so that
// going from one to another can be a single movement; `view` is which you
// land on. The weather, songs, projects and what's behind the About page are
// written in as it is served
export async function corner(view: keyof typeof TITLE, sign = withSign) {
  const [html, now, list, me] = await Promise.all([
    readFile(join(process.cwd(), "src/app/v2/home.html"), "utf8"),
    weather(),
    songs(),
    about(),
  ]);
  const page = html
    .replace(
      'data-view="home" data-side=""',
      `data-view="${view}" data-side="${view === "home" ? "" : view}"`,
    )
    .replace("<title>Home", `<title>${TITLE[view]}`)
    .replace(
      /<!--(ME|PHOTOS|SKETCHES|BOOKS|CARS|UNITED)-->/g,
      (_, part) => me[part],
    )
    .replace("<!--STACK-->", () => stack)
    .replace("<!--PROJECTS-->", () => workCards(view === "work"))
    .replace("/*WEATHER*/null", () => json(now))
    .replace("/*SONGS*/null", () => json(list));
  return new Response(
    withAgentation(withSongOrder(withSky(sign(withBar(withThings(page))), now?.day))),
    {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
