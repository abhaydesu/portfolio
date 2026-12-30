import { projectPage } from "../v2/project";
import { code, named, order, slug } from "../v2/work";

// What there is to read about each project. The words and pictures are v2's
// own project pages; here they go inside the project's place on the Work page,
// under its picture, and are shown when you ask for them. There are seven of
// them on one page, so the ids they'd share become classes
async function more(id: string) {
  const html = await projectPage(id);
  const body = html?.match(/<main id="shown">([\s\S]*?)<\/main>/)?.[1] ?? "";
  return body
    .replace('class="screen" id="start"', 'class="screen hero"')
    .replaceAll('fetchpriority="high"', 'loading="lazy" decoding="async"')
    .replace(/class="part" id="([\w-]+)"/g, 'class="part $1"')
    .replace(/class="bit" id="[^"]*"/g, 'class="bit"')
    .replace('<nav id="next"', '<nav class="next"');
}

const title = (name: string) => `<h2 class="name">${name}</h2>`;

export async function withMore(cards: string, open: string) {
  let html = cards;
  for (const p of order) {
    const id = slug(p);
    const inside = await more(id);
    const start = html.indexOf(`<article class="job" id="${id}">`);
    const end = html.indexOf("</article>", start);
    if (start < 0) continue;
    const article = html
      .slice(start, end)
      .replace('class="job"', id === open ? 'class="job now"' : 'class="job"')
      .replace(title(named(p)), () => title(named(p)).replace(">", ' tabindex="-1">'))
      .replace(
        "Read more</a></p>",
        () =>
          `Read more</a> ${code(p).replace('class="say"', 'class="say code"')}</p>`,
      );
    html = `${html.slice(0, start)}${article}<div class="more">${inside}</div>${html.slice(end)}`;
  }
  return html;
}
