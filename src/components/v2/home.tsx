"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { experiences } from "@/config/experience";
import { HOBBIES, LINKS, type HobbyId } from "./data";
import { BangaloreNow } from "./identity";
import { ClickFeedback } from "./feedback";
import { Cursors } from "./cursors";
import { Pointer } from "./pointer";
import { Squash } from "./squash";
import {
  GithubIcon,
  LeetcodeIcon,
  LinkedinIcon,
  ResumeIcon,
  XIcon,
} from "./icons";
import type { Weather } from "./weather";
import type { Football } from "./football";
import { placePanel, type Dock } from "./dock";
import { useMediaQuery } from "@/hooks/use-media-query";
import {
  CompanyLogo,
  EducationWord,
  Dotted,
  InternshipWord,
  PostcardWord,
} from "./intro-bits";
import { AnimatePresence, LazyMotion, m, useReducedMotion } from "motion/react";
import {
  HobbyPanel,
  pillTarget,
  warmPanel,
  warmPanels,
  type PillTarget,
} from "./hobby-panel";
import { SectionLabel } from "./section-label";
import { StackWord } from "./stack-word";
import {
  Devil,
  RaceCar,
  ReadingBook,
  Polaroid,
  SketchPencil,
} from "./hobby-marks";

import { WorkSection } from "./work-gallery";
import { whenIdle } from "./lazy-part";
import { HaikyuWord } from "./haikyu-spike";
import { Nav } from "./nav";
import { SunsetFooter } from "./sunset";
import { ld } from "./theme";

// motion's engine, fetched on its own once the page is up (motion-features.ts)
const motionFeatures = () => import("./motion-features").then((f) => f.default);

export const Home = ({
  football,
  weather,
}: {
  football: Football;
  weather: Weather;
}) => {
  // one hobby panel at a time. opening another closes the current one, and
  // the new one docks on the opposite side so both animations play out
  const [openHobby, setOpenHobby] = useState<
    ({ id: HobbyId; expanded: boolean } & Dock) | null
  >(null);
  // set when a window closes, so its exit flies back into its word
  const [exitInto, setExitInto] = useState<PillTarget | null>(null);
  const expanded = openHobby?.expanded ?? false;

  const toggleHobby = (id: HobbyId, anchor?: DOMRect) => {
    setExitInto(null);
    setOpenHobby(
      openHobby?.id === id
        ? null
        : {
            id,
            expanded: false,
            ...placePanel(anchor, openHobby?.side ?? null),
          },
    );
  };

  const closeHobby = () => {
    setExitInto(openHobby?.expanded ? pillTarget(openHobby.id) : null);
    setOpenHobby(null);
  };

  // while a window is up: page doesn't scroll, escape closes it
  useEffect(() => {
    if (!expanded) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeHobby();
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  });

  const docked = useMediaQuery("(min-width: 80rem)");
  const panel = openHobby && (
    <HobbyPanel
      key={openHobby.id}
      hobby={HOBBIES.find((h) => h.id === openHobby.id)!}
      dock={openHobby}
      expanded={openHobby.expanded}
      onExpand={() => setOpenHobby({ ...openHobby, expanded: true })}
      onClose={closeHobby}
      football={football}
    />
  );

  return (
    // the page's palette lives on this wrapper (see .v2 in globals.css), so
    // it follows the theme without touching the site's older pages
    <LazyMotion features={motionFeatures} strict>
      <div className="v2">
        <ClickFeedback />
        <Cursors />
        <Pointer />
        <Warm />
        <Nav />
        <main className="min-h-screen bg-(--paper) px-7 py-24 text-neutral-800 sm:px-8 md:py-32">
          {/* on its way in, each part fades up in turn, in the order it's
          read (v2-enter in globals.css, --enter its place in line) */}
          <div
            data-bp-column
            className="mx-auto flex max-w-[32rem] flex-col gap-[88px] md:gap-[104px]"
          >
            {/* the intro and its links read as one block, like a letterhead */}
            <div className="flex flex-col gap-14 md:gap-16">
              <Intro weather={weather} />
              {/* the links sit as far from the text above as from work below */}
              <div className="flex flex-col gap-14 md:gap-16">
                <Bio />
                <Links />
              </div>
            </div>

            <div
              id="work"
              className="v2-enter -mt-6 scroll-mt-20 [--enter:3] md:-mt-8"
            >
              <WorkSection />
            </div>

            {/* drawn up a little, as work is: the work cards keep room below
            them for the longest description (so the page doesn't jump as
            they shuffle), which would otherwise widen this gap past the
            others */}
            <section
              id="about"
              className="v2-enter -mt-6 scroll-mt-20 [--enter:4] sm:-mt-[47px] md:-mt-[55px]"
            >
              <AboutMe openId={openHobby?.id ?? null} onToggle={toggleHobby} />
            </section>

            {/* docked beside the column on xl, where on a switch the old panel
            exits on one side as the new one enters on the other; below
            that, in the page under the about text */}
            {docked ? (
              <AnimatePresence mode="sync" custom={exitInto}>
                {panel}
              </AnimatePresence>
            ) : (
              <InPage open={!!openHobby} openId={openHobby?.id} held={expanded}>
                <AnimatePresence mode="wait" custom={exitInto}>
                  {panel}
                </AnimatePresence>
              </InPage>
            )}

            <SunsetFooter />
          </div>
        </main>

        {/* behind an opened-up window; clicking it sends the window home */}
        <AnimatePresence>
          {expanded && (
            <m.div
              key="backdrop"
              aria-hidden
              onClick={closeHobby}
              data-sound="close"
              className="fixed inset-0 z-40 bg-(--paper)/60 backdrop-blur-[6px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.4 } }}
              exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.1 } }}
            />
          )}
        </AnimatePresence>
      </div>
    </LazyMotion>
  );
};

