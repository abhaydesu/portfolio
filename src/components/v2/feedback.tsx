"use client";

import { useEffect } from "react";

/*
 * Click feedback for the whole page: a small burst of ink where you press,
 * and a soft tick when what you pressed does something.
 *
 *  sparks  thin rays burst out of the pointer and shrink away. they take the
 *          colour of what was pressed (a hobby's ink, a word's accent), go
 *          pale on the velvet, and stay grey everywhere else
 *  sound   no audio files: one tiny synthesized tick, a soft sine falling
 *          from 520 to 340Hz over ~50ms, the same for every control (the
 *          day/night switch alone clicks like a wall switch, see flick)
 *
 * Links and buttons tick, as does anything marked data-sound (e.g. a
 * clickable backdrop; the attribute's value also notes what the click
 * means: "open", "close"…). Clicks on plain page are silent.
 * The sound is always on; sparks are skipped under reduced motion.
 */

/* ---------- sound ---------- */

let ctx: AudioContext | null = null;
const start = () => {
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AC) return null;
  return (ctx ??= new AC());
};
// plays something. the very first time there's the browser's audio to start,
// which takes long enough to hold up what was pressed, so that first sound
// comes just after the press has been shown, not before
const audio = (play: (ac: AudioContext) => void) => {
  const go = () => {
    const ac = start();
    if (!ac) return;
    if (ac.state === "suspended") void ac.resume();
    play(ac);
  };
  if (ctx) go();
  else requestAnimationFrame(() => setTimeout(go));
};

// a pitch sweep with a click-free envelope: up in ~4ms, then an exponential fall
function chirp(
  ac: AudioContext,
  {
    from,
    to,
    type,
    gain,
    duration,
  }: {
    from: number;
    to: number;
    type: OscillatorType;
    gain: number;
    duration: number;
  },
) {
  const t = ac.currentTime + 0.005;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + duration);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.004);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.connect(amp).connect(ac.destination);
  osc.onended = () => osc.disconnect();
  osc.start(t);
  osc.stop(t + duration + 0.015);
}

// the one sound: a soft downward tick
function tick() {
  audio((ac) =>
    chirp(ac, { from: 520, to: 340, type: "sine", gain: 0.1, duration: 0.052 }),
  );
}

/*
 * A wall switch, for day and night: one hard contact snap, a few ms of noise
 * band-passed high. Flicked up it sits a little higher than flicked down, as
 * real ones do.
 */
let noise: AudioBuffer | null = null;
function snap(
  ac: AudioContext,
  at: number,
  hz: number,
  gain: number,
  len: number,
) {
  if (!noise) {
    noise = ac.createBuffer(1, Math.ceil(ac.sampleRate * 0.05), ac.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const src = ac.createBufferSource();
  const band = ac.createBiquadFilter();
  const amp = ac.createGain();
  src.buffer = noise;
  band.type = "bandpass";
  band.frequency.value = hz;
  band.Q.value = 1.4;
  amp.gain.setValueAtTime(gain, at);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + len);
  src.connect(band).connect(amp).connect(ac.destination);
  src.onended = () => src.disconnect();
  src.start(at);
  src.stop(at + len + 0.01);
}

export function flick(up: boolean) {
  audio((ac) =>
    snap(ac, ac.currentTime + 0.005, 3200 * (up ? 1 : 0.84), 0.4, 0.016),
  );
}

/*
 * Hinata's spike (see haikyu-spike.tsx): a deep thud as he stomps into the
 * jump, and a sharp slap with a low knock under it when he hits the ball
 */
export function boom() {
  audio((ac) => {
    chirp(ac, { from: 120, to: 42, type: "sine", gain: 0.24, duration: 0.2 });
    snap(ac, ac.currentTime + 0.005, 320, 0.3, 0.08);
  });
}

export function thwack() {
  audio((ac) => {
    snap(ac, ac.currentTime + 0.005, 2400, 0.45, 0.035);
    chirp(ac, { from: 260, to: 90, type: "sine", gain: 0.16, duration: 0.09 });
  });
}

/*
 * The nav's names, as the pointer lands on one: a small glass tink, a high
 * sine with a fainter one a fifth above it. Hovering isn't a press, so the
 * browser only lets it sound once the page has been clicked or typed in
 */
export function tink() {
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive)
    return;
  audio((ac) => {
    chirp(ac, {
      from: 2350,
      to: 2280,
      type: "sine",
      gain: 0.018,
      duration: 0.16,
    });
    chirp(ac, {
      from: 3520,
      to: 3480,
      type: "sine",
      gain: 0.006,
      duration: 0.11,
    });
  });
}

