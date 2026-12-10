import { contactRoles, profile } from "@/content/profile";
import { Download, GitHub, LinkedIn, Mail } from "./Icons";
import { Reveal } from "./Reveal";

const btn = "inline-flex items-center gap-2 rounded-xl px-5 py-3.5 font-semibold transition";

export function Contact() {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <ul className="flex flex-wrap justify-center gap-2" aria-label="Roles I'm looking for">
        {contactRoles.map((r) => (
          <li key={r} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-green ring-1 ring-rule">
            {r}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a href={`mailto:${profile.email}`} className={`${btn} bg-green text-lime hover:bg-green-2`}>
          <Mail /> Email me
        </a>
        <a href={profile.resume} download className={`${btn} bg-coral text-ink hover:brightness-105`}>
          <Download /> Résumé
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`${btn} border-[1.5px] border-green/40 text-green hover:border-green`}>
          <GitHub /> GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`${btn} border-[1.5px] border-green/40 text-green hover:border-green`}>
          <LinkedIn /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      <p className="mt-8 font-mono text-sm text-slate">
        {profile.email} · {profile.location}
      </p>
    </Reveal>
  );
}
