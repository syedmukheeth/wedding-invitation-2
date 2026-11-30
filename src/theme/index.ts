/**
 * Theme contract. Every site's src/theme must export these names.
 *
 * Design 2, Mughal Moonlight: emerald night, bone ivory, ONE amber accent.
 * Type: EB Garamond (English), Amiri (Arabic: Bismillah and dua), Gulzar (Urdu Nastaliq).
 * Shapes: imagery uses the cusped Mughal arch; buttons and chips are pills; containers and inputs are 16px.
 * Imagery: modest by design. No couple photos; real jaali, real Taj, real moon.
 */
import type { ThemeOverrides } from "@/engine/components/overrides";
import { Hero } from "./Hero";

export { Intro } from "./Intro";
export { SignatureScene } from "./SignatureScene";
export { ArchFrame, Divider, EventIcon, InfoIcon, Mandala } from "./ornaments";

export const overrides: ThemeOverrides = { Hero, signatureFirst: true };

export const theme = {
  name: "Mughal Moonlight",
  /** Rose petals, as showered at the Nikah. */
  petalColors: ["#8E1B3A", "#B02A4A", "#C94763", "#E39AA3", "#6E1530"],
} as const;
