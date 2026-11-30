import type { WeddingConfig } from "@/engine/types";

/*
 * Design 2 sample: a South Asian Muslim wedding in Lucknow (Mehndi, Nikah, Walima).
 * Fictional couple and families. Modest imagery: no couple photographs.
 * Urdu and Arabic text need a native proofread before this layout is sold to a client.
 */

const MAPS = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const wedding: WeddingConfig = {
  id: "faraz-weds-mehreen",
  sample: true,
  languages: ["en", "ur"],
  timeZone: "Asia/Kolkata",
  utcOffset: "+05:30",
  tzLabel: "IST",
  weddingDate: "2027-01-22",

  couple: {
    a: { short: { en: "Faraz", ur: "فراز" }, full: { en: "Faraz Ahmed Siddiqui", ur: "فراز احمد صدیقی" } },
    b: { short: { en: "Mehreen", ur: "مہرین" }, full: { en: "Mehreen Khan", ur: "مہرین خان" } },
    hashtag: "#FarazAndMehreen",
  },

  invocation: { line: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ" },

  heroImage: {
    src: "/photos/taj-arch.webp",
    alt: { en: "The Taj Mahal framed by a Mughal arch", ur: "مغل محراب سے نظر آتا تاج محل" },
    width: 1200,
    height: 2133,
    focus: "50% 50%",
  },
  city: { en: "Lucknow, Uttar Pradesh", ur: "لکھنؤ، اتر پردیش" },

  invitation: {
    en: "With the blessings of Allah and the duas of our elders, the Siddiqui and Khan families request the honour of your presence at the Nikah of their children.",
    ur: "اللہ تعالیٰ کے فضل و کرم اور بزرگوں کی دعاؤں کے ساتھ، صدیقی اور خان خاندان آپ کو اپنے بچوں کے نکاح میں شرکت کی دعوت دیتے ہیں۔",
  },
  blessings: {
    en: "With the duas of Janab Abdul Rasheed Siddiqui and Mohtarma Saeeda Begum, and Janab Muhammad Yusuf Khan (marhoom) and Mohtarma Zubaida Khatoon",
    ur: "جناب عبدالرشید صدیقی و محترمہ سعیدہ بیگم، اور جناب محمد یوسف خان (مرحوم) و محترمہ زبیدہ خاتون کی دعاؤں کے ساتھ",
  },
  families: [
    {
      label: { en: "The groom’s family", ur: "دولہا کا خاندان" },
      parents: { en: "Janab Imran Siddiqui and Mohtarma Nazia Siddiqui", ur: "جناب عمران صدیقی و محترمہ نازیہ صدیقی" },
      child: { en: "Faraz Ahmed Siddiqui", ur: "فراز احمد صدیقی" },
    },
    {
      label: { en: "The bride’s family", ur: "دلہن کا خاندان" },
      parents: { en: "Janab Arif Khan and Mohtarma Rukhsana Khan", ur: "جناب عارف خان و محترمہ رخسانہ خان" },
      child: { en: "Mehreen Khan", ur: "مہرین خان" },
    },
  ],
  hosts: {
    label: { en: "With love from", ur: "منجانب" },
    names: {
      en: "The Siddiqui and Khan families, with all relatives and friends",
      ur: "صدیقی اور خان خاندان، تمام عزیز و اقارب",
    },
  },

  portraits: [],
  milestones: [
    { year: "2018", text: { en: "Met at a friend’s iftar in Aminabad, Lucknow.", ur: "امین آباد، لکھنؤ میں ایک دوست کی افطار پر ملاقات۔" } },
    { year: "2022", text: { en: "Faraz moved to Dubai. They spoke every evening after Maghrib.", ur: "فراز دبئی چلے گئے، ہر شام مغرب کے بعد بات ہوتی رہی۔" } },
    { year: "2025", text: { en: "Both families met over chai and said yes the same evening.", ur: "دونوں خاندان چائے پر ملے اور اسی شام ہاں ہو گئی۔" } },
    { year: "{wedding}", text: { en: "Our Nikah, In sha Allah, and we would love you there.", ur: "ان شاء اللہ ہمارا نکاح، اور آپ کی شرکت ہمارے لیے باعثِ مسرت ہوگی۔" } },
  ],

  events: [
    {
      id: "mehndi",
      name: { en: "Mehndi", ur: "مہندی" },
      dayOffset: -2,
      start: "18:00",
      end: "22:30",
      venue: { name: { en: "Bagh-e-Noor Lawns", ur: "باغِ نور لان" }, address: { en: "Gomti Nagar, Lucknow", ur: "گومتی نگر، لکھنؤ" }, mapsUrl: MAPS("Gomti Nagar Lucknow") },
      dressCode: { en: "Greens and yellows", ur: "سبز اور زرد" },
      swatch: "#6B8F3A",
      icon: "mehendi",
    },
    {
      id: "nikah",
      name: { en: "Nikah", ur: "نکاح" },
      dayOffset: 0,
      start: "19:30",
      end: "23:30",
      highlight: { label: { en: "Rukhsati", ur: "رخصتی" }, time: "22:45" },
      venue: { name: { en: "Noor Mahal", ur: "نور محل" }, address: { en: "Qaiserbagh, Lucknow", ur: "قیصر باغ، لکھنؤ" }, mapsUrl: MAPS("Qaiserbagh Lucknow") },
      dressCode: { en: "Traditional", ur: "روایتی" },
      swatch: "#C99A4E",
      icon: "nikah",
      note: { en: "Nikah after Isha, followed by dinner.", ur: "عشاء کے بعد نکاح، اس کے بعد طعام۔" },
    },
    {
      id: "walima",
      name: { en: "Walima", ur: "دعوتِ ولیمہ" },
      dayOffset: 2,
      start: "20:00",
      end: "23:00",
      venue: { name: { en: "The Awadh Courtyard", ur: "اودھ کورٹ یارڈ" }, address: { en: "Hazratganj, Lucknow", ur: "حضرت گنج، لکھنؤ" }, mapsUrl: MAPS("Hazratganj Lucknow") },
      dressCode: { en: "Formal", ur: "رسمی" },
      swatch: "#0F3B2E",
      icon: "walima",
    },
  ],

  gallery: [],

  info: [
    {
      icon: "plane",
      title: { en: "Getting there", ur: "کیسے پہنچیں" },
      body: {
        en: "Chaudhary Charan Singh Airport (LKO) is about 15 km from Qaiserbagh. Send us your flight and we will arrange a car.",
        ur: "چودھری چرن سنگھ ایئرپورٹ (LKO) قیصر باغ سے تقریباً 15 کلومیٹر دور ہے۔ اپنی پرواز کی تفصیل بھیجیں، ہم گاڑی کا انتظام کر دیں گے۔",
      },
    },
    {
      icon: "hotel",
      title: { en: "Where to stay", ur: "قیام" },
      body: {
        en: "Rooms are held for our guests at two hotels in Hazratganj. Share your dates and we will confirm.",
        ur: "حضرت گنج کے دو ہوٹلوں میں مہمانوں کے لیے کمرے مخصوص ہیں۔ اپنی تاریخیں بتائیں، ہم تصدیق کر دیں گے۔",
      },
    },
    {
      icon: "weather",
      title: { en: "January nights", ur: "جنوری کی راتیں" },
      body: {
        en: "Lucknow is cold after sunset, around 8°C. Bring a shawl for the evening functions.",
        ur: "غروبِ آفتاب کے بعد لکھنؤ میں سردی ہوتی ہے، تقریباً 8 ڈگری۔ شام کی تقریبات کے لیے شال ساتھ رکھیں۔",
      },
    },
    {
      icon: "gift",
      title: { en: "Gifts", ur: "تحائف" },
      body: { en: "Your duas are the only gift we ask for.", ur: "آپ کی دعائیں ہی ہمارا تحفہ ہیں۔" },
    },
  ],

  rsvp: { enabled: true, deadlineDaysBefore: 14, maxGuests: 6 },
  closing: { en: "We await your presence, In sha Allah", ur: "ان شاء اللہ، آپ کی تشریف آوری کے منتظر" },
  signOff: { en: "With love and duas, the Siddiqui and Khan families", ur: "محبت اور دعاؤں کے ساتھ، صدیقی اور خان خاندان" },
};
