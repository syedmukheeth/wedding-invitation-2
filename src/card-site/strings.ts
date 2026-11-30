import type { Lang, Localized } from "@/engine/types";

/**
 * Design 2 card wording: the Nikah dawatnama sent by the bride's family
 * (see wedding-culture-guide, muslim.md, "Card anatomy"). Every Urdu and Arabic line needs a native proofread.
 */
export const CARD_LANGS = ["en", "ur"] as const satisfies readonly Lang[];

export const S = {
  leaves: [
    { en: "Invitation", ur: "دعوت نامہ" },
    { en: "Functions", ur: "تقریبات" },
    { en: "The Nikah", ur: "نکاح" },
    { en: "For you", ur: "آپ کے لیے" },
  ],
  to: { en: "To", ur: "بخدمت" },
  open: { en: "Open the invitation", ur: "دعوت نامہ کھولیں" },
  with: { en: "with", ur: "ہمراہ" },
  largeText: { en: "Large text", ur: "بڑے حروف" },
  travel: { en: "Travel and stay", ur: "سفر اور قیام" },
  turn: { en: "Turn the page", ur: "صفحہ پلٹیں" },
  /** Label of the language switch, keyed by the language it switches TO. */
  switchTo: { en: "English", ur: "اردو" } as Partial<Record<Lang, string>>,

  heading: { en: "Dawat-e-Nikah", ur: "دعوتِ نکاح" },
  salaam: { en: "Assalamu alaikum", ur: "السلام علیکم" },
  request: {
    en: "request the honour of your presence at the Nikah of their daughter",
    ur: "اپنی صاحبزادی",
  },
  nikahOf: { en: "", ur: "کا نکاح" },
  sonOf: { en: "son of", ur: "ولدِ" },
  inshallah: { en: "In sha Allah", ur: "ان شاء اللہ" },
  respect: {
    en: "With the greatest respect, you and your family are invited.",
    ur: "بصد عزت و احترام آپ کو مع اہل و عیال شرکت کی دعوت دی جاتی ہے۔",
  },
  minjanib: { en: "On behalf of", ur: "منجانب" },
  taalib: { en: "Seeking your duas", ur: "طالبِ دعا" },

  nikahTitle: { en: "The Nikah", ur: "نکاح" },
  moonCaption: { en: "The moon on the night of the Nikah", ur: "نکاح کی رات کا چاند" },
  moonFull: { en: "full", ur: "فیصد روشن" },
  steps: [
    {
      title: { en: "Ijab o qubool", ur: "ایجاب و قبول" },
      text: {
        en: "The proposal and the acceptance. The bride and the groom each say qubool hai, I accept, three times.",
        ur: "دلہن اور دولہا تین بار قبول ہے کہتے ہیں۔",
      },
    },
    {
      title: { en: "Nikahnama", ur: "نکاح نامہ" },
      text: {
        en: "The marriage contract is signed before the qazi and two witnesses.",
        ur: "قاضی صاحب اور دو گواہوں کی موجودگی میں نکاح نامے پر دستخط ہوتے ہیں۔",
      },
    },
    {
      title: { en: "Dua for the couple", ur: "دعا" },
      text: {
        en: "May Allah bless you both, shower His blessings upon you, and join you together in goodness.",
        ur: "اللہ تم دونوں کو برکت دے، تم پر برکتیں نازل فرمائے اور تمہیں خیر کے ساتھ جمع رکھے۔",
      },
    },
    {
      title: { en: "Rukhsati", ur: "رخصتی" },
      text: {
        en: "The bride leaves her parents' home with their duas.",
        ur: "دلہن والدین کی دعاؤں کے ساتھ رخصت ہوتی ہے۔",
      },
    },
  ],
  mubarak: { en: "Mubarak ho", ur: "مبارک ہو" },
} satisfies Record<string, Localized | Localized[] | Partial<Record<Lang, string>> | { title: Localized; text: Localized }[]>;

/** The Prophet's dua for newlyweds, from the culture guide. */
export const DUA_AR = "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ";

/** "Janab Imran Sahab and family" / "جناب عمران صاحب مع اہل و عیال". */
export function addressLine(name: string | null, family: boolean, lang: Lang) {
  if (!name) return lang === "ur" ? "اہلِ خانہ و احباب" : "Family and friends";
  if (!family) return name;
  return lang === "ur" ? `${name} مع اہل و عیال` : `${name} and family`;
}
