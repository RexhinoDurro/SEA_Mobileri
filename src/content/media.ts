import type { Text } from "./categories";

/**
 * Photos that are not category or project photos, in one place. All are SEA Mobileri's own
 * (Instagram posts and the owner's photos on Google Maps, photos/MANIFEST.md); none is stock.
 * Alt text says only what is visible.
 */
export type Photo = { src: string; alt: Text; focus?: string };

/** Home opening. Which variant shows is `config.hero` (src/content/config.ts). */
export const hero = {
  /** Used by the "split" and "wide" variants and as the share image photo. */
  photo: {
    src: "/photos/projects/C1XGyhCNkyD.webp",
    alt: { sq: "Kuzhinë në ngjyrë krem me ishull me sipërfaqe si mermer dhe karrige bari me këmbë të arta", en: "A cream kitchen with a marble-look island and bar stools with gold legs" },
  } as Photo,
  /** The category the photo shows: the caption under it links there (null = caption without link). */
  category: "kuzhina" as string | null,
  /**
   * "portraits" (this site): three upright Instagram photos of the same size (1152x1440), a
   * kitchen, a bedroom and a living room, so the range shows at once.
   */
  portraits: [
    { src: "/photos/projects/C1XGyhCNkyD.webp", alt: { sq: "Kuzhinë në ngjyrë krem me ishull me sipërfaqe si mermer dhe karrige bari me këmbë të arta, Torino", en: "A cream kitchen with a marble-look island and bar stools with gold legs, Turin" } },
    { src: "/photos/projects/C_hx-fKtd4b.webp", alt: { sq: "Dhomë gjumi me kokë krevati të lartë të veshur me stof, me vija të arta", en: "A bedroom with a tall upholstered headboard wall with gold lines" } },
    { src: "/photos/projects/C8YrxUXtIGu.webp", alt: { sq: "Sallon me panele druri në mur, divan të madh në ngjyrë krem dhe dy tavolina të rrumbullakëta", en: "A living room with wood wall panels, a large cream sofa and two round tables" } },
  ] as Photo[],
};

/**
 * The shop. No photo of the shop front or a showroom exists (Google Maps and Instagram), so
 * `front` is null: the "where to find us" block then shows the address, hours and phone without a
 * photo. TODO(client): a photo of the entrance on Rruga Don Bosko, and whether visitors can see
 * work there (showroom or workshop).
 */
export const shop = {
  front: null as Photo | null,
  /**
   * About page, first row (titled in the dictionary, `about.photosTitle`): their fit-out of a
   * venue, the two business photos on Google Maps (their bio: "Shtëpi; Hotele; Dyqane; Lokale").
   */
  showroom: [
    { src: "/photos/work/commercial-venue-bar-03.webp", alt: { sq: "Lokal me banakë të gjatë me ndriçim në pjesën e përparme dhe tavan me detaje të arta", en: "A venue with long counters lit along the front and a ceiling with gold details" } },
    { src: "/photos/work/commercial-column-15.webp", alt: { sq: "Kolonë e veshur me brinjë të errëta dhe ndriçim sipër, në një lokal gjatë punimeve", en: "A column clad in dark ribs with lighting above, in a venue during the fit-out" }, focus: "50% 40%" },
  ] as Photo[],
  /** About page, second row: workshop photos. None published. TODO(client): workshop photos. */
  workshop: [] as Photo[],
};

/** Optional photo per process step on the How-we-work page (same order as `process.steps`); null = text only. */
export const processPhotos: (Photo | null)[] = [null, null, null, null];

/** True when a photo is a stock placeholder (drives the "illustrative" notes). */
export function isStock(src: string) {
  return src.includes("/stock/");
}
