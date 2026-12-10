"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { caseStudies } from "@/content/projects";
import { openProject, scrollToId } from "@/lib/events";
import { Search } from "./Icons";

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };

const open = (href: string) => window.open(href, "_blank", "noopener,noreferrer");

function buildItems(): Item[] {
  const sections = ["projects", "about", "experience", "recognition", "arsenal", "activity", "contact"];
  return [
    ...sections.map((id) => ({
      id: `go-${id}`,
      group: "Go to",
      label: id[0].toUpperCase() + id.slice(1),
      hint: `#${id}`,
      run: () => scrollToId(id),
    })),
    ...caseStudies.map((p) => ({
      id: `case-${p.slug}`,
      group: "Case studies",
      label: p.name,
      hint: p.tagline,
      run: () => openProject(p.slug),
    })),
    { id: "resume", group: "Actions", label: "Download résumé", hint: "PDF", run: () => {
      const a = document.createElement("a");
      a.href = profile.resume;
      a.download = "";
      a.click();
    } },
    { id: "email", group: "Actions", label: "Send an email", hint: profile.email, run: () => (location.href = `mailto:${profile.email}`) },
    { id: "copy", group: "Actions", label: "Copy email address", run: () => navigator.clipboard?.writeText(profile.email) },
    { id: "github", group: "Links", label: "GitHub", hint: "opens in a new tab", run: () => open(profile.github) },
    { id: "linkedin", group: "Links", label: "LinkedIn", hint: "opens in a new tab", run: () => open(profile.linkedin) },
    { id: "fludd", group: "Links", label: "Fludd live app", hint: "fludd.app", run: () => open("https://fludd.app") },
  ];
}

/** The palette itself. Loaded on demand by CommandPalette, so it costs nothing until first use. */
export default function PalettePanel({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const items = useMemo(buildItems, []);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => `${i.group} ${i.label} ${i.hint ?? ""}`.toLowerCase().includes(s));
  }, [q, items]);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const choose = (item: Item | undefined) => {
    if (!item) return;
    dialog.current?.close();
    // Let the dialog close (and focus return) before scrolling or opening another dialog.
    setTimeout(item.run, 30);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(results[active]);
    }
  };

  let lastGroup = "";
  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      aria-label="Command palette"
      className="mx-auto mt-[12vh] w-[min(600px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-line-2 bg-surface p-0 text-text shadow-2xl"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search className="size-4 text-dim" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKey}
          placeholder="Jump to a section, project or link…"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[active] ? `pal-${results[active].id}` : undefined}
          aria-label="Search commands"
          className="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-dim focus-visible:outline-none"
        />
        <kbd className="rounded border border-line-2 px-1.5 font-mono text-[11px] text-dim">esc</kbd>
      </div>
      <ul ref={list} id="palette-list" role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
        {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches.</li>}
        {results.map((item, i) => {
          const header = item.group !== lastGroup ? item.group : null;
          lastGroup = item.group;
          return (
            <li key={item.id} role="presentation">
              {header && (
                <p className="micro px-3 pt-3 pb-1.5 text-[10px] text-dim" aria-hidden="true">
                  {header}
                </p>
              )}
              <div
                id={`pal-${item.id}`}
                data-index={i}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => choose(item)}
                className={`flex cursor-pointer items-center justify-between gap-4 rounded-md px-3 py-2.5 text-sm ${
                  i === active ? "bg-accent-soft text-text" : "text-muted"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span aria-hidden="true" className={i === active ? "text-accent" : "text-dim"}>›</span>
                  {item.label}
                </span>
                {item.hint && <span className="truncate font-mono text-[11px] text-dim">{item.hint}</span>}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="flex gap-4 border-t border-line px-4 py-2.5 font-mono text-[11px] text-dim" aria-hidden="true">
        <span>↑↓ move</span>
        <span>↵ select</span>
        <span>esc close</span>
      </div>
    </dialog>
  );
}
