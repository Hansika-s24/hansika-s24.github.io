"use client";

import { useEffect, useRef, useState } from "react";
import { PhotoSlot } from "@/components/demos/PhotoSlot";
import s from "./radar.module.css";

// Real items only, placed by bearing (deg) and range (0–1 of radius).
export const CONTACTS = [
  { label: "Fludd", sub: "Best Overall · HackJam '26", bearing: 38, range: 0.78, href: "#contacts" },
  { label: "CloudSentinel", sub: "14 AWS checks · 58 tests", bearing: 128, range: 0.66, href: "#contacts" },
  { label: "SentinelXDR", sub: "9 services · ~100 tests", bearing: 218, range: 0.8, href: "#contacts" },
  { label: "CRC Press", sub: "Co-author", bearing: 300, range: 0.62, href: "#log" },
  { label: "ISACA Cup", sub: "2nd place", bearing: 88, range: 0.9, href: "#log" },
  { label: "ISRO", sub: "92% IDS accuracy", bearing: 262, range: 0.9, href: "#log" },
];

const PERIOD = 6000; // ms per sweep

/** Phosphor radar: rings and sweep on canvas, contacts as real HTML links that light up as the beam passes. */
export function RadarScope() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    const draw = (t: number) => {
      const size = c.clientWidth;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      if (c.width !== size * dpr) {
        c.width = c.height = size * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = size / 2;
      const a = reduce ? Math.PI * 0.3 : ((t % PERIOD) / PERIOD) * Math.PI * 2;
      ctx.clearRect(0, 0, size, size);

      // rings + cross hairs
      ctx.strokeStyle = "rgb(61 220 132 / .22)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(r, r, (r - 2) * (i / 4), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(r, 2); ctx.lineTo(r, size - 2); ctx.moveTo(2, r); ctx.lineTo(size - 2, r);
      ctx.stroke();
      // bearing ticks
      for (let d = 0; d < 360; d += 10) {
        const rad = (d * Math.PI) / 180;
        const inner = r - (d % 30 === 0 ? 12 : 6);
        ctx.beginPath();
        ctx.moveTo(r + Math.sin(rad) * inner, r - Math.cos(rad) * inner);
        ctx.lineTo(r + Math.sin(rad) * (r - 2), r - Math.cos(rad) * (r - 2));
        ctx.stroke();
      }
      // sweep wedge with trailing fade
      const g = ctx.createConicGradient(a - Math.PI / 2 - 1.1, r, r);
      g.addColorStop(0, "rgb(61 220 132 / 0)");
      g.addColorStop(1.1 / (Math.PI * 2), "rgb(61 220 132 / .35)");
      g.addColorStop(1.1 / (Math.PI * 2) + 0.001, "rgb(61 220 132 / 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(r, r, r - 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgb(61 220 132 / .9)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(r, r);
      ctx.lineTo(r + Math.sin(a) * (r - 2), r - Math.cos(a) * (r - 2));
      ctx.stroke();

      if (t - last > 60) {
        setAngle((a * 180) / Math.PI);
        last = t;
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={s.scope}>
      <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
      <div className={s.face}>
        <PhotoSlot ink="#3ddc84" filter="grayscale(1) contrast(1.1)" />
        <span className={s.tint} aria-hidden="true" />
      </div>
      <ul className={s.contacts} aria-label="Highlights on the scope">
        {CONTACTS.map((k) => {
          // glow fades over the 120° after the beam passes
          const since = (angle - k.bearing + 360) % 360;
          const glow = Math.max(0.25, 1 - since / 120);
          const rad = (k.bearing * Math.PI) / 180;
          const x = 50 + Math.sin(rad) * k.range * 50;
          const y = 50 - Math.cos(rad) * k.range * 50;
          return (
            <li key={k.label} style={{ left: `${x}%`, top: `${y}%`, ["--glow" as string]: glow }}>
              <a href={k.href} className={s.blip}>
                <i aria-hidden="true" />
                <span className={x > 50 ? s.labelR : s.labelL}>
                  <b>{k.label}</b>
                  <small>{k.sub}</small>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
