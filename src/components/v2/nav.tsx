"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { outline } from "./liquid";
import { ThemeToggle } from "./theme-toggle";
import { Squash } from "./squash";
import { tink } from "./feedback";

/*
 * The way round the page: a pill of glass at the top of the screen with the
 * page's parts in it, and day and night in a drop of their own beside it.
 *
 * Read on down and it draws itself in: the pill closes round the name of the
 * part you're in and takes the drop in with it, till it's one small bead.
 * Scroll back up, rest on its name, tab into it or tap it and it pours back
 * out, the drop last, still held by a neck. Point at the drop and it pulls
 * away till that snaps; leave it and they run together again. After Raphael
 * Salaja's liquid glass menu, by way of interract's.
 *
 * Opening moves the switch, so going for the switch never opens it: closed,
 * it stays closed while you're on that, or only passing over the name to it.
 *
 * Behind the names a softer drop marks where you are. Tab to another and it
 * runs there, pulling its tail after it. Under a mouse the pointer is the
 * mark instead (pointer.tsx): it fills whichever name it's on just as the
 * mark would, and the mark makes way while it does.
 *
 * The names are laid out by the browser as they are when it's open, and
 * only ever moved from there; the glass is drawn to fit them (liquid.ts).
 */

// the page's parts, in order. home is the top of it
const SECTIONS = [
  { id: "home", label: "home" },
  { id: "work", label: "work" },
  { id: "about", label: "about" },
];

const H = 40;
const R = H / 2;
const PAD = 4; // round the names
const GAP = 8; // from the pill to the drop
const ROOM = 34; // what the drop takes up once it's inside
const LEAN = 6; // how far the drop's pulled out by pointing at it
const SNAP = 1.05; // how far out it can be before its neck gives
const BLEED = 10; // the glass's box reaches this far past the pill
const EDGE = 40; // and its drawing this far, for the shadow
const REST = 90; // ms the pointer's still on the name before it opens

const SLICE = 1 / 240;
type Spring = { x: number; v: number; to: number };
const at = (x: number): Spring => ({ x, v: 0, to: x });
// springs measured in time, not frames: hz is how quick, damp how little it
// overshoots
const step = (s: Spring, hz: number, damp: number) => {
  const w = 2 * Math.PI * hz;
  s.v += (w * w * (s.to - s.x) - 2 * damp * w * s.v) * SLICE;
  s.x += s.v * SLICE;
};
const resting = (s: Spring, by = 0.002) =>
  Math.abs(s.to - s.x) < by && Math.abs(s.v) < by * 12;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// what the glass bends, as a displacement map (green says how far up or
// down to look): nothing through the flat of it, then more and more toward
// its top and bottom edges, where it looks back in toward the middle. only
// up and down, so one map does for it however wide it is
const rimMap = () => {
  const c = document.createElement("canvas");
  const n = (H + BLEED * 2) * 2;
  c.width = 4;
  c.height = n;
  const g = c.getContext("2d")!;
  for (let i = 0; i < n; i++) {
    const y = (i + 0.5) / 2 - BLEED - R;
    const t = clamp((Math.abs(y) - (R - 11)) / 11);
    const k = -Math.sign(y) * t * t;
    g.fillStyle = `rgb(128 ${Math.round(128 + k * 127)} 128)`;
    g.fillRect(0, i, 4, 1);
  }
  return c.toDataURL();
};

