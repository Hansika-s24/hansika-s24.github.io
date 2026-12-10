"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { openPalette } from "@/lib/events";
import { Close, Download, Menu, Search } from "./Icons";

export const NAV = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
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
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => io.observe(el));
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
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? "bg-green-3 shadow-[0_1px_0_rgb(230_245_200/0.12)]" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2 font-display text-[15px] font-extrabold tracking-tight text-lime">
          <span aria-hidden="true" className="grid h-7 w-5 place-items-start justify-center rounded-[4px] bg-white pt-1">
            <span className="h-1 w-2 rounded-full bg-green" />
          </span>
          Hansika
        </a>


        <div className="flex items-center gap-2">
          <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full bg-green-3/60 p-1 md:flex">
            {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                active === id ? "bg-lime text-green" : "text-mint hover:text-lime"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
          <button
            type="button"
            onClick={openPalette}
            className="flex items-center gap-2 rounded-full border border-lime/25 px-3 py-1.5 font-mono text-xs text-mint transition-colors hover:border-lime hover:text-lime"
            aria-label="Open command palette"
            aria-keyshortcuts={mac ? "Meta+K" : "Control+K"}
          >
            <Search className="size-3.5" />
            <kbd className="hidden font-mono sm:inline">{mac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <a
            href={profile.resume}
            download
            className="hidden items-center gap-1.5 rounded-full bg-coral px-3.5 py-1.5 text-sm font-semibold text-ink transition hover:brightness-105 sm:flex"
          >
            <Download className="size-3.5" /> Résumé
          </a>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full border border-lime/25 md:hidden"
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
        <nav id="mobile-nav" aria-label="Primary" className="border-t border-lime/10 px-4 pb-4 md:hidden">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="block border-b border-lime/10 py-3 text-base text-mint hover:text-lime"
            >
              {label}
            </a>
          ))}
          <a href={profile.resume} download className="mt-3 block py-2 font-semibold text-coral">
            Download résumé ↓
          </a>
        </nav>
      )}
    </header>
  );
}
