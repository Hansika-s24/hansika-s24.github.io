import { About } from "@/components/About";
import { Arsenal } from "@/components/Arsenal";
import { BootLoader } from "@/components/BootLoader";
import { CommandPalette } from "@/components/CommandPalette";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Heatmap } from "@/components/Heatmap";
import { Hero } from "@/components/Hero";
import { MotionProvider } from "@/components/MotionProvider";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Recognition } from "@/components/Recognition";
import { Section } from "@/components/Section";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <MotionProvider>
      <BootLoader />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />

        <Section
          id="projects"
          index="01"
          label="Projects"
          title={
            <>
              Things I've built and <span className="text-accent">shipped.</span>
            </>
          }
          lede="Full-stack products and security tooling with tests, CI and real data. Open a card for the full case study."
        >
          <Projects />
        </Section>

        <Section
          id="about"
          index="02"
          label="About"
          className="border-y border-line bg-surface/40"
          title={
            <>
              A developer who thinks <span className="text-accent">like an attacker.</span>
            </>
          }
        >
          <About />
        </Section>

        <Section id="experience" index="03" label="Experience" title="Where I've worked.">
          <Experience />
        </Section>

        <Section
          id="recognition"
          index="04"
          label="Recognition"
          className="border-y border-line bg-surface/40"
          title={
            <>
              Published. Placed. <span className="text-accent">Certified.</span>
            </>
          }
        >
          <Recognition />
        </Section>

        <Section id="arsenal" index="05" label="Arsenal" title="Tools I reach for.">
          <Arsenal />
        </Section>

        <Section id="activity" index="06" label="Activity" title="Shipping in public." className="pt-0 sm:pt-0">
          <Heatmap />
        </Section>

        <Section
          id="contact"
          index="07"
          label="Contact"
          title={
            <>
              Let's build something <span className="text-accent">secure.</span>
            </>
          }
          lede="Graduating May 2027. Open to full-stack, frontend and security engineering roles."
        >
          <Contact />
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-8 font-mono text-xs text-dim sm:px-8">
          <span>© 2026 {profile.name}</span>
          <span>
            Next.js · no trackers · press <kbd className="rounded border border-line-2 px-1.5 text-muted">⌘K</kbd>
          </span>
        </div>
      </footer>
      <CommandPalette />
    </MotionProvider>
  );
}
