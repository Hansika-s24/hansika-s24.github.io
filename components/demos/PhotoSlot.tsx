"use client";

import { usePhoto } from "@/lib/usePhoto";
import { profile } from "@/content/profile";

/**
 * The photo pane. Shows public/photo.jpg (or a photo picked in this tab).
 * Empty, it's a button that opens the file picker, drawn as a neutral
 * silhouette so the layout reads as finished.
 */
export function PhotoSlot({
  className,
  ink = "currentColor",
  filter,
}: {
  className?: string;
  ink?: string;
  filter?: string;
}) {
  const { src, pick } = usePhoto();
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={`Portrait of ${profile.name}`}
        className={className}
        style={{ objectFit: "cover", width: "100%", height: "100%", display: "block", filter }}
      />
    );
  }
  return (
    <button
      type="button"
      onClick={pick}
      className={className}
      aria-label="Add a photo"
      style={{ width: "100%", height: "100%", display: "block", border: 0, padding: 0, background: "transparent", cursor: "pointer", color: ink }}
    >
      <svg viewBox="0 0 100 120" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true">
        <circle cx="50" cy="44" r="19" fill={ink} opacity="0.28" />
        <path d="M12 120c2-24 18-38 38-38s36 14 38 38z" fill={ink} opacity="0.28" />
        <text x="50" y="112" textAnchor="middle" fontSize="7" fill={ink} opacity="0.75" style={{ fontFamily: "system-ui" }}>
          + add photo
        </text>
      </svg>
    </button>
  );
}
