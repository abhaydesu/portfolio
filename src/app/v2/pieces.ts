// What's in each project's row on the Work page, after its first screen.
// They're all the same height, so `ratio` (width over height) sets how wide
// each is. `says` is read out, and `to` is the part of the project's page it
// opens at.
//
// The loops are cut from the launch films, or recorded from the live sites

export type Piece = { ratio: number; says: string; to?: string } & (
  /** in public/projects/more */
  | { image: string }
  /** public/projects/more/loops/<loop>.mp4, and its still in .webp */
  | { loop: string }
  /** a road sign: one number, and what it counts */
  | { sign: string; of: string; colour: "blue" | "yellow" }
);

export const pieces: Record<string, Piece[]> = {
  "hash-it": [
    {
      image: "hash-it-ascii.webp",
      ratio: 16 / 9,
      says: "Solve it once: the Hash-It mark over an ASCII hash field",
    },
    {
      loop: "hash-it-log",
      ratio: 16 / 9,
      says: "Logging a solved problem and the key idea that cracked it",
      to: "you-dont-grade-yourself",
    },
    {
      loop: "hash-it-curve",
      ratio: 16 / 9,
      says: "Memory dropping after each review, slower every time",
      to: "it-works-out-when-youd-forget",
    },
    {
      loop: "hash-it-recall",
      ratio: 16 / 9,
      says: "Recalling a problem from memory, then checking the note",
      to: "each-day-is-a-short-list",
    },
    {
      image: "hash-it-laptop.webp",
      ratio: 16 / 9,
      says: "Hash-It open in a browser: stop blanking in interviews",
    },
    {
      image: "hash-it-logo-blue.webp",
      ratio: 1760 / 1120,
      says: "The Hash-It primary mark: a hash enclosing one kept cell",
    },
    {
      loop: "hash-it-patterns",
      ratio: 16 / 9,
      says: "Sliding window, Dijkstra, and the grid folding into the mark",
      to: "it-works-out-when-youd-forget",
    },
    {
      image: "hash-it-logo-variants-blue.webp",
      ratio: 1760 / 1120,
      says: "Mark variants and favicon states where the centre cell thins as recall drops",
    },
  ],
  baithak: [
    {
      image: "baithak-cards.webp",
      ratio: 16 / 9,
      says: "A deck of Baithak game cards and mascots",
    },
    {
      loop: "baithak-secrets",
      ratio: 16 / 9,
      says: "The phone dealing secret words in a game of Imposter",
      to: "one-phone-runs-the-game",
    },
    {
      image: "baithak-games.png",
      ratio: 2092 / 1184,
      says: "Top 9, Pass the Bomb and Mafia, three of the games",
      to: "one-phone-runs-the-game",
    },
    {
      loop: "baithak-clock",
      ratio: 16 / 9,
      says: "Pass the Bomb running down the clock as the phone goes around",
      to: "one-phone-runs-the-game",
    },
    {
      image: "baithak-dock.webp",
      ratio: 16 / 9,
      says: "Baithak and its cast of characters lined up in a glass dock",
    },
    {
      loop: "baithak-score",
      ratio: 16 / 9,
      says: "Top 9 keeping score through a round",
      to: "one-phone-runs-the-game",
    },
    {
      image: "baithak-logo-new.webp",
      ratio: 1800 / 1200,
      says: "The Baithak logo system: the smiling b mark across light, dark and colour",
    },
    {
      image: "baithak-how.webp",
      ratio: 1800 / 1733,
      says: "Pick a game, pass the phone to peek at secret words, and let the scoreboard run itself",
      to: "one-phone-runs-the-game",
    },
  ],
  "order-book": [
    {
      image: "order-book-depth.webp",
      ratio: 16 / 9,
      says: "Best price, then first in line: live bid and ask depth meeting at a 0.05 spread",
      to: "best-price-then-first-in-line",
    },
    {
      loop: "order-book-trade",
      ratio: 16 / 9,
      says: "A drawn machine matching a buyer with a seller",
      to: "best-price-then-first-in-line",
    },
    {
      image: "order-book-benchmark.webp",
      ratio: 1440 / 1040,
      says: "13.93 million operations a second on one thread, 1.76 times faster after profiling",
      to: "nearly-twice-as-fast-starting-with-one-line",
    },
    {
      image: "order-book-chips.webp",
      ratio: 16 / 9,
      says: "Isometric bid and ask cassettes with FIFO order priority and the five order types",
      to: "five-ways-to-order",
    },
    {
      image: "order-book-dark.webp",
      ratio: 2000 / 1225,
      says: "The drawn matching machine in dark mode, with resting bid chips",
      to: "best-price-then-first-in-line",
    },
    {
      image: "order-book-numbers.webp",
      ratio: 1728 / 1584,
      says: "The fields every order carries and the rules the matcher checks",
      to: "five-ways-to-order",
    },
  ],
  bide: [
    {
      image: "bide-papers.webp",
      ratio: 16 / 9,
      says: "Sepia, paper and night reading themes with inline highlights and word lookup",
      to: "the-page-is-yours",
    },
    {
      image: "bide-read.webp",
      ratio: 2240 / 1228,
      says: "Walden open at two pages, with two highlights",
      to: "the-page-is-yours",
    },
    {
      image: "bide-year.png",
      ratio: 1116 / 1052,
      says: "A meadow where a poppy grows for every day you read",
    },
    {
      image: "bide-privacy.webp",
      ratio: 16 / 9,
      says: "Read your books in peace: offline PWA with no server, no sign-in, and IndexedDB storage",
      to: "what-leaves-your-device",
    },
    {
      image: "bide-send.png",
      ratio: 1360 / 940,
      says: "A line from Walden, made into a small painting to send",
    },
    {
      image: "bide-lookup.webp",
      ratio: 2000 / 1013,
      says: "Looking up a word, listening aloud, and searching across every page",
      to: "the-page-is-yours",
    },
    {
      image: "bide-sync.webp",
      ratio: 2000 / 869,
      says: "Keeping your books, notes and place in sync through a folder of your own",
      to: "what-leaves-your-device",
    },
    {
      image: "bide-books.png",
      ratio: 2456 / 1160,
      says: "Free books to start with, from Walden to Pride and Prejudice",
    },
  ],
  "git-pilot": [
    {
      image: "git-pilot-keys.webp",
      ratio: 16 / 9,
      says: "Git, in plain English: sculpted git, pilot and confirm keycaps",
    },
    {
      loop: "git-pilot-terminal",
      ratio: 16 / 9,
      says: "The four commands being used in a terminal",
      to: "say-it-in-plain-english",
    },
    {
      image: "git-pilot-stats-2k.webp",
      ratio: 1440 / 1040,
      says: "2.3k+ all-time npm downloads, 22 allowlisted git commands, zero middleman servers and local secret scanning",
      to: "checked-before-its-sent",
    },
    {
      image: "git-pilot-prompt.webp",
      ratio: 16 / 9,
      says: "Nothing runs without your OK: suggested command with Abort selected by default",
      to: "it-drafts-you-decide",
    },
    {
      image: "git-pilot-commands.webp",
      ratio: 2320 / 1300,
      says: "The four commands: commit, run, branch and undo",
      to: "say-it-in-plain-english",
    },
    {
      image: "git-pilot-principles.webp",
      ratio: 2000 / 850,
      says: "You describe, it suggests, you decide: nothing runs without your confirmation",
      to: "it-drafts-you-decide",
    },
  ],
  "dip-dash": [
    {
      image: "dip-dash-controls.webp",
      ratio: 16 / 9,
      says: "Retro arcade controls for Dip-Dash with queued directional input and 0.15s hops past 150",
      to: "it-gets-harder-and-then-so-do-you",
    },
    {
      loop: "dip-dash-run",
      ratio: 1280 / 712,
      says: "A run through the traffic",
      to: "a-road-thats-made-as-you-go",
    },
    {
      image: "dip-dash-stats.webp",
      ratio: 1440 / 1040,
      says: "Traffic speeds up 15% every 50 rows, and hops quicken past a score of 150",
      to: "it-gets-harder-and-then-so-do-you",
    },
    {
      image: "dip-dash-arcade.webp",
      ratio: 16 / 9,
      says: "Isometric voxel highway diorama with cars, trees and the hopping player",
      to: "a-road-thats-made-as-you-go",
    },
    {
      image: "dip-dash-crossing.webp",
      ratio: 2000 / 937,
      says: "Hopping between lanes of cars, trucks and trees",
      to: "a-road-thats-made-as-you-go",
    },
    {
      image: "dip-dash-gameover.webp",
      ratio: 2000 / 1125,
      says: "The Game Over screen and directional controls over the highway",
      to: "it-gets-harder-and-then-so-do-you",
    },
  ],
  pathly: [
    {
      image: "pathly-redirect.webp",
      ratio: 16 / 9,
      says: "Short links that count every click: long URL compressed through a 302 Redis redirect",
      to: "sent-on-first-counted-after",
    },
    {
      image: "pathly-form.png",
      ratio: 1420 / 820,
      says: "Making a short link",
      to: "sent-on-first-counted-after",
    },
    {
      image: "pathly-analytics.webp",
      ratio: 2000 / 1163,
      says: "Click analytics with total clicks and clicks per day charted for each short link",
      to: "sent-on-first-counted-after",
    },
    {
      image: "pathly-mark.webp",
      ratio: 16 / 9,
      says: "The Pathly mark, click sparkline, 302 Redis hit and expiry options",
    },
    {
      image: "pathly-pipeline.webp",
      ratio: 1440 / 1040,
      says: "302 redirects from Redis, atomic MongoDB click counts, and fallback when the cache is down",
      to: "it-keeps-going-without-the-cache",
    },
    {
      image: "pathly-dark.webp",
      ratio: 2000 / 1458,
      says: "Dark mode with custom aliases and link expiry options",
      to: "sent-on-first-counted-after",
    },
  ],
};
