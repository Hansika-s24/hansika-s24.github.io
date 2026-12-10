import { profile } from "@/content/profile";
import { Badge } from "./Badge";
import { ArrowRight, Download } from "./Icons";

const highlights = ["Best Overall · HackJam '26", "M.S. Cybersecurity · USF", "CRC Press co-author", "ISC2 CC"];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-name"
      className="relative isolate overflow-hidden bg-green px-4 pt-0 pb-24 text-center sm:pb-28"
    >
      {/* faint security-paper guilloche behind the badge */}
      <svg aria-hidden="true" className="absolute top-0 left-1/2 -z-10 h-[760px] w-[1400px] -translate-x-1/2 opacity-[0.07]" viewBox="0 0 1400 760">
        {Array.from({ length: 18 }, (_, i) => (
          <ellipse key={i} cx="700" cy="330" rx={120 + i * 34} ry={70 + i * 20} fill="none" stroke="#e6f5c8" strokeWidth="1" transform={`rotate(${i * 4 - 36} 700 330)`} />
        ))}
      </svg>

      <Badge />

      <h1
        id="hero-name"
        className="mx-auto mt-9 max-w-4xl font-display text-[clamp(2.5rem,7vw,5.2rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-white"
      >
        Sravya Hansika
        <br />
        Samayamantri<span className="text-coral">.</span>
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-mint sm:text-xl">
        I build <strong className="font-semibold text-white">full-stack products</strong> and design{" "}
        <strong className="font-semibold text-white">security</strong> in from the start.
      </p>

      <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-lime/30 bg-lime/10 px-4 py-2 font-mono text-[12.5px] font-semibold">
        <i aria-hidden="true" className="live-dot size-2 rounded-full bg-signal" />
        {profile.status}
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-lime px-6 py-3.5 font-semibold text-green transition hover:bg-white">
          View work <ArrowRight />
        </a>
        <a
          href={profile.resume}
          download
          className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-lime/40 px-6 py-3.5 font-semibold transition hover:border-lime"
        >
          <Download /> Download résumé
        </a>
      </div>

      <ul className="mt-10 flex flex-wrap justify-center gap-2" aria-label="Highlights">
        {highlights.map((h) => (
          <li key={h} className="rounded-full bg-green-3/70 px-3 py-1 font-mono text-xs text-mint">
            {h}
          </li>
        ))}
      </ul>
    </section>
  );
}
