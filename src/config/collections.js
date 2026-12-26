import { isFixedPrice } from "../utils/productUtils";

const hasTextMatch = (product, regex) => {
  const haystack = [product?.name, product?.description, product?.material, product?.shape]
    .filter(Boolean)
    .join(" ");
  return regex.test(haystack);
};

export const CURATED_COLLECTIONS = {
  "led-nameplates": {
    slug: "led-nameplates",
    name: "LED Nameplates",
    headline: "LED & Backlit Nameplates",
    subtitle:
      "Warm white 3000K and cool white 6500K illuminated acrylic, wooden, and metal door nameplates with 12V adapter included.",
    seoTitle: "LED & Backlit Door Nameplates in Ahmedabad",
    seoDescription:
      "Shop custom LED backlit acrylic, wooden, and SS 304 door nameplates in Ahmedabad. Waterproof, energy-efficient lighting with free pan-India delivery.",
    seoKeywords:
      "led nameplate, backlit name plate, illuminated door nameplate ahmedabad, warm white led nameplate",
    filter: (p) =>
      Boolean(p?.ledAvailable || p?.hasLight) ||
      hasTextMatch(p, /\b(led|illuminated|backlit|backlight|warm\s*white)\b/i),
    highlights: [
      "Waterproof 12V LED strips with included power adapter",
      "Available in 3000K Warm White & 6500K Cool White glow",
      "Concealed wiring channel for clean door & wall mounting",
    ],
    faqs: [
      {
        q: "Are Decorom LED nameplates safe for outdoor use?",
        a: "Yes. We use waterproof LED modules sealed behind cast acrylic or stainless steel with a 12V DC adapter for safe everyday operation.",
      },
      {
        q: "Is the power adapter included with LED nameplates?",
        a: "Yes, every LED nameplate ships with a matching 12V DC power adapter and concealed mounting hardware.",
      },
    ],
  },
  "vastu-religious-nameplates": {
    slug: "vastu-religious-nameplates",
    name: "Vastu & Religious Nameplates",
    headline: "Vastu & Religious Nameplates",
    subtitle:
      "Auspicious Ganesha, Om, Swastik, Krishna, Swaminarayan, and Jain Navkar Mantra door nameplates crafted for positive home energy.",
    seoTitle: "Vastu & Religious Door Nameplates (Ganesha, Om, Swastik)",
    seoDescription:
      "Handcrafted Vastu-aligned house nameplates with Ganesha, Om, Swastik, Krishna, and Jain motifs in wood, acrylic, and metal. Free delivery across India.",
    seoKeywords:
      "vastu nameplate, ganesha nameplate, om swastik door name plate, religious nameplate ahmedabad",
    filter: (p) =>
      Boolean(p?.religious) ||
      hasTextMatch(
        p,
        /\b(ganesha?|ganpati|om|swastik|krishna|swaminarayan|shiv|shiva|mahadev|vastu|morpankh|jain|navkar|kalash|trishul|shree)\b/i
      ),
    vastuTips: [
      {
        direction: "North Entrance",
        material: "Metal, Acrylic or Glass finish",
        colors: "Silver, White, Blue or Champagne Gold",
        note: "Supports clarity, career growth, and calm energy.",
      },
      {
        direction: "East Entrance",
        material: "Natural Wood or Wooden-finish ACP",
        colors: "Warm Teak, Walnut, Brown or Soft Gold",
        note: "Symbolizes growth, warmth, and morning positivity.",
      },
      {
        direction: "South Entrance",
        material: "Teak Wood, Copper-toned MS or Gold Acrylic",
        colors: "Warm Wood, Copper, Amber or Crimson accents",
        note: "Balances strong fire-element entrances cleanly.",
      },
      {
        direction: "West Entrance",
        material: "Stainless Steel (SS 304) or Mild Steel",
        colors: "White, Matte Black, Gold or Metallic Grey",
        note: "Grounded, durable finishes ideal for evening light.",
      },
    ],
    highlights: [
      "Precision laser-cut Ganesha, Om, Swastik & Jain motifs",
      "Available in English, Hindi, Gujarati & Sanskrit scripts",
      "WhatsApp design proof shared before cutting begins",
    ],
    faqs: [
      {
        q: "Can I add Om, Swastik, or Ganesha to any nameplate?",
        a: "Yes. Any Decorom design can be customized with Ganesha, Om, Swastik, Krishna flute, or Jain Prateek symbols at no extra design charge.",
      },
    ],
  },
  "round-nameplates": {
    slug: "round-nameplates",
    name: "Round Nameplates",
    headline: "Round, Circle & Oval Nameplates",
    subtitle:
      "Sculpted circular and oval entrance nameplates in acrylic, resin art, wood, and laser-cut mild steel.",
    seoTitle: "Round & Circle Designer Door Nameplates",
    seoDescription:
      "Explore modern round, circle, and oval custom door nameplates in resin, wood, acrylic, and mild steel. Made in Ahmedabad with free pan-India delivery.",
    seoKeywords:
      "round nameplate, circle door name plate, oval nameplate, circular house name plate",
    filter: (p) => {
      if (p?.name?.toLowerCase().includes("tiger security")) return false;
      return Boolean(p?.rounded) || hasTextMatch(p, /\b(circle|round|oval|circular)\b/i);
    },
    highlights: [
      "Balanced circular proportions for apartment & villa doors",
      "Available in 12-inch, 15-inch, and 18-inch diameters",
      "Ships with concealed keyhole or floating SS stud spacers",
    ],
    faqs: [
      {
        q: "What sizes are popular for round door nameplates?",
        a: "12×12 inch and 15×15 inch round plates work best for apartment doors, while 18×18 inch suits bungalow gates.",
      },
    ],
  },
  "gujarati-nameplates": {
    slug: "gujarati-nameplates",
    name: "Gujarati & Regional Nameplates",
    headline: "Gujarati, Hindi & Regional Script Nameplates",
    subtitle:
      "Celebrate heritage at your doorstep with crisp Gujarati, Hindi (Devanagari), and Jain Navkar typography crafted in Ahmedabad.",
    seoTitle: "Gujarati & Hindi Custom Door Nameplates in Ahmedabad",
    seoDescription:
      "Order custom Gujarati, Hindi, and Devanagari font house nameplates handcrafted in Ahmedabad. Free WhatsApp script proof before production.",
    seoKeywords:
      "gujarati nameplate, gujarati font name plate ahmedabad, hindi nameplate, jain navkar nameplate",
    filter: (p) =>
      Boolean(p?.gujaratiOrHindi) ||
      hasTextMatch(
        p,
        /\b(gujarati|hindi|devanagari|jain|navkar|sanskrit|marathi|regional)\b/i
      ),
    highlights: [
      "Every Decorom nameplate can be customized in Gujarati or Hindi",
      "Includes farmo alignment template for crisp letter spacing",
      "Free WhatsApp script & spelling proof before laser cutting",
    ],
    faqs: [
      {
        q: "Can I order any website design in Gujarati or Hindi text?",
        a: "Yes! Even if a product photo shows English lettering, we can craft it in Gujarati, Hindi, or bilingual English + Gujarati scripts.",
      },
    ],
  },
  "office-desk-nameplates": {
    slug: "office-desk-nameplates",
    name: "Office & Desk Nameplates",
    headline: "Office, Corporate & Chamber Nameplates",
    subtitle:
      "Executive SS 304, PVD gold, and architectural acrylic signage for offices, clinics, advocates, chartered accountants, and cabins.",
    seoTitle: "Office, Corporate & Desk Nameplates (SS 304 & Acrylic)",
    seoDescription:
      "Professional SS 304, PVD gold, and acrylic nameplates for offices, doctors, advocates, and corporate cabins. GST billing & bulk orders available.",
    seoKeywords:
      "office nameplate, desk name plate, doctor clinic nameplate, advocate chamber nameplate, ss 304 office signage",
    filter: (p) => {
      if (p?.name?.toLowerCase().includes("tiger security")) return false;
      return (
        Boolean(p?.officeDesk) ||
        hasTextMatch(
          p,
          /\b(office|corporate|desk|chamber|clinic|advocate|doctor|company|plaque)\b/i
        )
      );
    },
    highlights: [
      "Acid-etched SS 304 & PVD Titanium Gold corporate finishes",
      "Ideal for doctors, advocates, CAs, reception & cabin doors",
      "GST invoice & bulk society/office pricing available",
    ],
    faqs: [
      {
        q: "Do you provide GST invoices for office and corporate orders?",
        a: "Yes, GST invoicing is available for corporate, clinic, and bulk orders. Visit our Bulk Orders page or message us on WhatsApp.",
      },
    ],
  },
};

export const COLLECTION_LIST = Object.values(CURATED_COLLECTIONS);

export const getCollectionSortPrice = (product, fallbackCalc) => {
  if (isFixedPrice(product)) {
    return Number(product?.basePrice ?? product?.price ?? 0);
  }
  return fallbackCalc(product);
};
