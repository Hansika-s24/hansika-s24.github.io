"use client";

import Link from "next/link";
import { usePhoto } from "@/lib/usePhoto";
import { DEMOS } from "@/lib/demos";


/** Floating switcher shown on every demo: previous / next and "try your photo". */
export function DemoBar({ current }: { current: string }) {
  const { src, pick } = usePhoto();
  const i = DEMOS.findIndex((d) => d.slug === current);
  const prev = DEMOS[(i + DEMOS.length - 1) % DEMOS.length];
  const next = DEMOS[(i + 1) % DEMOS.length];
  return (
    <nav
      aria-label="Design demos"
      style={{
        position: "fixed", left: "50%", bottom: 16, transform: "translateX(-50%)", zIndex: 90,
        display: "flex", alignItems: "center", gap: 4, padding: 5, borderRadius: 999,
        background: "rgb(15 15 18 / 0.92)", color: "#ededef", border: "1px solid rgb(255 255 255 / 0.14)",
        font: "500 13px/1 var(--font-inter, system-ui), sans-serif", backdropFilter: "blur(10px)",
        boxShadow: "0 8px 24px rgb(0 0 0 / 0.3)", whiteSpace: "nowrap",
      }}
    >
      <Link href={`/demos/${prev.slug}/`} aria-label={`Previous demo: ${prev.name}`} style={pill}>←</Link>
      <Link href="/demos/" style={{ ...pill, padding: "9px 12px" }}>
        Demo {i + 1}/4 · <b>{DEMOS[i].name}</b>
      </Link>
      <Link href={`/demos/${next.slug}/`} aria-label={`Next demo: ${next.name}`} style={pill}>→</Link>
      <button type="button" onClick={pick} style={{ ...pill, background: "#3ddc84", color: "#0b0b0d", fontWeight: 600 }}>
        {src ? "Change photo" : "Try your photo"}
      </button>
    </nav>
  );
}

const pill: React.CSSProperties = {
  padding: "9px 11px", borderRadius: 999, color: "inherit", textDecoration: "none", border: 0,
  background: "transparent", cursor: "pointer", font: "inherit",
};
