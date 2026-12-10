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
import { TerminalDock } from "@/components/TerminalDock";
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
          zone="01"
          label="Projects"
          tone="lime"
          title="Doors this badge opens"
          lede="Full-stack products and security tooling with tests, CI and real data. Open one for the full case study."
        >
          <Projects />
        </Section>

        <Section id="about" zone="02" label="About" tone="white" title="A developer who thinks like an attacker">
          <About />
        </Section>

        <Section
          id="experience"
          zone="03"
          label="Experience"
          tone="green"
          title="Access log"
          lede="Every place I've worked, newest swipe first."
        >
          <Experience />
        </Section>

        <Section id="recognition" zone="04" label="Recognition" tone="lime" title="Published, placed, certified">
          <Recognition />
        </Section>

        <Section id="arsenal" zone="05" label="Arsenal" tone="white" title="Permissions granted" lede="The stack I build with, by layer.">
          <Arsenal />
        </Section>

        <Section id="activity" zone="06" label="Activity" tone="green" title="Shipping in public">
          <Heatmap />
        </Section>

        <Section
          id="contact"
          zone="07"
          label="Contact"
          tone="lime"
          title="Request access"
          lede="Graduating May 2027. Open to full-stack, frontend and security engineering roles."
        >
          <Contact />
        </Section>
      </main>

      <footer className="bg-green px-4 py-8 text-mint">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <span>© 2026 {profile.name}</span>
          <span>
            Press <kbd className="rounded bg-green-3 px-1.5 text-lime">⌘K</kbd> to jump ·{" "}
            <kbd className="rounded bg-green-3 px-1.5 text-lime">`</kbd> for a terminal
          </span>
        </div>
      </footer>
      <CommandPalette />
      <TerminalDock />
    </MotionProvider>
  );
}
