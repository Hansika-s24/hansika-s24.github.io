import { Reveal } from "./Reveal";

export type Tone = "green" | "lime" | "white";

const TONES: Record<Tone, { band: string; zone: string; lede: string }> = {
  green: { band: "bg-green text-lime", zone: "border-lime/30 text-lime", lede: "text-mint" },
  lime: { band: "bg-lime text-ink", zone: "border-green/30 text-green", lede: "text-slate" },
  white: { band: "bg-white text-ink", zone: "border-green/30 text-green", lede: "text-slate" },
};

type Props = {
  id: string;
  zone: string;
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  tone: Tone;
  children: React.ReactNode;
};

/** A full-width colour band with a centred "Zone 01 · Label" reader chip and headline. */
export function Section({ id, zone, label, title, lede, tone, children }: Props) {
  const t = TONES[tone];
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`${t.band} px-4 py-24 sm:py-28`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className={`readout inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${t.zone}`}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-coral" />
            Zone {zone} · {label}
          </p>
          <h2 id={headingId} className="mt-5 font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.03em] text-balance sm:text-[3.4rem]">
            {title}
          </h2>
          {lede && <p className={`mx-auto mt-4 max-w-2xl text-lg ${t.lede}`}>{lede}</p>}
        </Reveal>
        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
