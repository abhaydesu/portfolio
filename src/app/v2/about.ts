import { SMALL } from "./about/small";
import { REACT, SCRIPT } from "./about/script";
import { STYLE } from "./about/style";
import { things } from "./about/things";
import { united } from "./about/united";

/*
 * What's behind the words on the About page. Reaching one lets something small
 * into its line; the camera, the sketchbook and the books can then be clicked,
 * and come out of the line full size. The words are in home.html.
 */

const slot = (inside: string) =>
  `<span class="slot" aria-hidden="true"><span class="pics">${inside}</span></span>`;

// a word with a thing of mine behind it, and the small picture of that
function thing(k: string, text: string) {
  const [, , w, h] = SMALL[k].box;
  // the books are three pictures, so that they can fan out
  const pics = (k === "books" ? ["2", "1", ""] : [""])
    .map((n) => `<img src="/v2/small/${k}${n}.png" alt="">`)
    .join("");
  return `<button type="button" class="peek thing" data-own data-thing="${k}" aria-expanded="false">${slot(`<span class="small ${k}" style="--r:${(w / h).toFixed(4)}">${pics}</span>`)}${text}</button>`;
}

// file, width over height
const CARS: [string, number][] = [
  ["ferrari-testarossa", 0.808],
  ["forza-porsche", 0.811],
  ["vw-t2-pickup", 0.653],
];
const cars = CARS.map(
  ([file, r], i) =>
    `<img style="--r:${r};--i:${i}" src="/_next/image?url=${encodeURIComponent(`/hot-wheels/${file}.png`)}&amp;w=256&amp;q=75" loading="lazy" decoding="async" alt="">`,
).join("");

export async function about(): Promise<Record<string, string>> {
  return {
    ME: "me",
    PHOTOS: thing("photos", "photos"),
    SKETCHES: thing("sketches", "sketch"),
    BOOKS: thing("books", "reading list"),
    CARS: `<button type="button" class="peek">${slot(cars)}Hot Wheels</button>`,
    UNITED: await united(),
  };
}

// with a thing open, the browser's Back puts it away. This has to be there
// before the page's own script, which would go to another page
const BACK = `<script>addEventListener("popstate",(e)=>{if(document.documentElement.dataset.open){e.stopImmediatePropagation();window.closeThing()}})</script>`;

// The things themselves are drawn by a script that's only needed here, so it
// waits until you've arrived; on the other pages it's fetched ahead, last of all
const LOAD = `<script>(()=>{const h=document.documentElement,all=["${SCRIPT}","${REACT}"],add=(t,o)=>document.head.append(Object.assign(document.createElement(t),o));
const go=()=>{if(h.dataset.view!=="about"||h.dataset.moving!==undefined)return;o.disconnect();for(const src of all)add("script",{src,async:false})},o=new MutationObserver(go);
o.observe(h,{attributes:true,attributeFilter:["data-view","data-moving"]});go();
addEventListener("load",()=>setTimeout(()=>{if(h.dataset.view!=="about")for(const href of all)add("link",{rel:"prefetch",as:"script",href})},3000))})()</script>`;

export function withThings(html: string) {
  const all = { ...things(), small: SMALL };
  const layers = `<div id="lay"><button type="button" id="clear" data-own tabindex="-1" aria-hidden="true"></button>
<div id="books-lay" hidden><p id="cap" aria-hidden="true"></p></div>
</div>
<canvas id="props" aria-hidden="true"></canvas>
<button type="button" id="hit" data-own data-at="above" hidden></button>
<div id="shelf" role="slider" tabindex="0" aria-label="My books" aria-valuemin="1" aria-valuemax="${all.books.length}" aria-valuenow="1" hidden></div>
<p id="said" role="status"></p>`;
  return html
    .replace("</head>", () => `${STYLE}${BACK}</head>`)
    .replace('<div id="tag"', () => `${layers}\n<div id="tag"`)
    .replace(
      "</body>",
      () =>
        `<script>window.THINGS=${JSON.stringify(all).replaceAll("<", "\\u003c")}</script>${LOAD}</body>`,
    );
}
