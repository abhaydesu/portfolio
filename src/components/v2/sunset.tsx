"use client";

import { useEffect, useRef } from "react";
import { PugGate } from "./pug-gate";
import { whenIdle } from "./lazy-part";

/*
 * The page's sign-off, set like a small poster: a mountain over a lake,
 * painted in pixels, a word of thanks in its corner and the old man's pug
 * sat above it, the way to him (see pug-gate.tsx).
 *
 * One broad mountain with snow down its gullies, soft clouds behind it, a
 * band of forest along the far bank (pines, and round trees that turn with
 * the year), and the lake giving it all back upside down. A branch hangs in
 * over the top-left corner and a pine stands up the right edge, close by.
 *
 * - It's day with the sun in the light theme, night with the moon in the
 *   dark. Switching theme moves the sky: the sun sinks behind the mountain
 *   through a dusk as the moon comes up from behind the pine, and back.
 * - A click turns the year on a season: blossom, then summer green (and
 *   fireflies on a summer night), then autumn, then snow; each with what
 *   falls in it, easing from one to the next.
 * - It arrives in cloud, which parts once as you scroll down to it.
 *
 * Clouds drift by a pixel every few seconds, the lake's lines sway, and
 * whatever's falling falls slowly. Everything's drawn fresh from a few
 * shapes into a small grid, a few colours to a ramp with an ordered dither
 * between, so it reads as pixel art; the grid is blown up by a whole number
 * of device pixels, so no pixel is ever resampled. Its edge fades into the
 * paper at a soft, wavering line, as the about panels' grounds do
 * (ground.ts). All of that is in sunset-scene.ts; this is where it hangs.
 */

export const SunsetFooter = ({
  open,
  onToggle,
}: {
  // the old man's panel, opened by following his pug from the thanks
  open: boolean;
  onToggle: (anchor: DOMRect) => void;
}) => {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  // what paints it comes separately (sunset-scene.ts), once the page is idle,
  // or as soon as it's getting near
  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    let gone = false;
    let stop: (() => void) | undefined;
    const start = () => {
      io.disconnect();
      if (gone) return;
      void import("./sunset-scene").then(({ runSunset }) => {
        if (!gone) stop ??= runSunset(el, cv);
      });
    };
    const io = new IntersectionObserver(([e]) => e.isIntersecting && start(), {
      rootMargin: "800px 0px",
    });
    io.observe(el);
    whenIdle(start);
    return () => {
      gone = true;
      io.disconnect();
      stop?.();
    };
  }, []);

  return (
    // a poster with its thanks in the corner, clear of the light; on a
    // phone, where it's too small to hold it, above it instead. either way
    // the thanks is lifted into the gap above, so it's nearer the end of the
    // text and further from the sun. it's the last part of the page in (see
    // v2-enter in globals.css)
    <footer className="v2-enter relative flex flex-col gap-14 [--enter:5] sm:mt-[92px] sm:block sm:aspect-[16/9]">
      <p
        data-intro="text"
        className="pointer-events-none -mt-6 flex flex-col items-start gap-1 text-[15px] text-neutral-800 sm:absolute sm:-top-[116px] md:-top-[124px] sm:left-0 sm:z-[1] sm:mt-0"
      >
        <PugGate open={open} onToggle={onToggle} />
        thanks for stopping by.
      </p>
      <div
        ref={box}
        data-intro="media"
        className="relative sm:absolute sm:inset-0"
        style={{ aspectRatio: "16 / 9" }}
      >
        {/* centred on its box, reaching past it on every side (see size) */}
        <canvas
          ref={canvas}
          aria-hidden
          data-cursor="pixel"
          data-poke=""
          data-sound="action"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 touch-pan-y"
        />
      </div>
    </footer>
  );
};
