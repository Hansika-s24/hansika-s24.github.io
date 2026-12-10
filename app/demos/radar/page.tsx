import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { DemoBar } from "@/components/demos/DemoBar";
import { caseStudies } from "@/content/projects";
import { experience } from "@/content/experience";
import { awards } from "@/content/recognition";
import { profile } from "@/content/profile";
import { RadarScope } from "./RadarScope";
import s from "./radar.module.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--grotesk" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--mono" });

export const metadata = { title: "Demo 3 · Radar", robots: { index: false } };

export default function Radar() {
  return (
    <div className={`${s.page} ${grotesk.variable} ${mono.variable}`}>
      <main>
        <section className={s.hero} aria-labelledby="r-name">
          <p className={s.status}><i aria-hidden="true" /> Open to full-stack / security roles · 2027</p>
          <h1 id="r-name" className={s.name}>Sravya Hansika Samayamantri.</h1>
          <p className={s.tagline}>
            I build <b>full-stack products</b> and design <b>security</b> in from the start.
          </p>
          <RadarScope />
          <p className={s.readout}>
            <span>Station <b>Tampa, FL</b></span>
            <span>Program <b>M.S. Cybersecurity · USF</b></span>
            <span>Available <b>May 2027</b></span>
          </p>
          <div className={s.ctas}>
            <a href="#contacts" className={`${s.btn} ${s.btnMain}`}>View work →</a>
            <a href={profile.resume} download className={s.btn}>Download résumé ↓</a>
          </div>
        </section>

        <section id="contacts" className={s.section} aria-labelledby="t-h">
          <h2 id="t-h" className={s.h2}>Tracked contacts</h2>
          <p className={s.sub}>Three systems I&apos;ve built and shipped</p>
          <div className={s.tracks}>
            {caseStudies.map((p, i) => (
              <article key={p.slug} className={s.track}>
                <div className={s.trackHead}><span>TRK-0{i + 1}</span><span>{p.kicker}</span></div>
                <h3 className={s.trackName}>{p.name}</h3>
                <p className={s.trackTag}>{p.tagline}</p>
                {p.award && <p className={s.award}>{p.award}</p>}
                <dl className={s.trackStats}>
                  {p.stats.map((st) => (
                    <div key={st.label}><dt>{st.label}</dt><dd>{st.value}</dd></div>
                  ))}
                </dl>
                <a className={s.trackLink} href={p.links[0].href} target="_blank" rel="noopener noreferrer">
                  {p.links[0].label} ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="log" className={s.section} aria-labelledby="l-h">
          <h2 id="l-h" className={s.h2}>Signal log</h2>
          <ol className={s.log}>
            {experience.map((j) => (
              <li key={j.title}><time>{j.when}</time><div><b>{j.title}</b><span>{j.org}</span></div></li>
            ))}
            {awards.slice(0, 4).map((a) => (
              <li key={a.title}><time>{a.when}</time><div><b>{a.title}</b><span>{a.detail}</span></div></li>
            ))}
          </ol>
        </section>

        <section className={s.section} aria-labelledby="c-h" style={{ paddingBottom: 130 }}>
          <h2 id="c-h" className={s.h2}>Open a channel</h2>
          <div className={s.ctas}>
            <a href={`mailto:${profile.email}`} className={`${s.btn} ${s.btnMain}`}>{profile.email}</a>
            <a href={profile.github} className={s.btn}>GitHub ↗</a>
            <a href={profile.linkedin} className={s.btn}>LinkedIn ↗</a>
          </div>
        </section>
      </main>
      <DemoBar current="radar" />
    </div>
  );
}
