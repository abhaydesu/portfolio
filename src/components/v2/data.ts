import { ld } from "./theme";

export type HobbyId =
  | "photography"
  | "football"
  | "hotwheels"
  | "sketches"
  | "reading"
  // not a hobby: the old man by the fire, who opens in a panel all the same
  | "fireside";

export type Hobby = {
  id: HobbyId;
  label: string;
  // each hobby owns a colour; its pill and its expanded panel share it. both
  // are CSS colours for either theme (see theme.ts), so only ever used in CSS
  color: string;
  // a deeper shade of it, for the word and its icon on hover
  ink: string;
};

// by day a pale ground and a deep ink; at night a dark ground and a light one
export const HOBBIES: Hobby[] = [
  {
    id: "photography",
    label: "photography",
    color: ld("#dfe6ec", "#1c232a"),
    ink: ld("#3d5a75", "#a3bed6"),
  },
  {
    id: "hotwheels",
    label: "hot wheels",
    color: ld("#cfe0fb", "#1a2540"),
    ink: ld("#1f5fd6", "#8db0f4"),
  },
  {
    id: "football",
    label: "football",
    color: ld("#f1d7d4", "#2c1c1b"),
    ink: ld("#b2352b", "#ef9a8f"),
  },
  {
    id: "reading",
    label: "reading",
    color: ld("#dde6d5", "#1d2519"),
    ink: ld("#4a6b37", "#a8c991"),
  },
  {
    id: "sketches",
    label: "sketches",
    color: ld("#e6e2d9", "#26231e"),
    ink: ld("#6b5a43", "#d2bf9c"),
  },
  {
    id: "fireside",
    label: "fireside",
    color: ld("#ebe2d4", "#241c14"),
    ink: ld("#a8541a", "#eba065"),
  },
];

export const LINKS = [
  {
    label: "resume",
    href: "https://drive.google.com/file/d/1erDudIvT4ixp0DYmVp_E6AqKTLDij2Xf/view?usp=sharing",
  },
  { label: "linkedin", href: "https://www.linkedin.com/in/abhaydesu/" },
  { label: "github", href: "https://github.com/abhaydesu/" },
  // TODO: confirm leetcode handle
  { label: "leetcode", href: "https://leetcode.com/u/abhaydesu/" },
  { label: "x", href: "https://www.x.com/abhaydesu/" },
];

// public/photography, numbered in the order they appear
export const PHOTOS = Array.from(
  { length: 16 },
  (_, i) => `/photography/photo-${String(i + 1).padStart(2, "0")}.jpg`,
);

// the docked panel shows the first few; the window shows them all
export const PHOTO_PREVIEW = PHOTOS.slice(0, 6);

// the sketchbook's pages, in order: each sketch cropped to its drawing and
// levelled so the paper is white (photos in public/sketches/sketch-*.jpg).
// a new sketch is a new page here
export const SKETCH_PAGES = [1, 2, 3, 4].map((n) => ({
  src: `/sketches/page-${n}.jpg`,
}));

// shown in the footer; bump it when the site changes
export const UPDATED = "october 2026";

// the internship, as the intro tells it: a one-line summary for the card, and
// the highlights its details window opens onto. dates, logo and stack come
// from config/experience
export const INTERNSHIP = {
  company: "Seeqlo",
  role: "frontend developer intern",
  where: "remote, canada",
  // finishes "worked with react and javascript to …"
  summary:
    "redesign a presentation platform end to end, and make it dependable.",
  highlights: [
    {
      title: "Redesigned the platform",
      body: "Led the end-to-end UI/UX redesign: responsive, themeable, with consistent slide styling.",
    },
    {
      title: "Built core product features",
      body: "Presentation history with caching, a credit-based usage system, and PPT export with SVG icons.",
    },
    {
      title: "Made it reliable",
      body: "Fixed data lost on refresh, inconsistent routing, and scaling and render mismatches.",
    },
  ],
};

// education, shortened from constants/education for the timeline card.
// `from`/`to` (year, month 0-11) let the current one show how far along it is
// the education timeline: two exams as peaks, then college as a stretch.
// months are 0-based (4 = may)
export const EDUCATION = [
  { label: "X", detail: "94%", place: "Narayana E‑Techno", at: [2020, 4] },
  {
    label: "XII",
    detail: "PCM · 81%",
    place: "Narayana E‑Techno",
    at: [2022, 4],
  },
  {
    label: "DSCE",
    detail: "B.E. ISE · 9.4 CGPA",
    place: "DSCE",
    from: [2023, 7],
    to: [2027, 5],
  },
] as const;
