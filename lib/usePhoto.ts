"use client";

import { useCallback, useEffect, useState } from "react";

// The real photo goes in public/photo.jpg. Until then, a visitor-picked
// photo is kept only in this browser tab (sessionStorage), downscaled,
// so the same photo shows across all four demos. Nothing is uploaded.
const KEY = "demo-photo";
const EVENT = "demo-photo-change";

export function usePhoto() {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const load = () => {
      let stored: string | null = null;
      try {
        stored = sessionStorage.getItem(KEY);
      } catch {}
      if (stored) return setSrc(stored);
      const img = new Image();
      img.onload = () => setSrc("/photo.jpg");
      img.onerror = () => setSrc(null);
      img.src = "/photo.jpg";
    };
    load();
    addEventListener(EVENT, load);
    return () => removeEventListener(EVENT, load);
  }, []);

  const pick = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const s = Math.min(1, 900 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * s);
        c.height = Math.round(img.height * s);
        c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
        const data = c.toDataURL("image/jpeg", 0.86);
        URL.revokeObjectURL(url);
        try {
          sessionStorage.setItem(KEY, data);
        } catch {}
        setSrc(data);
        dispatchEvent(new Event(EVENT));
      };
      img.src = url;
    };
    input.click();
  }, []);

  return { src, pick };
}
