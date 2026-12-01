import type { CSSProperties } from "react";
import { seeded } from "@/engine/lib/random";

const STARS = (() => {
  const rand = seeded(29);
  return Array.from({ length: 70 }, () => ({
    left: `${(rand() * 100).toFixed(2)}%`,
    top: `${(rand() * 70).toFixed(2)}%`,
    size: `${(0.8 + rand() * 1.8).toFixed(2)}px`,
    opacity: (0.25 + rand() * 0.6).toFixed(2),
  }));
})();

/** Pale marble sky behind the moon; the stars are hidden on the white theme. */
export function NightSky({ className }: { className?: string }) {
  return (
    <div className={`night-sky ${className ?? ""}`} aria-hidden>
      {STARS.map((s, i) => (
        <span key={i} className="star" style={{ left: s.left, top: s.top, width: s.size, height: s.size, opacity: s.opacity }} />
      ))}
    </div>
  );
}

/**
 * A real photograph of the full moon. The `--sx` custom property moves the shadow:
 * 34% is a waxing crescent, -50% is full. GSAP animates it in the signature scene.
 */
export function Moon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`moon ${className ?? ""}`} style={style} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/photos/moon.webp" alt="" className="h-full w-full" decoding="async" />
    </div>
  );
}
