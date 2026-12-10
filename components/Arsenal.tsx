import { arsenal } from "@/content/skills";
import { Reveal } from "./Reveal";

export function Arsenal() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {arsenal.map((g, i) => (
        <Reveal key={g.group} delay={(i % 2) * 0.08} className="rounded-xl border border-line bg-surface p-6">
          <h3 className="micro mb-5 flex items-center gap-3 text-text">
            <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> {g.group}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {g.items.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line-2 bg-bg px-3 py-1 font-mono text-[12.5px] text-muted transition-colors hover:border-accent hover:text-text"
              >
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
