"use client";

import { useEffect } from "react";
import { whenIdle } from "./lazy-part";

/*
 * The pixel pictures' own cursors (the sunset's): a pixel arrow, and a
 * pixel hand over
 * whatever can be poked. Everywhere else the dot (pointer.tsx) is the
 * cursor; it steps aside wherever one of these is set.
 *
 * They wait till the page is idle, are drawn once into a small picture at
 * one and two device pixels to the css pixel, and the rules that use them
 * written into the page's utilities, so they win over the dot's
 * cursor: none.
 */

const INK = "#1d1a17";
const PAPER = "#fbfaf6";

type Draw = (g: CanvasRenderingContext2D) => void;

// a picture, w × h css px, at a scale, as a data url
const picture = (w: number, h: number, scale: number, draw: Draw) => {
  const c = document.createElement("canvas");
  c.width = w * scale;
  c.height = h * scale;
  const g = c.getContext("2d")!;
  g.scale(scale, scale);
  draw(g);
  return c.toDataURL();
};

// a cursor rule's value: the picture at 1x and 2x, its hot spot, and the
// system's own as the last resort (three ways, as browsers differ on which
// they take; the ones they don't are dropped)
const cursor = (
  w: number,
  h: number,
  hot: [number, number],
  fallback: string,
  draw: Draw,
) => {
  const a = picture(w, h, 1, draw);
  const b = picture(w, h, 2, draw);
  const at = `${hot[0]} ${hot[1]}`;
  return [
    `cursor: url(${a}) ${at}, ${fallback};`,
    `cursor: -webkit-image-set(url(${a}) 1x, url(${b}) 2x) ${at}, ${fallback};`,
    `cursor: image-set(url(${a}) 1x, url(${b}) 2x) ${at}, ${fallback};`,
  ].join(" ");
};

// the pixel ones: one character per pixel, two css px each, so they come
// out the same size as the others
const PIXEL_ARROW = [
  "X......",
  "XX.....",
  "XWX....",
  "XWWX...",
  "XWWWX..",
  "XWWWWX.",
  "XWWWXXX",
  "XWXWX..",
  "XX.XWX.",
  "X...XX.",
];
const PIXEL_HAND = [
  "...XX.....",
  "..XWWX....",
  "..XWWXXX..",
  "..XWWXWWXX",
  "XXXWWWWWWX",
  "XWXWWWWWWX",
  "XWWWWWWWWX",
  ".XWWWWWWWX",
  "..XWWWWWX.",
  "...XXXXXX.",
];
const pixels =
  (rows: string[]): Draw =>
  (g) =>
    rows.forEach((row, y) =>
      [...row].forEach((c, x) => {
        if (c === ".") return;
        g.fillStyle = c === "X" ? INK : PAPER;
        g.fillRect(x * 2, y * 2, 2, 2);
      }),
    );

export const Cursors = () => {
  useEffect(() => {
    if (matchMedia("(pointer: coarse)").matches) return;
    const style = document.createElement("style");
    style.dataset.cursors = "";
    let gone = false;
    whenIdle(() => {
      if (gone) return;
      const arrow = cursor(14, 20, [0, 0], "default", pixels(PIXEL_ARROW));
      const hand = cursor(20, 20, [7, 0], "pointer", pixels(PIXEL_HAND));
      // (each starts at :root, to outweigh the dot's rules)
      style.textContent = `@layer utilities {
:root [data-cursor="pixel"] { ${arrow} }
:root button[data-cursor="pixel"], :root [data-cursor="pixel"][data-poke] { ${hand} }
}`;
      document.head.append(style);
    });
    return () => {
      gone = true;
      style.remove();
    };
  }, []);
  return null;
};
