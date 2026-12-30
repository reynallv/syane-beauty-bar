export type BarServiceId = "hair" | "lash" | "nail" | "ritual";

export interface ServiceHotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  detail: string;
}

export interface ServiceOption {
  id: string;
  label: string;
  subtitle: string;
  duration: string;
}

export interface BarService {
  id: BarServiceId;
  shortName: string;
  name: string;
  tagline: string;
  summary: string;
  accent: string;
  accentSoft: string;
  washEnd: string;
  image: string;
  imageAlt: string;
  specs: { k: string; v: string }[];
  sensoryHeadline: [string, string];
  sensoryLine: string;
  highlights: { label: string; desc: string }[];
  hotspots: ServiceHotspot[];
  options: ServiceOption[];
  note: string;
}

export const SYANE_INFO = {
  name: "Syane Beauty Bar",
  shortName: "syane.",
  positioning: "Ladies-Only Modern Beauty Bar",
  locationShort: "Ruko La Fenza, Cikarang Selatan",
  address:
    "Ruko La Fenza, Jl. Villa Mutiara Cikarang Blok R 4 No. 21, Ciantra, Cikarang Selatan, Kabupaten Bekasi, Jawa Barat 17530",
  rating: "4.9",
  reviews: "956",
  whatsappDisplay: "+62 813-1888-8109",
  whatsappHref: "https://wa.me/6281318888109",
  instagramHandle: "@syanebeautybar",
  instagramHref: "https://www.instagram.com/syanebeautybar/",
  hours: "Setiap hari • 09:00 – 20:00 WIB",
} as const;

