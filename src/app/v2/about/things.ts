import { PHOTOS, SKETCH_PAGES } from "@/components/v2/data";

/*
 * What's in each of the things behind the words: photos, sketches and
 * books. props.js draws them.
 */

const sized = (src: string, w: number, q = 75) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=${q}`;

// [photo number, width over height], in the order the camera takes them
const ORDER: [number, number][] = [
  [2, 0.75],
  [6, 0.75],
  [12, 1.776],
  [9, 0.563],
  [15, 0.75],
  [7, 0.563],
  [5, 0.75],
  [13, 0.75],
  [3, 0.75],
  [11, 0.75],
  [4, 0.75],
  [14, 0.75],
  [8, 0.75],
  [1, 0.563],
  [16, 0.75],
  [10, 0.563],
];

// file, title, short title for the spine, author, width over height, spine
// colour, its lettering, pages
type Book = [string, string, string, string, number, string, string, number];
const READING: Book[] = [
  [
    "/v2/namiya.jpg",
    "The Miracles of the Namiya General Store",
    "Namiya General Store",
    "Keigo Higashino",
    0.666,
    "#24406b",
    "#f5e6b8",
    314,
  ],
];
const RECOMMENDED: Book[] = [
  [
    "/books/travelling-cat.jpg",
    "The Travelling Cat Chronicles",
    "Travelling Cat Chronicles",
    "Hiro Arikawa",
    0.638,
    "#e8ebef",
    "#27375a",
    256,
  ],
  [
    "/books/miss-prym.jpg",
    "The Devil and Miss Prym",
    "The Devil and Miss Prym",
    "Paulo Coelho",
    0.607,
    "#5d7d66",
    "#f1eee2",
    208,
  ],
  [
    "/books/one-more-day.jpg",
    "For One More Day",
    "For One More Day",
    "Mitch Albom",
    0.664,
    "#4a1614",
    "#e6c48d",
    197,
  ],
  [
    "/books/if-cats.jpg",
    "If Cats Disappeared from the World",
    "If Cats Disappeared",
    "Genki Kawamura",
    0.667,
    "#f2f0e5",
    "#262626",
    176,
  ],
  [
    "/books/algernon.jpg",
    "Flowers for Algernon",
    "Flowers for Algernon",
    "Daniel Keyes",
    0.588,
    "#dfe9f3",
    "#cf5a2c",
    311,
  ],
];
const NEXT: Book[] = [
  [
    "/books/kamogawa.jpg",
    "The Kamogawa Food Detectives",
    "Kamogawa Food Detectives",
    "Hisashi Kashiwai",
    0.674,
    "#40bcb0",
    "#1b2b5a",
    208,
  ],
  [
    "/books/coffee.jpg",
    "Before the Coffee Gets Cold",
    "Before the Coffee Gets Cold",
    "Toshikazu Kawaguchi",
    0.66,
    "#f3f0e8",
    "#3f9396",
    213,
  ],
  [
    "/books/1984.jpg",
    "1984",
    "1984",
    "George Orwell",
    0.645,
    "#b3130f",
    "#f6eee4",
    328,
  ],
  [
    "/books/library.jpg",
    "What You Are Looking For Is in the Library",
    "In the Library",
    "Michiko Aoyama",
    0.643,
    "#bcd3ea",
    "#2a2f3a",
    300,
  ],
  [
    "/books/red-rising.jpg",
    "Red Rising",
    "Red Rising",
    "Pierce Brown",
    0.66,
    "#2b1620",
    "#ff5a4e",
    382,
  ],
  [
    "/books/held.jpg",
    "Held",
    "Held",
    "Anne Michaels",
    0.681,
    "#efede4",
    "#2b2b2b",
    240,
  ],
];
const books = (list: Book[], state: string) =>
  list.map(([src, title, short, by, r, spine, ink, pages]) => ({
    src,
    title,
    short,
    by,
    r,
    spine,
    ink,
    pages,
    state,
  }));

export function things() {
  return {
    photos: ORDER.map(([n, r]) => ({
      small: sized(PHOTOS[n - 1], 750),
      r,
    })),
    sketches: [2, 3, 4, 1].map((n) => ({
      src: sized(SKETCH_PAGES[n - 1].src, 1200, 90),
    })),
    books: [
      ...books(READING, "Reading now"),
      ...books(RECOMMENDED, "I’d recommend it"),
      ...books(NEXT, "Want to read"),
    ],
  };
}
