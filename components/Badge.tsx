"use client";

import { useState } from "react";
import { profile } from "@/content/profile";

/** Deterministic barcode bars from a string. */
export function Barcode({ text, className = "h-10 w-32", color = "#0c1a16" }: { text: string; className?: string; color?: string }) {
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
    <svg className={className} viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" aria-hidden="true">
      {bars.map((b, i) => (
        <rect key={i} x={b.x} width={b.w} height="40" fill={color} />
      ))}
    </svg>
  );
}

/**
 * The hero picture: a staff badge on a lanyard with the photo on the front
 * and "if found, return to" contact details on the back. Click or press to flip.
 */
export function Badge() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center">
      <div aria-hidden="true" className="strap h-24 w-[34px] sm:h-[88px]" />
      <div aria-hidden="true" className="relative z-10 -mt-1 h-6 w-[52px] rounded-[6px_6px_10px_10px] bg-gradient-to-b from-[#c9ccd1] to-[#8e9399]">
        <span className="absolute -bottom-2.5 left-1/2 h-3.5 w-5 -translate-x-1/2 rounded-b-lg border-[3px] border-t-0 border-[#8e9399]" />
      </div>

      <div className="swing mt-1.5">
        <div className={`flip ${flipped ? "flipped" : ""}`}>
          <div className="flip-inner w-[min(244px,74vw)]">
            {/* front */}
            <div className="rounded-[18px] bg-white p-4 text-left text-ink shadow-[0_30px_50px_-24px_rgb(0_0_0/0.6)]" aria-hidden={flipped}>
              <div aria-hidden="true" className="mx-auto mb-3 h-2.5 w-16 rounded-full bg-green" />
              <div className="flex items-center justify-between font-mono text-[10.5px] font-bold tracking-[0.08em]">
                <span className="text-green">HSS · ENGINEERING</span>
                <span className="rounded-md bg-green px-2 py-1 text-lime">M.S. · USF</span>
              </div>
              <div className="relative mt-3 aspect-square overflow-hidden rounded-xl bg-[#dfe8e3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/photo.jpg"
                  alt={`Portrait of ${profile.name}`}
                  width={800}
                  height={800}
                  fetchPriority="high"
                  className="size-full object-cover"
                />
                <span aria-hidden="true" className="holo absolute right-2.5 bottom-2.5 size-10 rounded-full opacity-70 mix-blend-multiply" />
              </div>
              <p className="mt-3 font-display text-[23px] leading-none font-extrabold tracking-[-0.02em]">Sravya Hansika</p>
              <p className="mt-1 text-[13.5px] text-slate">Full-stack &amp; security engineer</p>
              <div className="mt-3.5 flex items-end justify-between gap-3">
                <dl className="font-mono text-[10px] leading-[1.5] font-semibold text-slate">
                  <dt>ACCESS</dt>
                  <dd className="text-[11.5px] text-ink">Full-stack · Security</dd>
                  <dt>AVAILABLE</dt>
                  <dd className="text-[11.5px] text-ink">May 2027</dd>
                </dl>
                <Barcode text="SAMAYAMANTRI" className="h-9 w-28" />
              </div>
            </div>

            {/* back */}
            <div className="flip-back flex flex-col rounded-[18px] bg-green-2 p-5 text-left text-lime ring-1 ring-lime/20" aria-hidden={!flipped}>
              <div aria-hidden="true" className="mx-auto mb-4 h-2.5 w-16 rounded-full bg-green-3" />
              <p className="readout text-signal">If found, return to</p>
              <p className="mt-2 font-display text-2xl leading-tight font-extrabold">{profile.name}</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <span className="readout block text-[10px] text-mint">Email</span>
                  <a tabIndex={flipped ? 0 : -1} href={`mailto:${profile.email}`} className="break-all underline-offset-4 hover:underline">{profile.email}</a>
                </li>
                <li>
                  <span className="readout block text-[10px] text-mint">GitHub</span>
                  <a tabIndex={flipped ? 0 : -1} href={profile.github} className="underline-offset-4 hover:underline">github.com/{profile.githubUser}</a>
                </li>
                <li>
                  <span className="readout block text-[10px] text-mint">LinkedIn</span>
                  <a tabIndex={flipped ? 0 : -1} href={profile.linkedin} className="underline-offset-4 hover:underline">linkedin.com/in/shansika</a>
                </li>
                <li>
                  <span className="readout block text-[10px] text-mint">Location</span>
                  {profile.location}
                </li>
              </ul>
              <div className="mt-auto flex items-center justify-between pt-6">
                <span className="readout text-[10px] text-mint">Property of HSS</span>
                <Barcode text="HANSIKA" className="h-7 w-20" color="#e6f5c8" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        className="readout mt-4 rounded-full border border-lime/25 px-3.5 py-2 text-mint transition-colors hover:border-lime hover:text-lime"
      >
        {flipped ? "↺ Front of badge" : "↻ Flip badge for contact"}
      </button>
    </div>
  );
}
