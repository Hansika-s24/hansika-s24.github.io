"use client";

import { useEffect, useRef, useState } from "react";

const LINES = [
  "init hansika.sec",
  "load profile ............ ok",
  "mount fludd · cloudsentinel · sentinelxdr",
  "run security checks ..... pass",
  "ready",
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
    <div
      className={`boot transition-opacity duration-300 ${leaving ? "opacity-0" : "opacity-100"}`}
      aria-hidden="true"
    >
      <div className="w-[min(420px,86vw)] font-mono text-sm">
        <div className="mb-6 space-y-1 text-dim">
          {LINES.slice(0, shown).map((l, i) => (
            <p key={l}>
              <span className="text-accent">{i === shown - 1 && pct < 100 ? ">" : "✓"}</span> {l}
            </p>
          ))}
        </div>
        <div className="flex items-end justify-between">
          <span className="micro text-dim">Booting</span>
          <span className="text-5xl font-semibold tabular-nums text-text">
            {pct}
            <span className="text-accent">%</span>
          </span>
        </div>
        <div className="mt-3 h-px w-full bg-line-2">
          <div className="h-px bg-accent" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
