import type { ImageAsset, Lang, Localized } from "@/engine/types";
import type { CardTheme } from "@/story/ShareCard";

/**
 * Design 2 story wording (Muslim Nikah, Lucknow), sent by the bride's family.
 * Slots: {call} = what the family calls the guest ("Khala jaan"), {name}, {seats}, {time}.
 * Every Urdu and Arabic line needs a native proofread before client delivery.
 */
export const S = {
  largeText: { en: "Large text", ur: "بڑے حروف" },
  /** Label of the language switch, keyed by the language it switches TO. */
  switchTo: { en: "English", ur: "اردو" } as Partial<Record<Lang, string>>,

  // The reveal.
  to: { en: "To", ur: "بخدمت" },
  withFamily: { en: "{name} and family", ur: "{name} مع اہل و عیال" },
  everyone: { en: "Our family and friends", ur: "اہلِ خانہ و احباب" },
  pull: { en: "Pull the gota to open", ur: "گوٹا کھینچ کر کھولیں" },
  open: { en: "Open your invitation", ur: "اپنا دعوت نامہ کھولیں" },

  // Frame labels.
  f: {
    forYou: { en: "For you", ur: "آپ کے لیے" },
    elder: { en: "Nani", ur: "نانی" },
    memory: { en: "You were there", ur: "آپ وہاں تھے" },
    story: { en: "Our story", ur: "ہماری کہانی" },
    invocation: { en: "Bismillah", ur: "بسم اللہ" },
    families: { en: "The families", ur: "خاندان" },
    role: { en: "Your role", ur: "آپ کا کردار" },
    seat: { en: "Your seat", ur: "آپ کی نشست" },
    card: { en: "Your card", ur: "آپ کا کارڈ" },
    blessing: { en: "Your dua", ur: "آپ کی دعا" },
    end: { en: "With love", ur: "محبت کے ساتھ" },
  },

  forYouCall: { en: "{call}, this one is for you.", ur: "{call}، یہ دعوت نامہ آپ کے لیے ہے۔" },
  forYouPlain: { en: "This one is for you.", ur: "یہ دعوت نامہ آپ کے لیے ہے۔" },
  forYouSub: { en: "Faraz and Mehreen's Nikah, In sha Allah.", ur: "ان شاء اللہ، فراز اور مہرین کا نکاح۔" },

  // The eldest of the family. Replace `audio` with a real recording; never a synthetic voice.
  elder: {
    who: { en: "Nani", ur: "نانی" },
    name: { en: "Mohtarma Zubaida Khatoon", ur: "محترمہ زبیدہ خاتون" },
    line: {
      en: "Beta, our Mehreen's Nikah is fixed. Come with everyone, and bring your duas. The gathering is incomplete without you.",
      ur: "بیٹا، ہماری مہرین کا نکاح طے ہو گیا ہے۔ سب کو ساتھ لے کر آنا اور دعائیں بھی۔ آپ کے بغیر محفل ادھوری ہے۔",
    },
    audio: undefined as string | undefined,
  },

  memoryDefault: {
    en: "Every Eid of ours has you in it. This celebration is still waiting for you.",
    ur: "ہماری ہر عید میں آپ شامل ہیں۔ یہ خوشی ابھی آپ کی منتظر ہے۔",
  },
  memorySub: { en: "Come, be part of it.", ur: "تشریف لائیے، اس میں شامل ہو جائیے۔" },

  storyTitle: { en: "How it began", ur: "کیسے شروع ہوا" },

  heading: { en: "Dawat-e-Nikah", ur: "دعوتِ نکاح" },
  salaam: { en: "Assalamu alaikum", ur: "السلام علیکم" },
  requestCall: { en: "With the greatest respect, {call}, you and your family are invited.", ur: "{call}، بصد عزت و احترام آپ کو مع اہل و عیال شرکت کی دعوت دی جاتی ہے۔" },
  request: { en: "With the greatest respect, you and your family are invited.", ur: "بصد عزت و احترام آپ کو مع اہل و عیال شرکت کی دعوت دی جاتی ہے۔" },
  sonOf: { en: "son of", ur: "ولدِ" },
  daughterOf: { en: "daughter of", ur: "دخترِ" },

  roleTitle: { en: "Your official title", ur: "آپ کا باقاعدہ عہدہ" },
  roleSub: { en: "Duties begin on {date}. No leave sanctioned.", ur: "ذمہ داری {date} سے۔ کوئی چھٹی منظور نہیں۔" },

  eventCall: { en: "{call}, we begin at {time}.", ur: "{call}، {time} سے آپ کا انتظار رہے گا۔" },
  eventPlain: { en: "We begin at {time}.", ur: "{time} سے آپ کا انتظار رہے گا۔" },

  seatsKept: { en: "{call}, we have kept {seats} seats for you.", ur: "{call}، آپ کے لیے {seats} نشستیں رکھی گئی ہیں۔" },
  seatKept: { en: "{call}, we have kept a seat for you.", ur: "{call}، آپ کے لیے ایک نشست رکھی گئی ہے۔" },
  seatsPlain: { en: "We have kept {seats} seats for you.", ur: "آپ کے لیے {seats} نشستیں رکھی گئی ہیں۔" },
  seatYes: { en: "Rose petals for you. See you in Lucknow, In sha Allah.", ur: "آپ کے لیے گلاب کی پتیاں۔ ان شاء اللہ لکھنؤ میں ملاقات ہوگی۔" },

  cardTitle: { en: "We made this for you to post.", ur: "یہ آپ کے لیے، سب کو دکھانے کے لیے۔" },
  invited: { en: "I'M INVITED", ur: "میں مدعو ہوں" },
  share: { en: "Post to your status", ur: "اسٹیٹس پر لگائیں" },
  save: { en: "Save image", ur: "تصویر محفوظ کریں" },
  saved: { en: "Saved", ur: "محفوظ ہو گئی" },

  blessingTitle: { en: "Leave them a dua", ur: "دعا دیجیے" },
  blessingPrompt: {
    en: "One dua for Faraz and Mehreen's new life together.",
    ur: "فراز اور مہرین کی نئی زندگی کے لیے ایک دعا۔",
  },
  record: { en: "Record your voice", ur: "اپنی آواز میں" },
  stop: { en: "Stop", ur: "روکیں" },
  again: { en: "Record again", ur: "دوبارہ" },
  orType: { en: "Or write it", ur: "یا لکھ کر" },
  sendBlessing: { en: "Send dua", ur: "دعا بھیجیں" },
  blessingThanks: {
    en: "Shukriya. Every dua will be played for them at the Walima.",
    ur: "شکریہ۔ ہر دعا ولیمے میں انہیں سنائی جائے گی۔",
  },

  replay: { en: "Watch again", ur: "دوبارہ دیکھیں" },
  madeBy: { en: "Made with love by {brand}", ur: "{brand} کی جانب سے محبت کے ساتھ" },
  mubarak: { en: "Mubarak ho", ur: "مبارک ہو" },
} satisfies Record<string, unknown>;

