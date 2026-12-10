"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import { caseStudies, moreProjects, type CaseStudy } from "@/content/projects";
import { OPEN_PROJECT } from "@/lib/events";
import { ArrowRight, ArrowUpRight, Close, Shield } from "./Icons";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

function Stats({ stats, wide = false }: { stats: CaseStudy["stats"]; wide?: boolean }) {
  return (
    <dl
      className={`overflow-hidden rounded-xl bg-rule ${
        wide ? "grid gap-px sm:grid-cols-3" : "grid gap-px"
      }`}
    >
      {stats.map((s) => (
        <div
          key={s.label}
          className={wide ? "bg-[#f6fbef] px-4 py-3.5" : "flex items-baseline justify-between gap-4 bg-[#f6fbef] px-3.5 py-2.5"}
        >
          <dt className="readout text-[10px] text-slate">{s.label}</dt>
          <dd className={`font-mono text-ink ${wide ? "mt-1 text-sm" : "text-right text-[12.5px]"}`}>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((a) => (
        <li key={a} className="relative pl-6 leading-relaxed text-slate [&_strong]:font-semibold [&_strong]:text-ink">
          <span aria-hidden="true" className="absolute top-[0.6em] left-0 size-2 rounded-full bg-green" />
          <Rich text={a} />
        </li>
      ))}
    </ul>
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
    } else if (!project && d.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-lime p-0 text-ink"
    >
      {project && (
        <m.article
          key={project.slug}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <header className="bg-green px-4 pt-5 pb-14 text-center text-lime">
            <div className="mx-auto flex max-w-4xl items-center justify-between">
              <p className="readout flex items-center gap-2 text-signal">
                <i aria-hidden="true" className="size-2 rounded-full bg-signal" /> Access granted
              </p>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                autoFocus
                className="inline-flex items-center gap-2 rounded-full border border-lime/30 px-3.5 py-1.5 text-sm hover:border-lime"
              >
                <Close className="size-4" /> Close <kbd className="font-mono text-xs text-mint">esc</kbd>
              </button>
            </div>
            <p className="readout mt-12 text-mint">{project.kicker}</p>
            <h2 id="case-title" className="mt-3 font-display text-5xl font-extrabold tracking-[-0.035em] text-white sm:text-7xl">
              {project.name}
              <span className="text-coral">.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-xl text-mint">{project.tagline}</p>
            {project.award && (
              <p className="readout mt-5 inline-block rounded-md bg-coral px-2.5 py-1.5 text-ink">{project.award}</p>
            )}
          </header>

          <div className="mx-auto -mt-8 max-w-4xl px-4 pb-24">
            <div className="rounded-2xl bg-white p-5 shadow-[0_20px_40px_-28px_rgb(0_70_60/0.5)] sm:p-7">
              <Stats stats={project.stats} wide />
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
                {project.stack.map((t) => (
                  <li key={t} className="rounded-full bg-lime px-3 py-1 font-mono text-xs text-green">{t}</li>
                ))}
              </ul>
              {project.role && <p className="mt-6 border-l-[3px] border-coral pl-4 text-[15px] text-slate">{project.role}</p>}
            </div>

            <div className="mt-12 grid gap-10">
              <section>
                <h3 className="font-display text-2xl font-extrabold tracking-tight">The problem</h3>
                <p className="mt-3 text-lg leading-relaxed text-slate">{project.problem}</p>
              </section>
              <section>
                <h3 className="mb-4 font-display text-2xl font-extrabold tracking-tight">How it works</h3>
                <Bullets items={project.approach} />
              </section>
              <section>
                <h3 className="mb-4 font-display text-2xl font-extrabold tracking-tight">Result</h3>
                <Bullets items={project.result} />
              </section>
              <section className="rounded-2xl bg-green p-6 text-lime">
                <h3 className="flex items-center gap-2 font-display text-xl font-extrabold">
                  <Shield className="size-5 text-signal" /> Security notes
                </h3>
                <p className="mt-2 leading-relaxed text-mint">{project.security}</p>
              </section>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {project.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold transition ${
                    i === 0 ? "bg-green text-lime hover:bg-green-2" : "border-[1.5px] border-green/40 text-green hover:border-green"
                  }`}
                >
                  {l.label} <ArrowUpRight />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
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
            className="group relative flex flex-col rounded-[20px] border border-rule bg-white p-6 text-left transition hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_rgb(0_70_60/0.6)] sm:p-7"
          >
            <div className="readout flex items-center justify-between gap-3 text-[10.5px] text-green">
              <span className="flex items-center gap-1.5">
                <i aria-hidden="true" className="size-2 rounded-full bg-[#18b56b]" /> Access granted
              </span>
            </div>
            <p className="readout mt-5 text-[10.5px] text-slate">{p.kicker}</p>
            <h3 className="mt-2 font-display text-[2.1rem] leading-none font-extrabold tracking-[-0.03em]">{p.name}</h3>
            <p className="mt-2 text-slate">{p.tagline}</p>
            {p.award && <p className="readout mt-4 self-start rounded-md bg-coral px-2 py-1 text-[10.5px] text-ink">{p.award}</p>}
            <div className="mt-auto pt-6">
              <Stats stats={p.stats} />
            </div>
            <button
              type="button"
              onClick={() => setOpenSlug(p.slug)}
              aria-haspopup="dialog"
              className="mt-5 inline-flex items-center gap-2 self-start font-semibold text-green after:absolute after:inset-0 after:rounded-[20px] after:content-['']"
            >
              Read case study <span className="sr-only">: {p.name}</span>
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </button>
          </Reveal>
        ))}
      </ul>

      <h3 className="mt-20 text-center font-display text-2xl font-extrabold tracking-tight">More builds &amp; labs</h3>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {moreProjects.map((p, i) => (
          <Reveal as="li" key={p.name} delay={(i % 3) * 0.06} className="flex flex-col rounded-2xl bg-white/70 p-5 ring-1 ring-rule">
            <div className="flex items-start justify-between gap-3">
              <h4 className="font-semibold text-ink">{p.name}</h4>
              {p.href && (
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="text-slate hover:text-green" aria-label={`${p.name} source on GitHub (opens in a new tab)`}>
                  <ArrowUpRight />
                </a>
              )}
            </div>
            {p.badge && <p className="readout mt-2 text-[10px] text-green">{p.badge}</p>}
            <p className="mt-2 flex-1 text-sm text-slate">{p.description}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech">
              {p.tags.map((t) => (
                <li key={t} className="rounded-md bg-lime px-2 py-0.5 font-mono text-[11px] text-green">{t}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>

      <CaseStudyDialog project={project} onClose={close} />
    </>
  );
}
