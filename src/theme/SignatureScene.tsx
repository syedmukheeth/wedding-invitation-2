"use client";

import { useRef } from "react";
import { usePetalsRef } from "@/engine/components/Fx";
import { gsap, MOTION, useGSAP } from "@/engine/lib/gsap";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";
import { Moon, NightSky } from "./sky";

const DUA_AR = "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ";

/**
 * Ijab o qubool. At the Nikah each of them says "qubool hai" three times.
 * Scrolling plays the three acceptances while the crescent waxes to a full moon,
 * then "Mubarak ho" and the Prophet's dua for newlyweds. Reduced motion: all shown at once.
 */
export function SignatureScene(_props: { wedding: ResolvedWedding }) {
  const root = useRef<HTMLElement>(null);
  const petals = usePetalsRef();
  const { lang } = useLang();
  const L = (en: string, ur: string) => (lang === "ur" ? ur : en);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION, (ctx) => {
        const { reduce } = ctx.conditions as { reduce: boolean };
        const moon = q(".sig-moon")[0];
        if (!moon) return;
        if (reduce) {
          gsap.set(moon, { "--sx": "-60%" });
          return;
        }
        const beats = q(".beat");
        gsap.set(beats, { autoAlpha: 0, y: 24 });
        gsap.set(q(".sig-finale"), { autoAlpha: 0, y: 20 });
        gsap.set(moon, { "--sx": "34%" });

        let showered = false;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q(".sig-pin")[0],
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 4.2)}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(q(".sig-hint"), { autoAlpha: 0, duration: 0.2 }, 0.1);
        beats.forEach((beat, i) => {
          const at = 0.3 + i;
          tl.to(beat, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power2.out" }, at)
            .to(moon, { "--sx": `${34 - (i + 1) * 28}%`, duration: 0.8, ease: "power1.inOut" }, at)
            .to(beat, { autoAlpha: 0, y: -24, duration: 0.25, ease: "power2.in" }, at + 0.8);
        });
        tl.to(q(".sig-finale"), { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, 3.35)
          .call(
            () => {
              if (showered) return;
              showered = true;
              petals?.current?.burst({ x: window.innerWidth / 2, y: window.innerHeight * 0.3, count: 70 });
            },
            [],
            3.4,
          )
          .to({}, { duration: 0.6 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const ordinal = [L("First", "پہلی بار"), L("Second", "دوسری بار"), L("Third", "تیسری بار")];

  return (
    <section ref={root} className="relative" aria-labelledby="qubool-title">
      <div className="sig-pin relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 py-14 text-center">
        <NightSky className="absolute inset-0 -z-10" />
        <p className="text-[15px] text-gold">{L("Ijab o qubool", "ایجاب و قبول")}</p>
        <h2 id="qubool-title" className="display mt-3 pb-1 text-[clamp(34px,8vw,56px)] leading-[1.1] text-ink">
          {L("Three times, with all our hearts", "تین بار، پورے دل سے")}
        </h2>
        <p className="sig-hint mt-2 text-[15px] text-ink-3">
          {L("At the Nikah, each of them says it three times. Keep scrolling.", "نکاح میں دونوں تین بار کہتے ہیں۔ آگے بڑھیں۔")}
        </p>

        <Moon className="sig-moon mt-6 w-[min(64vw,40svh,340px)]" />

        <div className="sig-copy relative mt-6 w-full max-w-md">
          {ordinal.map((o, i) => (
            <div key={o} className="beat">
              <p className="text-[14px] font-medium tabular-nums text-gold">
                {o} · {i + 1} / 3
              </p>
              <p lang="ur" dir="rtl" className="mt-1 font-local text-[clamp(44px,12vw,64px)] leading-[1.7] text-gold-2">
                قبول ہے
              </p>
              <p className="text-[17px] text-ink-2">{L("Qubool hai. I accept.", "میں نے قبول کیا")}</p>
            </div>
          ))}
          <div className="sig-finale">
            <p lang="ur" dir="rtl" className="font-local text-[clamp(44px,12vw,62px)] leading-[1.7] text-gold-2">
              مبارک ہو
            </p>
            <p lang="ar" dir="rtl" className="mt-1 font-arabic text-[clamp(19px,5vw,24px)] leading-[2] text-ink">
              {DUA_AR}
            </p>
            <p className="mx-auto mt-2 max-w-[34ch] text-[16px] leading-relaxed text-ink-2">
              {L(
                "May Allah bless you both, shower His blessings upon you, and join you together in goodness.",
                "اللہ تم دونوں کو برکت دے، تم پر برکتیں نازل فرمائے اور تمہیں خیر کے ساتھ جمع رکھے۔",
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
