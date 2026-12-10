import { Reveal } from "./Reveal";

type Props = {
  id: string;
  index: string;
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/** A page section with the "01 // LABEL" eyebrow and a sentence-case headline. */
export function Section({ id, index, label, title, lede, children, className = "" }: Props) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="micro mb-4 flex items-center gap-3 text-accent">
            <span>
              {index} <span aria-hidden="true">//</span> {label}
            </span>
            <span aria-hidden="true" className="h-px w-12 bg-accent/50" />
          </p>
          <h2 id={headingId} className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {title}
          </h2>
          {lede && <p className="mt-5 max-w-2xl text-lg text-muted">{lede}</p>}
        </Reveal>
        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
