"use client";

import { useEffect, useRef, useState } from "react";
import { usePhoto } from "@/lib/usePhoto";
import { profile } from "@/content/profile";
import s from "./cipher.module.css";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&$@";

/** Text that resolves from random glyphs, left to right. Screen readers get the plain text. */
export function Decrypt({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now() + delay;
    const dur = 1300;
    const tick = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - start) / dur));
      const solved = Math.floor(p * text.length);
      setShown(
        text
          .split("")
          .map((ch, i) => (i < solved || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join(""),
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, delay]);

  return (
    <span className={className} aria-label={text} role="text">
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

const RAMP = " .:-=+*#%@";

/** Photo drawn as characters; the real photo shows on hover or focus. Empty, it's a pick-a-photo button. */
export function CipherPortrait() {
  const { src, pick } = usePhoto();
  const pre = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const cols = 46;
    const rows = 30;
    const off = document.createElement("canvas");
    off.width = cols;
    off.height = rows;
    const ctx = off.getContext("2d", { willReadFrequently: true })!;
    const render = () => {
      const d = ctx.getImageData(0, 0, cols, rows).data;
      let out = "";
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
          out += RAMP[Math.min(RAMP.length - 1, Math.floor((1 - lum) * RAMP.length))];
        }
        out += "\n";
      }
      if (pre.current) pre.current.textContent = out;
    };
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, cols, rows);
    if (src) {
      const img = new Image();
      img.onload = () => {
        // cover-crop into the character grid (characters are ~2x taller than wide)
        const target = cols / (rows * 2);
        const sw = Math.min(img.width, img.height * target);
        const sh = sw / target;
        ctx.drawImage(img, (img.width - sw) / 2, Math.max(0, (img.height - sh) / 3), sw, sh, 0, 0, cols, rows);
        render();
      };
      img.src = src;
    } else {
      // neutral bust so the empty state still reads as a portrait
      const g = ctx.createRadialGradient(cols / 2, rows * 0.38, 1, cols / 2, rows * 0.38, cols * 0.22);
      g.addColorStop(0, "#333");
      g.addColorStop(1, "#bbb");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cols / 2, rows * 0.4, cols * 0.15, rows * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#666";
      ctx.beginPath();
      ctx.ellipse(cols / 2, rows * 1.05, cols * 0.36, rows * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      render();
    }
  }, [src]);

  return (
    <figure className={s.portrait}>
      <pre ref={pre} className={s.ascii} aria-hidden="true" />
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`Portrait of ${profile.name}`} className={s.plain} tabIndex={0} />
      ) : (
        <button type="button" onClick={pick} className={s.addPhoto}>+ add photo</button>
      )}
      <figcaption className={s.caption}>{src ? "hover to decrypt" : "photo slot"}</figcaption>
    </figure>
  );
}
