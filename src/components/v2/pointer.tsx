"use client";

import { useEffect, useRef } from "react";

/*
 * The pointer: a soft drop in place of the system's arrow (after javii.es's
 * dot), its tip on the hand: a rounded-off arrow. It sits right on the hand
 * (moved by the mouse's own steps, so it never trails it), and over
 * something you can press it springs out into a pale pill round it, pulled
 * a little toward the hand, and pulling the thing a little toward it too.
 * Over something round (the theme toggle) it's a circle instead. Over a
 * word that only shows you something (a dotted one: bangalore, seeqlo) it
 * runs down and lies under it as a line, the dots joined up. Pressed, it
 * gives a little. It's in the colour of what it's over where that has one
 * of its own (a link's accent, a hobby word's ink), and the page's ink
 * where it hasn't.
 *
 * Wherever something keeps a cursor of its own (the pixel pictures' pixel
 * arrow and hand, a photo you can pick up) the dot shrinks away and that
 * cursor shows instead. The system's cursor is only hidden once a mouse has
 * moved: a touch or a pen puts it all back.
 *
 * Every number is a spring (stiffness, damping) stepped at 240Hz, so it
 * moves the same whatever the screen's rate: a touch stiffer than javii's,
 * so the pill's round a label as its word squashes (squash.tsx). With
 * reduced motion they're all critically damped (no overshoot) and nothing
 * is pulled.
 */

const ON = "pointer-on";

// what counts as pressable (a word that only shows something while you're
// on it says so with data-cursor="arrow", and gets the line instead)
const PRESS =
  'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), summary, label[for], [data-pointer]';

/*
 * What it is at rest, before it's a pill: a size, its four corners (top
 * left on round), a turn, how much of it is filled and how thick a ring
 * it has, how strong it is, and where it sits from the hand (a drop's tip
 * is on it, not its middle). Everything springs from this to the pill.
 */
type Rest = {
  w: number;
  h: number;
  r: [number, number, number, number];
  rot: number;
  fill: number;
  ring: number;
  alpha: number;
  at: [number, number];
};
export const SHAPES = {
  dot: {
    w: 18,
    h: 18,
    r: [9, 9, 9, 9],
    rot: 0,
    fill: 1,
    ring: 0,
    alpha: 0.5,
    at: [0, 0],
  },
  caret: {
    w: 6,
    h: 20,
    r: [3, 3, 3, 3],
    rot: 0,
    fill: 1,
    ring: 0,
    alpha: 0.6,
    at: [0, 0],
  },
  drop: {
    w: 16,
    h: 16,
    r: [1.5, 8, 8, 8],
    rot: 0,
    fill: 1,
    ring: 0,
    alpha: 0.55,
    at: [7, 7],
  },
  ring: {
    w: 20,
    h: 20,
    r: [10, 10, 10, 10],
    rot: 0,
    fill: 0,
    ring: 1.5,
    alpha: 0.6,
    at: [0, 0],
  },
  lens: {
    w: 22,
    h: 22,
    r: [11, 11, 11, 11],
    rot: 0,
    fill: 0.22,
    ring: 1,
    alpha: 0.75,
    at: [0, 0],
  },
  diamond: {
    w: 11,
    h: 11,
    r: [3, 3, 3, 3],
    rot: 45,
    fill: 1,
    ring: 0,
    alpha: 0.55,
    at: [0, 0],
  },
  dash: {
    w: 14,
    h: 4,
    r: [2, 2, 2, 2],
    rot: 0,
    fill: 1,
    ring: 0,
    alpha: 0.65,
    at: [0, 0],
  },
} satisfies Record<string, Rest>;
export type PointerShape = keyof typeof SHAPES;
// [stiffness, damping]
type Spring = readonly [number, number];
const MOVE: Spring = [760, 46];
const SHAPE: Spring = [700, 40];
const SHOW: Spring = [900, 44];
const STEP = 1 / 240;
// how far the pill (and, by half, the thing) is pulled, in px, x and y
const PULL: [number, number] = [4, 2];
const PULL_ROUND: [number, number] = [2, 2];
// round the words (not the reach a link's given past them to be easy to
// hit), this much wider and taller; a square icon-only button gets even pad
const PILL_PAD: [number, number] = [12, 4];
const PILL_PAD_SQUARE = 10;
// anything bigger keeps the dot: a pill round a whole picture is a slab
const PILL_MAX: [number, number] = [360, 56];
// a thing marked data-pointer="fit" (the nav's names, its toggle) is
// filled by the pill exactly, rounded off, as faint as the nav's own mark
// (less data-pointer-inset px all round)
const FIT_ALPHA = 0.08;
// the line under a dotted word: how thick, how strong, how far it's pulled
// along toward the hand, and where it sits (its middle, up from the box's
// foot: on the dots, see Dotted in intro-bits.tsx)
const LINE_H = 2;
const LINE_ALPHA = 0.7;
const LINE_PULL = 3;
const LINE_RISE = 2.5;
// (the padding Dotted keeps under its words, for the dots)
const DOT_PAD = 3;

