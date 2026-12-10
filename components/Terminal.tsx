"use client";

import { useEffect, useRef, useState } from "react";
import { about, profile } from "@/content/profile";
import { caseStudies } from "@/content/projects";
import { arsenal } from "@/content/skills";
import { awards } from "@/content/recognition";
import { openProject, scrollToId } from "@/lib/events";
import { plain } from "./Rich";

type Line = { kind: "in" | "out" | "err" | "hint"; text: string };

const HELP: [string, string][] = [
  ["help", "list commands"],
  ["whoami", "one-line intro"],
  ["about", "short bio"],
  ["projects", "list case studies"],
  ["open <name>", "open a case study, e.g. open fludd"],
  ["skills", "tech stack by category"],
  ["awards", "hackathons, publication, certs"],
  ["contact", "email & links"],
  ["resume", "download my résumé"],
  ["clear", "clear the screen"],
];
const COMMANDS = [...HELP.map(([c]) => c.split(" ")[0]), "ls", "sudo", "goto"];

function run(raw: string): Line[] | "clear" {
  const [cmd = "", ...args] = raw.trim().split(/\s+/);
  const out = (text: string): Line => ({ kind: "out", text });
  switch (cmd.toLowerCase()) {
    case "":
      return [];
    case "clear":
      return "clear";
    case "help":
      return HELP.map(([c, d]) => out(`${c.padEnd(13)} ${d}`));
    case "whoami":
      return [out(`${profile.name} · ${profile.role}`), out(profile.tagline)];
    case "about":
      return about.map((p) => out(plain(p)));
    case "ls":
    case "projects":
      return [
        ...caseStudies.map((p) => out(`${p.slug.padEnd(14)} ${p.tagline}`)),
        { kind: "hint", text: "try: open fludd" },
      ];
    case "open": {
      const q = (args[0] ?? "").toLowerCase();
      const hit = caseStudies.find((p) => p.slug.startsWith(q) && q);
      if (!hit) return [{ kind: "err", text: `open: no project "${q}". try: projects` }];
      setTimeout(() => openProject(hit.slug), 150);
      return [out(`opening ${hit.name}…`)];
    }
    case "skills":
      return arsenal.map((g) => out(`${g.group.toLowerCase()}: ${g.items.join(", ")}`));
    case "awards":
      return awards.map((a) => out(`[${a.rank}] ${a.title} (${a.when})`));
    case "contact":
      return [out(`email     ${profile.email}`), out(`github    ${profile.github}`), out(`linkedin  ${profile.linkedin}`)];
    case "resume": {
      const a = document.createElement("a");
      a.href = profile.resume;
      a.download = "";
      a.click();
      return [out("downloading résumé…")];
    }
    case "goto": {
      const id = (args[0] ?? "").toLowerCase();
      if (!document.getElementById(id)) return [{ kind: "err", text: `goto: no section "${id}"` }];
      scrollToId(id);
      return [out(`→ #${id}`)];
    }
    case "sudo":
      return [{ kind: "err", text: "permission denied: this site runs on least privilege." }];
    default:
      return [{ kind: "err", text: `command not found: ${cmd}. type 'help'` }];
  }
}

/** A small working terminal. Output is a polite live region so screen readers hear results. */
export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "hint", text: "Type 'help' and press Enter. Try 'open fludd'." },
  ]);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const hIdx = useRef(-1);
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = run(value);
    if (value.trim()) history.current.unshift(value);
    hIdx.current = -1;
    if (result === "clear") setLines([]);
    else {
      const echo: Line = { kind: "in", text: value };
      setLines((l) => [...l, echo, ...result].slice(-80));
    }
    setValue("");
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const h = history.current;
    if (e.key === "ArrowUp" && h.length) {
      e.preventDefault();
      hIdx.current = Math.min(hIdx.current + 1, h.length - 1);
      setValue(h[hIdx.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      hIdx.current = Math.max(hIdx.current - 1, -1);
      setValue(hIdx.current === -1 ? "" : h[hIdx.current]);
    } else if (e.key === "Tab" && value && !value.includes(" ")) {
      const match = COMMANDS.find((c) => c.startsWith(value));
      if (match) {
        e.preventDefault();
        setValue(match + " ");
      }
    }
  };

  const color = { in: "text-text", out: "text-muted", err: "text-[#ff8a8a]", hint: "text-dim" };

  return (
    <div
      className="overflow-hidden rounded-xl border border-line-2 bg-surface shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]"
      onClick={() => input.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-[#ff5f56]" />
          <i className="size-2.5 rounded-full bg-[#ffbd2e]" />
          <i className="size-2.5 rounded-full bg-[#27c93f]" />
        </span>
        <span className="micro text-dim">guest@hansika: ~</span>
        <span className="micro flex items-center gap-1.5 text-accent">
          <i className="live-dot size-1.5 rounded-full bg-accent" aria-hidden="true" /> Live
        </span>
      </div>
      <div ref={body} className="h-72 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed sm:h-80">
        <div role="log" aria-live="polite" aria-label="Terminal output">
          {lines.map((l, i) => (
            <p key={i} className={`whitespace-pre-wrap break-words ${color[l.kind]}`}>
              {l.kind === "in" && <span className="text-accent">$ </span>}
              {l.text}
            </p>
          ))}
        </div>
        <form onSubmit={submit} className="flex items-center gap-2">
          <span className="text-accent" aria-hidden="true">$</span>
          <input
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKey}
            aria-label="Terminal command"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-text caret-accent outline-none focus-visible:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
