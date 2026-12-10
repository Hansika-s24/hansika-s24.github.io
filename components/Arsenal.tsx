import { arsenal } from "@/content/skills";
import { Reveal } from "./Reveal";

/** Skills as the permission groups on the badge. */
export function Arsenal() {
  return (
    <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
      {arsenal.map((g, i) => (
        <Reveal key={g.group} delay={(i % 2) * 0.08} className="rounded-2xl bg-lime p-6 text-left">
          <h3 className="flex items-center justify-between gap-3">
            <span className="font-display text-xl font-extrabold tracking-tight">{g.group}</span>
            <span className="readout text-[10px] text-green">{g.items.length} permissions</span>
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {g.items.map((t) => (
              <li key={t} className="rounded-full bg-white px-3 py-1 text-[13.5px] text-ink ring-1 ring-rule">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
