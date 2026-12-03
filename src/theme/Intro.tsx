"use client";

import { useMemo, useRef, type ReactNode } from "react";
import { preload } from "react-dom";
import { formatDate } from "@/engine/lib/dates";
import { gsap, useGSAP } from "@/engine/lib/gsap";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";
import { ArchFrame } from "./ornaments";

export interface IntroProps {
  wedding: ResolvedWedding;
  guestLine: ReactNode;
  onOpenStart: () => void;
  onBurst: (x: number, y: number) => void;
  onReveal: () => void;
  onDone: () => void;
}

/** The marble jaali photo is cut into cells (all from one image), so at rest it is the photograph. */
const COLS = 10;
const ROWS = 7;
/** Each cell is this much wider and taller (percent of the box) than its share, so no hairline shows between cells. */
const OVERLAP = 0.3;
const CELL_W = 100 / COLS + OVERLAP;
const CELL_H = 100 / ROWS + OVERLAP;

/**
 * Nawabi dusk intro. A real backlit marble jaali fills the screen; on tap its cells
 * dissolve outward from the centre, light pours through, and the Rumi Darwaza of Lucknow appears
 * at dusk, its great arch filling the screen. The camera then moves through the arch into the invitation.
 */
export function Intro({ wedding: w, guestLine, onOpenStart, onBurst, onReveal, onDone }: IntroProps) {
  const root = useRef<HTMLDivElement>(null);
  const opening = useRef(false);
  const { t, pick, lang } = useLang();
  const { contextSafe } = useGSAP({ scope: root });
  const L = (en: string, ur: string) => (lang === "ur" ? ur : en);

  preload("/photos/jaali.avif", { as: "image", type: "image/avif", fetchPriority: "high" });
  preload("/photos/roomi-gate.avif", { as: "image", type: "image/avif" });

  const tiles = useMemo(
    () =>
      Array.from({ length: ROWS * COLS }, (_, i) => {
        const r = Math.floor(i / COLS);
        const c = i % COLS;
        const left = (c * 100) / COLS;
        const top = (r * 100) / ROWS;
        return {
          key: i,
          style: {
            left: `${left.toFixed(4)}%`,
            top: `${top.toFixed(4)}%`,
            width: `${CELL_W.toFixed(4)}%`,
            height: `${CELL_H.toFixed(4)}%`,
            // The photo always spans the whole box, measured against this slightly larger cell, so the
            // overlapping edges of neighbouring cells show the same pixels and the pattern lines up.
            backgroundSize: `${(10000 / CELL_W).toFixed(4)}% ${(10000 / CELL_H).toFixed(4)}%`,
            // A percent position lines up that percent of the photo with that percent of the cell.
            backgroundPosition: `${((left / (100 - CELL_W)) * 100).toFixed(4)}% ${((top / (100 - CELL_H)) * 100).toFixed(4)}%`,
          },
        };
      }),
    [],
  );

  // contextSafe only wraps the handler; the refs are read when the gate is opened, not during render.
  // eslint-disable-next-line react-hooks/refs
  const open = contextSafe(() => {
    const el = root.current;
    if (!el || opening.current) return;
    opening.current = true;
    onOpenStart();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onReveal();
      gsap.to(el, { autoAlpha: 0, duration: 0.5, onComplete: onDone });
      return;
    }

    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(".gate-ui", { autoAlpha: 0, y: -10, duration: 0.45, ease: "power2.in" }, 0)
      .to(".gate-cta", { autoAlpha: 0, duration: 0.3 }, 0)
      .to(
        ".jaali-tile",
        {
          autoAlpha: 0,
          scale: 0.5,
          rotation: () => gsap.utils.random(-16, 16),
          duration: 0.9,
          ease: "power2.in",
          stagger: { grid: [ROWS, COLS], from: "center", amount: 1.15 },
        },
        0.2,
      )
      .fromTo(".jaali-world", { scale: 1.12 }, { scale: 1, duration: 2.2, ease: "power2.out" }, 0.2)
      .call(() => onBurst(window.innerWidth / 2, window.innerHeight * 0.42), [], 1.0)
      .to(".jaali-world", { scale: 2.1, duration: 1.5, ease: "power2.in" }, 1.85)
      .call(onReveal, [], 2.85)
      .to(el, { autoAlpha: 0, duration: 0.7, ease: "power1.inOut" }, 2.95);
  });

  const names = `${pick(w.couple.a.short)} ${t("amp")} ${pick(w.couple.b.short)}`;

  return (
    <div ref={root} className="gate fixed inset-0 z-[60] overflow-hidden bg-bg" style={{ touchAction: "none" }}>
      <div className="jaali-world absolute inset-0" aria-hidden />
      <div className="jaali-box" aria-hidden>
        {tiles.map((tile) => (
          <div key={tile.key} className="jaali-tile" style={tile.style} />
        ))}
      </div>
      <div className="gate-scrim absolute inset-0" aria-hidden />

      <button type="button" onClick={open} className="gate-hit absolute inset-0 text-center" aria-label={`${t("openInvite")}: ${names}`}>
        <span className="gate-ui absolute left-1/2 top-1/2 block w-[min(84vw,390px)] -translate-x-1/2 -translate-y-[56%]">
          <span className="plaque arch-mask relative block px-7 pb-9 pt-16">
            <ArchFrame className="pointer-events-none absolute inset-[6px] h-[calc(100%-12px)] w-[calc(100%-12px)] text-gold/70" />
            {w.invocation ? (
              <span lang="ar" dir="rtl" className="block font-arabic text-[22px] leading-[1.9] text-ink">
                {w.invocation.line}
              </span>
            ) : null}
            <span className="display mt-3 block text-[20px] text-ink">{guestLine}</span>
            <span className="mt-1 block text-[15px] leading-snug text-ink-2">
              {L("You are invited to the Nikah of", "آپ کو نکاح کی تقریب میں مدعو کیا جاتا ہے")}
            </span>
            <span className="foil display mt-3 block pb-1 text-[clamp(40px,11.5vw,56px)] leading-[1.08]">{names}</span>
            <span className="mt-3 block text-[14px] tabular-nums text-ink-2">
              {formatDate(w.weddingDate, lang)}{t("comma")}{pick(w.city)}
            </span>
          </span>
        </span>
        <span className="gate-cta absolute bottom-[8svh] left-1/2 -translate-x-1/2">
          <span className="cta-pill">{t("tapToOpen")}</span>
        </span>
      </button>
    </div>
  );
}
