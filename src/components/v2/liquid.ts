/*
 * Liquid, in outline. Everything here is a capsule lying along one line (a
 * pill, or a drop: a capsule with no length), and where two come near each
 * other they draw together and join, with a neck between them, as drops of
 * something thick do.
 *
 * They're all on the one line, so the shape's the same above it as below,
 * and it's enough to find how far it reaches above the line at each point
 * along. That makes it a plain path: glass can be cut to it, and a rim
 * drawn round it, with no blurring and no filters.
 */

// from a to b along the line, with a radius
export type Capsule = { a: number; b: number; r: number };

const far = (c: Capsule, x: number, y: number) =>
  Math.hypot(Math.max(c.a - x, 0, x - c.b), y) - c.r;

// how far outside the liquid a point is. `pull` is how far apart two things
// can be and still draw together
const depth = (shapes: Capsule[], pull: number, x: number, y: number) => {
  let d = far(shapes[0], x, y);
  for (let i = 1; i < shapes.length; i++) {
    const e = far(shapes[i], x, y);
    const near = pull > 0.01 ? Math.max(pull - Math.abs(d - e), 0) / pull : 0;
    d = Math.min(d, e) - near * near * pull * 0.25;
  }
  return d;
};

const ARC = Array.from({ length: 15 }, (_, i) => Math.cos((i / 14) * Math.PI));

// the outline, as an svg path, about the line y = mid
export const outline = (shapes: Capsule[], pull: number, mid: number) => {
  // look closest where it turns: round each end, and along any neck
  const at: number[] = [];
  let lo = Infinity;
  let hi = -Infinity;
  for (const { a, b, r } of shapes) {
    for (const c of ARC) at.push(a + c * r, b + c * r);
    lo = Math.min(lo, a - r);
    hi = Math.max(hi, b + r);
  }
  for (let x = lo; x < hi; x += 2) at.push(x);
  at.sort((p, q) => p - q);

  const top = Math.max(...shapes.map((s) => s.r)) + pull;
  const pieces: [number, number][][] = [];
  let piece: [number, number][] | null = null;
  let last = lo - 1;
  for (const x of at) {
    if (x - last < 0.05) continue;
    last = x;
    if (depth(shapes, pull, x, 0) > 0.001) {
      piece = null;
      continue;
    }
    let p = 0;
    let q = top;
    for (let i = 0; i < 14; i++) {
      const y = (p + q) / 2;
      if (depth(shapes, pull, x, y) > 0) q = y;
      else p = y;
    }
    if (!piece) pieces.push((piece = []));
    piece.push([x, p]);
  }

  const n = (v: number) => v.toFixed(2);
  return pieces
    .filter((p) => p.length > 2)
    .map(
      (p) =>
        "M" +
        [
          ...p.map(([x, y]) => `${n(x)} ${n(mid - y)}`),
          ...p.reverse().map(([x, y]) => `${n(x)} ${n(mid + y)}`),
        ].join("L") +
        "Z",
    )
    .join("");
};
