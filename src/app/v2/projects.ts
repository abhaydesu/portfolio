// What each project's own page says: the problem, how it's solved, why that
// way, and what it's built with. All of it comes from the projects' READMEs,
// code and live sites

export type Figure =
  | { image: string; width: number; height: number; alt: string }
  | { phones: { image: string; alt: string }[] }
  | { rows: [string, string][] }
  | { bars: { label: string; value: number; says: string }[]; note: string }
  | { chips: string[]; note: string }
  | { terminal: string[] };

export type Bit = { title: string; text: string; figure: Figure };

export type Details = {
  /** a launch film, played where the picture is */
  film?: { src: string; length: string };
  /** a page small enough to be used right where the picture is */
  play?: string;
  /** what's wrong without it. The first paragraph is set larger */
  problem: string[];
  how: Bit[];
  /** the choices that could have gone another way, and why they didn't */
  why: [string, string][];
  /** each part, and the job it does here */
  built: [string, string][];
};

const shot = (
  name: string,
  width: number,
  height: number,
  alt: string,
): Figure => ({ image: `/projects/more/${name}.webp`, width, height, alt });

export const details: Record<string, Details> = {
  "hash-it": {
    film: { src: "/projects/films/hash-it.mp4", length: "0:44" },
    problem: [
      "You solve a LeetCode problem, feel good about it and move on. A month later the same one comes up in an interview, and you blank.",
      "A spreadsheet of solved problems tells you what you’ve done. It can’t tell you which one you’re about to forget, so revising turns into guessing.",
    ],
    how: [
      {
        title: "It works out when you’d forget",
        text: "Log a problem and how it went, and it comes back just before it slips. Each review you get through pushes the next one further out, up to a year. The ones you struggle with come back sooner.",
        figure: shot(
          "hash-it-curve",
          2400,
          1360,
          "Memory dropping after each review, slower every time",
        ),
      },
      {
        title: "You don’t grade yourself",
        text: "Flashcard apps ask you to rate yourself, and it’s easy to be kind. Here the rating comes from what happened: whether you solved it, needed a hint, or did it fast.",
        figure: {
          rows: [
            ["Couldn’t solve it", "Again"],
            ["Needed a hint", "Hard"],
            ["Solved it cold", "Good"],
            ["Cold, and fast", "Easy"],
          ],
        },
      },
      {
        title: "Each day is a short list",
        text: "Everything that’s due goes into one queue: at most two full solves and five quick recalls, unless you change it. Finishing one doesn’t pull in another.",
        figure: shot(
          "hash-it-today",
          1800,
          1028,
          "The Today page, with a problem to recall from memory",
        ),
      },
    ],
    why: [
      [
        "A memory model, not fixed gaps",
        "Repeating everything after 1, 7 and 30 days treats every problem the same. FSRS, the scheduler Anki offers, keeps an estimate for each one, so the gaps fit how well you know it. It was made for flashcards, so I turned off its minute-long steps and capped the wait at a year.",
      ],
      [
        "Two kinds of review",
        "Solving a problem again takes 20 to 60 minutes, and nobody keeps that up for every one. Most come back as a one-minute check of the approach. Only the shaky ones have to be written out again.",
      ],
      [
        "Easy to come back to",
        "After a break, a big pile of overdue problems is a reason to stay away. So a week off gets you a short guided session, and the rest is spread over the days after.",
      ],
    ],
    built: [
      ["Next.js", "Pages are read on the server, and every change goes through a server action"],
      ["Postgres on Neon", "Every problem, attempt and review, through Prisma"],
      ["ts-fsrs", "The memory model behind the schedule"],
      ["Zod", "Checks every form and import before anything is saved"],
      ["Vitest and Playwright", "The scheduling rules, and whole runs in a browser"],
    ],
  },
  baithak: {
    film: { src: "/projects/films/baithak.mp4", length: "1:14" },
    problem: [
      "Getting a room full of people to play something is harder than the game. Everyone has to agree on one, download an app, make an account and type in a room code.",
      "By then the moment has gone. It should be as easy as taking a board game out of the cupboard.",
    ],
    how: [
      {
        title: "One phone runs the game",
        text: "Someone opens the site, picks a game and passes the phone around. It deals the secret words, keeps the time and the score, so nobody has to sit out and be the host.",
        figure: {
          phones: [
            {
              image: "/projects/more/baithak-imposter.webp",
              alt: "Setting up a game of Imposter",
            },
            {
              image: "/projects/more/baithak-bomb.webp",
              alt: "Pass the Bomb, and how to play it",
            },
            {
              image: "/projects/more/baithak-pictionary.webp",
              alt: "Setting up teams for Pictionary",
            },
          ],
        },
      },
      {
        title: "Words this room knows",
        text: "Most party games assume you grew up somewhere else. These packs are made for Indian families and Bollywood fans, next to the usual ones.",
        figure: {
          chips: [
            "Desi khana",
            "Bollywood movies",
            "Cricket",
            "Shaadi season",
            "Tyohaar",
            "Gali & bazaar",
            "Street food",
            "Desi ghar",
            "Mythology & epics",
            "TV & OTT",
          ],
          note: "Some of the packs in Imposter",
        },
      },
    ],
    why: [
      [
        "One phone, not one each",
        "Games that everyone joins need accounts or room codes, and a good connection for each person. Passing one phone around needs none of that, and it works for the uncle who won’t install anything.",
      ],
      [
        "A website, not an app",
        "Opening a link is the whole setup. That matters when you have about a minute before people lose interest.",
      ],
      [
        "The game lives on the phone",
        "Phones get locked, dropped and refreshed halfway through a round. Every game saves itself in the browser as it’s played and keeps the screen awake, so you carry on from where you were.",
      ],
    ],
    built: [
      ["Next.js", "The site, and a page for each game"],
      ["Zustand", "A small store per game for its turns, scores and rounds, saved to the phone"],
      ["Motion", "How the games and the characters move"],
      ["TailwindCSS", "The look, made for a phone first"],
      ["Vitest", "The rules of the games"],
    ],
  },
  "order-book": {
    problem: [
      "An exchange is a queue. Buyers and sellers wait at their price until someone meets it, and an order book decides who trades with whom.",
      "The rules fit on a page. Keeping them exactly right while orders arrive, change and get cancelled millions of times a second is the hard part, and very little of it is visible from the outside.",
    ],
    how: [
      {
        title: "Best price, then first in line",
        text: "That’s the whole matching rule. The site draws it as a machine that follows the engine’s own rules, one step at a time, and you can send it orders yourself.",
        figure: shot(
          "order-book-machine",
          2240,
          1248,
          "A drawn machine that sorts orders into a slot for each price",
        ),
      },
      {
        title: "Five ways to order",
        text: "They differ in what happens when there’s nobody to trade with yet.",
        figure: {
          rows: [
            ["Good till cancel", "Waits"],
            ["Good for day", "Waits until 16:00"],
            ["Fill and kill", "Takes what it can"],
            ["Fill or kill", "All, or nothing"],
            ["Market", "Any price"],
          ],
        },
      },
      {
        title: "Nearly twice as fast, starting with one line",
        text: "Profiling showed that every new order was reserving room for a trade with every other order in the book. Taking that out, along with two smaller changes, made it 1.76 times as fast.",
        figure: {
          bars: [
            { label: "Before", value: 7.91, says: "7.91M" },
            { label: "After", value: 13.93, says: "13.93M" },
          ],
          note: "Operations a second on one thread of an Apple M4, median of nine runs",
        },
      },
    ],
    why: [
      [
        "Sorted prices, with a queue at each",
        "A sorted map keeps the best price at the front, and a list at each price keeps orders as they arrived. The matching rule is already in the shape of the data, so there’s little left to get wrong.",
      ],
      [
        "Cancelling never searches",
        "About a third of the benchmark is cancels. Each order’s id remembers its exact place in the queue, so taking it out is one lookup, however long the queue is.",
      ],
      [
        "Every change had to prove itself",
        "Each speed-up was measured, and a checksum of every trade caught any that changed the results. One idea that sounded clever made no difference, so I took it back out.",
      ],
      [
        "A test for each bug",
        "Every bug I fixed has a test that fails again if the fix is removed. Three of them showed up in a sanitizer rather than as a wrong answer.",
      ],
    ],
    built: [
      ["C++20", "The engine, with only the standard library"],
      ["GoogleTest", "15 tests, some of them whole scripts of orders"],
      ["Address and thread sanitizers", "Memory mistakes and data races"],
      ["TypeScript and React", "The site, with the engine rewritten to run in the browser and checked against the same scripts"],
    ],
  },
  bide: {
    problem: [
      "You have a book as a file, and you just want somewhere nice to read it.",
      "Most places want something first: an account, an upload, or a stay in their shop. And a book you’ve handed over is only there for as long as they are.",
    ],
    how: [
      {
        title: "The page is yours",
        text: "Change the typeface and the paper, turn pages or scroll them, highlight, take notes, or look up a word without losing your place.",
        figure: shot(
          "bide-read",
          2240,
          1228,
          "Walden open at two pages, with two highlights",
        ),
      },
      {
        title: "What leaves your device",
        text: "Close to nothing. Drop in an EPUB, PDF, Kindle file or comic, and it’s kept in your browser. It works offline too.",
        figure: {
          rows: [
            ["Your books", "Stay"],
            ["Your notes", "Stay"],
            ["Your reading stats", "Stay"],
            ["A word you look up", "Goes to Wiktionary"],
            ["A free book you search for", "Goes to Gutenberg"],
          ],
        },
      },
    ],
    why: [
      [
        "No server at all",
        "There’s nothing to sign up for, and nothing of yours that I could lose. The price is that moving between devices goes through a folder or a Dropbox of your own.",
      ],
      [
        "Each device writes only its own file",
        "Without a server, two devices can change things at the same time. So each one writes its own file and reads the others’. The latest edit wins, and deletions are remembered, so nothing comes back from the dead.",
      ],
      [
        "Books aren’t trusted",
        "An EPUB is really a small website, and it can carry scripts. They’re stripped from every page, and the browser is told to block whatever is left.",
      ],
    ],
    built: [
      ["React and TypeScript", "The library and the reader"],
      ["IndexedDB", "Where books, highlights and stats are kept"],
      ["foliate-js", "Reads and lays out EPUB, Kindle, FB2 and comics"],
      ["PDF.js", "The same for PDFs"],
      ["A service worker", "Lets it install, and open with no connection"],
    ],
  },
  "git-pilot": {
    problem: [
      "You know what you want git to do, just not the command for it. And after a long change, the commit message ends up as “fix”.",
      "An AI can help with both, but handing it git is risky. A wrong command can lose your work, and your code has to leave your machine.",
    ],
    how: [
      {
        title: "It drafts, you decide",
        text: "It reads what you’ve staged and writes the message. The menu starts on Abort, so pressing Enter too quickly never commits anything.",
        figure: {
          terminal: [
            "$ git pilot add user profile page",
            "",
            "  Accept and commit",
            "  Edit in $EDITOR",
            "  Regenerate message",
            "> Abort",
          ],
        },
      },
      {
        title: "Say it in plain English",
        text: "Ask for “squash the last 3 commits” and it finds the command. There’s one for naming branches too, and one that works out how to undo the last thing you did.",
        figure: shot(
          "git-pilot-commands",
          2320,
          1300,
          "The four commands: commit, run, branch and undo",
        ),
      },
      {
        title: "Checked before it’s sent",
        text: "Your staged changes are looked over for keys and tokens on your own machine first. If it finds one, nothing is sent.",
        figure: {
          rows: [
            ["Staged changes", "Sent"],
            ["Everything else", "Never read"],
            ["Keys and tokens", "Looked for first"],
          ],
        },
      },
    ],
    why: [
      [
        "Your own key, straight to Gemini",
        "A server of mine in the middle would be quicker to set up, but your code would pass through it. Instead the terminal talks to Gemini directly, and your key sits in the system keychain.",
      ],
      [
        "The answer never reaches a shell",
        "What the model writes is treated as text, not as something to run. It has to be one of 22 git commands, and git gets it as separate words, so nothing else can ride along.",
      ],
      [
        "It checks that nothing moved",
        "You might stage another file while reading the draft. It notes what was staged before asking and looks again before committing, so the message matches what goes in.",
      ],
    ],
    built: [
      ["Node.js", "The command line tool, published on npm"],
      ["Gemini API", "Writes the messages and finds the commands"],
      ["execa", "Runs git directly, with no shell in between"],
      ["The system keychain", "Holds your key on macOS, Windows and Linux"],
    ],
  },
  "dip-dash": {
    play: "https://dipdash.abhaydesu.me/play",
    problem: [
      "Crossy Road looks simple: hop forward, don’t get hit. But the road never ends, the traffic has to stay fair, and all of it has to run in a browser tab.",
    ],
    how: [
      {
        title: "A road that’s made as you go",
        text: "Rows are added 20 at a time, and each one is picked at random. So is what’s on it, which way it’s going and how fast.",
        figure: {
          rows: [
            ["Forest", "2 to 5 trees"],
            ["Cars", "2 or 3, in five colours"],
            ["Trucks", "2, and longer"],
          ],
        },
      },
      {
        title: "It gets harder, and then so do you",
        text: "Traffic speeds up every 50 rows. Past a score of 150 your hops get quicker too, so it stays hard without becoming hopeless.",
        figure: {
          rows: [
            ["Every 50 rows", "Traffic 15% faster"],
            ["Up to 150", "0.2 seconds a hop"],
            ["After 150", "0.15 seconds a hop"],
          ],
        },
      },
    ],
    why: [
      [
        "Rows, not one big map",
        "The world is a list, and each row knows its own trees or traffic. Making more road is adding to the list, and the game only has to ask one row whether you’ve been hit: the one you’re on.",
      ],
      [
        "Moves wait their turn",
        "People press faster than the player can hop. Each press joins a queue and is checked against where you’ll have landed by then, so quick taps count and you can’t hop into a tree.",
      ],
    ],
    built: [
      ["Three.js", "The world, the lights and the traffic"],
      ["JavaScript", "The rules, with no game engine underneath"],
      ["Vite", "Puts it together"],
    ],
  },
  pathly: {
    problem: [
      "A short link seems like the simplest thing on the web: save one address, send people to another. Counting the clicks is where it gets awkward.",
      "If the counting makes people wait, or loses some when a lot arrive at once, you’re better off with the long link.",
    ],
    how: [
      {
        title: "Sent on first, counted after",
        text: "Popular links are answered from memory. The click is only written down once you’re already on your way, so nobody waits for it.",
        figure: {
          rows: [
            ["Look in the cache", "Redis"],
            ["Not there? Look it up", "MongoDB"],
            ["Send them on", "302"],
            ["Then count the click", "MongoDB"],
          ],
        },
      },
      {
        title: "It keeps going without the cache",
        text: "If Redis is down, links are read from the database and rate limits are kept in memory. It gets slower, but it stays up.",
        figure: {
          rows: [
            ["Links", "From MongoDB"],
            ["Rate limits", "Kept in memory"],
            ["Clicks", "Still counted"],
          ],
        },
      },
    ],
    why: [
      [
        "A 302, not a 301",
        "A 301 says the move is permanent, so browsers remember it and skip the server next time. Those clicks would never be counted.",
      ],
      [
        "The database does the adding",
        "Reading a count, adding one and saving it loses clicks when two arrive together. The database adds it in one step instead. A test clicks a link 20 times at once and expects all 20.",
      ],
      [
        "What I gave up",
        "Counting after the redirect means a crash at the wrong moment could lose a click. A queue would fix that, but for this it was a fair trade.",
      ],
    ],
    built: [
      ["Express and TypeScript", "The API and the redirects"],
      ["MongoDB", "Links and clicks. It also clears out links that have expired"],
      ["Redis", "The cache, and rate limits shared between servers"],
      ["React", "The form and the charts"],
      ["Vitest", "Runs against a real database in memory"],
    ],
  },
  "virtual-gallery": {
    problem: [
      "Paintings on the web are usually a grid of thumbnails. This puts you in a room with them.",
    ],
    how: [
      {
        title: "What’s hanging",
        text: "Six paintings hang in a circle around you. The arrows turn the room to the next one, a spotlight follows, and the floor reflects all of it.",
        figure: {
          rows: [
            ["The Death of Socrates", "David"],
            ["Starry Night", "Van Gogh"],
            ["The Great Wave", "Hokusai"],
            ["Effect of Spring, Giverny", "Monet"],
            ["Mount Corcoran", "Bierstadt"],
            ["La Grande Jatte", "Seurat"],
          ],
        },
      },
    ],
    why: [],
    built: [
      ["Three.js", "The room, the light and the reflections"],
      ["Tween.js", "Turns the room"],
    ],
  },
  throtl: {
    problem: [
      "One person’s download slows down everyone on the same connection. Throtl shares it out from a laptop, and holds back whoever is using too much.",
    ],
    how: [
      {
        title: "My part: the site and the dashboard",
        text: "It shows who’s connected, how the network is doing, and the limit on each device. Any laptop running Linux can be the hotspot.",
        figure: shot(
          "throtl-problem",
          1520,
          850,
          "The page explaining the problem: one device taking most of the network",
        ),
      },
    ],
    why: [],
    built: [
      ["React", "The dashboard"],
      ["TailwindCSS and Motion", "How it looks and moves"],
    ],
  },
  aakar: {
    problem: [
      "Certificates end up scattered over every platform you’ve learnt on, and a recruiter has no easy way to check them. Six of us built this for Smart India Hackathon 2025.",
    ],
    how: [
      {
        title: "Certificates in one place",
        text: "Learners collect what they’ve earned, have it verified, and share a single page. Recruiters search by skill and message them there. I made the frontend.",
        figure: shot(
          "aakar-portfolio",
          1112,
          676,
          "A learner’s dashboard with two certificates",
        ),
      },
    ],
    why: [],
    built: [
      ["Next.js", "The site, for learners and recruiters"],
      ["TailwindCSS and Motion", "How it looks and moves"],
    ],
  },
  aetos: {
    problem: [
      "Working out where a technology is heading means reading patents and papers from all over. Six of us built this for Smart India Hackathon 2025.",
    ],
    how: [
      {
        title: "Scattered papers, one picture",
        text: "Search for a technology and its patents and papers are charted together: how ready it is, how fast it’s being picked up, and what it’s merging with. I made the frontend.",
        figure: shot(
          "aetos-dashboard",
          1780,
          1060,
          "The dashboard after a search for drones, with charts of progress and adoption",
        ),
      },
    ],
    why: [],
    built: [
      ["React", "The dashboard and its charts"],
      ["TailwindCSS and Motion", "How it looks and moves"],
    ],
  },
};
