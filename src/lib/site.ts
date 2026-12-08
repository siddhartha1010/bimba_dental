/**
 * Central clinic details. Edit this file to update the whole site
 * (pages, metadata, structured data, sitemap).
 *
 * Values wrapped in [brackets] are placeholders. They are shown on the page
 * as-is so they are easy to spot, but they are left OUT of search-engine
 * structured data until replaced with real values.
 */
export const site = {
  name: "Bimba Dental Studio",
  shortName: "Bimba Dental",
  /** "Bimba" (बिम्ब) means reflection in Nepali. */
  nepaliName: "बिम्ब डेन्टल स्टुडियो",
  tagline: "Your smile, beautifully reflected.",
  description:
    "Bimba Dental Studio is a modern dental clinic in Babachowk, Mulpani, Kathmandu, offering check-ups, root canal treatment, braces, implants, teeth whitening and children's dentistry for the whole family.",

  /**
   * Production URL, no trailing slash. Set NEXT_PUBLIC_SITE_URL once the clinic has
   * its own domain; until then Vercel's production domain is used automatically.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://bimbadental.com.np")
  ).replace(/\/$/, ""),

  phone: "[PHONE]", // e.g. "+977 98XXXXXXXX"
  whatsapp: "[PHONE]", // digits with country code, e.g. "97798XXXXXXXX"
  email: "[EMAIL]",

  openingDate: "[Opening date]",
  hoursText: "[Sun–Fri, 10:00 – 18:00]",
  /** schema.org opening hours. Fill in once confirmed, e.g. [{ days: ["Su","Mo","Tu","We","Th","Fr"], opens: "10:00", closes: "18:00" }] */
  openingHours: [] as { days: string[]; opens: string; closes: string }[],
  consultationPrice: "[YOUR PRICE]",

  address: {
    street: "Babachowk, Mulpani",
    landmark: "Opposite Kageshwari Manohara Municipal Hospital",
    locality: "Kageshwari Manohara",
    city: "Kathmandu",
    region: "Bagmati Province",
    postalCode: "44600",
    country: "NP",
    countryName: "Nepal",
  },
  /** Fill in exact clinic coordinates from Google Maps for local SEO. */
  geo: null as { lat: number; lng: number } | null,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Babachowk, Mulpani, Kathmandu, Nepal"),

  instagram: "https://www.instagram.com/bimba.dental/",
  instagramHandle: "@bimba.dental",
  facebook: "", // add the Facebook page URL when available

  doctor: {
    name: "Dr. Yashaswee Raut",
    firstName: "Dr. Yashaswee",
    credentials: "[BDS / MDS, specialty]",
    nmcNumber: "[number]",
    instagram: "https://www.instagram.com/dr.yashasweeeee___/",
    bio: "Bimba was founded on a simple idea: a visit to the dentist should feel calm, unhurried and personal. [Add a few lines in the doctor’s own words about her training, experience and approach to care.]",
  },
} as const;

export const isSet = (v: string | null | undefined): v is string =>
  !!v && !/^\[.*\]$/.test(v.trim());

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** Landmark for use mid-sentence: "opposite Kageshwari Manohara Municipal Hospital". */
export const landmarkInline = site.address.landmark.charAt(0).toLowerCase() + site.address.landmark.slice(1);

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.countryName}`;

/** Core keywords shared across pages (English + Nepali search terms). */
export const baseKeywords = [
  "Bimba Dental",
  "Bimba Dental Studio",
  "bimba dental Mulpani",
  "dentist in Mulpani",
  "dental clinic in Mulpani",
  "dental clinic Babachowk",
  "dentist Kageshwari Manohara",
  "dental clinic in Kathmandu",
  "best dentist in Kathmandu",
  "dentist near me Kathmandu",
  "dental clinic in Nepal",
  "family dentist Kathmandu",
  "दन्त चिकित्सक काठमाडौं",
  "डेन्टल क्लिनिक मूलपानी",
];