/*
 * A hobby panel in the page (below xl, where there's no room beside the
 * column). Its space opens and closes with it, so what's below glides rather
 * than jumps, and opening brings it into view: it opens under the about text,
 * which may be the last thing on screen. On a switch the old one goes before
 * the new one comes, the space easing between their heights. While the panel
 * is opened up into a window it's out of the page, and its space is held.
 */
// room for a panel's soft edge inside the in-page clip, past the 20px the
// ground reaches beyond the panel
const EDGE_ROOM = 24;

export const InPage = ({
  open,
  openId,
  held,
  children,
}: {
  open: boolean;
  openId?: HobbyId;
  held: boolean;
  children: React.ReactNode;
}) => {
  const inner = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  const heldRef = useRef(held);
  heldRef.current = held;
  const reduce = !!useReducedMotion();

  // the panel still to be brought into view: once it's in (on a switch,
  // after the old one has gone) and measured, scroll just far enough to
  // show it whole, or its top if it's taller than the screen
  const reveal = useRef<HobbyId | null>(null);
  const show = () => {
    const el = inner.current;
    const id = reveal.current;
    if (!el || !id || !el.querySelector(`[data-hobby-panel="${id}"]`)) return;
    const top = el.getBoundingClientRect().top;
    // or, opened from the fire below it, back up to its top
    const by =
      top < 72
        ? top - 72
        : Math.min(top + el.offsetHeight - innerHeight + 32, top - 72);
    // opened from the foot of the page, there's no room to scroll down yet:
    // that comes as its space opens, so it waits for that
    const room = document.documentElement.scrollHeight - innerHeight - scrollY;
    if (by > room + 1) return;
    reveal.current = null;
    if (by > 0 || top < 72)
      scrollBy({ top: by, behavior: reduce ? "auto" : "smooth" });
  };
  const showRef = useRef(show);
  showRef.current = show;

  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      // nothing in the page while it's a window; keep the space it had
      if (!heldRef.current) setH(el.offsetHeight);
      showRef.current();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    reveal.current = openId ?? null;
    showRef.current();
  }, [openId]);

  return (
    // pulled up over the column's gap (keep the two in step), so it takes
    // no room shut and sits
    // close under the text open. it clips as its space opens and closes, so
    // room is left inside it, above and below, for the panel's soft edge (it
    // reaches 20px past the panel; overflow-clip-margin can't be used, as it
    // only works when both axes clip, and not at all in Safari). the room
    // below is given back with a margin, so it takes no space in the page
    <m.div
      className="-mt-[88px] [overflow-y:clip] md:-mt-[104px]"
      initial={false}
      animate={{ height: open ? h : 0, marginBottom: open ? -EDGE_ROOM : 0 }}
      onAnimationComplete={() => showRef.current()}
      transition={
        reduce
          ? { duration: 0 }
          : open
            ? { duration: 0.45, ease: [0.32, 0.72, 0, 1] }
            : { duration: 0.35, ease: [0.4, 0, 0.2, 1], delay: 0.05 }
      }
    >
      <div ref={inner} className="pt-10" style={{ paddingBottom: EDGE_ROOM }}>
        {children}
      </div>
    </m.div>
  );
};