/*
 * What it does on a dotted word, the ones that only show you something.
 * line: lies under it, the dots joined up. mark: a highlighter's stroke
 * across the foot of the letters. bead: a little bead on the dots, slid
 * along them under the hand. loupe: stays on the hand as an empty ring, a
 * glass to look through. tint: stays the drop, in the word's colour. none:
 * just the drop.
 */
export const HOVERS = [
  "line",
  "mark",
  "bead",
  "loupe",
  "tint",
  "none",
] as const;
export type HoverStyle = (typeof HOVERS)[number];

const settle = ([k]: Spring): Spring => [k, 2 * Math.sqrt(k)];
const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const r2 = (v: number) => Math.round(v * 100) / 100;

type S = { v: number; s: number };
const spring = (v: number): S => ({ v, s: 0 });
const step = (p: S, to: number, [k, c]: Spring, dt: number) => {
  p.s += (k * (to - p.v) - c * p.s) * dt;
  p.v += p.s * dt;
};
const still = (p: S, to: number) =>
  Math.abs(to - p.v) < 0.01 && Math.abs(p.s) < 0.05;

type Look = {
  fit: number | null;
  // its padding: left, right, top, bottom
  pad: [number, number, number, number];
  round: boolean;
  big: boolean;
  nudge: boolean;
  tint: string;
};