export const Nav = () => {
  const id = useId().replace(/:/g, "");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const toggle = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const lens = useRef<SVGFEImageElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const mark = useRef<SVGPathElement>(null);
  // set up in the effect, for what's rendered to call
  const api = useRef({
    point: (() => {}) as (i: number | null) => void,
    tap: (() => false) as () => boolean,
    ask: (() => {}) as (i: number) => void,
  });

  useEffect(() => {
    const el = root.current!;
    const bud = toggle.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    lens.current?.setAttribute("href", rimMap());

    // as laid out, open: each name's middle and width, and the whole width
    let spots: { x: number; w: number }[] = [];
    let width = 0;

    // how far open the pill is, and how far out the drop (0 to 1); which
    // name it closes round; and the mark: its head, its tail, its width
    const pill = at(0);
    const drop = at(0);
    // the drop pulled further out, while it's pointed at
    const lean = at(0);
    const held = SECTIONS.map((_, i) => at(i ? 0 : 1));
    const head = at(0);
    const tail = at(0);
    const wide = at(0);

    let here = 0;
    let pointed: number | null = null;
    // the part that was asked for, till you scroll somewhere yourself: a tall
    // screen can run out of page before it gets there
    let asked: number | null = null;
    // why it's open
    let up = true;
    let hover = false;
    let focus = false;
    let born = false;
    // on the switch
    let over = false;

    let raf = 0;
    let last = 0;

    const aim = () => {
      // (scrolling up doesn't take the switch from under the pointer either)
      const kept = over && !pill.to;
      const open = born && ((up && !kept) || hover || focus) ? 1 : 0;
      pill.to = drop.to = open;
      el.dataset.open = open ? "" : "no";
      held.forEach((h, i) => (h.to = i === here ? 1 : 0));
      const s = spots[pointed ?? here];
      if (s) {
        head.to = tail.to = s.x;
        wide.to = s.w;
      }
    };

    const paint = () => {
      const mid = width / 2;
      const p = pill.x;
      const d = drop.x;
      // closed: round the name it's at (between two, as it changes)
      const all = held.reduce((n, h) => n + Math.max(0, h.x), 0) || 1;
      const name =
        held.reduce((n, h, i) => n + Math.max(0, h.x) * spots[i].w, 0) / all;
      const bead = PAD + name + ROOM;
      const slot = mid - bead / 2 + PAD / 2 + name / 2;

      const left = mix(mid - bead / 2, 0, p);
      const right = mix(mid + bead / 2, width - H - GAP, p);
      const dropAt = mix(mid + bead / 2 - R, width - R + lean.x, d);
      // moving, it's drawn out, and so a little thinner
      const thin = Math.min(1.6, Math.abs(pill.v) * 0.22);
      const r = R - thin;
      const body = { a: Math.min(left + r, right - r), b: right - r, r };
      const blob = { a: dropAt, b: dropAt, r: R - Math.min(1.4, thin) };
      // they draw together more the further out it gets, so there's a neck
      // between them that narrows as it stretches. in its place it's still
      // held by one; pulled any further, that snaps
      const out = (dropAt - (right - R)) / (H + GAP);
      const pull =
        34 * clamp((out - 0.5) / 0.36) ** 1.4 * clamp((SNAP - out) * 9) ** 0.5;

      const cut = outline([body, blob], pull, R);
      for (const q of paths.current) q?.setAttribute("d", cut);
      const g = glass.current!;
      // (the same, from the corner of its own box)
      const own = outline(
        [body, blob].map((c) => ({
          a: c.a + BLEED,
          b: c.b + BLEED,
          r: c.r,
        })),
        pull,
        R + BLEED,
      );
      g.style.clipPath = `path("${own}")`;

      // the names: from their places into the slot, only the one staying
      const others = clamp((p - 0.3) / 0.55);
      links.current.forEach((a, i) => {
        if (!a) return;
        // (and none of them till the drop's gone by)
        const x = mix(slot, spots[i].x, p);
        const clear = clamp((dropAt - 10 - (x + spots[i].w / 2 - 14)) / 14);
        const show = mix(clamp(held[i].x), 1, others) * clear;
        a.style.transform = `translate3d(${(x - spots[i].x).toFixed(2)}px, 0, 0) scale(${(0.86 + 0.14 * show).toFixed(3)})`;
        a.style.opacity = show.toFixed(3);
        a.style.filter =
          show < 0.98 ? `blur(${((1 - show) * 5).toFixed(2)}px)` : "";
      });
      if (toggle.current)
        toggle.current.style.transform = `translate3d(${(dropAt - (width - R)).toFixed(2)}px, 0, 0)`;

      // the mark, drawn as two that pull on each other the further apart
      // they get. it goes as the pill closes, which then marks the place
      const mr = R - PAD;
      const half = Math.max(0, wide.x / 2 - mr);
      const apart = Math.abs(head.x - tail.x);
      const m = mark.current!;
      m.setAttribute(
        "d",
        outline(
          [
            { a: head.x - half, b: head.x + half, r: mr },
            {
              a: tail.x - half * 0.6,
              b: tail.x + half * 0.6,
              r: Math.max(4, mr - apart * 0.16),
            },
          ],
          Math.min(18, apart * 0.6),
          R,
        ),
      );
      m.style.opacity = clamp((p - 0.6) / 0.4).toFixed(3);
    };

    const springs = [pill, drop, ...held];
    const runs = [head, tail, wide, lean];
    const frame = (now: number) => {
      const dt = Math.min(Math.max((now - last) / 1000, 0), 1 / 20);
      last = now;
      const opening = pill.to === 1;
      for (let i = Math.ceil(dt / SLICE); i > 0; i--) {
        step(pill, 2.5, opening ? 0.76 : 0.88);
        // opening, the drop waits till there's a pill to leave, and is slow
        // to; closing, it's the first to go
        if (!opening || pill.x > 0.5)
          step(drop, opening ? 2 : 2.9, opening ? 0.72 : 0.9);
        step(lean, 3.2, 0.55);
        for (const h of held) step(h, 3.4, 1);
        step(head, 4.2, 0.82);
        step(tail, 2.7, 0.9);
        step(wide, 4, 0.9);
      }
      if (
        springs.every((s) => resting(s)) &&
        runs.every((s) => resting(s, 0.05))
      ) {
        for (const s of [...springs, ...runs]) {
          s.x = s.to;
          s.v = 0;
        }
        raf = 0;
      } else raf = requestAnimationFrame(frame);
      paint();
    };
    const go = () => {
      aim();
      // (every scroll comes through here, and mostly it's where it should be)
      const moving = (s: Spring) => s.x !== s.to || s.v !== 0;
      if (!width || !(springs.some(moving) || runs.some(moving))) return;
      if (reduce.matches) {
        for (const s of [...springs, ...runs]) {
          s.x = s.to;
          s.v = 0;
        }
        paint();
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    // (offsets, which the moving about doesn't change)
    const measure = () => {
      width = el.offsetWidth;
      spots = links.current.map((a) => ({
        x: a!.offsetLeft + a!.offsetWidth / 2,
        w: a!.offsetWidth,
      }));
      lens.current?.setAttribute("width", `${width + BLEED * 2}`);
      aim();
      for (const s of runs) {
        s.x = s.to;
        s.v = 0;
      }
      paint();
    };
    measure();
    const ro = new ResizeObserver(measure);
    for (const a of links.current) ro.observe(a!);

    // it arrives as a bead, and opens once the page is in
    el.dataset.ready = "";
    const birth = setTimeout(
      () => {
        born = true;
        go();
      },
      reduce.matches ? 0 : 650,
    );

    /* where you are, and which way you're going */

    let lastY = scrollY;
    let upBy = 0;
    const onScroll = () => {
      const y = Math.max(0, scrollY);
      const dy = y - lastY;
      lastY = y;
      if (y < 96) up = true;
      else if (dy > 0) {
        upBy = 0;
        up = false;
      } else if (dy < 0) {
        // (not the first pixel up: a thumb settling isn't asking for it)
        upBy -= dy;
        if (upBy > 28) up = true;
      }
      // the last part to have come up into the top of the screen; at the
      // foot of the page, the last one there is
      let now = 0;
      const line = Math.max(120, innerHeight * 0.18);
      SECTIONS.forEach((s, i) => {
        const top = i
          ? document.getElementById(s.id)?.getBoundingClientRect().top
          : undefined;
        if (top !== undefined && y > 8 && top < line) now = i;
      });
      if (y > 8 && y + innerHeight > document.documentElement.scrollHeight - 4)
        now = SECTIONS.length - 1;
      now = asked ?? now;
      if (now !== here) setActive((here = now));
      go();
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    const onOwn = () => {
      asked = null;
    };
    const OWN = ["wheel", "touchmove", "keydown", "pointerdown"];
    for (const n of OWN) addEventListener(n, onOwn, { passive: true });

    // open, or caught on its way in, pointing at it keeps it open. closed, it
    // waits for the pointer to come to rest, and not on the switch
    let rest: ReturnType<typeof setTimeout> | undefined;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || hover) return;
      clearTimeout(rest);
      const open = () => {
        hover = true;
        go();
      };
      if (pill.to || drop.x > 0.1) open();
      else if (!bud.contains(e.target as Node)) rest = setTimeout(open, REST);
    };
    // day turning to night takes the pointer off everything till it's done,
    // which isn't leaving: look again after
    let after: ReturnType<typeof setTimeout> | undefined;
    const flipping = () =>
      document.documentElement.classList.contains("theme-flip");
    const look = () => {
      clearTimeout(after);
      if (flipping()) {
        after = setTimeout(look, 150);
        return;
      }
      // (still on it isn't a reason to open, if it wasn't)
      if (!el.matches(":hover")) {
        hover = false;
        pointed = null;
      }
      over = bud.matches(":hover");
      lean.to = over ? LEAN : 0;
      go();
    };
    const onDrop = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (flipping()) return look();
      over = e.type === "pointerenter";
      lean.to = over ? LEAN : 0;
      go();
    };
    const onLeave = (e: PointerEvent) => {
      clearTimeout(rest);
      if (e.pointerType === "mouse" && flipping()) return look();
      hover = false;
      pointed = null;
      go();
    };
    // tabbed into, not merely clicked
    const onFocus = (e: FocusEvent) => {
      focus = (e.target as Element).matches(":focus-visible");
      go();
    };
    const onBlur = () => {
      focus = false;
      go();
    };
    bud.addEventListener("pointerenter", onDrop);
    bud.addEventListener("pointerleave", onDrop);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocus);
    el.addEventListener("focusout", onBlur);

    api.current = {
      point: (i) => {
        pointed = i;
        go();
      },
      // closed, a press only opens it (there's no pointing at it first with
      // a thumb)
      tap: () => {
        if (pill.to) return false;
        up = true;
        upBy = 0;
        go();
        return true;
      },
      ask: (i) => {
        asked = i;
        if (i !== here) setActive((here = i));
        go();
      },
    };

    return () => {
      clearTimeout(birth);
      cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      for (const n of OWN) removeEventListener(n, onOwn);
      clearTimeout(after);
      clearTimeout(rest);
      bud.removeEventListener("pointerenter", onDrop);
      bud.removeEventListener("pointerleave", onDrop);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocus);
      el.removeEventListener("focusout", onBlur);
    };
  }, []);

  const visit = (e: React.MouseEvent, i: number) => {
    // a new tab, or a new window, is the browser's business
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (api.current.tap()) return;
    api.current.ask(i);
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    if (i)
      document
        .getElementById(SECTIONS[i].id)
        ?.scrollIntoView({ behavior, block: "start" });
    else scrollTo({ top: 0, behavior });
  };

  const path = (i: number) => (p: SVGPathElement | null) => {
    paths.current[i] = p;
  };

  return (
    <nav
      ref={root}
      aria-label="page"
      className="liquid-nav fixed inset-x-0 top-5 z-30 mx-auto flex w-fit items-center text-sm select-none"
      style={{ height: H, gap: GAP }}
    >
      {/* the shadow it throws, cut away under the glass itself, which would
        otherwise show it through */}
      <svg
        aria-hidden
        className="pointer-events-none absolute overflow-visible"
        style={{ inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <filter
            id={`${id}-soft`}
            x="-20%"
            y="-80%"
            width="140%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
          <mask
            id={`${id}-out`}
            maskUnits="userSpaceOnUse"
            x={-EDGE}
            y={-EDGE}
            width="600"
            height={H + EDGE * 2}
          >
            <rect x={-EDGE} y={-EDGE} width="600" height="200" fill="#fff" />
            <path ref={path(0)} fill="#000" />
          </mask>
        </defs>
        <g mask={`url(#${id}-out)`}>
          <path
            ref={path(1)}
            className="liquid-shadow"
            filter={`url(#${id}-soft)`}
            transform="translate(0 2)"
          />
        </g>
      </svg>

      {/* the glass: what's behind it, softened, and bent at its rim */}
      <svg aria-hidden className="absolute size-0">
        <filter
          id={`${id}-lens`}
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            ref={lens}
            x="0"
            y="0"
            width="300"
            height={H + BLEED * 2}
            preserveAspectRatio="none"
            result="lens"
          />
          {/* each colour a little differently, for the fringe at its edge */}
          {(
            [
              ["r", 22, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],
              ["g", 26, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],
              ["b", 30, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"],
            ] as const
          ).map(([c, scale, only]) => (
            <Fragment key={c}>
              <feDisplacementMap
                in="SourceGraphic"
                in2="lens"
                scale={scale}
                xChannelSelector="B"
                yChannelSelector="G"
                result={`${c}-bent`}
              />
              <feColorMatrix in={`${c}-bent`} values={only} result={c} />
            </Fragment>
          ))}
          <feBlend in="r" in2="g" mode="screen" result="rg" />
          <feBlend in="rg" in2="b" mode="screen" />
        </filter>
      </svg>
      <div
        ref={glass}
        aria-hidden
        className="liquid-glass pointer-events-none absolute"
        style={{
          inset: -BLEED,
          // (a browser that can't bend what's behind drops the second)
          WebkitBackdropFilter: "blur(7px) saturate(1.7)",
          backdropFilter: `blur(3.5px) url(#${id}-lens) saturate(1.7)`,
        }}
      />

      {/* its light: a hairline round it, a bright rim inside that, and the
        mark under the names */}
      <svg
        aria-hidden
        className="pointer-events-none absolute overflow-visible"
        style={{ inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <linearGradient
            id={`${id}-rim`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="0"
            y2={H}
          >
            <stop offset="0" className="liquid-rim-top" />
            <stop offset="0.5" className="liquid-rim-mid" />
            <stop offset="1" className="liquid-rim-foot" />
          </linearGradient>
          <clipPath id={`${id}-in`}>
            <path ref={path(2)} />
          </clipPath>
        </defs>
        <g className="liquid-mark-wrap">
          <path ref={mark} className="liquid-mark" />
        </g>
        <path
          ref={path(3)}
          fill="none"
          stroke={`url(#${id}-rim)`}
          strokeWidth="3"
          clipPath={`url(#${id}-in)`}
        />
        <path ref={path(4)} fill="none" className="liquid-line" />
      </svg>

      <ul className="relative flex h-full" style={{ padding: PAD }}>
        {SECTIONS.map((s, i) => (
          <li key={s.id} className="contents">
            <a
              ref={(a) => {
                links.current[i] = a;
              }}
              href={i ? `#${s.id}` : "#"}
              aria-current={active === i ? "location" : undefined}
              onClick={(e) => visit(e, i)}
              // under a mouse the pointer itself is the mark: it fills the
              // name as the mark would, and the mark makes way (globals.css)
              data-pointer="fit"
              // a glass tink as the pointer lands on a name (feedback.tsx)
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") tink();
              }}
              onFocus={() => api.current.point(i)}
              onBlur={() => api.current.point(null)}
              className={cn(
                "flex items-center rounded-full px-3.5 transition-colors duration-150 hover:text-neutral-900",
                active === i ? "text-neutral-900" : "text-neutral-500",
              )}
            >
              <Squash>{s.label}</Squash>
            </a>
          </li>
        ))}
      </ul>
      <div ref={toggle} className="liquid-drop relative size-10 shrink-0">
        <ThemeToggle className="grid size-full place-items-center rounded-full text-neutral-500 transition-colors duration-200 hover:text-neutral-900 focus-visible:text-neutral-900" />
      </div>
    </nav>
  );
};
