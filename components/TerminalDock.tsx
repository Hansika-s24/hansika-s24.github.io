"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Close } from "./Icons";

// The terminal's code loads the first time it's opened.
const Terminal = dynamic(() => import("./Terminal").then((m) => m.Terminal), { ssr: false });

/** A "Terminal" pill in the corner that opens a small working shell. Backtick (`) also toggles it. */
export function TerminalDock() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea, [contenteditable]");
      if (e.key === "`" && !typing) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label="Terminal"
          className="w-[min(540px,calc(100vw-2rem))] overflow-hidden rounded-2xl bg-green-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-lime/20"
        >
          <div className="flex items-center justify-between border-b border-lime/10 px-4 py-2.5">
            <span className="readout text-mint">guest@hansika: ~ — type help</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close terminal" className="text-mint hover:text-lime">
              <Close className="size-4" />
            </button>
          </div>
          <Terminal />
        </section>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-keyshortcuts="`"
        className="flex items-center gap-2 rounded-full bg-green-3 px-4 py-2.5 font-mono text-xs font-semibold text-lime shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)] ring-1 ring-lime/25 hover:ring-lime"
      >
        <span aria-hidden="true" className="text-signal">&gt;_</span> Terminal
        <kbd className="rounded bg-green px-1.5 text-[10px] text-mint">`</kbd>
      </button>
    </div>
  );
}
