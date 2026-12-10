import { IBM_Plex_Mono, IBM_Plex_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { DemoBar } from "@/components/demos/DemoBar";
import { PhotoSlot } from "@/components/demos/PhotoSlot";
import { caseStudies } from "@/content/projects";
import { experience } from "@/content/experience";
import { awards, publication } from "@/content/recognition";
import { profile } from "@/content/profile";
import s from "./dossier.module.css";

const sofia = Sofia_Sans_Extra_Condensed({ subsets: ["latin"], weight: "800", variable: "--sofia" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500", "600"], variable: "--plex-mono" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--plex-sans" });

export const metadata = { title: "Demo 1 · Dossier", robots: { index: false } };

export default function Dossier() {
  return (
    <div className={`${s.desk} ${sofia.variable} ${mono.variable} ${sans.variable}`}>
      <div className={s.folder}>
        <div className={s.tab} aria-hidden="true">PERSONNEL FILE · SHS-2027</div>
        <main className={s.sheet}>
          <div className={s.top}>
            <span>File: Samayamantri, S. H.</span>
            <span>Status: declassified for recruiters</span>
          </div>

          <div className={s.stamp}>
            Open to work
            <small>Full-stack / security · 2027</small>
          </div>

          <div className={s.photoWrap}>
            <span className={s.clip} aria-hidden="true" />
            <div className={s.photo}>
              <PhotoSlot filter="grayscale(1) contrast(1.05)" />
            </div>
          </div>

          <h1 className={s.name}>
            Sravya Hansika
            <br />
            Samayamantri
          </h1>
          <p className={s.role}>Full-stack &amp; security engineer · Tampa, FL</p>
          <p className={s.tagline}>
            I build <span className={s.redact}>full-stack products</span> and design{" "}
            <span className={s.redact}>security</span> in from the start.
          </p>

          <dl className={s.fields}>
            <div><dt>Education</dt><dd>M.S. Cybersecurity, USF</dd></div>
            <div><dt>Graduates</dt><dd>May 2027</dd></div>
            <div><dt>Certification</dt><dd>ISC2 CC · 2026</dd></div>
            <div><dt>Published</dt><dd>CRC Press</dd></div>
          </dl>

          <div className={s.ctas}>
            <a href="#exhibits" className={`${s.btn} ${s.btnInk}`}>View exhibits →</a>
            <a href={profile.resume} download className={s.btn}>Download résumé ↓</a>
          </div>

          <section id="exhibits" className={s.section} aria-labelledby="ex-h">
            <h2 id="ex-h" className={s.h2}>Exhibits</h2>
            <p className={s.sub}>Three systems, entered into evidence</p>
            <div className={s.exhibits}>
              {caseStudies.map((p, i) => (
                <article key={p.slug} className={s.exhibit}>
                  <span className={s.tape} aria-hidden="true" />
                  <p className={s.exLabel}>Exhibit {String.fromCharCode(65 + i)}</p>
                  <h3 className={s.exName}>{p.name}</h3>
                  <p className={s.exTag}>{p.tagline}</p>
                  {p.award && <p className={s.award}>{p.award}</p>}
                  <dl className={s.exStats}>
                    {p.stats.map((st) => (
                      <div key={st.label}><dt>{st.label}</dt><dd>{st.value}</dd></div>
                    ))}
                  </dl>
                  <a className={s.exLink} href={p.links[0].href} target="_blank" rel="noopener noreferrer">
                    {p.links[0].label} ↗
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className={s.section} aria-labelledby="rec-h">
            <h2 id="rec-h" className={s.h2}>Service record</h2>
            <ol className={s.record}>
              {experience.map((j) => (
                <li key={j.title}>
                  <time>{j.when}</time>
                  <div>
                    <b>{j.title}</b>
                    <span>{j.org}</span>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className={s.section} aria-labelledby="com-h">
            <h2 id="com-h" className={s.h2}>Commendations</h2>
            <ul className={s.commend}>
              <li><b>CRC Press</b><span>Co-author, “{publication.title}”</span></li>
              {awards.slice(0, 5).map((a) => (
                <li key={a.title}><b>{a.rank === "Best" ? "Best Overall" : a.rank}</b><span>{a.title}</span></li>
              ))}
            </ul>
          </section>

          <section className={s.sign} aria-labelledby="c-h">
            <h2 id="c-h" className={s.h2}>Request an interview</h2>
            <div className={s.ctas}>
              <a href={`mailto:${profile.email}`} className={`${s.btn} ${s.btnInk}`}>{profile.email}</a>
              <a href={profile.github} className={s.btn}>GitHub ↗</a>
              <a href={profile.linkedin} className={s.btn}>LinkedIn ↗</a>
            </div>
            <div className={s.foot}>
              <span>Page 1 of 1</span>
              <span>© 2026 {profile.name}</span>
            </div>
          </section>
        </main>
      </div>
      <DemoBar current="dossier" />
    </div>
  );
}