/* ---------- intro ---------- */

// the picture, sized to the footprint of its former mat
const Avatar = () => (
  <div
    data-intro="media"
    className="relative size-[66px] shrink-0 overflow-hidden rounded-md"
  >
    <Image
      src="/about/avatar-2.jpeg"
      alt="Abhay Singh"
      fill
      preload
      sizes="66px"
      quality={90}
      className="object-cover"
    />
  </div>
);

// (on the narrowest phones there isn't room for the name and the time side
// by side, so the time drops under the name rather than squeezing it onto
// two lines)
const Intro = ({ weather }: { weather: Weather }) => (
  <header className="v2-enter grid grid-cols-[auto_1fr_auto] items-center gap-x-4 max-[390px]:grid-cols-[auto_1fr] max-[390px]:gap-y-1.5">
    <div className="max-[390px]:row-span-2">
      <Avatar />
    </div>
    <div className="min-w-0 max-[390px]:self-end">
      <h1
        data-intro="head"
        data-intro-name
        className="text-base text-neutral-900"
      >
        Abhay Singh
      </h1>
      <p data-intro="text" className="text-sm text-neutral-500">
        sweating the details
      </p>
    </div>
    <div className="max-[390px]:col-start-2 max-[390px]:self-start max-[390px]:[&>div]:text-left">
      <BangaloreNow weather={weather} />
    </div>
  </header>
);

// links: a row of soft keys, each tinted in its own colour, its glyph in
// that colour. pointing at one picks it up off the page: it rises and tips a
// little, shows its edge underneath and throws a shadow, while the rest fade
// back; pressing it puts it down again. at night the keys are dark, a step
// up from the page with a little of their colour in them
const LINK_STYLE: Record<
  string,
  { Icon: () => React.ReactNode; day: string; night: string }
> = {
  resume: { Icon: ResumeIcon, day: "#b4532a", night: "#e08a5f" },
  linkedin: { Icon: LinkedinIcon, day: "#2f6db5", night: "#6fa3e6" },
  github: { Icon: GithubIcon, day: "#6b4fb5", night: "#a48ee6" },
  leetcode: { Icon: LeetcodeIcon, day: "#c27a12", night: "#e9a845" },
  x: { Icon: XIcon, day: "#1d8a6b", night: "#4fc7a1" },
};

const Links = () => (
  // centred under the text (on a phone, where five don't fit a line, they
  // wrap); the others fade back while one is picked up
  <nav className="v2-enter flex flex-wrap justify-center gap-4 text-sm [--enter:2] [&:has(a:hover)>a:not(:hover)]:opacity-55 [&:has(a:hover)>a:not(:hover)]:saturate-[.35] [&:has(a:focus-visible)>a:not(:focus-visible)]:opacity-55">
    {LINKS.map((l) => {
      const { Icon, day, night } = LINK_STYLE[l.label];
      return (
        <a
          key={l.label}
          data-intro="control"
          href={l.href}
          target="_blank"
          // "me": these profiles are the same person as this page
          rel={
            l.label === "resume"
              ? "noopener noreferrer"
              : "me noopener noreferrer"
          }
          style={{ "--accent": ld(day, night) } as React.CSSProperties}
          // plain, an icon in its own colour and the name: the pointer's pill
          // is what comes up round it, in that colour, as the name squashes
          // through it and darkens
          className="group/i flex items-center gap-1.5 rounded-[6px] px-2 py-1 text-neutral-600 transition-[opacity,filter,color] duration-150 outline-none hover:text-neutral-900 focus-visible:bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] focus-visible:text-neutral-900"
        >
          <span className="text-(--accent)">
            <Icon />
          </span>
          <Squash>{l.label}</Squash>
        </a>
      );
    })}
  </nav>
);

const seeqlo = experiences.find((e) => e.company === "Seeqlo")!;

