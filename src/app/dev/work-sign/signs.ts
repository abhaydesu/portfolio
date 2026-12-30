import type { StaticImageData } from "next/image";

import barrio from "./shots/barrio.webp";
import barrioSign from "./shots/barrio-sign.webp";
import brushpunk from "./shots/brushpunk.webp";
import brushpunkSign from "./shots/brushpunk-sign.webp";
import bubble from "./shots/bubble.webp";
import bubbleSign from "./shots/bubble-sign.webp";
import burner from "./shots/burner.webp";
import burnerSign from "./shots/burner-sign.webp";
import current from "./shots/current.webp";
import currentSign from "./shots/current-sign.webp";
import marker from "./shots/marker.webp";
import markerSign from "./shots/marker-sign.webp";
import spraycan from "./shots/spraycan.webp";
import spraycanSign from "./shots/spraycan-sign.webp";
import stencil from "./shots/stencil.webp";
import stencilSign from "./shots/stencil-sign.webp";
import tagger from "./shots/tagger.webp";
import taggerSign from "./shots/tagger-sign.webp";
import wetpaint from "./shots/wetpaint.webp";
import wetpaintSign from "./shots/wetpaint-sign.webp";

export interface WorkSignOption {
  id: string;
  name: string;
  font: string;
  note: string;
  isCurrent?: boolean;
  /** Whole /v3 shop + AE86 render, and close-up sign crop */
  shop: StaticImageData;
  sign: StaticImageData;
}

export const WORK_SIGNS: WorkSignOption[] = [
  {
    id: "tagger",
    name: "Handstyle Tag",
    font: "Sedgwick Ave Display",
    note: "Chisel-tip graffiti tag with a sweeping arrow underline and thin red runs.",
    shop: tagger,
    sign: taggerSign,
  },
  {
    id: "wetpaint",
    name: "Wet Paint Drip",
    font: "Rubik Wet Paint",
    note: "Thick melting scarlet letters with organic drips and a tight cream keyline.",
    shop: wetpaint,
    sign: wetpaintSign,
  },
  {
    id: "bubble",
    name: "Cobalt Bubble Throwie",
    font: "Bagel Fat One",
    note: "Puffy overlapping throw-up in cobalt blue, tying straight into the noren and roof box.",
    shop: bubble,
    sign: bubbleSign,
  },
  {
    id: "spraycan",
    name: "Aerosol Blast",
    font: "Rubik Spray Paint",
    note: "Speckled white-over-red spray letters punched over a raw dark-ink can slash.",
    shop: spraycan,
    sign: spraycanSign,
  },
  {
    id: "marker",
    name: "Raw Marker Tag",
    font: "Permanent Marker",
    note: "Unfiltered black ink tag with a crimson ghost offset and fast arrow underline — no halo.",
    shop: marker,
    sign: markerSign,
  },
  {
    id: "burner",
    name: "Chrome & Cobalt Burner",
    font: "Dela Gothic One",
    note: "Heavyweight Japanese street burner: chrome-white top, cobalt wave bottom, red outer halo.",
    shop: burner,
    sign: burnerSign,
  },
  {
    id: "stencil",
    name: "Touge Stencil",
    font: "Black Ops One",
    note: "Cutout matte-black street stencil with off-register red pass and overspray brackets.",
    shop: stencil,
    sign: stencilSign,
  },
  {
    id: "brushpunk",
    name: "Brush-Punk Throw",
    font: "Potta One",
    note: "Chunky Japanese street brush in deep ink with a crimson 3D block shadow.",
    shop: brushpunk,
    sign: brushpunkSign,
  },
  {
    id: "barrio",
    name: "Street Poster Cutout",
    font: "Barrio",
    note: "Irregular red street-poster lettering with a thick cream sticker contour and drips.",
    shop: barrio,
    sign: barrioSign,
  },
  {
    id: "current",
    name: "Current /v3",
    font: "RocknRoll One",
    note: "What is live on /v3 right now, kept here for direct comparison.",
    isCurrent: true,
    shop: current,
    sign: currentSign,
  },
];
