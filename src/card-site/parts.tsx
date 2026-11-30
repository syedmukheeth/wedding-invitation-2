"use client";

/** Design 2 (Muslim, Lucknow): envelope, the Nikah dawatnama and the Nikah page. */
import Image from "next/image";
import { useSyncExternalStore, type ReactNode } from "react";
import { formatDate, formatTime, hijriDate } from "@/engine/lib/dates";
import { useLang } from "@/engine/lib/i18n";
import type { ResolvedWedding } from "@/engine/types";
import { DUA_AR, S } from "./strings";

const noSubscribe = () => () => {};

/** Emerald envelope tied with gota, the gold lace ribbon of Lucknow wedding packing. */
export function EnvelopeFront({ w, address }: { w: ResolvedWedding; address: ReactNode }) {
  const { pick } = useLang();
  return (
    <>
      <span className="ev-flap" aria-hidden />
      <span className="ev-border" aria-hidden />
      <span className="ev-front">
        <span className="ev-title" lang="ar" dir="rtl">
          {w.invocation?.line}
        </span>
        <span className="ev-heading" lang="ur" dir="rtl">
          دعوتِ نکاح
        </span>
        {address}
        <span className="ev-from">
          {pick(w.couple.b.short)} {pick(S.with)} {pick(w.couple.a.short)}
        </span>
      </span>
      <span className="gota" aria-hidden />
    </>
  );
}

/** The dawatnama, in the order the card is printed: Bismillah, heading, Salaam, hosts, the couple, date, venue, dua. */
export function InvitationLeaf({ w }: { w: ResolvedWedding }) {
  const { pick, lang } = useLang();
  const nikah = w.events.find((e) => e.id === "nikah") ?? w.events.find((e) => e.dayOffset === 0) ?? w.events[0];
  const [groom, bride] = w.families;
  // Hijri date from the browser's Islamic calendar: computed after hydration, approximate by a day.
  const hijri = useSyncExternalStore(noSubscribe, () => hijriDate(nikah.date, lang), () => "");

  return (
    <div className="patrika">
      {w.invocation ? (
        <p className="pk-mantra" lang="ar" dir="rtl">
          {w.invocation.line}
        </p>
      ) : null}
      <h1 className="pk-title">{pick(S.heading)}</h1>
      <p className="pk-body">{pick(S.salaam)}</p>

      {bride ? <p className="pk-hosts-line">{pick(bride.parents)}</p> : null}
      <p className="pk-small">{pick(S.request)}</p>

      <div className="pk-couple">
        {bride ? <p className="pk-name">{pick(bride.child)}</p> : null}
        {lang === "ur" ? <p className="pk-small">{pick(S.nikahOf)}</p> : null}
        <p className="pk-with">{pick(S.with)}</p>
        {groom ? (
          <>
            <p className="pk-name">{pick(groom.child)}</p>
            <p className="pk-small">
              {pick(S.sonOf)} {pick(groom.parents)}
            </p>
          </>
        ) : null}
      </div>

      <div className="pk-rule" aria-hidden />

      <p className="pk-small">{pick(S.inshallah)}</p>
      <p className="pk-date">{formatDate(nikah.date, lang, { weekday: true })}</p>
      {hijri ? <p className="pk-small">{hijri}</p> : null}
      <p className="pk-muhurat">
        {pick(nikah.name)}, {formatTime(nikah.start, lang)}
        {nikah.highlight ? ` · ${pick(nikah.highlight.label)}, ${formatTime(nikah.highlight.time, lang)}` : ""}
      </p>
      <p className="pk-small">
        {pick(nikah.venue.name)}, {pick(w.city)}
      </p>

      <p className="pk-body">{pick(S.respect)}</p>
      <p className="pk-dua" lang="ar" dir="rtl">
        {DUA_AR}
      </p>
    </div>
  );
}

/** Moon age in days on a date, from a known new moon (6 Jan 2000, 18:14 UTC). */
function moonAge(iso: string) {
  const synodic = 29.530588853;
  const days = (Date.parse(iso) - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
  return ((days % synodic) + synodic) % synodic;
}

/** The unlit part of the moon disc (viewBox 0 0 100 100), drawn over the photograph. */
function shadowPath(age: number) {
  const synodic = 29.530588853;
  const k = Math.cos((2 * Math.PI * age) / synodic);
  const rx = Math.abs(50 * k).toFixed(2);
  const waxing = age < synodic / 2;
  if (waxing) return `M50 0A50 50 0 0 0 50 100A${rx} 50 0 0 ${k > 0 ? 0 : 1} 50 0Z`;
  return `M50 0A50 50 0 0 1 50 100A${rx} 50 0 0 ${k > 0 ? 1 : 0} 50 0Z`;
}

/** The Nikah: the moon as it will be that night, the four moments, and Mubarak ho. */
export function RitualLeaf({ w }: { w: ResolvedWedding }) {
  const { pick, lang } = useLang();
  const nikah = w.events.find((e) => e.id === "nikah") ?? w.events[0];
  const age = moonAge(nikah.startISO);
  const lit = Math.round(((1 - Math.cos((2 * Math.PI * age) / 29.530588853)) / 2) * 100);

  return (
    <div className="pk-inner">
      <h2 className="pk-heading">{pick(S.nikahTitle)}</h2>
      <figure className="nikah-moon">
        <div className="moon-disc">
          <Image src="/photos/moon.webp" alt="" fill sizes="160px" />
          <svg viewBox="0 0 100 100" aria-hidden>
            <path d={shadowPath(age)} />
          </svg>
        </div>
        <figcaption className="pk-small pk-center">
          {pick(S.moonCaption)}: {lang === "ur" ? `${lit} ${pick(S.moonFull)}` : `${lit}% ${pick(S.moonFull)}`}
        </figcaption>
      </figure>
      <ol className="steps">
        {S.steps.map((s, i) => (
          <li key={i}>
            <p className="step-title">{pick(s.title)}</p>
            {i === 2 ? (
              <p className="pk-dua" lang="ar" dir="rtl">
                {DUA_AR}
              </p>
            ) : null}
            <p className="step-text">{pick(s.text)}</p>
          </li>
        ))}
      </ol>
      <p className="pk-closing">{pick(S.mubarak)}</p>
    </div>
  );
}