export const BAR_SERVICES: BarService[] = [
  {
    id: "hair",
    shortName: "Hair Bar",
    name: "Hair Bar",
    tagline: "Silky movement. Private comfort.",
    summary:
      "Perawatan rambut khusus wanita — mulai dari haircut presisi, hair coloring, keratin smoothing, hingga hair spa di ruang privat yang nyaman dan hijab-friendly.",
    accent: "#D9467A",
    accentSoft: "rgba(217, 70, 122, 0.15)",
    washEnd: "#FFE2EC",
    image: "/images/syane-hair.jpg",
    imageAlt: "Silky dimensional waves hair styling at Syane Beauty Bar Cikarang Selatan",
    specs: [
      { k: "Privacy", v: "LADIES ONLY" },
      { k: "Session", v: "60–150 MIN" },
      { k: "Focus", v: "CUT & CARE" },
      { k: "Finish", v: "SILK SHINE" },
    ],
    sensoryHeadline: ["Hijab-Friendly.", "Salon-Grade."],
    sensoryLine:
      "Ruang perawatan khusus wanita di Ruko La Fenza yang tenang, bersih, dan membuat Anda bebas melepas penat.",
    highlights: [
      { label: "Ladies-Only Privacy", desc: "Area tertutup khusus wanita — nyaman untuk klien berhijab maupun non-hijab." },
      { label: "Personal Stylist Consult", desc: "Konsultasi bentuk wajah dan kondisi batang rambut sebelum tindakan." },
      { label: "Nourishing Formula", desc: "Menggunakan rangkaian perawatan lembut agar rambut tetap berkilau sehat." },
    ],
    hotspots: [
      {
        id: "hair-layer",
        x: 42,
        y: 36,
        title: "Soft Face-Framing Cut",
        detail: "Potongan layer presisi yang tetap jatuh rapi baik saat di-blow maupun kering alami.",
      },
      {
        id: "hair-gloss",
        x: 58,
        y: 54,
        title: "Cuticle-Seal Finish",
        detail: "Perawatan serum & blow-dry terkontrol untuk mengurangi frizz di cuaca lembap Cikarang.",
      },
      {
        id: "hair-scalp",
        x: 34,
        y: 66,
        title: "Scalp Relaxation",
        detail: "Pijatan kulit kepala terukur membantu melancarkan sirkulasi dan meredakan ketegangan.",
      },
    ],
    options: [
      { id: "cut-blow", label: "Signature Haircut + Wash & Blow", subtitle: "Konsultasi bentuk wajah & styling rapi", duration: "60 min" },
      { id: "hair-spa", label: "Silk Hair Spa & Scalp Therapy", subtitle: "Nutrisi mendalam + pijat relaksasi", duration: "75 min" },
      { id: "color-smooth", label: "Hair Coloring / Keratin Smoothing", subtitle: "Warna lembut atau lurus natural berkilau", duration: "150 min" },
    ],
    note: "Khusus wanita (Ladies Only) · Ruko La Fenza, Villa Mutiara Cikarang",
  },
  {
    id: "lash",
    shortName: "Lash Bar",
    name: "Lash Bar",
    tagline: "Soft flutter. Effortless mornings.",
    summary:
      "Eyelash extension dan lash lift yang disesuaikan dengan bentuk mata Anda — terasa ringan, rapi, dan tahan lama untuk rutinitas harian maupun acara spesial.",
    accent: "#B84274",
    accentSoft: "rgba(184, 66, 116, 0.15)",
    washEnd: "#FBE0ED",
    image: "/images/syane-lash.jpg",
    imageAlt: "Delicate wispy eyelash extensions at Syane Beauty Bar",
    specs: [
      { k: "Duration", v: "90–120 MIN" },
      { k: "Retention", v: "4–6 WEEKS" },
      { k: "Fiber", v: "ULTRA SOFT" },
      { k: "Look", v: "WISPY / CLASSIC" },
    ],
    sensoryHeadline: ["Featherlight.", "Eye-Mapped."],
    sensoryLine:
      "Bulu mata lembut yang menyatu alami tanpa rasa berat atau menusuk saat berkedip.",
    highlights: [
      { label: "Custom Lash Mapping", desc: "Pemilihan curl dan panjang menyesuaikan karakter kelopak mata." },
      { label: "Gentle Application", desc: "Dipasang helai demi helai oleh terapis terlatih di bed yang nyaman." },
      { label: "Easy Daily Care", desc: "Tampak segar dari bangun tidur hingga pulang kerja tanpa maskara." },
    ],
    hotspots: [
      {
        id: "syane-lash-map",
        x: 38,
        y: 42,
        title: "Balanced Curl Profile",
        detail: "Kombinasi curl C/CC/D disesuaikan agar mata terlihat lebih terbuka namun tetap natural.",
      },
      {
        id: "syane-lash-safe",
        x: 62,
        y: 48,
        title: "Safe Lash-Line Bond",
        detail: "Pemasangan rapi dengan jarak aman dari kulit kelopak untuk menjaga kesehatan bulu mata asli.",
      },
      {
        id: "syane-lash-tip",
        x: 50,
        y: 66,
        title: "Airy Tapered Finish",
        detail: "Serat halus meruncing lembut sehingga hasil terlihat seperti bulu mata asli yang lentik.",
      },
    ],
    options: [
      { id: "lash-natural", label: "Natural Classic Extension", subtitle: "Tampilan bersih dan elegan untuk harian", duration: "90 min" },
      { id: "lash-wispy", label: "Wispy Volume Set", subtitle: "Dimensi lembut dan fotogenik", duration: "110 min" },
      { id: "lash-lift", label: "Keratin Lash Lift & Tint", subtitle: "Melentikkan bulu mata asli tanpa ekstensi", duration: "60 min" },
    ],
    note: "Termasuk konsultasi mapping & panduan aftercare personal",
  },
  {
    id: "nail",
    shortName: "Nail Bar",
    name: "Nail Bar",
    tagline: "Blush gloss. Clean precision.",
    summary:
      "Manicure, pedicure, gel polish, dan nail art modern dengan pilihan warna sheer blush, French tip, hingga cat-eye yang rapi dari pangkal kutikula.",
    accent: "#E86382",
    accentSoft: "rgba(232, 99, 130, 0.15)",
    washEnd: "#FFE5EB",
    image: "/images/syane-nail.jpg",
    imageAlt: "Sheer blush French tip gel manicure at Syane Beauty Bar",
    specs: [
      { k: "Duration", v: "60–110 MIN" },
      { k: "Wear Time", v: "3–5 WEEKS" },
      { k: "Hygiene", v: "STERILIZED" },
      { k: "Style", v: "BLUSH / ART" },
    ],
    sensoryHeadline: ["Clean Cuticles.", "Sheer Gloss."],
    sensoryLine:
      "Sentuhan feminin bersih di ujung jari — dikerjakan teliti dengan peralatan steril.",
    highlights: [
      { label: "Thorough Cuticle Care", desc: "Kutikula dibersihkan halus sehingga gel tampak mulus dan tahan lama." },
      { label: "Curated Gel Shades", desc: "Ratusan pilihan warna nude, sheer blush, hingga shimmer modern." },
      { label: "Gentle Removal", desc: "Pelepasan gel hati-hati agar lapisan kuku asli tetap kuat." },
    ],
    hotspots: [
      {
        id: "syane-nail-prep",
        x: 44,
        y: 44,
        title: "Precision Cuticle Prep",
        detail: "Persiapan permukaan kuku rapi agar gel melekat kuat tanpa mudah terkelupas.",
      },
      {
        id: "syane-nail-french",
        x: 58,
        y: 36,
        title: "Micro French & Sheer Tone",
        detail: "Garis ujung presisi dengan base sheer blush yang cocok untuk segala acara.",
      },
      {
        id: "syane-nail-top",
        x: 50,
        y: 66,
        title: "Long-Wear Gloss Seal",
        detail: "Top coat bening tahan gores menjaga kilau kuku tetap seperti baru.",
      },
    ],
    options: [
      { id: "gel-mani", label: "Signature Gel Manicure", subtitle: "Cuticle care + solid / sheer gel polish", duration: "60 min" },
      { id: "nail-art", label: "Custom Nail Art / French Tip", subtitle: "Desain elegan, chrome, atau cat-eye", duration: "100 min" },
      { id: "mani-pedi", label: "Complete Mani + Pedi Gel", subtitle: "Perawatan kuku tangan & kaki sekaligus", duration: "110 min" },
    ],
    note: "Alat disterilkan setiap pergantian klien · Tersedia nail spa",
  },
  {
    id: "ritual",
    shortName: "Ritual Bar",
    name: "Full Beauty Bar",
    tagline: "One visit. Complete refresh.",
    summary:
      "Gabungkan perawatan Hair, Lash, dan Nail dalam satu kunjungan santai di ruang khusus wanita Syane Beauty Bar — hemat waktu dengan hasil menyeluruh.",
    accent: "#A83B68",
    accentSoft: "rgba(168, 59, 104, 0.15)",
    washEnd: "#F8DFE9",
    image: "/images/syane-interior.jpg",
    imageAlt: "Private ladies-only interior of Syane Beauty Bar at Ruko La Fenza Cikarang Selatan",
    specs: [
      { k: "Access", v: "LADIES ONLY" },
      { k: "Rating", v: "4.9 ★ (956)" },
      { k: "Location", v: "LA FENZA" },
      { k: "Booking", v: "WHATSAPP" },
    ],
    sensoryHeadline: ["Private Space.", "956 Reviews."],
    sensoryLine:
      "Dipercaya hampir seribu ulasan pelanggan Cikarang Selatan sebagai ruang me-time khusus wanita.",
    highlights: [
      { label: "All-in-One Beauty Bar", desc: "Hair, lash, dan nail tersedia di satu lokasi tanpa perlu pindah tempat." },
      { label: "Warm & Friendly Team", desc: "Terapis dan stylist ramah yang mendengarkan preferensi gaya Anda." },
      { label: "Easy Parking", desc: "Berlokasi strategis di Ruko La Fenza, Jl. Villa Mutiara Cikarang." },
    ],
    hotspots: [
      {
        id: "syane-space-mirror",
        x: 34,
        y: 44,
        title: "Warm Daylight Mirrors",
        detail: "Pencahayaan akurat untuk hasil warna rambut dan nail art yang sesuai ekspektasi.",
      },
      {
        id: "syane-space-chair",
        x: 56,
        y: 56,
        title: "Plush Styling Lounge",
        detail: "Kursi empuk dan jarak antar-station lega agar sesi perawatan terasa santai.",
      },
      {
        id: "syane-space-private",
        x: 72,
        y: 42,
        title: "Ladies-Only Sanctuary",
        detail: "Privasi terjaga sepanjang sesi dari datang hingga selesai.",
      },
    ],
    options: [
      { id: "combo-hair-nail", label: "Hair Spa + Gel Manicure", subtitle: "Kombinasi favorit untuk weekend refresh", duration: "135 min" },
      { id: "combo-lash-nail", label: "Lash Extension + Nail Art", subtitle: "Siap tampil untuk acara & liburan", duration: "180 min" },
      { id: "combo-full", label: "Full Syane Beauty Bar Day", subtitle: "Haircut/Spa + Lash + Mani-Pedi", duration: "210 min" },
    ],
    note: "Reservasi langsung via WhatsApp +62 813-1888-8109",
  },
];
