// What I listen to, as Apple Music track ids, tagged by genre so every visit
// walks through every genre once (in random order) before repeating genres.
type Entry = {
  id: number;
  genre: string;
  title?: string;
  artist?: string;
};

const TRACKS: Entry[] = [
  // Hip-Hop
  { id: 1876342054, genre: "hip-hop" }, // Quik Stop, J. Cole
  { id: 1797876871, genre: "hip-hop" }, // cLOUDs, J. Cole
  { id: 1567422562, genre: "hip-hop" }, // a m a r i, J. Cole
  { id: 1613877274, genre: "hip-hop" }, // Johnny P's Caddy, Benny the Butcher & J. Cole
  // Progressive Rock
  { id: 1065973623, genre: "prog-rock" }, // Echoes, Pink Floyd
  { id: 1065973980, genre: "prog-rock" }, // Wish You Were Here, Pink Floyd
  { id: 1065973979, genre: "prog-rock" }, // Have a Cigar, Pink Floyd
  { id: 1065976170, genre: "prog-rock" }, // Comfortably Numb, Pink Floyd
  // Classic Rock
  { id: 1441133644, genre: "classic-rock" }, // While My Guitar Gently Weeps, The Beatles
  { id: 1441164805, genre: "classic-rock" }, // Yesterday, The Beatles
  // Hard Rock
  { id: 1629180397, genre: "hard-rock" }, // Space Child, UFO
  // Alt / Funk Rock
  { id: 945568999, genre: "alt-rock" }, // Snow (Hey Oh), Red Hot Chili Peppers
  // Indie Rock
  { id: 1498121718, genre: "indie-rock" }, // Selfless, The Strokes
  // Indie Pop
  { id: 1608069958, genre: "indie-pop" }, // The Perfect Pair, beabadoobee
  // Pop / Funk / R&B
  { id: 269573447, genre: "pop" }, // P.Y.T. (Pretty Young Thing), Michael Jackson
  { id: 655261377, genre: "pop" }, // Rock with You, Michael Jackson
  { id: 850697800, genre: "pop" }, // Chicago, Michael Jackson
  // Japanese City Pop
  { id: 283306782, genre: "city-pop", title: "Remember Summer Days" }, // Anri
  { id: 283306777, genre: "city-pop", title: "I Can’t Stop the Loneliness" }, // Anri
  { id: 1591437487, genre: "city-pop" }, // Plastic Love, Mariya Takeuchi
  { id: 1629787361, genre: "city-pop" }, // Fly-day Chinatown, Yasuha
  // K-Pop
  { id: 1750576838, genre: "k-pop" }, // Right Now, NewJeans
  // Hindi / Bollywood
  { id: 1131043354, genre: "hindi" }, // Dil To Bachcha Hai, Rahat Fateh Ali Khan
  { id: 1340740907, genre: "hindi", artist: "Mohammed Rafi" }, // Pukarta Chala Hoon Main, Mohammed Rafi
];

export type Song = {
  title: string;
  artist: string;
  genre: string;
  cover: string;
  preview: string;
  url: string;
};

type Track = {
  trackId?: number;
  trackName?: string;
  artistName?: string;
  artworkUrl100?: string;
  previewUrl?: string;
  trackViewUrl?: string;
};

// One track per genre first, then the remaining tracks
function genreFirst(list: Song[]): Song[] {
  const byGenre = new Map<string, Song[]>();
  for (const s of list) {
    const bucket = byGenre.get(s.genre);
    if (bucket) bucket.push(s);
    else byGenre.set(s.genre, [s]);
  }
  const first: Song[] = [];
  const rest: Song[] = [];
  for (const bucket of byGenre.values()) {
    first.push(bucket[0]);
    for (let i = 1; i < bucket.length; i++) rest.push(bucket[i]);
  }
  return [...first, ...rest];
}

// the 30-second samples Apple offers for free, asked for once a day. The
// lamp has a quiet state for when this fails
export async function songs(): Promise<Song[] | null> {
  try {
    const ids = TRACKS.map((t) => t.id).join(",");
    const res = await fetch(`https://itunes.apple.com/lookup?id=${ids}`, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const { results } = (await res.json()) as { results: Track[] };
    const found = TRACKS.flatMap((entry) => {
      const t = results.find((r) => r.trackId === entry.id);
      if (!t?.trackName || !t.previewUrl || !t.trackViewUrl) return [];
      return {
        title: (entry.title ?? t.trackName).replaceAll("'", "’"),
        artist: entry.artist ?? t.artistName ?? "",
        genre: entry.genre,
        cover: (t.artworkUrl100 ?? "").replace("100x100", "200x200"),
        preview: t.previewUrl,
        url: t.trackViewUrl,
      };
    });
    return found.length ? genreFirst(found) : null;
  } catch {
    return null;
  }
}

// Runs synchronously before app-*.js mounts Ip(window.SONGS): shuffles each
// visit so the first G songs cover every genre once in a random order, and all
// remaining songs follow in a random order (avoiding an immediate genre repeat
// across the boundary).
const ORDER_SCRIPT = `<script>(()=>{const a=window.SONGS;if(!Array.isArray(a)||a.length<2)return;const sh=x=>{for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x};const by=new Map;for(const s of a){const g=s.genre||s.artist;let b=by.get(g);if(!b)by.set(g,b=[]);b.push(s)}const first=[],rest=[];for(const b of by.values()){sh(b);first.push(b[0]);for(let k=1;k<b.length;k++)rest.push(b[k])}sh(first);sh(rest);if(first.length&&rest.length>1&&rest[0].genre===first[first.length-1].genre){const swap=rest.findIndex(s=>s.genre!==first[first.length-1].genre);if(swap>0)[rest[0],rest[swap]]=[rest[swap],rest[0]]}window.SONGS=[...first,...rest]})()</script>`;

export const withSongOrder = (html: string) =>
  html.replace("</body>", () => `${ORDER_SCRIPT}</body>`);