/*
 * The nearest a page can come to the trackpad's own click, for the pointer
 * landing on something: a dry tap, a few ms of noise up high and a short
 * knock under it, quiet. (A page can't reach the trackpad's haptics; a
 * phone's vibration has no pointer to go with.) Like tink, only once the
 * page has been clicked or typed in
 */
export function tap() {
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive)
    return;
  audio((ac) => {
    snap(ac, ac.currentTime + 0.004, 2900, 0.09, 0.007);
    chirp(ac, {
      from: 190,
      to: 120,
      type: "sine",
      gain: 0.05,
      duration: 0.024,
    });
  });
}

// the switch makes its own sound (flick), so it's left out here
const ticks = (target: Element) =>
  !target.closest(
    "[disabled], [aria-disabled='true'], [data-sound='switch']",
  ) && !!target.closest("[data-sound], a[href], button, [role='button']");

/* ---------- sparks ---------- */

const RAYS = 7;
const REACH = 16; // px the rays travel
const LENGTH = 7; // px each ray starts at, shrinking to nothing
const LIFE = 340; // ms
const BOX = 64; // px, the little canvas a burst is drawn in: all of it, and some
const easeOut = (t: number) => t * (2 - t);

function sparkColor(target: Element) {
  if (target.closest("[data-velvet]")) return "rgba(255, 255, 255, 0.55)";
  const cs = getComputedStyle(target);
  const ink =
    cs.getPropertyValue("--ink").trim() ||
    cs.getPropertyValue("--accent").trim();
  return ink || "rgba(26, 26, 26, 0.32)";
}

/* ---------- the component ---------- */

export const ClickFeedback = () => {
  useEffect(() => {
    // sparks: each burst has a little canvas of its own, there only while
    // it's alive, so at rest there's nothing laid over the page
    const alive = new Set<() => void>();
    const burst = (x: number, y: number, color: string) => {
      const canvas = document.createElement("canvas");
      const left = Math.round(x) - BOX / 2;
      const top = Math.round(y) - BOX / 2;
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.cssText = `position:fixed;left:${left}px;top:${top}px;width:${BOX}px;height:${BOX}px;pointer-events:none;z-index:9999`;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.height = Math.round(BOX * dpr);
      const g = canvas.getContext("2d")!;
      g.scale(dpr, dpr);
      g.translate(x - left, y - top);
      g.strokeStyle = color;
      g.lineWidth = 1.35;
      g.lineCap = "round";
      document.body.append(canvas);

      // a random twist per burst, so no two look stamped
      const turn = Math.random() * Math.PI;
      const t0 = performance.now();
      let raf = 0;
      const end = () => {
        cancelAnimationFrame(raf);
        canvas.remove();
        alive.delete(end);
      };
      const frame = (now: number) => {
        const p = Math.max(0, (now - t0) / LIFE);
        if (p >= 1) return end();
        const e = easeOut(p);
        const r = 4 + e * REACH;
        const len = LENGTH * (1 - e);
        g.clearRect(-BOX, -BOX, BOX * 2, BOX * 2);
        g.globalAlpha = 1 - e;
        g.beginPath();
        for (let k = 0; k < RAYS; k++) {
          const a = turn + (Math.PI * 2 * k) / RAYS;
          g.moveTo(r * Math.cos(a), r * Math.sin(a));
          g.lineTo((r + len) * Math.cos(a), (r + len) * Math.sin(a));
        }
        g.stroke();
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
      alive.add(end);
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastSound = 0;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || !(e.target instanceof Element)) return;
      const target = e.target;

      if (
        !reduced.matches &&
        !target.closest("[disabled], [aria-disabled='true']")
      )
        burst(e.clientX, e.clientY, sparkColor(target));

      const now = performance.now();
      if (ticks(target) && now - lastSound > 25) {
        lastSound = now;
        tick();
      }
    };

    // keyboard presses on controls sound too (no sparks: there's no pointer)
    const onKey = (e: KeyboardEvent) => {
      if (
        (e.key !== "Enter" && e.key !== " ") ||
        e.repeat ||
        !(e.target instanceof Element)
      )
        return;
      if (!e.target.closest("button, a[href], [role='button']")) return;
      if (ticks(e.target)) tick();
    };

    window.addEventListener("pointerdown", onDown, {
      passive: true,
      capture: true,
    });
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("keydown", onKey, true);
      alive.forEach((end) => end());
    };
  }, []);

  return null;
};
