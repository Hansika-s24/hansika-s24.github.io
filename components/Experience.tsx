import { experience } from "@/content/experience";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

/** Experience as a badge access log: each entry is a swipe with its time, door and status. */
export function Experience() {
  return (
    <ol className="mx-auto max-w-4xl overflow-hidden rounded-2xl ring-1 ring-lime/15">
      {experience.map((job, i) => (
        <Reveal
          as="li"
          key={job.title + job.org}
          delay={i * 0.04}
          className="grid gap-x-8 gap-y-3 border-b border-lime/10 bg-green-2/40 p-6 last:border-b-0 sm:p-7 md:grid-cols-[180px_1fr]"
        >
          <div className="text-left">
            <p className="readout text-signal">{job.when}</p>
            <p className="mt-1 text-sm text-mint">{job.where}</p>
            <p
              className={`readout mt-3 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] ${
                job.current ? "bg-signal text-green-3" : "bg-green-3 text-mint"
              }`}
            >
              {job.current ? "Active" : "Granted"} · {job.kind}
            </p>
          </div>
          <div className="text-left">
            <h3 className="font-display text-xl font-extrabold tracking-tight text-white">
              {job.title} <span className="font-sans text-base font-normal text-mint">· {job.org}</span>
            </h3>
            <ul className="mt-3 space-y-2">
              {job.points.map((pt) => (
                <li key={pt} className="relative pl-5 text-[15px] leading-relaxed text-mint [&_strong]:font-semibold [&_strong]:text-lime">
                  <span aria-hidden="true" className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-coral" />
                  <Rich text={pt} />
                </li>
              ))}
            </ul>
            {job.tags && (
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills used">
                {job.tags.map((t) => (
                  <li key={t} className="rounded-md bg-green-3 px-2 py-0.5 font-mono text-[11px] text-mint">{t}</li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
