import { cn } from "@/lib/utils";

/*
 * Small line icons, drawn in currentColor at 1em.
 *
 * Most glyphs are Pikaicons (https://pikaicons.com/free-icons, from
 * @pikaicons/core-free), on their 24 grid, split into parts where a part
 * moves on its own. Expand, the leetcode mark and the cap have no Pikaicons
 * match and stay hand-drawn on a 16 grid; fog is hand-drawn on the 24 one.
 *
 * Pikaicons: MIT License, Copyright (c) 2026 Pikaicons. Permission is hereby
 * granted, free of charge, to any person obtaining a copy of this software
 * and associated documentation files (the "Software"), to deal in the
 * Software without restriction, including without limitation the rights to
 * use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions: The above
 * copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED
 * "AS IS", WITHOUT WARRANTY OF ANY KIND.
 *
 * UI icons animate when their trigger is hovered: give the trigger the
 * `group/i` class. Word icons (beside text that opens something) animate on
 * `group/w`. Weather icons move on their own, slowly. Keyframes live in
 * globals.css ("v2: icons") and all stand still under reduced motion.
 */

const Svg = ({
  className,
  children,
  viewBox = "0 0 16 16",
  strokeWidth = 1.4,
}: {
  className?: string;
  children: React.ReactNode;
  viewBox?: string;
  strokeWidth?: number;
}) => (
  <svg
    aria-hidden
    viewBox={viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    // icons are never the target themselves: one that moves on hover (the
    // close cross turns) would otherwise drag the hit area with it, and the
    // hover flickers on and off at its edge
    className={cn(
      "pointer-events-none inline-block size-[1em] shrink-0 overflow-visible",
      className,
    )}
  >
    {children}
  </svg>
);

// a Pikaicons glyph: their 24 grid and 2-unit stroke, which comes out at
// the same weight as the 16 grid's 1.4
const Pika = ({
  className,
  children,
  viewBox = "0 0 24 24",
}: {
  className?: string;
  children: React.ReactNode;
  viewBox?: string;
}) => (
  <Svg className={className} viewBox={viewBox} strokeWidth={2}>
    {children}
  </Svg>
);

/* ---------- UI: arrows loop through, close turns, expand pushes out ---------- */

// the arrow leaves through one edge while its twin arrives through the other
const Loop = ({
  out,
  back,
  children,
}: {
  out: string;
  back: string;
  children: React.ReactNode;
}) => (
  <span className="relative inline-block size-[0.9em] shrink-0 overflow-hidden">
    <span
      className={cn(
        "absolute inset-0 transition-transform duration-300 ease-out",
        out,
      )}
    >
      {children}
    </span>
    <span
      className={cn(
        "absolute inset-0 transition-transform duration-300 ease-out",
        back,
      )}
    >
      {children}
    </span>
  </span>
);

// pikaicons' arrow-right
const arrow =
  "M15.17 6a30.2 30.2 0 0 1 5.62 5.406c.14.174.21.384.21.594m-5.83 6a30.2 30.2 0 0 0 5.62-5.406A.95.95 0 0 0 21 12m0 0H3";

// the free set has no diagonal arrow, so it's arrow-right, turned
const upRight = (
  <Pika className="block size-full">
    <path d={arrow} transform="rotate(-45 12 12)" />
  </Pika>
);
export const ArrowUpRight = () => (
  <Loop
    out="group-hover/i:translate-x-full group-hover/i:-translate-y-full"
    back="-translate-x-full translate-y-full group-hover/i:translate-x-0 group-hover/i:translate-y-0"
  >
    {upRight}
  </Loop>
);

const right = (
  <Pika className="block size-full">
    <path d={arrow} />
  </Pika>
);
export const ArrowRight = () => (
  <Loop
    out="group-hover/i:translate-x-full"
    back="-translate-x-full group-hover/i:translate-x-0"
  >
    {right}
  </Loop>
);

const left = (
  <Pika className="block size-full">
    <path d="M9.83 6a30.2 30.2 0 0 0-5.62 5.406A.95.95 0 0 0 4 12m5.83 6a30.2 30.2 0 0 1-5.62-5.406A.95.95 0 0 1 4 12m0 0h16" />
  </Pika>
);
export const ArrowLeft = () => (
  <Loop
    out="group-hover/i:-translate-x-full"
    back="translate-x-full group-hover/i:translate-x-0"
  >
    {left}
  </Loop>
);

// for something that opens out in place, where an arrow would promise
// going somewhere else
export const Plus = () => (
  <Pika className="size-[0.85em] transition-transform duration-300 ease-out group-hover/i:rotate-90">
    <path d="M12 19v-7m0 0V5m0 7H5m7 0h7" />
  </Pika>
);

// pikaicons' multiple-cross-cancel
export const Close = () => (
  <Pika className="size-[0.85em] transition-transform duration-300 ease-out group-hover/i:rotate-90">
    <path d="m6 18 6-6m0 0 6-6m-6 6L6 6m6 6 6 6" />
  </Pika>
);

export const Expand = () => (
  <Svg className="size-[0.85em]">
    <g className="transition-transform duration-300 ease-out group-hover/i:translate-x-[1.5px] group-hover/i:-translate-y-[1.5px]">
      <path d="M9.5 2.5h4v4M13.5 2.5L9 7" />
    </g>
    <g className="transition-transform duration-300 ease-out group-hover/i:-translate-x-[1.5px] group-hover/i:translate-y-[1.5px]">
      <path d="M6.5 13.5h-4v-4M2.5 13.5L7 9" />
    </g>
  </Svg>
);

/* ---------- links: solid and a touch heavy, each with its own small move ---------- */

// filled glyphs on a 16 grid. strokes are set per part, so the svg's own
// default stroke is switched off
const Solid = ({
  children,
  viewBox,
}: {
  children: React.ReactNode;
  viewBox?: string;
}) => (
  <Svg className="stroke-0 fill-current" viewBox={viewBox}>
    {children}
  </Svg>
);
const cut = "var(--wx-bg, var(--paper))";

// pikaicons' file (solid), with two lines written on it
export const ResumeIcon = () => (
  <Solid viewBox="-0.833 -0.833 25.667 25.667">
    <g className="group-hover/i:animate-[icon-hop_0.6s_ease-out]">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13 3.241c0 .805 0 1.47.044 2.01.046.563.145 1.08.392 1.565a4 4 0 0 0 1.748 1.748c.485.247 1.002.346 1.564.392C17.29 9 17.954 9 18.758 9h2.24q.003.251.002.537v6.106c0 1.084 0 1.958-.058 2.666-.06.729-.185 1.369-.487 1.961a5 5 0 0 1-2.185 2.185c-.592.302-1.232.428-1.961.487C15.6 23 14.727 23 13.643 23h-3.286c-1.084 0-1.958 0-2.666-.058-.728-.06-1.369-.185-1.96-.487a5 5 0 0 1-2.186-2.185c-.302-.592-.428-1.232-.487-1.961C3 17.6 3 16.727 3 15.643V8.357c0-1.084 0-1.958.058-2.666.06-.728.185-1.369.487-1.96A5 5 0 0 1 5.73 1.544c.592-.302 1.233-.428 1.961-.487C8.4 1 9.273 1 10.357 1h2.106l.537.001zm2-1.958V3.2c0 .857 0 1.439.038 1.889.035.438.1.663.18.819a2 2 0 0 0 .874.874c.156.08.38.145.819.18C17.361 7 17.943 7 18.8 7h1.918a5 5 0 0 0-.455-.956c-.31-.506-.735-.93-1.35-1.545l-1.412-1.412c-.614-.615-1.04-1.04-1.545-1.35A5 5 0 0 0 15 1.283Z"
      />
      <path
        d="M7.5 13.5h9"
        stroke={cut}
        strokeWidth={2}
        strokeLinecap="round"
        className="origin-left [transform-box:fill-box] group-hover/i:animate-[icon-write_0.45s_0.1s_ease-out_both]"
      />
      <path
        d="M7.5 17.5h5"
        stroke={cut}
        strokeWidth={2}
        strokeLinecap="round"
        className="origin-left [transform-box:fill-box] group-hover/i:animate-[icon-write_0.4s_0.28s_ease-out_both]"
      />
    </g>
  </Solid>
);

// pikaicons' linkedin (solid), taken apart: the square, and the letters drawn
// over it in the page colour. the square swells a little and the dot pops,
// as the hand-drawn one did
export const LinkedinIcon = () => (
  <Solid viewBox="-0.558 -0.279 24.183 24.183">
    <path
      className="origin-center [transform-box:fill-box] transition-transform duration-300 ease-out group-hover/i:scale-105"
      d="M8.891 2.312h5.285c1.092 0 1.942 0 2.625.057.698.057 1.266.173 1.776.433A4.5 4.5 0 0 1 20.37 4.46l.174.31c.26.51.377 1.078.434 1.775.056.683.056 1.534.056 2.625v5.286c0 1.09 0 1.942-.056 2.625-.057.697-.175 1.265-.434 1.775a4.5 4.5 0 0 1-1.967 1.967c-.51.26-1.078.377-1.776.434-.683.056-1.533.056-2.625.056H8.891c-1.091 0-1.942 0-2.625-.056-.61-.05-1.121-.146-1.58-.343l-.195-.091a4.5 4.5 0 0 1-1.967-1.967c-.26-.51-.377-1.078-.434-1.775-.055-.683-.056-1.534-.056-2.625V9.169c0-1.09 0-1.942.056-2.625.057-.697.174-1.265.434-1.775A4.5 4.5 0 0 1 4.49 2.802c.51-.26 1.077-.376 1.775-.433.683-.056 1.534-.057 2.625-.057Z"
    />
    <path
      fill={cut}
      d="M7.534 8.812a1.5 1.5 0 0 0-1.5 1.5v6.5a1.5 1.5 0 1 0 3 0v-6.5a1.5 1.5 0 0 0-1.5-1.5ZM11.534 8.812a1.5 1.5 0 0 0-1.5 1.5v6.5a1.5 1.5 0 1 0 3 0v-3.5a1 1 0 0 1 2 0v3.5a1.5 1.5 0 1 0 3 0v-3.5a4 4 0 0 0-5.236-3.805 1.5 1.5 0 0 0-1.264-.695Z"
    />
    <circle
      cx="7.534"
      cy="6.817"
      r="1.5"
      fill={cut}
      className="origin-center [transform-box:fill-box] group-hover/i:animate-[icon-pop_0.5s_ease-out]"
    />
  </Solid>
);

// pikaicons' github (solid). on hover the cat tilts its head as if to look
// at you, its eyes open (drawn in the page colour, so they read as holes),
// and it blinks once
export const GithubIcon = () => (
  <Solid viewBox="-0.657 0.333 23.333 23.333">
    <g className="origin-bottom [transform-box:fill-box] transition-[rotate] duration-300 ease-out group-hover/i:-rotate-[10deg]">
      <path d="M18.247 2.195c-.407-.204-.85-.214-1.198-.18a5 5 0 0 0-1.117.262 10 10 0 0 0-1.893.916q-1.017-.143-2.043-.134-1.024 0-2.037.151a10 10 0 0 0-1.856-.921 4.7 4.7 0 0 0-1.129-.267c-.367-.034-.807-.012-1.216.19-.472.233-.747.645-.907 1a4.1 4.1 0 0 0-.305 1.183 7.7 7.7 0 0 0 .087 2.227A7.3 7.3 0 0 0 4 9.762c.003 1.722.574 3.339 1.964 4.504q1.005.842 2.477 1.279A4.7 4.7 0 0 0 8 17.585v.736a4.7 4.7 0 0 1-1.586.109.8.8 0 0 1-.316-.211 1.2 1.2 0 0 1-.214-.389c-.031-.08-.059-.16-.093-.257l-.024-.07a6 6 0 0 0-.16-.414c-.132-.299-.343-.67-.737-.957l-.008-.006a3.37 3.37 0 0 0-1.82-.626 1 1 0 0 0-.083 1.998c.263.011.517.098.733.25l.018.021a1 1 0 0 1 .067.127c.031.07.062.154.103.27l.02.055c.033.098.075.218.12.335.114.29.283.655.585.993.311.35.72.625 1.251.806a1 1 0 0 0 .2.046A6.7 6.7 0 0 0 8 20.362V21a1 1 0 1 0 2 0v-3.431a2.72 2.72 0 0 1 .524-1.635Q11.225 16 12 16q.774 0 1.477-.066c.344.472.53 1.045.523 1.635V21a1 1 0 1 0 2 0v-3.414a4.7 4.7 0 0 0-.44-2.04q1.47-.436 2.476-1.28c1.39-1.164 1.961-2.78 1.964-4.502a7.3 7.3 0 0 0-.634-3.162 7.6 7.6 0 0 0 .06-2.25 4.3 4.3 0 0 0-.303-1.163c-.146-.333-.407-.759-.876-.993Z" />
      <g
        fill={cut}
        className="opacity-0 transition-opacity duration-200 group-hover/i:opacity-100 group-hover/i:delay-100"
      >
        {[9, 15].map((cx) => (
          <ellipse
            key={cx}
            cx={cx}
            cy="10"
            rx="1.3"
            ry="1.7"
            className="origin-center [transform-box:fill-box] group-hover/i:animate-[icon-blink_0.3s_0.6s_ease-in-out]"
          />
        ))}
      </g>
    </g>
  </Solid>
);

// leetcode's mark: the real glyph, with a round stroke of the same colour
// added all round, which softens every corner and gives it the weight of
// the other icons. its dash is written out on hover
// (the five link icons' viewBoxes are fitted so each mark's drawn size, stroke
// included, is 12px on its long side (11 for linkedin's square), centred in
// the 14px box, whose middle is the middle of the text's x-height)
const SOFT = "stroke-current stroke-[1.3] [stroke-linejoin:round]";

export const LeetcodeIcon = () => (
  <Solid viewBox="-2.641 -1.707 29.423 29.423">
    <path
      d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0z"
      className={SOFT}
    />
    <path
      d="M10.617 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"
      className={cn(
        SOFT,
        "origin-left [transform-box:fill-box] group-hover/i:animate-[icon-write_0.55s_0.1s_ease-out_both]",
      )}
    />
  </Solid>
);

// pikaicons' x-com (solid)
export const XIcon = () => (
  <Solid viewBox="1.489 1.498 21.021 21.021">
    <path d="M8.563 3.092C8.247 2.999 7.916 3 7.586 3H5.952c-.306 0-.595 0-.828.021-.23.022-.577.074-.88.306-.37.285-.594.72-.612 1.185-.015.381.142.694.259.895.117.203.284.438.461.688l5.047 7.125-5.501 6.287a.9.9 0 1 0 1.354 1.185l5.217-5.961 3.526 4.978.045.064c.19.268.381.54.64.743.225.178.482.311.758.392.315.093.646.092.976.092h1.634c.306 0 .595 0 .828-.021.23-.022.577-.074.88-.306.37-.285.594-.72.612-1.185.016-.381-.142-.694-.259-.895-.117-.203-.284-.438-.461-.688l-5.349-7.552 5.128-5.86a.9.9 0 0 0-1.354-1.185l-4.844 5.535-3.224-4.552-.045-.063c-.19-.27-.38-.54-.64-.744a2.3 2.3 0 0 0-.758-.392Z" />
  </Solid>
);

// a mortarboard: tossed up with a tilt, it lands with a little squash and
// the tassel swings
export const Cap = () => (
  <Solid>
    <g className="origin-center [transform-box:fill-box] group-hover/w:animate-[cap-toss_0.9s_cubic-bezier(0.3,0,0.3,1)]">
      <path d="M8 2L.9 5.8 8 9.6l7.1-3.8L8 2z" />
      <path d="M3.9 8.9v2.4c0 1.3 1.9 2.4 4.1 2.4s4.1-1.1 4.1-2.4V8.9L8 11.1 3.9 8.9z" />
      <path
        d="M14.2 6.6v4"
        stroke="currentColor"
        strokeWidth={1.3}
        strokeLinecap="round"
        fill="none"
        className="origin-top [transform-box:fill-box] group-hover/w:animate-[icon-swing_0.8s_0.75s_ease-in-out]"
      />
    </g>
  </Solid>
);

/* ---------- words: grey at rest, coloured and moving on hover ---------- */

// pikaicons' map-pin (solid), its hole drawn as a dot so it can pop
export const Pin = () => (
  <Solid viewBox="0 0 24 24">
    <g className="origin-bottom [transform-box:fill-box] group-hover/w:animate-[icon-hop_0.6s_ease-out]">
      <path d="M12 2c-1.662 0-3.84.576-5.62 2.022-1.818 1.477-3.17 3.819-3.17 7.2 0 3.41 1.616 6.214 3.44 8.14.914.965 1.9 1.73 2.806 2.262.866.508 1.786.876 2.544.876.76 0 1.68-.369 2.545-.876.906-.531 1.892-1.297 2.806-2.263 1.824-1.925 3.439-4.728 3.439-8.139 0-3.381-1.35-5.723-3.17-7.2C15.84 2.576 13.663 2 12 2Z" />
      <circle
        cx="12"
        cy="10.79"
        r="3.42"
        fill={cut}
        className="origin-center [transform-box:fill-box] group-hover/w:animate-[icon-pop_0.5s_0.15s_ease-out]"
      />
    </g>
  </Solid>
);

/* ---------- weather: ambient, slow ---------- */

export type WeatherKind =
  | "sun"
  | "moon"
  | "partly"
  | "cloud"
  | "fog"
  | "rain"
  | "storm";

// pikaicons' sun, moon, cloud-sun, cloud and cloud-rain (fog is hand-drawn,
// and storm is cloud-rain's cloud with a bolt for its drops)
const rainCloud =
  "M6.017 9.026A7 7 0 0 0 6 9.5m.017-.474a4.5 4.5 0 0 0-1.758 8.377m1.758-8.377a6.5 6.5 0 0 1 12.651-1.582 5.5 5.5 0 0 1 1.252 9.364";

export const WeatherIcon = ({ kind }: { kind: WeatherKind }) => {
  switch (kind) {
    case "sun":
      return (
        <Pika>
          <circle cx="12" cy="12" r="6" />
          <g className="origin-center animate-[wx-spin_24s_linear_infinite]">
            <path d="M12 23v-1m-7.778-2.222.707-.707M1 12h1m2.222-7.778.707.707M12 2V1m7.071 3.929.707-.707M22 12h1m-3.929 7.071.707.707" />
          </g>
        </Pika>
      );
    case "moon":
      return (
        <Pika>
          <path d="M21 11.966A6.5 6.5 0 1 1 12.035 3H12a9 9 0 1 0 9 9z" />
          <path
            d="M19 2v2.4M17.8 3.2h2.4"
            className="animate-[wx-twinkle_3s_ease-in-out_infinite]"
            strokeWidth={1.6}
          />
        </Pika>
      );
    case "partly":
      return (
        <Pika>
          <path
            d="m10.582 2.27.022-.097M2.173 7.496l.097.022m3.015-4.43.054.085m9.588 2.166.084-.053M3.087 12.814l.085-.054m5.115 2.173a5.7 5.7 0 0 1-.136-1.71m0 0A3.9 3.9 0 0 0 8.57 21h8.666a4.767 4.767 0 0 0 1.88-9.149 5.636 5.636 0 0 0-6.167-3.792m-4.798 5.163q.011-.16.032-.318m4.766-4.845a4 4 0 1 0-4.77 4.844h.004M12.950 8.060a5.640 5.640 0 0 0-4.766 4.845"
            className="animate-[wx-drift_6s_ease-in-out_infinite]"
          />
        </Pika>
      );
    case "cloud":
      return (
        <Pika>
          <path
            d="M6.017 11.026a6.5 6.5 0 0 1 12.651-1.582A5.501 5.501 0 0 1 16.5 20h-10a4.5 4.5 0 0 1-.483-8.974Zm0 0A6.6 6.6 0 0 0 6.174 13"
            className="animate-[wx-drift_7s_ease-in-out_infinite]"
          />
        </Pika>
      );
    case "fog":
      return (
        <Pika>
          <path
            d="M3.75 8.25h13.5"
            className="animate-[wx-drift_5s_ease-in-out_infinite]"
          />
          <path
            d="M6.75 12.75h13.5"
            className="animate-[wx-drift_5s_ease-in-out_infinite_reverse]"
          />
          <path
            d="M3.75 17.25h13.5"
            className="animate-[wx-drift_5s_ease-in-out_infinite]"
          />
        </Pika>
      );
    case "rain":
      return (
        <Pika>
          <path d={rainCloud} />
          {["M8 14v2M8 19v1", "M12 15v2M12 20v1", "M16 14v2M16 19v1"].map(
            (d, i) => (
              <path
                key={d}
                d={d}
                className="animate-[wx-fall_1.4s_ease-in_infinite]"
                style={{ animationDelay: `${i * 0.45}s` }}
              />
            ),
          )}
        </Pika>
      );
    case "storm":
      return (
        <Pika>
          <path d={rainCloud} />
          <path
            d="M12.9 13.5 10.5 17.25h3l-2.1 3.6"
            className="animate-[wx-flash_4s_ease-in-out_infinite]"
          />
        </Pika>
      );
  }
};

// a small fire (pikaicons' fire, solid): the flame leans and catches on hover
export const Flame = () => (
  <Solid viewBox="0 0 24 24">
    <g className="origin-bottom [transform-box:fill-box] group-hover/w:animate-[icon-flicker_0.9s_ease-in-out]">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.012 1.316a1 1 0 0 1 .923-.133c1.374.488 3.365 1.993 4.996 4.012C19.582 7.235 21 9.968 21 13c0 2.213-.737 4.458-2.253 6.164C17.215 20.888 14.938 22 12 22s-5.215-1.112-6.747-2.836C3.737 17.458 3 15.213 3 13c0-2.934 1.33-5.587 2.907-7.602a1 1 0 0 1 1.664.135c.274.499.58.964.819 1.307l.045.065c.166-.064.357-.164.571-.311.428-.294.874-.727 1.278-1.25.836-1.077 1.339-2.322 1.316-3.193a1 1 0 0 1 .412-.835Zm.756 10.264a1 1 0 0 1 .845 0c.535.25 1.02.714 1.399 1.22.391.522.732 1.167.935 1.869.411 1.416.28 3.203-1.32 4.467-.911.719-2.1.966-3.171.827-1.072-.139-2.17-.684-2.788-1.728-.51-.862-.566-1.748-.313-2.561.24-.772.74-1.429 1.265-1.954 1.048-1.048 2.441-1.81 3.148-2.14Z"
      />
    </g>
  </Solid>
);
