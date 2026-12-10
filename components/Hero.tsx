import { profile } from "@/content/profile";
import { ArrowRight, Download } from "./Icons";
import { Terminal } from "./Terminal";

const highlights = ["Best Overall · HackJam '26", "M.S. Cybersecurity · USF", "CRC Press co-author", "ISC2 CC"];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-name" className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/4 -z-10 size-[36rem] rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-accent uppercase">
            <i className="live-dot size-2 rounded-full bg-accent" aria-hidden="true" />
            {profile.status}
          </p>

          <p className="micro mt-8 text-muted">
            {profile.role} <span aria-hidden="true" className="text-dim">//</span> {profile.location}
          </p>
          <h1
            id="hero-name"
            className="mt-3 text-[clamp(2.6rem,7vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.035em]"
          >
            Sravya Hansika
            <br />
            Samayamantri<span className="text-accent">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
            I build <strong>full-stack products</strong> and design <strong>security</strong> in from the start.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-mono text-[13px] font-semibold tracking-wide text-bg uppercase transition hover:brightness-110"
            >
              View work <ArrowRight />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-line-2 px-5 py-3 font-mono text-[13px] font-semibold tracking-wide uppercase transition hover:border-accent hover:text-accent"
            >
              <Download /> Download résumé
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Highlights">
            {highlights.map((h) => (
              <li key={h} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:pl-4">
          <Terminal />
        </div>
      </div>
    </section>
  );
}