// a div, not a p: the internship card rendered inside it is block content
export const Bio = () => (
  <div
    data-intro="text"
    className="v2-enter text-[15px] leading-loose text-neutral-600 [--enter:1]"
  >
    Hi, I&apos;m a 20 year old <StackWord>full stack</StackWord> engineer based
    in <PostcardWord>Bangalore, India</PostcardWord>. A curious individual that
    loves learning, building intentional interfaces. Previously worked as a
    frontend developer intern at{" "}
    {/* just the company opens the card: the whole phrase was a long strip
      to cross on the way down to the links */}
    <InternshipWord experience={seeqlo}>
      <CompanyLogo
        src={seeqlo.image}
        alt=""
        className="mr-1 size-[18px] translate-y-[3px] grayscale transition duration-300 group-hover/w:-rotate-6 group-hover/w:scale-110 group-hover/w:grayscale-0 group-aria-expanded/w:-rotate-6 group-aria-expanded/w:scale-110 group-aria-expanded/w:grayscale-0"
      />
      <Dotted>Seeqlo</Dotted>
    </InternshipWord>
    . Open to new roles.
  </div>
);

// what the page fetches ahead of being asked: the hobby panels and the toy
// box's cars once the about text is getting near (so a phone on a slow line
// isn't spending on them — or running their script during initial load —
// before it's even looked)
const Warm = () => {
  useEffect(() => {
    const about = document.getElementById("about");
    if (!about) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        whenIdle(() => {
          void warmPanels();
          void import("./hot-wheels").then((m) => m.warmCars());
        });
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(about);
    return () => io.disconnect();
  }, []);
  return null;
};

/* ---------- about me ---------- */

/*
 * The about text notices you. As a mouse comes onto it, the grey icons
 * bloom into their colours, while the plain words step back a shade. Then, as you move about, each turns toward the pointer: its icon
 * leans your way and a hobby's band comes up faintly behind its word, more
 * the nearer you get, until you're on it and its own hover takes over. Each
 * thing that does something is marked `data-near`; this sets how near the
 * pointer is on it (`--near`, 0 to 1) and which way to lean, and the rest
 * is css (see .about-text in globals.css).
 */
function useNotice(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let at: { x: number; y: number } | null = null;
    const REACH = 130; // px from a thing at which it starts to notice

    // cached while the pointer's over the paragraph: neither the words nor
    // their icons move unless the page scrolls, so we don't query the DOM or
    // read layout on every pointermove frame
    type Item = {
      el: HTMLElement;
      box: DOMRect;
      cx: number;
      cy: number;
    };
    let items: Item[] | null = null;
    const measure = () => {
      items = Array.from(
        el.querySelectorAll<HTMLElement>("[data-near]"),
        (item) => {
          const box = item.getBoundingClientRect();
          const icon = item.querySelector(".near-icon") ?? item;
          const c = icon === item ? box : icon.getBoundingClientRect();
          return {
            el: item,
            box,
            cx: c.left + c.width / 2,
            cy: c.top + c.height / 2,
          };
        },
      );
    };

    const update = () => {
      frame = 0;
      if (!items) measure();
      for (const { el: item, box: r, cx, cy } of items!) {
        if (!at) {
          item.style.setProperty("--near", "0");
          item.style.setProperty("--lean", "0deg");
          item.style.setProperty("--tx", "0px");
          item.style.setProperty("--ty", "0px");
          continue;
        }
        // how far the pointer is from its box, nothing once inside it
        const dx = Math.max(r.left - at.x, 0, at.x - r.right);
        const dy = Math.max(r.top - at.y, 0, at.y - r.bottom);
        const d = Math.hypot(dx, dy);
        const near = Math.max(0, 1 - d / REACH) ** 2;
        // its icon leans toward the pointer, and drifts a pixel its way;
        // once the pointer's on it, it straightens up for its own hover
        const ix = at.x - cx;
        const iy = at.y - cy;
        const len = Math.hypot(ix, iy) || 1;
        const pull = still ? 0 : near * Math.min(1, d / 24);
        item.style.setProperty("--near", near.toFixed(3));
        item.style.setProperty(
          "--lean",
          `${(Math.max(-1, Math.min(1, ix / 70)) * 10 * pull).toFixed(2)}deg`,
        );
        item.style.setProperty(
          "--tx",
          `${((ix / len) * 1.5 * pull).toFixed(2)}px`,
        );
        item.style.setProperty(
          "--ty",
          `${((iy / len) * 1.5 * pull).toFixed(2)}px`,
        );
      }
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // (a mouse only: a thumb has no pointer to be near)
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!at) items = null;
      at = { x: e.clientX, y: e.clientY };
      el.dataset.looking = "";
      queue();
    };
    const onLeave = () => {
      at = null;
      items = null;
      delete el.dataset.looking;
      queue();
    };
    // the words move under a still pointer when the page scrolls
    const onScroll = () => {
      if (!at) return;
      items = null;
      queue();
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}

