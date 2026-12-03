"use client";

import { useEffect, useRef, useState } from "react";
import { Countdown } from "@/engine/components/Countdown";
import type { HeroProps } from "@/engine/components/overrides";
import { dateParts, hijriDate } from "@/engine/lib/dates";
import { gsap, MOTION, useGSAP } from "@/engine/lib/gsap";
import { useLang } from "@/engine/lib/i18n";
import { Divider } from "./ornaments";
import { Moon, NightSky } from "./sky";

/** Dusk over the Gomti: Bismillah, the couple's names, the date in both calendars, a young crescent moon. */
/** The invite sentence follows the guest's name after a comma, so it starts in lower case (scripts without case are unchanged). */
const afterName = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function Hero({ wedding: w, guestLine, revealed }: HeroProps) {
  const root = useRef<HTMLElement>(null);
  const { t, pick, lang } = useLang();
  const d = dateParts(w.weddingDate, lang);
  const [hijri, setHijri] = useState("");

  useEffect(() => {
    // Client only: depends on the browser calendar and clock, so it is set after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHijri(hijriDate(w.weddingDate, lang));
  }, [w.weddingDate, lang]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION, (ctx) => {
        const { reduce } = ctx.conditions as { reduce: boolean };
        const items = q("[data-hero]");
        if (reduce) {
          gsap.set(items, { autoAlpha: 1 });
          return;
        }
        if (!revealed) {
          gsap.set(items, { autoAlpha: 0 });
          return;
        }
        gsap
          .timeline({ defaults: { ease: "expo.out", duration: 1.4 } })
          .fromTo(q(".hero-moon"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 2.4 }, 0)
          .fromTo(q('[data-hero="a"]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0 }, 0.2)
          .fromTo(q('[data-hero="b"]'), { autoAlpha: 0, y: 30, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.8 }, 0.35)
          .fromTo(q('[data-hero="c"]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.12 }, 0.95);
      });
      return () => mm.revert();
    },
    { dependencies: [revealed], scope: root, revertOnUpdate: true },
  );

  return (
    <header ref={root} className="hero relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-20 text-center">
      <NightSky className="absolute inset-0 -z-10" />
      <Moon className="hero-moon pointer-events-none absolute end-[6vw] top-[7svh] -z-10 w-[min(30vw,190px)]" style={{ ["--sx" as string]: "32%" }} />

      {w.sample ? (
        <span data-hero="c" className="sample-badge absolute start-4 top-4">
          {t("sample")}
        </span>
      ) : null}

      {w.invocation ? (
        <p data-hero="a" lang="ar" dir="rtl" className="font-arabic text-[clamp(24px,6.5vw,32px)] leading-[1.9] text-ink">
          {w.invocation.line}
        </p>
      ) : null}
      <div data-hero="a" className="mt-4 w-36">
        <Divider className="w-full text-gold/80" />
      </div>

      <h1 data-hero="b" className="display mt-6 pb-2 leading-[1.04]">
        <span className="foil block text-[clamp(58px,15vw,124px)]">{pick(w.couple.a.short)}</span>
        <span className="my-2 block font-display text-[26px] italic text-ink-3">{t("amp")}</span>
        <span className="foil block text-[clamp(58px,15vw,124px)]">{pick(w.couple.b.short)}</span>
      </h1>

      <p data-hero="c" className="mx-auto mt-7 max-w-[32ch] text-[18px] leading-relaxed text-ink-2">
        <span className="font-semibold text-ink">{guestLine}</span>{t("comma")}{afterName(t("heroInvite"))}
        <span className="mt-3 block text-[16px] text-ink-2">
          {d.weekday}{t("comma")}{d.day} {d.month} {d.year}
          {hijri ? <span className="block text-ink-3">{hijri}</span> : null}
          <span className="block">{pick(w.city)}</span>
        </span>
      </p>

      <div data-hero="c" className="mt-10">
        <Countdown target={w.mainISO} />
      </div>
    </header>
  );
}
