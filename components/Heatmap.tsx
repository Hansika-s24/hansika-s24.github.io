"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { ArrowUpRight } from "./Icons";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type State = { status: "idle" | "loading" | "error" } | { status: "ok"; days: Day[]; total: number };

// Public, keyless API that mirrors GitHub's contribution calendar.
const API = `https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`;
const FILL = ["#18181c", "rgb(61 220 132 / 0.28)", "rgb(61 220 132 / 0.5)", "rgb(61 220 132 / 0.75)", "#3ddc84"];
const CELL = 11;
const GAP = 3;

/** GitHub contribution heatmap. Fetches only once the section scrolls near the viewport. */
export function Heatmap() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>({ status: "idle" });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setState({ status: "loading" });
        fetch(API)
          .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
          .then((d: { total: Record<string, number>; contributions: Day[] }) =>
            setState({ status: "ok", days: d.contributions, total: d.total.lastYear ?? 0 }),
          )
          .catch(() => setState({ status: "error" }));
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let grid: React.ReactNode = (
    <div className="h-[107px] animate-pulse rounded-md bg-surface-2/60" aria-hidden="true" />
  );
  if (state.status === "error") {
    grid = <p className="py-8 text-sm text-muted">Couldn't load the contribution graph right now.</p>;
  }
  if (state.status === "ok") {
    // Pad the first week so columns line up Sunday→Saturday.
    const offset = new Date(state.days[0].date + "T00:00:00").getDay();
    const weeks = Math.ceil((state.days.length + offset) / 7);
    grid = (
      <svg
        viewBox={`0 0 ${weeks * (CELL + GAP)} ${7 * (CELL + GAP)}`}
        className="h-auto w-full min-w-[640px]"
        role="img"
        aria-label={`${state.total} GitHub contributions in the last year`}
      >
        {state.days.map((d, i) => {
          const idx = i + offset;
          return (
            <rect
              key={d.date}
              x={Math.floor(idx / 7) * (CELL + GAP)}
              y={(idx % 7) * (CELL + GAP)}
              width={CELL}
              height={CELL}
              rx={2}
              fill={FILL[d.level]}
            >
              <title>{`${d.count} on ${d.date}`}</title>
            </rect>
          );
        })}
      </svg>
    );
  }

  return (
    <div ref={ref} className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <p className="font-mono text-sm text-muted">
          {state.status === "ok" ? (
            <>
              <span className="text-2xl font-semibold text-text">{state.total}</span> contributions in the last year
            </>
          ) : (
            "Contributions in the last year"
          )}
        </p>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
        >
          github.com/{profile.githubUser} <ArrowUpRight className="size-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
      <div className="overflow-x-auto">{grid}</div>
      <div className="mt-4 flex items-center justify-end gap-1.5 font-mono text-[11px] text-dim" aria-hidden="true">
        less {FILL.map((f) => <i key={f} className="size-2.5 rounded-sm" style={{ background: f }} />)} more
      </div>
    </div>
  );
}
