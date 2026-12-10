import { about, certification, coursework, education, quickStats } from "@/content/profile";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

export function About() {
  return (
    <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
      <Reveal className="space-y-5 text-[17px] leading-relaxed text-muted">
        {about.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
      </Reveal>

      <Reveal delay={0.1}>
        <dl className="grid grid-cols-2 gap-3">
          {quickStats.map((s) => (
            <div key={s.label} className="rounded-xl border border-line bg-surface p-5">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-mono text-3xl font-semibold text-text">{s.value}</span>
                <span className="mt-2 block text-[13px] leading-snug text-muted">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="lg:col-span-2">
        <h3 className="micro mb-5 text-dim">Education</h3>
        <ul className="grid gap-4 md:grid-cols-2">
          {education.map((e, i) => (
            <Reveal as="li" key={e.degree} delay={i * 0.08} className="rounded-xl border border-line bg-surface p-6">
              <p className="micro text-accent">{e.when}</p>
              <p className="mt-3 text-xl font-semibold tracking-tight">{e.degree}</p>
              <p className="mt-1 text-muted">{e.school}</p>
              <p className="mt-4 inline-block rounded-full bg-accent-soft px-3 py-1 font-mono text-xs text-accent">{e.note}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-4 flex flex-col gap-4 rounded-xl border border-line bg-surface/60 p-5 sm:flex-row sm:items-center">
          <p className="micro shrink-0 text-dim">
            Certified <span className="text-text">{certification.name}</span> · {certification.year}
          </p>
        </Reveal>
        <Reveal className="mt-4 flex flex-wrap items-center gap-2">
          <span className="micro mr-2 text-dim">Coursework</span>
          {coursework.map((c) => (
            <span key={c} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted">
              {c}
            </span>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
