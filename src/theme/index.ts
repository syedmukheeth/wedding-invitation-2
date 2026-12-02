/**
 * Theme contract. Every site's src/theme must export these names.
 *
 * Design 2, Mughal Moonlight: Nawabi Lucknow at dusk. Peacock teal ground, chikan pearl ink,
 * ONE dusty gulabi rose accent. No gold.
 * Type: Bodoni Moda upright (display), Manrope (body and labels), Amiri (Bismillah and dua only),
 * Gulzar (Urdu Nastaliq).
 * Shapes: imagery uses the cusped Mughal arch; buttons and chips are pills; containers and inputs are 16px.
 * Imagery: modest by design. No couple photos; real jaali, real Rumi Darwaza of Lucknow, real moon.
 */
import type { ThemeOverrides } from "@/engine/components/overrides";
import { Hero } from "./Hero";

export { Intro } from "./Intro";
export { SignatureScene } from "./SignatureScene";
export { ArchFrame, Divider, EventIcon, InfoIcon, Mandala } from "./ornaments";

export const overrides: ThemeOverrides = { Hero };

export const theme = {
  name: "Mughal Moonlight",
  /** Gulabi rose petals with a few pearl ones, as showered at the Nikah. */
  petalColors: ["#B5172B", "#D9465A", "#E39A95", "#C8303F", "#F2C2BC"],
} as const;
