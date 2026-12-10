import { experience } from "@/content/experience";
import { Reveal } from "./Reveal";
import { Rich } from "./Rich";

export function Experience() {
  return (
    <ol className="relative ml-2 border-l border-line-2 sm:ml-3">
      {experience.map((job, i) => (
        <Reveal as="li" key={job.title + job.org} delay={i * 0.04} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
          <span
            aria-hidden="true"
            className={`absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 ${
              job.current ? "live-dot border-accent bg-accent" : "border-line-2 bg-bg"
            }`}
          />
          <div className="grid gap-4 md:grid-cols-[190px_1fr] md:gap-10">
            <div>
              <p className="micro text-accent">{job.when}</p>
              <p className="mt-1.5 text-sm text-dim">{job.where}</p>
              <p className="micro mt-3 inline-block rounded-full border border-line-2 px-2.5 py-0.5 text-[10px] text-muted">
                {job.current ? "Now · " : ""}
                {job.kind}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                {job.title} <span className="font-normal text-muted">· {job.org}</span>
              </h3>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((pt) => (
                  <li key={pt} className="relative pl-5 text-[15px] leading-relaxed text-muted">
                    <span aria-hidden="true" className="absolute top-0 left-0 text-accent">▸</span>
                    <Rich text={pt} />
                  </li>
                ))}
              </ul>
              {job.tags && (
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills used">
                  {job.tags.map((t) => (
                    <li key={t} className="rounded bg-surface px-2 py-0.5 font-mono text-[11px] text-dim">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
