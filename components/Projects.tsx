"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import { caseStudies, moreProjects, type CaseStudy } from "@/content/projects";
import { OPEN_PROJECT } from "@/lib/events";
import { ArrowRight, ArrowUpRight, Close, Shield } from "./Icons";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

function StatStrip({ stats, large = false }: { stats: CaseStudy["stats"]; large?: boolean }) {
  if (large) {
    return (
      <dl className="grid divide-line rounded-lg border border-line bg-bg/60 max-sm:divide-y sm:grid-cols-3 sm:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="px-4 py-4">
            <dt className="micro text-dim">{s.label}</dt>
            <dd className="mt-1 font-mono text-sm leading-snug text-text">{s.value}</dd>
          </div>
        ))}
      </dl>
    );
  }
  // Compact: one row per stat, so long values don't wrap inside narrow cards.
  return (
    <dl className="divide-y divide-line rounded-lg border border-line bg-bg/60">
      {stats.map((s) => (
        <div key={s.label} className="flex items-baseline justify-between gap-4 px-3 py-2">
          <dt className="micro text-[10px] text-dim">{s.label}</dt>
          <dd className="text-right font-mono text-[12px] text-text">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function CaseStudyDialog({ project, onClose }: { project: CaseStudy | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!project && d.open) {
      d.close();
    }
  }, [project]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-bg p-0 text-text"
    >
      {project && (
        <m.article
          key={project.slug}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl px-5 pt-6 pb-24 sm:px-8"
        >
          <div className="sticky top-0 z-10 -mx-5 flex items-center justify-between bg-bg/90 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
            <p className="micro text-accent">
              Case study <span aria-hidden="true">//</span> {project.kicker}
            </p>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              autoFocus
              className="inline-flex items-center gap-2 rounded-md border border-line-2 px-3 py-1.5 font-mono text-xs text-muted hover:border-accent hover:text-text"
            >
              <Close className="size-4" /> Close <kbd className="text-dim">esc</kbd>
            </button>
          </div>

          <header className="mt-8">
            {project.award && (
              <p className="micro mb-4 inline-block rounded-full border border-warn/40 px-3 py-1 text-warn">{project.award}</p>
            )}
            <h2 id="case-title" className="text-5xl font-semibold tracking-tight sm:text-6xl">
              {project.name}
              <span className="text-accent">.</span>
            </h2>
            <p className="mt-4 text-xl text-muted">{project.tagline}</p>
            {project.role && <p className="mt-6 max-w-3xl border-l-2 border-accent pl-4 text-[15px] text-muted">{project.role}</p>}
          </header>

          <div className="mt-10">
            <StatStrip stats={project.stats} large />
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((t) => (
              <li key={t} className="rounded-full border border-line-2 px-3 py-1 font-mono text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-14 space-y-12">
            <section>
              <h3 className="micro mb-3 text-accent">01 // Problem</h3>
              <p className="text-lg leading-relaxed text-muted">{project.problem}</p>
            </section>
            <section>
              <h3 className="micro mb-3 text-accent">02 // Approach</h3>
              <ul className="space-y-4">
                {project.approach.map((a) => (
                  <li key={a} className="relative pl-6 leading-relaxed text-muted">
                    <span aria-hidden="true" className="absolute top-0 left-0 text-accent">▸</span>
                    <Rich text={a} />
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="micro mb-3 text-accent">03 // Result</h3>
              <ul className="space-y-4">
                {project.result.map((r) => (
                  <li key={r} className="relative pl-6 leading-relaxed text-muted">
                    <span aria-hidden="true" className="absolute top-0 left-0 text-accent">▸</span>
                    <Rich text={r} />
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-xl border border-accent/25 bg-accent-soft p-6">
              <h3 className="micro mb-3 flex items-center gap-2 text-accent">
                <Shield /> Security notes
              </h3>
              <p className="leading-relaxed text-muted">{project.security}</p>
            </section>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {project.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 font-mono text-[13px] font-semibold uppercase tracking-wide transition ${
                  i === 0 ? "bg-accent text-bg hover:brightness-110" : "border border-line-2 hover:border-accent hover:text-accent"
                }`}
              >
                {l.label} <ArrowUpRight />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>
        </m.article>
      )}
    </dialog>
  );
}

export function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const project = caseStudies.find((p) => p.slug === openSlug) ?? null;
  const close = useCallback(() => setOpenSlug(null), []);

  useEffect(() => {
    const onOpen = (e: Event) => setOpenSlug((e as CustomEvent<string>).detail);
    addEventListener(OPEN_PROJECT, onOpen);
    return () => removeEventListener(OPEN_PROJECT, onOpen);
  }, []);

  return (
    <>
      <ul className="grid gap-5 lg:grid-cols-3">
        {caseStudies.map((p, i) => (
          <Reveal
            as="li"
            key={p.slug}
            delay={i * 0.08}
            className="group relative flex flex-col rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50 focus-within:border-accent/60 sm:p-7"
          >
            <p className="micro text-accent">{p.kicker}</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight">
              {p.name}
              <span className="text-accent">.</span>
            </h3>
            <p className="mt-2 text-muted">{p.tagline}</p>
            {p.award && (
              <p className="micro mt-4 self-start rounded-full border border-warn/40 px-2.5 py-1 text-[10px] text-warn">
                {p.award}
              </p>
            )}
            <div className="mt-auto pt-6">
              <StatStrip stats={p.stats} />
            </div>
            <button
              type="button"
              onClick={() => setOpenSlug(p.slug)}
              aria-haspopup="dialog"
              className="mt-5 inline-flex items-center gap-2 self-start font-mono text-xs font-semibold tracking-wide text-text uppercase group-hover:text-accent after:absolute after:inset-0 after:rounded-2xl after:content-['']"
            >
              Read case study <span className="sr-only">: {p.name}</span>
              <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
            </button>
          </Reveal>
        ))}
      </ul>

      <h3 className="micro mt-20 mb-6 text-dim">More builds &amp; labs</h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((p, i) => (
          <Reveal as="li" key={p.name} delay={(i % 3) * 0.06} className="flex flex-col rounded-xl border border-line bg-surface/60 p-5">
            <div className="flex items-start justify-between gap-3">
              <h4 className="font-semibold">{p.name}</h4>
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dim hover:text-accent"
                  aria-label={`${p.name} source on GitHub (opens in a new tab)`}
                >
                  <ArrowUpRight />
                </a>
              )}
            </div>
            {p.badge && <p className="micro mt-2 text-[10px] text-warn">{p.badge}</p>}
            <p className="mt-2 flex-1 text-sm text-muted">{p.description}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech">
              {p.tags.map((t) => (
                <li key={t} className="rounded bg-bg px-2 py-0.5 font-mono text-[11px] text-dim">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>

      <CaseStudyDialog project={project} onClose={close} />
    </>
  );
}