/** The Prophet's dua for newlyweds, from the culture guide. */
export const DUA_AR = "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ";

/** Titles by relation, for samples when the family has not chosen one. */
export function defaultRole(relation: string | null): Localized {
  const r = (relation ?? "").toLowerCase();
  if (/dada|dadi|nana|nani|abba|ammi|دادا|دادی|نانا|نانی/.test(r)) return { en: "Chief Dua Officer", ur: "دعاؤں کے سربراہ" };
  if (/mamu|mama|khala|khalu|phuppo|phupho|chacha|chachi|taya|tayi|ماموں|خالہ|خالو|پھپھو|پھوپھا|چچا|تایا|ممانی/.test(r))
    return { en: "VIP of the Baraat", ur: "بارات کے خاص مہمان" };
  if (/bhai|baji|apa|behen|cousin|dost|friend|yaar|بھائی|باجی|آپا|بہن|دوست/.test(r))
    return { en: "Head of Joota Chupai", ur: "جوتا چھپائی کے انچارج" };
  return { en: "Guest of Honour", ur: "معزز مہمان" };
}

const photo = (src: string, focus = "50% 50%", width = 1200, height = 2133): ImageAsset => ({
  src: `/photos/${src}`,
  alt: { en: "" },
  width,
  height,
  focus,
});

/** Pictures by frame: the Mughal arch, the jaali screen, the moon. */
export const PICS = {
  forYou: photo("jaali.webp", "50% 50%"),
  elder: photo("jaali.webp", "50% 40%"),
  album: [photo("taj-arch.webp", "50% 55%"), photo("jaali.webp", "40% 50%"), photo("moon.webp", "50% 50%")],
  story: [photo("jaali.webp", "30% 50%"), photo("moon.webp", "50% 50%"), photo("taj-arch.webp", "50% 70%"), photo("jaali.webp", "70% 40%")],
  invocation: photo("taj-arch.webp", "50% 45%"),
  blessing: photo("moon.webp", "50% 50%"),
  end: photo("taj-arch.webp", "50% 40%"),
  /** Fallbacks for functions without their own photo. */
  events: {
    mehndi: photo("jaali.webp", "60% 50%"),
    nikah: photo("moon.webp", "50% 50%"),
    walima: photo("taj-arch.webp", "50% 60%"),
  } as Record<string, ImageAsset>,
};

export const CARD_THEME: CardTheme = {
  bg: "#0b1d17",
  ink: "#f0e9da",
  ink2: "#cfc6b0",
  accent: "#e0a458",
  display: "--font-ebg",
  hand: "--font-kalam",
  local: "--font-gulzar",
  photo: "/photos/taj-arch.webp",
};

/** The card's top line. */
export const CARD_TOP = "دعوتِ نکاح";
