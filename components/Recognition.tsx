import { awards, publication } from "@/content/recognition";
import { Reveal } from "./Reveal";

export function Recognition() {
  return (
    <div className="mx-auto max-w-5xl">
      <Reveal as="article" className="relative overflow-hidden rounded-3xl bg-green p-8 text-center text-lime sm:p-12">
        <p className="readout text-signal">Publication · {publication.role}</p>
        <h3 className="mx-auto mt-4 max-w-2xl font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
          “{publication.title}”
        </h3>
        <p className="mt-3 font-mono text-sm text-coral">{publication.publisher}</p>
        <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-mint">{publication.summary}</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-1.5" aria-label="Topics">
          {publication.tags.map((t) => (
            <li key={t} className="rounded-md bg-green-3 px-2 py-0.5 font-mono text-[11px] text-mint">{t}</li>
          ))}
        </ul>
      </Reveal>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {awards.map((a, i) => (
          <Reveal as="li" key={a.title} delay={(i % 3) * 0.06} className="flex flex-col items-center rounded-2xl bg-white p-6 text-center ring-1 ring-rule">
            <span
              aria-hidden="true"
              className="grid size-16 place-items-center rounded-full border-[3px] border-dashed border-coral font-display text-base font-extrabold text-green"
            >
              {a.rank}
            </span>
            <p className="mt-4 font-semibold leading-snug text-ink">{a.title}</p>
            <p className="mt-1.5 text-[13.5px] leading-snug text-slate">{a.detail}</p>
            <p className="readout mt-3 text-[10px] text-green">{a.when}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
