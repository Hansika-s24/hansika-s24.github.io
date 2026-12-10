"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { openPalette } from "@/lib/events";
import { Close, Download, Menu, Search } from "./Icons";

export const NAV = [
  { id: "projects", label: "projects" },
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "contact", label: "contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [mac, setMac] = useState(true);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onScroll = () => setScrolled(scrollY > 16);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    // Highlight the section in the middle of the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight">
          <span className="text-accent">&gt;_</span> hansika<span className="text-accent">.</span>sec
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`rounded-md px-3 py-2 font-mono text-[13px] transition-colors hover:text-text ${
                active === id ? "text-accent" : "text-muted"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="flex items-center gap-2 rounded-md border border-line-2 px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-text"
            aria-label="Open command palette"
            aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}
          >
            <Search className="size-3.5" />
            <kbd className="font-mono">{mac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <a
            href={profile.resume}
            download
            className="hidden items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 font-mono text-xs font-semibold text-bg transition hover:brightness-110 sm:flex"
          >
            <Download className="size-3.5" /> résumé
          </a>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-md border border-line-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Primary" className="border-t border-line px-5 pb-4 md:hidden">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 font-mono text-sm text-muted hover:text-text"
            >
              {label}
            </a>
          ))}
          <a href={profile.resume} download className="mt-3 block py-2 font-mono text-sm text-accent">
            download résumé ↓
          </a>
        </nav>
      )}
    </header>
  );
}
