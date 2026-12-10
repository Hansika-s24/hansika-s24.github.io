import { awards, publication } from "@/content/recognition";
import { Reveal } from "./Reveal";

export function Recognition() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <Reveal as="article" className="relative overflow-hidden rounded-2xl border border-line bg-surface p-7 sm:p-9">
        <p className="micro text-accent">
          Publication <span aria-hidden="true">//</span> {publication.role}
        </p>
        <h3 className="mt-4 text-3xl leading-tight font-semibold tracking-tight">“{publication.title}”</h3>
        <p className="mt-3 font-mono text-sm text-text">{publication.publisher}</p>
        <p className="mt-5 leading-relaxed text-muted">{publication.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Topics">
          {publication.tags.map((t) => (
            <li key={t} className="rounded bg-bg px-2 py-0.5 font-mono text-[11px] text-dim">
              {t}
            </li>
          ))}
        </ul>
        <div
          aria-hidden="true"
          className="absolute -right-16 -bottom-16 size-56 rounded-full border border-dashed border-line-2 bg-accent/5"
        />
      </Reveal>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {awards.map((a, i) => (
          <Reveal as="li" key={a.title} delay={(i % 2) * 0.06} className="flex gap-4 rounded-xl border border-line bg-surface p-4">
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent-soft font-mono text-xs font-semibold text-accent"
            >
              {a.rank}
            </span>
            <div>
              <p className="text-[15px] leading-snug font-semibold">{a.title}</p>
              <p className="mt-1 text-[13px] leading-snug text-muted">{a.detail}</p>
              <p className="micro mt-2 text-[10px] text-dim">{a.when}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
