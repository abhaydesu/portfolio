"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { WORK_SIGNS } from "./signs";

export function Picker() {
  const [at, setAt] = useState(0);
  const [zoom, setZoom] = useState<"shop" | "sign">("shop");
  const [peekingCurrent, setPeekingCurrent] = useState(false);

  const currentIdx = WORK_SIGNS.length - 1;
  const shownIdx = peekingCurrent ? currentIdx : at;
  const active = WORK_SIGNS[shownIdx];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
        e.key
      ];
      if (step) {
        e.preventDefault();
        setPeekingCurrent(false);
        setAt((i) => (i + step + WORK_SIGNS.length) % WORK_SIGNS.length);
        return;
      }
      if (e.key === "0") {
        setPeekingCurrent(false);
        setAt(WORK_SIGNS.length - 1);
        return;
      }
      const n = Number(e.key);
      if (n >= 1 && n <= Math.min(9, WORK_SIGNS.length)) {
        setPeekingCurrent(false);
        setAt(n - 1);
        return;
      }
      if (e.key === "z" || e.key === "Z") {
        setZoom((z) => (z === "shop" ? "sign" : "shop"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="min-h-screen bg-[#fdfdfd] font-[Satoshi] text-[#1b1436] lg:grid lg:grid-cols-[minmax(360px,450px)_1fr]">
      {/* Right sticky stage: every render stays mounted so switching is instant */}
      <div className="sticky top-0 z-10 flex flex-col justify-center border-b border-[#1b1436]/10 bg-[#fdfdfd]/95 px-4 py-4 backdrop-blur-sm lg:order-2 lg:h-screen lg:border-b-0 lg:border-l lg:px-10">
        <div className="mx-auto mb-3 flex w-full max-w-[min(1060px,calc(86vh*1.305))] flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#1b1436] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
              {String(shownIdx + 1).padStart(2, "0")}
            </span>
            <span className="text-[15px] font-bold">{active.name}</span>
            <span className="rounded-full bg-[#1b1436]/6 px-2.5 py-0.5 text-[12px] font-medium text-[#1b1436]/75">
              {active.font}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-[#1b1436]/12 bg-white p-0.5 text-[12px] font-medium">
              <button
                type="button"
                onClick={() => setZoom("shop")}
                className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                  zoom === "shop"
                    ? "bg-[#1b1436] text-white"
                    : "text-[#1b1436]/65 hover:text-[#1b1436]"
                }`}
              >
                Full shop
              </button>
              <button
                type="button"
                onClick={() => setZoom("sign")}
                className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                  zoom === "sign"
                    ? "bg-[#1b1436] text-white"
                    : "text-[#1b1436]/65 hover:text-[#1b1436]"
                }`}
              >
                Sign close-up
              </button>
            </div>

            {at !== currentIdx && (
              <button
                type="button"
                onMouseDown={() => setPeekingCurrent(true)}
                onMouseUp={() => setPeekingCurrent(false)}
                onMouseLeave={() => setPeekingCurrent(false)}
                onClick={() => setPeekingCurrent((v) => !v)}
                className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-[12px] font-medium transition ${
                  peekingCurrent
                    ? "border-[#2f63ee] bg-[#2f63ee] text-white"
                    : "border-[#1b1436]/15 bg-white text-[#1b1436] hover:border-[#1b1436]/35"
                }`}
              >
                {peekingCurrent ? "Showing current" : "Compare current"}
              </button>
            )}
          </div>
        </div>

        <div
          className={`relative mx-auto w-full ${
            zoom === "shop"
              ? "aspect-[1060/812] max-w-[min(1060px,calc(84vh*1.305))]"
              : "aspect-[540/180] max-w-[980px] overflow-hidden rounded-2xl border border-[#1b1436]/10 bg-white shadow-[0_8px_30px_rgba(27,20,54,0.06)]"
          }`}
        >
          {WORK_SIGNS.map((s, i) => (
            <Image
              key={s.id}
              src={zoom === "shop" ? s.shop : s.sign}
              alt={i === shownIdx ? `The /v3 shop with Work in ${s.name}` : ""}
              aria-hidden={i !== shownIdx}
              unoptimized
              loading="eager"
              className={`absolute inset-0 h-full w-full object-contain ${
                i === shownIdx ? "" : "invisible"
              }`}
            />
          ))}
        </div>

        <p className="mx-auto mt-3 w-full max-w-[min(1060px,calc(84vh*1.305))] text-[13.5px] text-[#1b1436]/65">
          {active.note}
        </p>
      </div>

      {/* Left scrollable picker */}
      <div className="px-4 pt-5 pb-16 lg:order-1 lg:py-8 lg:pr-5 lg:pl-8">
        <div className="mb-4 flex items-center justify-between px-3">
          <div>
            <h1 className="text-xl font-bold tracking-[-0.02em]">
              Work sign styles
            </h1>
            <p className="mt-0.5 text-[14px] text-[#1b1436]/65">
              Click or use arrow keys ·{" "}
              <kbd className="rounded border border-[#1b1436]/15 px-1 font-mono text-[11px]">
                Z
              </kbd>{" "}
              to zoom
            </p>
          </div>
          <Link
            href="/v3"
            className="rounded-full border border-[#1b1436]/12 bg-white px-3 py-1 text-[13px] font-medium text-[#1b1436] transition hover:border-[#1b1436]/30 hover:bg-[#1b1436]/4"
          >
            ← /v3
          </Link>
        </div>

        <ul className="space-y-1.5">
          {WORK_SIGNS.map((s, i) => {
            const selected = i === at;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setPeekingCurrent(false);
                    setAt(i);
                  }}
                  className={`block w-full cursor-pointer rounded-xl p-3 text-left outline-offset-[-2px] transition focus-visible:outline-2 focus-visible:outline-[#2f63ee] ${
                    selected
                      ? "bg-[#1b1436]/8 ring-1 ring-[#1b1436]/15"
                      : "hover:bg-[#1b1436]/4"
                  }`}
                >
                  <Image
                    src={s.sign}
                    alt=""
                    unoptimized
                    className="w-full rounded-lg bg-white"
                  />
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-bold">
                      {i + 1}. {s.name}
                    </span>
                    <span className="font-mono text-[11px] text-[#1b1436]/55">
                      {s.isCurrent ? "Live" : s.font}
                    </span>
                  </div>
                  <span className="mt-0.5 block text-[14px] leading-snug text-[#1b1436]/70">
                    {s.note}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