export const Pointer = ({
  shape: shapeName = "drop",
  hover = "line",
  onLand,
}: {
  shape?: PointerShape;
  hover?: HoverStyle;
  // as it lands on something pressable (a new one, not on every move)
  onLand?: (el: HTMLElement) => void;
} = {}) => {
  const ref = useRef<HTMLDivElement>(null);
  const landed = useRef(onLand);
  useEffect(() => {
    landed.current = onLand;
  });

  useEffect(() => {
    const dot = ref.current!;
    const root = document.documentElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = calm ? settle(MOVE) : MOVE;
    const shape = calm ? settle(SHAPE) : SHAPE;
    const show = calm ? settle(SHOW) : SHOW;
    const dotShape = settle(SHAPE);
    const rest: Rest = SHAPES[shapeName];

    const x = spring(0);
    const y = spring(0);
    const w = spring(rest.w);
    const h = spring(rest.h);
    const rad = rest.r.map(spring);
    const rot = spring(rest.rot);
    const fill = spring(rest.fill);
    const ring = spring(rest.ring);
    const alpha = spring(rest.alpha);
    const scale = spring(0);
    // the things being pulled toward the hand, and how far they are
    const pulled = new Map<HTMLElement, { x: S; y: S; at: [number, number] }>();
    const written: Record<string, string> = {};
    const put = (k: string, v: string) => {
      if (written[k] !== v) {
        dot.style.setProperty(k, v);
        written[k] = v;
      }
    };

    let on = false;
    let inside = false;
    let mx = 0;
    let my = 0;
    let last: [number, number] = [0, 0];
    let mode: "hidden" | "dot" | "pill" | "line" = "hidden";
    let target: HTMLElement | null = null;
    let was: HTMLElement | null = null;
    let down = false;
    let downHidden = false;
    let dirty = false;
    let frame = 0;
    let then = 0;
    let tinted = "";
    // whether a thing keeps a cursor of its own, and how a pressable thing
    // takes the pill (both kept till the next click: they hardly change)
    let own = new WeakMap<Element, boolean>();
    let looks = new WeakMap<HTMLElement, Look>();

    const lookOf = (el: HTMLElement): Look => {
      let l = looks.get(el);
      if (l) return l;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const asked = el.dataset.pointer;
      const radius = parseFloat(cs.borderTopLeftRadius) || 0;
      const px = (v: string) => parseFloat(v) || 0;
      l = {
        fit: asked === "fit" ? px(el.dataset.pointerInset ?? "0") : null,
        pad: [
          px(cs.paddingLeft),
          px(cs.paddingRight),
          px(cs.paddingTop),
          px(cs.paddingBottom),
        ],
        round:
          asked === "circle" ||
          (!asked &&
            Math.abs(r.width - r.height) < 2 &&
            radius >= r.width / 2 - 1),
        big:
          asked === "dot" ||
          (asked !== "pill" &&
            asked !== "circle" &&
            asked !== "fit" &&
            (r.width > PILL_MAX[0] || r.height > PILL_MAX[1])),
        // only things that aren't moved some other way already
        nudge:
          !calm &&
          cs.display !== "inline" &&
          cs.translate === "none" &&
          !(
            cs.transitionDuration.split(",").some((d) => parseFloat(d) > 0) &&
            /\b(all|translate)\b/.test(cs.transitionProperty)
          ),
        // (--pointer-tint, where something wants the pill in another colour
        // than its own)
        tint: (
          cs.getPropertyValue("--pointer-tint") ||
          cs.getPropertyValue("--accent") ||
          cs.getPropertyValue("--ink")
        ).trim(),
      };
      looks.set(el, l);
      return l;
    };

    const look = () => {
      const el =
        inside && mx < root.clientWidth && my < root.clientHeight
          ? document.elementFromPoint(mx, my)
          : null;
      target = null;
      if (!el) return void (mode = "hidden");
      let keeps = own.get(el);
      if (keeps === undefined) {
        keeps = getComputedStyle(el).cursor !== "none";
        own.set(el, keeps);
      }
      if (keeps || (down && downHidden)) return void (mode = "hidden");
      const hint = el.closest<HTMLElement>('[data-cursor="arrow"]');
      const press = el.closest<HTMLElement>(PRESS);
      const line = hint?.querySelector<HTMLElement>("[data-pointer-line]");
      if (line && hover !== "none") {
        mode = "line";
        target = line;
      } else if (press && !hint && !lookOf(press).big) {
        mode = "pill";
        target = press;
      } else mode = "dot";
      if (target && target !== was) landed.current?.(target);
      was = target;
    };

    const tick = (now: number) => {
      frame = 0;
      const dt = then ? Math.min((now - then) / 1000, 0.05) : 1 / 60;
      then = now;
      if (dirty || (target && !target.isConnected)) {
        dirty = false;
        look();
      }
      const dx = mx - last[0];
      const dy = my - last[1];
      last = [mx, my];

      // where it's headed: x, y, width, height, radius, opacity (and, below,
      // its corners, turn, fill and ring)
      const to = [
        mx + rest.at[0],
        my + rest.at[1],
        rest.w,
        rest.h,
        0,
        rest.alpha,
      ];
      let corners: number[] = rest.r;
      let turn = rest.rot;
      let filled = rest.fill;
      let ringed = rest.ring;
      let tug: [number, number] | null = null;
      let tint = "";
      if (mode === "pill" && target) {
        const r = target.getBoundingClientRect();
        const l = lookOf(target);
        tint = l.tint;
        let p = pulled.get(target);
        if (!p && l.nudge)
          pulled.set(target, (p = { x: spring(0), y: spring(0), at: [0, 0] }));
        // its centre where it rests, not where it's been pulled to
        const cx = r.left + r.width / 2 - (p?.at[0] ?? 0);
        const cy = r.top + r.height / 2 - (p?.at[1] ?? 0);
        const [pl, pr, pt, pb] = l.pad;
        const cw = r.width - pl - pr;
        const ch = r.height - pt - pb;
        const square = l.fit === null && !l.round && Math.abs(cw - ch) < 2;
        const [px, py] = l.round || square ? PULL_ROUND : PULL;
        const ox = calm ? 0 : clamp((mx - cx) / (r.width / 2 || 1), -1, 1) * px;
        const oy = calm
          ? 0
          : clamp((my - cy) / (r.height / 2 || 1), -1, 1) * py;
        if (l.fit !== null) {
          const fw = r.width - l.fit * 2;
          const fh = r.height - l.fit * 2;
          to.splice(
            0,
            6,
            cx + ox,
            cy + oy,
            fw,
            fh,
            Math.min(fw, fh) / 2,
            FIT_ALPHA,
          );
        } else if (l.round) {
          const d = Math.max(r.width, r.height) + 12;
          to.splice(0, 6, cx + ox, cy + oy, d, d, d / 2, 0.12);
        } else {
          // round its words: its box less its padding, centred where they are
          const pw = cw + (square ? PILL_PAD_SQUARE : PILL_PAD[0]);
          const ph = ch + (square ? PILL_PAD_SQUARE : PILL_PAD[1]);
          to.splice(
            0,
            6,
            cx + ox + (pl - pr) / 2,
            cy + oy + (pt - pb) / 2,
            pw,
            ph,
            Math.min(ph * 0.3, 12),
            0.12,
          );
        }
        if (p) tug = [ox / 2, oy / 2];
        corners = [to[4], to[4], to[4], to[4]];
        turn = 0;
        filled = 1;
        ringed = 0;
      } else if (mode === "line" && target) {
        // under its words, all along them, drawn a little toward the hand
        const r = target.getBoundingClientRect();
        tint = lookOf(target).tint;
        const cx = r.left + r.width / 2;
        const ox = calm
          ? 0
          : clamp((mx - cx) / (r.width / 2 || 1), -1, 1) * LINE_PULL;
        const foot = r.bottom - LINE_RISE;
        // the letters' own height, less the room kept for the dots
        const tall = r.height - DOT_PAD;
        let on = false;
        turn = 0;
        filled = 1;
        ringed = 0;
        if (hover === "line") {
          to.splice(
            0,
            6,
            cx + ox,
            foot,
            r.width,
            LINE_H,
            LINE_H / 2,
            LINE_ALPHA,
          );
        } else if (hover === "mark") {
          const mh = tall * 0.42;
          to.splice(
            0,
            6,
            cx + ox,
            r.bottom - DOT_PAD - mh / 2 + 1,
            r.width + 4,
            mh,
            2,
            0.2,
          );
        } else if (hover === "bead") {
          to.splice(
            0,
            6,
            clamp(mx, r.left + 3, r.right - 3),
            foot,
            6,
            6,
            3,
            0.9,
          );
        } else if (hover === "loupe") {
          on = true;
          to.splice(0, 6, mx, my, 28, 28, 14, 0.8);
          filled = 0;
          ringed = 1.5;
        } else {
          on = true;
          to.splice(
            0,
            6,
            mx + rest.at[0],
            my + rest.at[1],
            rest.w * 1.15,
            rest.h * 1.15,
            0,
            0.65,
          );
        }
        corners =
          hover === "tint"
            ? rest.r.map((c) => c * 1.15)
            : [to[4], to[4], to[4], to[4]];
        // what stays on the hand moves with it, step for step
        if (on) {
          x.v += dx;
          y.v += dy;
        }
      } else {
        // the dot moves with the hand, step for step
        x.v += dx;
        y.v += dy;
      }
      if (down && mode !== "hidden") {
        to[2] -= Math.min(to[2] * 0.15, 6);
        to[3] -= Math.min(to[3] * 0.15, 6);
        to[5] += 0.06;
      }
      const seen = mode === "hidden" ? 0 : 1;
      // gone, it comes back from wherever the hand is
      if (!seen && scale.v < 0.02)
        for (const [p, v] of [
          [x, to[0]],
          [y, to[1]],
          [w, rest.w],
          [h, rest.h],
          ...rad.map((c, i) => [c, rest.r[i]] as const),
          [rot, rest.rot],
          [fill, rest.fill],
          [ring, rest.ring],
          [alpha, rest.alpha],
          [scale, 0],
        ] as const) {
          p.v = v;
          p.s = 0;
        }

      const size =
        mode === "pill" || mode === "line" ? shape : dotShape;
      const n = Math.ceil(dt / STEP);
      for (let i = 0; i < n; i++) {
        const t = dt / n;
        step(x, to[0], move, t);
        step(y, to[1], move, t);
        step(w, to[2], size, t);
        step(h, to[3], size, t);
        rad.forEach((c, i) => step(c, corners[i], size, t));
        step(rot, turn, size, t);
        step(fill, filled, size, t);
        step(ring, ringed, size, t);
        step(alpha, to[5], shape, t);
        step(scale, seen, show, t);
        for (const [el, p] of pulled) {
          const mine = el === target && tug;
          step(p.x, mine ? tug![0] : 0, move, t);
          step(p.y, mine ? tug![1] : 0, move, t);
        }
      }

      const W = Math.max(0, w.v);
      const H = Math.max(0, h.v);
      put(
        "transform",
        `translate3d(${r2(x.v - W / 2)}px, ${r2(y.v - H / 2)}px, 0) scale(${r2(Math.max(0, scale.v))}) rotate(${r2(rot.v)}deg)`,
      );
      put("width", `${r2(W)}px`);
      put("height", `${r2(H)}px`);
      put(
        "border-radius",
        rad.map((c) => `${r2(Math.max(0, c.v))}px`).join(" "),
      );
      put("--fill", `${r2(clamp(fill.v, 0, 1) * 100)}%`);
      put("--ring", `${r2(Math.max(0, ring.v))}px`);
      put("opacity", `${r2(clamp(alpha.v, 0, 1))}`);
      // (the tint stays as the pill shrinks back to a dot, then lets go)
      if (mode === "pill" || mode === "line") tinted = tint;
      else if (still(w, rest.w)) tinted = "";
      put("--tint", tinted);
      for (const [el, p] of pulled) {
        if (el !== target && still(p.x, 0) && still(p.y, 0)) {
          el.style.translate = "";
          pulled.delete(el);
          continue;
        }
        const at: [number, number] = [r2(p.x.v), r2(p.y.v)];
        if (at[0] !== p.at[0] || at[1] !== p.at[1]) {
          el.style.translate = `${at[0]}px ${at[1]}px`;
          p.at = at;
        }
      }

      const idle =
        mode !== "pill" &&
        !pulled.size &&
        [x, y, w, h].every((p, i) => still(p, to[i])) &&
        still(alpha, to[5]) &&
        rad.every((c, i) => still(c, corners[i])) &&
        still(rot, turn) &&
        still(fill, filled) &&
        still(ring, ringed) &&
        still(scale, seen);
      if (idle) then = 0;
      else frame = requestAnimationFrame(tick);
    };
    const go = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const again = () => {
      dirty = true;
      go();
    };
    const leave = () => {
      inside = false;
      again();
    };
    const off = () => {
      root.classList.remove(ON);
      on = false;
      leave();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return off();
      if (!on) {
        on = true;
        own = new WeakMap();
        root.classList.add(ON);
      }
      mx = e.clientX;
      my = e.clientY;
      inside = true;
      again();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return off();
      if (e.button !== 0) return;
      down = true;
      downHidden = mode === "hidden";
      again();
    };
    const onUp = () => {
      if (!down) return;
      down = downHidden = false;
      again();
    };
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) leave();
    };
    // a click can change what's under the hand (a panel opening), and how
    const onClick = () => {
      own = new WeakMap();
      looks = new WeakMap();
      again();
    };

    const capture = { capture: true, passive: true };
    addEventListener("pointermove", onMove, capture);
    addEventListener("pointerdown", onDown, capture);
    addEventListener("pointerup", onUp, capture);
    addEventListener("pointercancel", onUp, capture);
    addEventListener("scroll", again, capture);
    addEventListener("resize", again);
    document.addEventListener("pointerout", onOut);
    document.addEventListener("dragstart", leave);
    document.addEventListener("contextmenu", leave);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove, capture);
      removeEventListener("pointerdown", onDown, capture);
      removeEventListener("pointerup", onUp, capture);
      removeEventListener("pointercancel", onUp, capture);
      removeEventListener("scroll", again, capture);
      removeEventListener("resize", again);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("dragstart", leave);
      document.removeEventListener("contextmenu", leave);
      document.removeEventListener("click", onClick);
      root.classList.remove(ON);
      for (const el of pulled.keys()) el.style.translate = "";
    };
  }, [shapeName, hover]);

  return <div ref={ref} aria-hidden className="v2-pointer" />;
};
