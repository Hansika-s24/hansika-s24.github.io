import { Instrument_Sans, Sofia_Sans_Condensed, Space_Mono } from "next/font/google";
import { DemoBar } from "@/components/demos/DemoBar";
import { caseStudies } from "@/content/projects";
import { experience } from "@/content/experience";
import { awards } from "@/content/recognition";
import { profile } from "@/content/profile";
import { CipherPortrait, Decrypt } from "./CipherParts";
import s from "./cipher.module.css";

const sofia = Sofia_Sans_Condensed({ subsets: ["latin"], weight: "800", variable: "--sofia" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--instrument" });
const spacemono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--spacemono" });

export const metadata = { title: "Demo 4 · Cipher", robots: { index: false } };

// Five-letter cipher groups for the strip along the top (decorative).
const groups = Array.from({ length: 4 }, (_, r) =>
  Array.from({ length: 40 }, (_, i) => {
    let x = (r * 977 + i * 131) % 2147483647;
    return Array.from({ length: 5 }, () => {
      x = (x * 16807) % 2147483647;
      return String.fromCharCode(65 + (x % 26));
    }).join("");
  }).join("  "),
);

export default function Cipher() {
  return (
    <div className={`${s.page} ${sofia.variable} ${instrument.variable} ${spacemono.variable}`}>
      <main>
        <section className={s.hero} aria-labelledby="c-name">
          <div className={s.pad} aria-hidden="true">
            {groups.map((g, i) => <div key={i}>{g}</div>)}
          </div>
          <p className={s.status}>OPEN TO FULL-STACK / SECURITY ROLES · 2027</p>
          <h1 id="c-name" className={s.name}>
            <Decrypt text="Sravya Hansika" />
            <Decrypt text="Samayamantri." delay={250} />
          </h1>
          <p className={s.role}>Full-stack &amp; security engineer · Tampa, FL</p>
          <CipherPortrait />
          <p className={s.tagline}>
            I build <b>full-stack products</b> and design <b>security</b> in from the start.
          </p>
          <div className={s.ctas}>
            <a href="#work" className={`${s.btn} ${s.btnMain}`}>View work →</a>
            <a href={profile.resume} download className={s.btn}>Download résumé ↓</a>
          </div>
        </section>

        <section id="work" className={s.red} aria-labelledby="w-h">
          <div className={s.wrap}>
            <h2 id="w-h" className={s.h2}>Plaintext</h2>
            <div className={s.index}>
              {caseStudies.map((p, i) => (
                <a key={p.slug} className={s.row} href={p.links[0].href} target="_blank" rel="noopener noreferrer">
                  <span className={s.key}>K-{i + 1}</span>
                  <span className={s.rowName}>{p.name}</span>
                  <span className={s.rowTag}>
                    {p.tagline}
                    <small>{p.award ? `${p.award} · ` : ""}{p.stats.map((st) => st.value).join(" · ")}</small>
                  </span>
                  <span className={s.arrow} aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className={s.plainBand} aria-labelledby="l-h">
          <h2 id="l-h" className={s.h2}>Key history</h2>
          <ol className={s.ledger}>
            {experience.map((j) => (
              <li key={j.title}><time>{j.when}</time><div><b>{j.title}</b><span>{j.org}</span></div></li>
            ))}
            {awards.slice(0, 4).map((a) => (
              <li key={a.title}><time>{a.when}</time><div><b>{a.title}</b><span>{a.detail}</span></div></li>
            ))}
          </ol>
        </section>

        <section className={s.contact} aria-labelledby="k-h">
          <h2 id="k-h" className={s.h2}>Exchange keys</h2>
          <div className={s.ctas}>
            <a href={`mailto:${profile.email}`} className={`${s.btn} ${s.btnMain}`}>{profile.email}</a>
            <a href={profile.github} className={s.btn}>GitHub ↗</a>
            <a href={profile.linkedin} className={s.btn}>LinkedIn ↗</a>
          </div>
        </section>
      </main>
      <DemoBar current="cipher" />
    </div>
  );
}
