import type { WeddingConfig } from "@/engine/types";

/*
 * Design 2 sample: a South Asian Muslim wedding in Kurnool (Mehndi, Nikah, Walima).
 * Fictional couple and families. Modest imagery: no couple photographs.
 * Urdu and Arabic text need a native proofread before this layout is sold to a client.
 */

const MAPS = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const wedding: WeddingConfig = {
  id: "farooq-weds-bench-ka-bazu-vali",
  sample: true,
  languages: ["en", "ur"],
  timeZone: "Asia/Kolkata",
  utcOffset: "+05:30",
  tzLabel: "IST",
  weddingDate: "2027-01-22",

  couple: {
    a: { short: { en: "Farooq", ur: "فاروق" }, full: { en: "Farooq Shaik", ur: "فاروق شیخ" } },
    b: { short: { en: "Bench ka Bazu Vali", ur: "بینچ کا بازو والی" }, full: { en: "Bench ka Bazu Vali", ur: "بینچ کا بازو والی" } },
    hashtag: "#FarooqAndBenchKaBazuVali",
  },

  invocation: { line: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ" },

  preludeClip: { src: "/clips/moon.mp4", poster: "/clips/moon.webp", focus: "27% 50%" },
  heroImage: {
    src: "/photos/roomi-gate.webp",
    alt: { en: "A Mughal gateway at dusk", ur: "شام کے وقت ایک مغلیہ دروازہ" },
    width: 1200,
    height: 1600,
    focus: "50% 50%",
  },
  city: { en: "Kurnool, Andhra Pradesh", ur: "کرنول، آندھرا پردیش" },

  invitation: {
    en: "With the blessings of Allah and the duas of our elders, the Shaik and Khan families request the honour of your presence at the Nikah of their children.",
    ur: "اللہ تعالیٰ کے فضل و کرم اور بزرگوں کی دعاؤں کے ساتھ، شیخ اور خان خاندان آپ کو اپنے بچوں کے نکاح میں شرکت کی دعوت دیتے ہیں۔",
  },
  blessings: {
    en: "With the duas of Janab Abdul Rasheed Shaik and Mohtarma Saeeda Begum, and Janab Muhammad Yusuf Khan (marhoom) and Mohtarma Zubaida Khatoon",
    ur: "جناب عبدالرشید شیخ و محترمہ سعیدہ بیگم، اور جناب محمد یوسف خان (مرحوم) و محترمہ زبیدہ خاتون کی دعاؤں کے ساتھ",
  },
  families: [
    {
      label: { en: "The groom’s family", ur: "دولہا کا خاندان" },
      parents: { en: "Janab Imran Shaik and Mohtarma Nazia Shaik", ur: "جناب عمران شیخ و محترمہ نازیہ شیخ" },
      child: { en: "Farooq Shaik", ur: "فاروق شیخ" },
    },
    {
      label: { en: "The bride’s family", ur: "دلہن کا خاندان" },
      parents: { en: "Janab Arif Khan and Mohtarma Rukhsana Khan", ur: "جناب عارف خان و محترمہ رخسانہ خان" },
      child: { en: "Bench ka Bazu Vali", ur: "بینچ کا بازو والی" },
    },
  ],
  hosts: {
    label: { en: "With love from", ur: "منجانب" },
    names: {
      en: "The Shaik and Khan families, with all relatives and friends",
      ur: "شیخ اور خان خاندان، تمام عزیز و اقارب",
    },
  },

  portraits: [],
  milestones: [],

  events: [
    {
      id: "mehndi",
      name: { en: "Mehndi", ur: "مہندی" },
      dayOffset: -2,
      start: "18:00",
      end: "22:30",
      venue: { name: { en: "Bagh-e-Noor Lawns", ur: "باغِ نور لان" }, address: { en: "Nandyal Road, Kurnool", ur: "نندیال روڈ، کرنول" }, mapsUrl: MAPS("Nandyal Road Kurnool") },
      dressCode: { en: "Greens and yellows", ur: "سبز اور زرد" },
      swatch: "#6B8F3A",
      icon: "mehendi",
      what: { en: "The evening before the Nikah, henna is drawn on the bride’s hands while the women of both families sing to the dholak. The groom’s name hides somewhere in her mehndi.", ur: "نکاح سے پہلے کی شام، ڈھولک کے گیتوں کے بیچ دلہن کے ہاتھوں پر مہندی لگائی جاتی ہے۔ دولہا کا نام اس کی مہندی میں کہیں چھپا ہوتا ہے۔" },
      yourPart: { en: "Wear green or yellow. Mehndi artists are here for every guest, and the dholak is open to anyone who can sing.", ur: "سبز یا زرد پہنیں۔ ہر مہمان کے لیے مہندی لگانے والی موجود ہیں، اور ڈھولک پر ہر گانے والے کا استقبال ہے۔" },
      clip: { src: "/clips/flowers.mp4", poster: "/clips/flowers.webp", focus: "50% 50%" },
    },
    {
      id: "nikah",
      name: { en: "Nikah", ur: "نکاح" },
      dayOffset: 0,
      start: "19:30",
      end: "23:30",
      highlight: { label: { en: "Rukhsati", ur: "رخصتی" }, time: "22:45" },
      venue: { name: { en: "Noor Mahal", ur: "نور محل" }, address: { en: "Budhwarpet, Kurnool", ur: "بدھوار پیٹ، کرنول" }, mapsUrl: MAPS("Budhwarpet Kurnool") },
      dressCode: { en: "Traditional", ur: "روایتی" },
      swatch: "#C99A4E",
      icon: "nikah",
      what: { en: "The Qazi asks the bride, then the groom, three times whether they accept. Each answers “Qubool hai”, the Nikahnama is signed before two witnesses, and everyone raises their hands in dua. Then comes the Rukhsati, the bride’s farewell.", ur: "قاضی صاحب پہلے دلہن سے، پھر دولہا سے تین بار پوچھتے ہیں۔ دونوں ”قبول ہے“ کہتے ہیں، دو گواہوں کے سامنے نکاح نامے پر دستخط ہوتے ہیں، اور سب دعا کے لیے ہاتھ اٹھاتے ہیں۔ پھر رخصتی ہوتی ہے۔" },
      yourPart: { en: "Please be seated soon after Isha so the Nikah begins on time. Ladies may want a dupatta for the dua. Stay for the Rukhsati; it is the moment the families remember.", ur: "براہِ کرم عشاء کے فوراً بعد تشریف رکھیں تاکہ نکاح بروقت شروع ہو۔ دعا کے لیے خواتین دوپٹہ ساتھ رکھیں۔ رخصتی تک ضرور رکیں۔" },
      clip: { src: "/clips/hall.mp4", poster: "/clips/hall.webp", focus: "50% 50%" },
      signature: true,
      steps: [
        { name: { en: "Baraat", ur: "بارات" }, time: "19:30", what: { en: "The groom’s family arrives with the sehra and is welcomed with rose petals and ittar.", ur: "دولہا والے سہرے کے ساتھ آتے ہیں، گلاب کی پتیوں اور عطر سے استقبال ہوتا ہے۔" } },
        { name: { en: "Ijab o Qubool", ur: "ایجاب و قبول" }, time: "20:15", what: { en: "Three times asked, three times accepted: Qubool hai.", ur: "تین بار پوچھا جاتا ہے، تین بار جواب: قبول ہے۔" } },
        { name: { en: "Nikahnama", ur: "نکاح نامہ" }, what: { en: "Signed by the couple, two witnesses and the Qazi. The Mehr, the groom’s promised gift to the bride, is written in it.", ur: "دولہا، دلہن، دو گواہ اور قاضی دستخط کرتے ہیں۔ مہر، یعنی دولہا کی طرف سے دلہن کا حق، اسی میں لکھا جاتا ہے۔" } },
        { name: { en: "Dua", ur: "دعا" }, what: { en: "Everyone raises their hands to pray for the couple.", ur: "سب دولہا دلہن کے لیے دعا کرتے ہیں۔" } },
        { name: { en: "Rukhsati", ur: "رخصتی" }, time: "22:45", what: { en: "The bride leaves her parents’ home under the shade of the Quran.", ur: "دلہن قرآن کے سائے میں والدین کے گھر سے رخصت ہوتی ہے۔" } },
      ],
      note: { en: "Nikah after Isha, followed by dinner.", ur: "عشاء کے بعد نکاح، اس کے بعد طعام۔" },
    },
    {
      id: "walima",
      name: { en: "Walima", ur: "دعوتِ ولیمہ" },
      dayOffset: 2,
      start: "20:00",
      end: "23:00",
      venue: { name: { en: "The Deccan Courtyard", ur: "دکن کورٹ یارڈ" }, address: { en: "Bellary Road, Kurnool", ur: "بلاری روڈ، کرنول" }, mapsUrl: MAPS("Bellary Road Kurnool") },
      dressCode: { en: "Formal", ur: "رسمی" },
      swatch: "#0F3B2E",
      icon: "walima",
      what: { en: "The groom’s family hosts the feast that announces the marriage: Deccani biryani, kababs and the couple’s first evening as hosts.", ur: "دولہا کے گھر والوں کی دعوت جو شادی کا اعلان ہے: دکنی بریانی، کباب، اور میزبان کی حیثیت سے دولہا دلہن کی پہلی شام۔" },
      yourPart: { en: "Come hungry, and bring your duas for the new home.", ur: "بھوکے آئیں، اور نئے گھر کے لیے دعائیں ساتھ لائیں۔" },
      clip: { src: "/clips/candles.mp4", poster: "/clips/candles.webp", focus: "50% 50%" },
    },
  ],

  gallery: [],

  info: [
    {
      icon: "plane",
      title: { en: "Getting there", ur: "کیسے پہنچیں" },
      body: {
        en: "Kurnool Airport at Orvakal is about 20 km from the city. Most guests fly into Hyderabad, about four hours away by road. Send us your flight and we will arrange a car.",
        ur: "کرنول ایئرپورٹ (اوروکل) شہر سے تقریباً 20 کلومیٹر دور ہے۔ زیادہ تر مہمان حیدرآباد آتے ہیں، جو سڑک کے راستے تقریباً چار گھنٹے کا سفر ہے۔ اپنی پرواز کی تفصیل بھیجیں، ہم گاڑی کا انتظام کر دیں گے۔",
      },
    },
    {
      icon: "hotel",
      title: { en: "Where to stay", ur: "قیام" },
      body: {
        en: "Rooms are held for our guests at two hotels on Bellary Road. Share your dates and we will confirm.",
        ur: "بلاری روڈ کے دو ہوٹلوں میں مہمانوں کے لیے کمرے مخصوص ہیں۔ اپنی تاریخیں بتائیں، ہم تصدیق کر دیں گے۔",
      },
    },
    {
      icon: "weather",
      title: { en: "January evenings", ur: "جنوری کی شامیں" },
      body: {
        en: "Kurnool is warm by day and pleasant after sunset, around 18°C. A light shawl is enough for the evening functions.",
        ur: "کرنول میں دن گرم اور شام خوشگوار ہوتی ہے، تقریباً 18 ڈگری۔ شام کی تقریبات کے لیے ہلکی شال کافی ہے۔",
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
  signOff: { en: "With love and duas, the Shaik and Khan families", ur: "محبت اور دعاؤں کے ساتھ، شیخ اور خان خاندان" },
};
