import { about, certification, coursework, education, quickStats } from "@/content/profile";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

export function About() {
  return (
    <div>
      <Reveal className="mx-auto max-w-2xl space-y-5 text-center text-[17.5px] leading-relaxed text-slate [&_strong]:font-semibold [&_strong]:text-ink">
        {about.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
      </Reveal>

      <Reveal delay={0.1}>
        <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-rule lg:grid-cols-4">
          {quickStats.map((s) => (
            <div key={s.label} className="bg-white px-5 py-6 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display text-4xl font-extrabold tracking-tight text-green">{s.value}</span>
                <span className="mt-2 block text-[13px] leading-snug text-slate">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <h3 className="mt-20 text-center font-display text-2xl font-extrabold tracking-tight">Credentials issued</h3>
      <ul className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal as="li" key={e.degree} delay={i * 0.08} className="relative overflow-hidden rounded-2xl bg-lime p-6 text-left">
            <p className="readout text-green">{e.when}</p>
            <p className="mt-3 font-display text-xl font-extrabold tracking-tight">{e.degree}</p>
            <p className="mt-1 text-slate">{e.school}</p>
            <p className="mt-4 inline-block rounded-md bg-green px-2.5 py-1 font-mono text-xs font-semibold text-lime">{e.note}</p>
            <span aria-hidden="true" className="absolute -right-6 -bottom-6 size-24 rounded-full border-[10px] border-green/10" />
          </Reveal>
        ))}
      </ul>
      <Reveal className="mx-auto mt-4 flex max-w-4xl flex-wrap items-center justify-center gap-2 text-center">
        <span className="rounded-full bg-coral px-3 py-1 text-sm font-semibold text-ink">
          {certification.name} · {certification.year}
        </span>
        {coursework.map((c) => (
          <span key={c} className="rounded-full border border-rule px-3 py-1 text-sm text-slate">
            {c}
          </span>
        ))}
      </Reveal>
    </div>
  );
}