export const AboutMe = ({
  openId,
  onToggle,
}: {
  openId: HobbyId | null;
  onToggle: (id: HobbyId, anchor?: DOMRect) => void;
}) => {
  const text = useRef<HTMLDivElement>(null);
  useNotice(text);
  return (
    <div className="flex flex-col gap-6">
      <SectionLabel sketch>about me</SectionLabel>
      <div
        ref={text}
        data-intro="text"
        className="about-text text-[15px] leading-loose text-neutral-600"
      >
        {" "}
        Currently in my <EducationWord>final year</EducationWord> of college. I
        like <HobbyWord id="football" openId={openId} onToggle={onToggle} />,
        both playing and watching, with <United /> through the highs and
        (mostly) the lows. I&apos;ve been collecting{" "}
        <HobbyWord id="hotwheels" openId={openId} onToggle={onToggle}>
          hot wheels
        </HobbyWord>{" "}
        since I was a kid, and find{" "}
        <HobbyWord id="photography" openId={openId} onToggle={onToggle}>
          photography
        </HobbyWord>{" "}
        fun. For a creative outlet I turn to{" "}
        <HobbyWord id="sketches" openId={openId} onToggle={onToggle}>
          sketching
        </HobbyWord>
        , and catching up to an ever‑growing{" "}
        <HobbyWord id="reading" openId={openId} onToggle={onToggle}>
          reading
        </HobbyWord>{" "}
        list is a perpetual work in progress. The daily{" "}
        <Puzzle {...PUZZLES.cryptic} /> and <Puzzle {...PUZZLES.wordle} /> are
        always on the to-do list, and I&apos;ll rewatch <HaikyuWord /> any day.
      </div>
    </div>
  );
};

// the daily puzzles, named like United: its icon before its name, grey at
// rest and in its own colours on hover, with a little tilt. they aren't
// links, so the name stays in the sentence's own ink; only the icon reacts
const PUZZLES = {
  cryptic: { name: "Minute Cryptic", icon: "/puzzles/minute-cryptic.png" },
  wordle: { name: "Wordle", icon: "/puzzles/wordle.png" },
};

const Puzzle = ({ name, icon }: { name: string; icon: string }) => (
  <span data-near="plain" className="group/u inline-flex items-baseline gap-1">
    {/* eslint-disable-next-line @next/next/no-img-element -- a tiny static icon */}
    <img
      src={icon}
      alt=""
      width={15}
      height={15}
      loading="lazy"
      decoding="async"
      className="near-icon near-warm size-[1.05em] translate-y-[0.18em] rounded-[3px] grayscale transition duration-300 group-hover/u:-rotate-6 group-hover/u:scale-110 group-hover/u:grayscale-0"
    />
    {name}
  </span>
);

// "United", with the club's crest before it: grey at rest, in colour with a
// little cheer on hover. it isn't a link, so the word stays in the
// sentence's own ink; only the crest reacts
const United = () => (
  <span data-near="plain" className="group/u inline-flex items-baseline gap-1">
    {/* eslint-disable-next-line @next/next/no-img-element -- a tiny static svg */}
    <img
      src="/football/manutd-crest.svg"
      alt=""
      width={15}
      height={15}
      loading="lazy"
      decoding="async"
      className="near-icon near-warm size-[1.1em] translate-y-[0.2em] grayscale transition duration-300 group-hover/u:grayscale-0 group-hover/u:animate-[crest-cheer_0.6s_cubic-bezier(0.22,1,0.36,1)]"
    />
    United
  </span>
);

