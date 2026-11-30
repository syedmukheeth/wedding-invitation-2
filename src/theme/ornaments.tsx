import type { CSSProperties, ReactNode } from "react";
import type { EventIconName, InfoIconName } from "@/engine/types";

/** Cusped Mughal arch in a 0 to 100 box. Same outline as the --arch-mask in globals.css. */
export const ARCH_D =
  "M0 100 L0 38 C0 30 4 25 9 23 C9 18 13 14 18 14 C20 9 26 6 31 7 C34 3 40 1 44 2 C46 1 48 0.4 50 0 C52 0.4 54 1 56 2 C60 1 66 3 69 7 C74 6 80 9 82 14 C87 14 91 18 91 23 C96 25 100 30 100 38 L100 100 Z";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

type Svg = { className?: string; style?: CSSProperties };

/** 8-point girih star as polygon points around (cx, cy). */
function star(cx: number, cy: number, outer: number, inner: number, points = 8) {
  return range(points * 2)
    .map((i) => {
      const r = i % 2 ? inner : outer;
      const a = (Math.PI / points) * i - Math.PI / 2;
      return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
    })
    .join(" ");
}

export function ArchFrame({ className }: Svg) {
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden>
      <path d={ARCH_D} stroke="currentColor" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Divider({ className }: Svg) {
  return (
    <svg className={className} viewBox="0 0 240 24" fill="none" stroke="currentColor" aria-hidden>
      <path d="M2 12H96" strokeWidth="0.7" />
      <path d="M144 12H238" strokeWidth="0.7" />
      <polygon points={star(120, 12, 10, 4.6)} strokeWidth="0.9" />
      <circle cx="120" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="102" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="138" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Girih rosette: interlaced 8-point stars, the geometry of Mughal jaali screens. */
export function Mandala({ className }: Svg) {
  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden>
      <g strokeWidth="0.7">
        <circle cx="200" cy="200" r="196" />
        <polygon points={star(200, 200, 190, 132)} />
        <polygon points={star(200, 200, 150, 104)} transform="rotate(22.5 200 200)" />
        <polygon points={star(200, 200, 112, 78)} />
        <polygon points={star(200, 200, 74, 50)} transform="rotate(22.5 200 200)" />
        <circle cx="200" cy="200" r="36" />
        {range(16).map((i) => (
          <path key={i} transform={`rotate(${i * 22.5} 200 200)`} d="M200 10V64" strokeOpacity="0.5" />
        ))}
      </g>
    </svg>
  );
}

const EVENT_ICONS: Partial<Record<EventIconName, ReactNode>> = {
  mehendi: (
    <>
      <path d="M31 6l9 9-18 18-7 2.5 2.5-7Z" />
      <path d="M17.5 28.5l-6 9" />
      <path d="M9 13c2-4 7-4 8 0s-3 6-5 4" />
      <circle cx="33" cy="39" r="1.6" />
      <circle cx="40" cy="33" r="1.6" />
    </>
  ),
  nikah: (
    <>
      <path d="M12 8h22a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H12" />
      <path d="M12 8a4 4 0 0 0-4 4v2h8v-2a4 4 0 0 0-4-4ZM12 40a4 4 0 0 1-4-4v-2h8v2a4 4 0 0 1-4 4Z" />
      <path d="M20 18h12M20 23h12M20 28h8" />
      <path d="M40 6 30 30l-2 5 4-3.5L42 8Z" />
    </>
  ),
  walima: (
    <>
      <path d="M8 34h32" />
      <path d="M11 34c0-8 6-14 13-14s13 6 13 14" />
      <path d="M24 20v-3M21 17h6" />
      <path d="M6 38h36" />
    </>
  ),
};

const FALLBACK_ICON = <polygon points={star(24, 24, 16, 7.5)} />;

export function EventIcon({ name, className }: Svg & { name: EventIconName }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {EVENT_ICONS[name] ?? FALLBACK_ICON}
    </svg>
  );
}

const INFO_ICONS: Record<InfoIconName, ReactNode> = {
  plane: <path d="M10.2 21.5 13 14.2l6.6-1.3a1.7 1.7 0 0 0 0-3.4L13 8.3 10.2 1.5H8.4l1.2 6.8-4.9.9-2-2.2H1.5L2.8 12l-1.3 4.5h1.2l2-2.2 4.9.9-1.2 6.8z" />,
  hotel: (
    <>
      <path d="M4 21V5.5L12 3l8 2.5V21" />
      <path d="M2.5 21h19M9 21v-4h6v4M8 8h2M14 8h2M8 12h2M14 12h2" />
    </>
  ),
  weather: (
    <>
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 6.6 6.6 0 0 0 20 14.5Z" />
    </>
  ),
  dress: (
    <>
      <path d="M12 3.5a2 2 0 1 1 2 2c-1 0-2 .7-2 1.7" />
      <path d="M12 7.2 3 13h18z" />
      <path d="M7 13l-1.5 8h13L17 13" />
    </>
  ),
  gift: (
    <>
      <rect x="3" y="9" width="18" height="12" rx="1" />
      <path d="M2.5 9h19M12 9v12" />
      <path d="M12 9C10 5 6.5 4.5 6.5 6.8 6.5 8.6 9.5 9 12 9ZM12 9c2-4 5.5-4.5 5.5-2.2 0 1.8-3 2.2-5.5 2.2Z" />
    </>
  ),
  car: (
    <>
      <path d="M3 16.5v-4l2.2-5.2A2 2 0 0 1 7 6h10a2 2 0 0 1 1.8 1.3L21 12.5v4" />
      <path d="M2.5 16.5h19M6.5 19.5v-3M17.5 19.5v-3M3 12.5h18" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v6M12 7.5v.5" />
    </>
  ),
};

export function InfoIcon({ name, className }: Svg & { name: InfoIconName }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {INFO_ICONS[name]}
    </svg>
  );
}
