import type { Locale } from "@/i18n/config";

/**
 * Product categories. Each one gets its own page at /[lang]/products/[slug], a tile on the home
 * and Products pages, a choice in the quote form and a filter on the Projects page.
 *
 * SEA Mobileri makes furniture to order ("Mobilje me porosi"). These are the kinds of work their
 * own photos show at least 3 times (Google Maps owner photos and Instagram posts, FACTS.md), in the
 * order they post them most. Not separate pages (fewer than 3 photos): bathrooms ("Tualeti"
 * highlight, 1 photo), children's rooms (1 photo, under Bedrooms) and business fit-outs (2 photos,
 * on the About page). No options, prices, timings or FAQs per category: the store states none.
 * TODO(client): which board and hardware they use, measuring visit, production time, warranty.
 */
export type Text = { sq: string; en: string };
type List = { sq: string[]; en: string[] };

export type Category = {
  /** URL segment: lowercase Albanian, hyphens ("kuzhina", "dhoma-gjumi"). */
  slug: string;
  /** Plural name: tile, H1, filter chip, form choice ("Kuzhina" / "Kitchens"). */
  title: Text;
  /** Singular, for one project's caption ("Kuzhinë, Astir" / "Kitchen, Astir"). */
  item: Text;
  /** <title> and description lead: the search phrase ("Kuzhina me porosi në Tiranë"). */
  seoTitle: Text;
  /** One line under the tile (4-10 words). */
  short: Text;
  /** One or two sentences under the H1, from facts. */
  intro: Text;
  /** Tile and page-opening photo (landscape 4:3 preferred; portrait works). */
  photo: string;
  photoAlt: Text;
  /** Focal point for the crop, e.g. "50% 60%". */
  focus?: string;
  /** "You choose": what the customer picks, ONLY as the store states it. Empty hides the block. */
  options: { k: Text; v: Text }[];
  /** "What to send us": overrides the dictionary's three generic items for this category. */
  send?: List;
  /** Extra photos besides the category's projects (e.g. showroom displays of this category). */
  gallery: { src: string; alt: Text; focus?: string }[];
  /** Only questions with a known answer; fewer than 3 hides the block. */
  faqs: { q: Text; a: Text }[];
};

