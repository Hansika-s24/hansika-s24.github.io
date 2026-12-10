import { contactRoles, profile } from "@/content/profile";
import { Download, GitHub, LinkedIn, Mail } from "./Icons";
import { Reveal } from "./Reveal";

const btn =
  "inline-flex items-center gap-2 rounded-lg px-5 py-3 font-mono text-[13px] font-semibold tracking-wide uppercase transition";

export function Contact() {
  return (
    <Reveal className="rounded-3xl border border-line bg-surface p-8 text-center sm:p-14">
      <p className="micro text-dim">Roles I'm looking for</p>
      <ul className="mx-auto mt-4 flex max-w-2xl flex-wrap justify-center gap-2">
        {contactRoles.map((r) => (
          <li key={r} className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs text-accent">
            {r}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a href={`mailto:${profile.email}`} className={`${btn} bg-accent text-bg hover:brightness-110`}>
          <Mail /> Email me
        </a>
        <a href={profile.resume} download className={`${btn} border border-line-2 hover:border-accent hover:text-accent`}>
          <Download /> Résumé
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} border border-line-2 hover:border-accent hover:text-accent`}
        >
          <GitHub /> GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} border border-line-2 hover:border-accent hover:text-accent`}
        >
          <LinkedIn /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      <p className="mt-8 font-mono text-sm text-muted">
        {profile.email} <span aria-hidden="true" className="text-dim">·</span> {profile.location}
      </p>
    </Reveal>
  );
}
