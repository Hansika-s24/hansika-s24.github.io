"use client";

import { useEffect, useRef, useState } from "react";

const LINES = [
  "reading badge",
  "verifying photo .......... ok",
  "checking clearance ....... ok",
  "unlocking projects ....... ok",
  "access granted",
];
const DURATION = 1500;

/**
 * Boot intro with a % counter. It's decorative: hidden from screen readers,
 * skipped on repeat visits (see the script in layout.tsx) and under reduced
 * motion (globals.css). Any key or click skips it.
 */
export function BootLoader() {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (root.classList.contains("booted") || reduce) {
      setGone(true);
      return;
    }

    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    const finish = () => {
      if (done.current) return;
      done.current = true;
      cancelAnimationFrame(raf);
      setPct(100);
      setLeaving(true);
      try {
        sessionStorage.setItem("booted", "1");
      } catch {}
      timer = setTimeout(() => {
        root.classList.add("booted");
        setGone(true);
      }, 350);
    };

    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / DURATION);
      setPct(Math.round(100 * (1 - Math.pow(1 - p, 2))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);

    addEventListener("keydown", finish, { once: true });
    addEventListener("pointerdown", finish, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      removeEventListener("keydown", finish);
      removeEventListener("pointerdown", finish);
    };
  }, []);

  if (gone) return null;
  const shown = Math.min(LINES.length, Math.floor((pct / 100) * LINES.length) + 1);

  return (
    <div className={`boot transition-opacity duration-300 ${leaving ? "opacity-0" : "opacity-100"}`} aria-hidden="true">
      <div className="w-[min(380px,86vw)] text-center">
        <div className="mx-auto grid h-28 w-20 place-items-center rounded-xl bg-white p-2 shadow-xl">
          <span className="mb-auto h-1.5 w-8 rounded-full bg-green" />
          <span className="size-9 rounded-full bg-green/15" />
          <span className="mt-1 h-1.5 w-12 rounded-full bg-coral" />
        </div>
        <p className="mt-8 font-display text-6xl font-extrabold tabular-nums text-white">
          {pct}
          <span className="text-coral">%</span>
        </p>
        <div className="mx-auto mt-4 h-1 w-full overflow-hidden rounded-full bg-green-3">
          <div className="h-full rounded-full bg-signal" style={{ width: `${pct}%` }} />
        </div>
        <p className="readout mt-4 text-mint">{LINES[Math.min(LINES.length - 1, shown - 1)]}</p>
      </div>
    </div>
  );
}