// a hobby named inside the about text, in the colour its panel opens in.
// every one is set the same way, the word and a small icon of its own that
// does a little something on hover; the colour is what tells them apart
const HobbyWord = ({
  id,
  openId,
  onToggle,
  children,
}: {
  id: WordId;
  openId: HobbyId | null;
  onToggle: (id: HobbyId, anchor?: DOMRect) => void;
  // the wording used in the sentence; defaults to the hobby's label
  children?: string;
}) => {
  const hobby = HOBBIES.find((h) => h.id === id)!;
  const isOpen = openId === id;
  const look = LOOKS[id];
  const Icon = look.Icon;

  return (
    <button
      type="button"
      aria-pressed={isOpen}
      data-hobby-word={id}
      data-near="hobby"
      data-sound={isOpen ? "close" : "open"}
      onClick={(e) => onToggle(id, e.currentTarget.getBoundingClientRect())}
      // its panel's fetched as the pointer heads for it, if it isn't in yet
      onPointerEnter={() => void warmPanel(id)}
      onFocus={() => void warmPanel(id)}
      style={
        {
          "--pill": look.pill,
          "--ink": look.word,
          "--on": look.deep,
        } as React.CSSProperties
      }
      className={cn(
        // at rest just the word, bold and in the hobby's ink, so it reads as
        // something to press before you're near it; a phone has no hover to
        // tell you. on hover the pointer's pill comes round it in the same
        // colour, the word squashes as its letters flash (see Squash) and it settles a
        // shade deeper; its colour stays while its panel is open, so the word
        // and the panel still read as one. the padding is for the pill and
        // the open bubble, and taken back with the margin so at rest the word
        // sits in the sentence like any other. its hit area reaches a few px
        // above and below (an unseen ::before), so a thumb finds it
        "group/w relative -mx-[3px] inline-flex before:absolute before:inset-x-0 before:-inset-y-1 items-center gap-1 rounded-[5px] px-[5px] leading-normal font-bold transition-[color,background-color,box-shadow] duration-150",
        isOpen
          ? // open: a soft bubble standing off the page. a light edge on top,
            // a deeper curve below, and a plain shadow under it. at night the
            // ink is light, so the curve is shaded in black instead (in ink it
            // would glow from underneath), and the shadow is deeper to show
            "bg-(--pill) text-(--ink) shadow-[inset_0_1.5px_1px_var(--hi),inset_0_-2.5px_3px_color-mix(in_srgb,var(--ink)_16%,transparent),0_1px_1px_rgb(0_0_0/0.08),0_3px_6px_-2px_rgb(0_0_0/0.14)] dark:shadow-[inset_0_1px_0.5px_rgb(255_255_255/0.16),inset_0_-2.5px_3px_rgb(0_0_0/0.28),0_1px_1px_rgb(0_0_0/0.5),0_4px_8px_-2px_rgb(0_0_0/0.7)]"
          : "text-(--ink)",
        // and a shade deeper on hover
        "hover:text-(--on)",
      )}
    >
      <span className="relative tracking-tighter">
        <Squash>{children ?? hobby.label}</Squash>
      </span>
      {/* in the hobby's ink, and a shade deeper on hover. centred
        on the word's lowercase letters (most marks sit cap-high in their
        boxes, which reads as resting on the baseline) */}
      <span
        className={cn(
          "near-icon relative inline-flex translate-y-[0.085em] text-[0.95em] transition-colors duration-150",
          "group-hover/w:text-(--on)",
          "text-(--ink)",
        )}
      >
        <Icon />
      </span>
    </button>
  );
};

// the words in the about text
type WordId = HobbyId;

const LOOKS: Record<
  WordId,
  {
    Icon: () => React.ReactNode;
    // the word and its icon at rest: a soft, dusty shade of the hobby's
    // colour by day (as pale as it goes and still reads, 4.5:1 on the
    // paper), a pastel at night
    word: string;
    // the open bubble's ground: the panel's by day; at night lifted and
    // richer than the panel's, so the bubble stands off the dark page
    pill: string;
    // the word and its icon on hover: a shade deeper by day, paler at night
    deep: string;
  }
> = {
  football: {
    word: ld("#b4524a", "#f2b3ab"),
    pill: ld("#f1d7d4", "#5e2924"),
    Icon: Devil,
    deep: ld("#8f2f27", "#fbd9d4"),
  },
  hotwheels: {
    word: ld("#486dbf", "#a9c2f5"),
    pill: ld("#cfe0fb", "#264383"),
    Icon: RaceCar,
    deep: ld("#2c4f9e", "#dbe6fd"),
  },
  photography: {
    word: ld("#58738d", "#b5cbe0"),
    pill: ld("#dfe6ec", "#30465c"),
    Icon: Polaroid,
    deep: ld("#3b5670", "#e1ebf4"),
  },
  sketches: {
    word: ld("#836c50", "#dccbaa"),
    pill: ld("#e6e2d9", "#4f4433"),
    Icon: SketchPencil,
    deep: ld("#5f4d36", "#f1e7d2"),
  },
  reading: {
    word: ld("#577945", "#b8d4a3"),
    pill: ld("#dde6d5", "#34512a"),
    Icon: ReadingBook,
    deep: ld("#3f5d2f", "#e1eed6"),
  },
};
