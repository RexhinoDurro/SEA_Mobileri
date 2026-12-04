/**
 * Business facts for SEA Mobileri, from /home/claude/mobileri/sea/FACTS.md (Google Maps listing,
 * Instagram @mobileri_sea, TikTok @mobilerisea, Linktree), read 4 Dec 2026.
 * Unknown values stay null: null hides them everywhere (never guess a fact).
 */
export type SocialId = "instagram" | "facebook" | "tiktok" | "pinterest" | "youtube" | "x" | "threads";

export const site = {
  // The name on their logo ("SEA MOBILERI"), written as they write it in captions.
  name: "SEA Mobileri",
  // The name on Google Maps (schema alternateName).
  legalName: "SEA mobileri",

  // TODO(client): production domain. The demo runs at https://seamobileri.direktmarketing.dev.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://seamobileri.direktmarketing.dev",

  contact: {
    // Google Maps, Instagram and TikTok bios.
    phoneDisplay: "+355 69 255 5093",
    phoneHref: "tel:+355692555093",
    // TODO(client): confirm WhatsApp is on this number (Linktree has a WhatsApp Business link whose number is not shown).
    whatsapp: "355692555093",
    // No public email found. TODO(client): email address.
    email: null as string | null,
  },

  address: {
    // Google Maps: "Rruga Don Bosko, Tiranë 1057".
    street: "Rruga Don Bosko",
    /** Neighbourhood or building ("Pallati Ana", "Astir"), or null. */
    area: null as string | null,
    city: "Tiranë",
    postalCode: "1057" as string | null,
    country: "AL",
    // The pin of the Maps listing (plus code 8RR3+29 Tiranë).
    lat: 41.3400274,
    lng: 19.8033857,
  },

  /**
   * Opening hours from Google Maps (4 Dec 2026). Sunday closed. The words shown on the page are in
   * the dictionaries (`contact.hoursValue`, `hero.hoursShort`).
   */
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:30", closes: "17:00" },
    { days: ["Friday"], opens: "08:30", closes: "17:30" },
    { days: ["Saturday"], opens: "08:30", closes: "15:00" },
  ] as { days: string[]; opens: string; closes: string }[],

  /**
   * Google Maps: 5.0 from 3 ratings, no review texts (4 Dec 2026). Too few to show in the hero
   * (needs 10 or more); nothing is quoted.
   */
  google: {
    rating: 5.0 as number | null,
    reviewCount: 3 as number | null,
    mapsUrl: "https://www.google.com/maps/place/data=!4m2!3m1!1s0x1350313cf0b4d6d3:0x6925ebbfdcac2a33",
    embedUrl: "https://www.google.com/maps?q=41.3400274,19.8033857&z=16&output=embed",
  },

  /** Accounts the store runs (Instagram and TikTok bios, Linktree). */
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/mobileri_sea/", handle: "@mobileri_sea" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=100086522599655", handle: "Mobilje me Porosi Sea" },
    { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@mobilerisea", handle: "@mobilerisea" },
  ] as { id: SocialId; label: string; href: string; handle: string }[],

  // TODO(client): NIPT.
  registration: null as string | null,
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function social(id: SocialId) {
  return site.socials.find((s) => s.id === id) ?? null;
}

/** Street, area and city on one line. */
export function addressLine() {
  return [site.address.street, site.address.area, site.address.city].filter(Boolean).join(", ");
}
