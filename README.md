# Wedding Invitation 2: Mughal Moonlight

A cinematic wedding invitation website for a Muslim wedding in Kurnool. This is a sample invitation with a fictional couple, Farooq and Bench ka Bazu Vali.

**What a guest sees**
- **The jaali.** A real photograph of a carved marble jaali fills the screen. The guest taps, the screen dissolves tile by tile from the centre, and the camera moves into the Rumi Darwaza of Lucknow at dusk.
- **Their own name.** `?to=Sharma%20Family` prints "Dear Sharma Family" on the gate and in the hero. The WhatsApp link preview shows it too, via `/api/og`.
- **English and Urdu**, with Urdu set right to left in Gulzar Nastaliq and the Arabic in Amiri.
- **Qubool hai.** A pinned scroll scene: the three acceptances of the Nikah, one per scroll, while a real photograph of the moon waxes from a crescent to full. Then Mubarak ho, the dua for the newlyweds and a single shower of rose petals.
- **The details.** Hijri and Gregorian dates, a countdown to the Nikah, Mehndi, Nikah with the Rukhsati time and Walima, Add to calendar, directions, travel notes and RSVP.

**Design rules**
- Palette: night emerald and ivory with one amber accent. No glows.
- Gradient foil only on the couple's names.
- Music is off by default.
- No dashes in any copy.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where things are

| Path | What |
|---|---|
| `src/content/wedding.ts` | All names, dates, events and copy (English and Urdu) |
| `src/theme/` | This design's intro (jaali), hero, Qubool hai scene, moon and ornaments |
| `src/engine/` | Shared invite engine (sections, dates, language, music, RSVP) |
| `src/app/api/` | `og` link preview, `ics` calendar files, `rsvp` replies (sample mode: not stored) |
| `public/photos/` | Optimised photographs (see CREDITS.md) |

To turn this into a client's invite, edit `src/content/wedding.ts`. Have every Urdu and Arabic string proofread before delivery, and confirm the Hijri date with the family (moon sighting can move it by a day).
