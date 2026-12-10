"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { OPEN_PALETTE } from "@/lib/events";

// The panel's code loads only the first time someone opens it.
const PalettePanel = dynamic(() => import("./PalettePanel"), { ssr: false });

/** Listens for ⌘K / Ctrl+K (and the nav button) and mounts the palette. */
export function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    addEventListener("keydown", onKey);
    addEventListener(OPEN_PALETTE, onOpen);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener(OPEN_PALETTE, onOpen);
    };
  }, []);

  return open ? <PalettePanel onClose={() => setOpen(false)} /> : null;
}