export const categories: Category[] = [
  {
    slug: "kuzhina",
    title: { sq: "Kuzhina", en: "Kitchens" },
    item: { sq: "Kuzhinë", en: "Kitchen" },
    seoTitle: { sq: "Kuzhina me porosi në Tiranë", en: "Kitchens made to order in Tirana" },
    short: { sq: "Me porosi, sipas ambientit dhe dëshirës suaj.", en: "Made to order, for your space and your taste." },
    intro: {
      sq: "Kuzhina me porosi, të projektuara sipas ambientit dhe dëshirës suaj, nga dollapët deri te ndriçimi nën to.",
      en: "Kitchens made to order, designed for your space and your taste, from the cabinets to the lighting under them.",
    },
    photo: "/photos/projects/C709js9tDy3.webp",
    photoAlt: {
      sq: "Kuzhinë në formë L me dollapë të bardhë sipër, dollapë në ngjyrë druri poshtë dhe vitrinë me xham",
      en: "An L-shaped kitchen with white wall units, wood-colour base units and a glass-front cabinet",
    },
    focus: "62% 55%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "dhoma-ndenje",
    title: { sq: "Dhoma ndenjeje", en: "Living rooms" },
    item: { sq: "Dhomë ndenjeje", en: "Living room" },
    seoTitle: { sq: "Mobilje me porosi për dhomën e ndenjes në Tiranë", en: "Living room furniture made to order in Tirana" },
    short: { sq: "Mobilje televizori, rafte dhe panele muri.", en: "TV units, shelving and wall panels." },
    intro: {
      sq: "Mobilje televizori, rafte dhe panele muri për sallonin, me porosi sipas përmasave dhe stilit të shtëpisë suaj.",
      en: "TV units, shelving and wall panels for the living room, made to order to the size and style of your home.",
    },
    photo: "/photos/projects/C1CkfuQohvV.webp",
    photoAlt: {
      sq: "Mobilje televizori me oxhak elektrik, mur me pllaka si mermer dhe rafte të larta anash",
      en: "A TV unit with an electric fireplace, a marble-look wall and tall shelving on either side",
    },
    focus: "50% 60%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "dhoma-gjumi",
    title: { sq: "Dhoma gjumi", en: "Bedrooms" },
    item: { sq: "Dhomë gjumi", en: "Bedroom" },
    seoTitle: { sq: "Dhoma gjumi me porosi në Tiranë", en: "Bedrooms made to order in Tirana" },
    short: { sq: "Krevate, koka krevati dhe panele, edhe për fëmijë.", en: "Beds, headboards and panels, for children too." },
    intro: {
      sq: "Dhoma gjumi me porosi: koka krevati të veshura, panele televizori, komodina dhe dhoma për fëmijë, sipas dhomës suaj.",
      en: "Bedrooms made to order: upholstered headboards, TV panels, bedside tables and children's rooms, made for your room.",
    },
    photo: "/photos/work/bedroom-tv-panel-19.webp",
    photoAlt: {
      sq: "Dhomë gjumi me panel televizori të lakuar me shirita druri dhe ndriçim LED",
      en: "A bedroom with a curved wood-slat TV panel and LED lighting",
    },
    focus: "45% 45%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "garderoba",
    title: { sq: "Garderoba", en: "Wardrobes" },
    item: { sq: "Garderobë", en: "Wardrobe" },
    seoTitle: { sq: "Garderoba me porosi në Tiranë", en: "Wardrobes made to order in Tirana" },
    short: { sq: "Në dhomë, në korridor ose në hyrje.", en: "In the bedroom, the hallway or the entrance." },
    intro: {
      sq: "Garderoba me porosi për dhomën e gjumit, korridorin ose hyrjen, deri në tavan, me dyer me krah ose rrëshqitëse.",
      en: "Wardrobes made to order for the bedroom, the hallway or the entrance, up to the ceiling, with hinged or sliding doors.",
    },
    photo: "/photos/work/corridor-slats-16.webp",
    photoAlt: {
      sq: "Korridor me garderoba të bardha në mur dhe tavan me shirita druri",
      en: "A corridor with white built-in wardrobes and a wood-slat ceiling",
    },
    focus: "50% 55%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "ndarese-veshje",
    title: { sq: "Ndarëse dhe veshje muri", en: "Partitions and wall panelling" },
    item: { sq: "Ndarëse dhe veshje", en: "Partition and panelling" },
    seoTitle: { sq: "Ndarëse xhami dhe veshje muri me dru në Tiranë", en: "Glass partitions and wood wall panelling in Tirana" },
    short: { sq: "Ndarëse me xham, mure me shirita druri dhe ndriçim.", en: "Glass partitions, wood-slat walls and lighting." },
    intro: {
      sq: "Ndarëse me xham dhe korniza, dyer rrëshqitëse me xham të valëzuar dhe mure me shirita druri me ndriçim LED, me porosi për ambientin tuaj.",
      en: "Framed glass partitions, sliding doors in fluted glass and wood-slat walls with LED lighting, made to order for your space.",
    },
    photo: "/photos/work/glass-partition-01.webp",
    photoAlt: {
      sq: "Ndarëse me xham dhe korniza të errëta, panel me shirita druri dhe tavolinë konsol me këmbë të arta",
      en: "A glass partition with dark frames, a wood-slat panel and a console table with gold legs",
    },
    focus: "50% 50%",
    options: [],
    gallery: [],
    faqs: [],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function categoryTitle(slug: string, locale: Locale) {
  return getCategory(slug)?.title[locale] ?? slug;
}
