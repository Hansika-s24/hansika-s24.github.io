import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { DemoBar } from "@/components/demos/DemoBar";
import { PhotoSlot } from "@/components/demos/PhotoSlot";
import { caseStudies } from "@/content/projects";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import s from "./badge.module.css";

const tight = Inter_Tight({ subsets: ["latin"], weight: "800", variable: "--tight" });
const inter = Inter({ subsets: ["latin"], variable: "--inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--mono" });

export const metadata = { title: "Demo 2 · Badge", robots: { index: false } };

/** Deterministic barcode bars from the name, so it's the same every render. */
function Barcode({ text }: { text: string }) {
  let x = 0;
  const bars: { x: number; w: number }[] = [];
  for (const ch of text.toUpperCase()) {
    const c = ch.charCodeAt(0);
    for (let b = 0; b < 3; b++) {
      const w = 1 + ((c >> b) & 1) + ((c >> (b + 3)) & 1);
      bars.push({ x, w });
      x += w + 1 + ((c >> (b + 1)) & 1);
    }
  }
  return (
    <svg className={s.barcode} viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" aria-hidden="true">
      {bars.map((b, i) => <rect key={i} x={b.x} width={b.w} height="40" fill="#0c1a16" />)}
    </svg>
  );
}

export default function Badge() {
  return (
    <div className={`${s.page} ${tight.variable} ${inter.variable} ${mono.variable}`}>
      <main>
        <section className={s.hero} aria-labelledby="b-name">
          <div className={s.strap} aria-hidden="true">
            <div className={s.strapText}>SECURE · SECURE · SECURE</div>
          </div>
          <div className={s.clip} aria-hidden="true" />
          <div className={s.swing}>
            <div className={s.card}>
              <div className={s.slot} aria-hidden="true" />
              <div className={s.cardTop}>
                <i>HSS · ENGINEERING</i>
                <span className={s.level}>M.S. · USF</span>
              </div>
              <div className={s.photo}>
                <PhotoSlot />
                <span className={s.holo} aria-hidden="true" />
              </div>
              <p className={s.cardName}>Sravya Hansika</p>
              <p className={s.cardRole}>Full-stack &amp; security engineer</p>
              <div className={s.cardRow}>
                <dl>
                  <dt>ACCESS</dt><dd>Full-stack · Security</dd>
                  <dt>AVAILABLE</dt><dd>May 2027</dd>
                </dl>
                <Barcode text="SAMAYAMANTRI" />
              </div>
            </div>
          </div>

          <h1 id="b-name" className={s.name}>Sravya Hansika<br />Samayamantri.</h1>
          <p className={s.tagline}>
            I build <b>full-stack products</b> and design <b>security</b> in from the start.
          </p>
          <p className={s.status}><i aria-hidden="true" /> Open to full-stack / security roles · 2027</p>
          <div className={s.ctas}>
            <a href="#doors" className={`${s.btn} ${s.btnMain}`}>View work →</a>
            <a href={profile.resume} download className={s.btn}>Download résumé ↓</a>
          </div>
        </section>

        <section id="doors" className={s.band} aria-labelledby="d-h">
          <div className={s.wrap}>
            <h2 id="d-h" className={s.h2}>Doors this badge opens</h2>
            <p className={s.lede}>Three systems I&apos;ve built, from product to pipeline.</p>
            <div className={s.doors}>
              {caseStudies.map((p) => (
                <article key={p.slug} className={s.door}>
                  <div className={s.reader}>
                    <span><i aria-hidden="true" /> ACCESS GRANTED</span>
                    <span>{p.kicker.toUpperCase()}</span>
                  </div>
                  <h3 className={s.doorName}>{p.name}</h3>
                  <p className={s.doorTag}>{p.tagline}</p>
                  {p.award && <p className={s.award}>{p.award}</p>}
                  <dl className={s.doorStats}>
                    {p.stats.map((st) => (
                      <div key={st.label}><dt>{st.label}</dt><dd>{st.value}</dd></div>
                    ))}
                  </dl>
                  <a className={s.doorLink} href={p.links[0].href} target="_blank" rel="noopener noreferrer">
                    {p.links[0].label} ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.dark} aria-labelledby="l-h">
          <h2 id="l-h" className={s.h2}>Access log</h2>
          <ol className={s.log}>
            {experience.map((j) => (
              <li key={j.title}>
                <time>{j.when}</time>
                <div><b>{j.title}</b><em>{j.org}</em></div>
                <span className={s.granted}>{j.current ? "ACTIVE" : "GRANTED"}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.contact} aria-labelledby="c-h">
          <h2 id="c-h" className={s.h2}>Request access</h2>
          <div className={s.ctas}>
            <a href={`mailto:${profile.email}`} className={`${s.btn} ${s.btnMain}`}>Email me</a>
            <a href={profile.github} className={s.btn}>GitHub ↗</a>
            <a href={profile.linkedin} className={s.btn}>LinkedIn ↗</a>
          </div>
        </section>
      </main>
      <DemoBar current="badge" />
    </div>
  );
}
