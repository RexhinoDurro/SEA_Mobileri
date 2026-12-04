import type { Text } from "./categories";

/**
 * SEA Mobileri's own work, one entry per project, categories mixed. The first 6 are the home
 * "From our work" (none of them repeats a photo from the home opening or the category tiles).
 * Sources (photos/MANIFEST.md): Instagram @mobileri_sea posts (href = the post, date = the post's
 * month) and the owner's photos on the Google Maps listing (no date or place known). Photos that
 * clearly show one room from several angles are grouped as one project. Places only where the
 * post names them (Torino, Italy). No 3D renders are used.
 */
export type Project = {
  photos: string[];
  alt: Text[];
  category: string;
  area: Text | null;
  date: Text | null;
  href: string | null;
  source: "instagram" | "facebook" | "tiktok" | null;
  render?: boolean;
  /** Focal point of the cover for the tile crop, e.g. "50% 30%". */
  focus?: string;
};

export const projects: Project[] = [
  {
    photos: ["/photos/work/kitchen-grey-04.webp", "/photos/work/kitchen-l-shape-11.webp", "/photos/work/kitchen-white-grey-17.webp"],
    alt: [
      { sq: "Kuzhinë në formë L me dollapë gri pa doreza sipër, ndriçim LED dhe dollapë të bardhë poshtë", en: "An L-shaped kitchen with grey handleless wall units, LED lighting and white base units" },
      { sq: "Kuzhinë në formë L me dollapë të bardhë poshtë dhe kolona të larta gri", en: "An L-shaped kitchen with white base units and tall grey units" },
      { sq: "Kuzhinë e bardhë dhe gri me ndriçim LED nën dollapët e sipërm", en: "A white and grey kitchen with LED lighting under the wall units" },
    ],
    category: "kuzhina",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "45% 50%",
  },
  {
    photos: ["/photos/work/slat-wall-feature-10.webp", "/photos/work/wave-slat-wall-13.webp"],
    alt: [
      { sq: "Mur me shirita druri dhe ndriçim LED, nga afër", en: "A wood-slat wall with LED lighting, up close" },
      { sq: "Mur me shirita druri në formë vale, me ndriçim LED", en: "A wave-shaped wood-slat wall with LED lighting" },
    ],
    category: "ndarese-veshje",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 55%",
  },
  {
    photos: ["/photos/work/bedroom-21.webp"],
    alt: [
      { sq: "Dhomë gjumi me krevat të veshur në gri të errët, stol në fund të krevatit dhe komodina", en: "A bedroom with a dark grey upholstered bed, a bench at its foot and bedside tables" },
    ],
    category: "dhoma-gjumi",
    area: null,
    date: { sq: "Maj 2024", en: "May 2024" },
    href: "https://www.instagram.com/p/C6ip339tXlZ/",
    source: "instagram",
    focus: "50% 60%",
  },
  {
    photos: ["/photos/projects/C8J30WKtxjy.webp"],
    alt: [
      { sq: "Sallon me mobilje televizori të bardhë, divan të madh dhe panele druri në mur", en: "A living room with a white TV unit, a large sofa and wood wall panels" },
    ],
    category: "dhoma-ndenje",
    area: null,
    date: { sq: "Qershor 2024", en: "June 2024" },
    href: "https://www.instagram.com/p/C8J30WKtxjy/",
    source: "instagram",
    focus: "40% 50%",
  },
  {
    photos: ["/photos/work/hall-wardrobe-22.webp"],
    alt: [
      { sq: "Garderobë në hyrje me dyer të bardha, sirtarë në ngjyrë druri dhe panel me shirita druri", en: "An entrance wardrobe with white doors, wood-colour drawers and a wood-slat panel" },
    ],
    category: "garderoba",
    area: null,
    date: { sq: "Shkurt 2024", en: "February 2024" },
    href: "https://www.instagram.com/p/C35WSV2IJ0e/",
    source: "instagram",
    focus: "50% 50%",
  },
  {
    photos: ["/photos/work/kitchen-dining-glass-18.webp", "/photos/work/tall-glass-cabinet-12.webp"],
    alt: [
      { sq: "Kuzhinë me dollap të lartë me dyer xhami, panel druri dhe tavolinë ngrënieje nën ndriçim linear", en: "A kitchen with a tall glass-door unit, a wood panel and a dining table under linear lights" },
      { sq: "Dollap i lartë me xham dhe derë me xham të valëzuar në korniza të zeza", en: "A tall glass-front cabinet and a black-framed fluted-glass door" },
    ],
    category: "kuzhina",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 50%",
  },
  {
    photos: ["/photos/projects/C1XGyhCNkyD.webp"],
    alt: [
      { sq: "Kuzhinë në ngjyrë krem me ishull me sipërfaqe si mermer, karrige bari me këmbë të arta dhe llambë zigzag", en: "A cream kitchen with a marble-look island, bar stools with gold legs and a zigzag pendant light" },
    ],
    category: "kuzhina",
    area: { sq: "Torino, Itali", en: "Turin, Italy" },
    date: { sq: "Dhjetor 2023", en: "December 2023" },
    href: "https://www.instagram.com/p/C1XGyhCNkyD/",
    source: "instagram",
  },
  {
    photos: ["/photos/projects/C_hx-fKtd4b.webp"],
    alt: [
      { sq: "Dhomë gjumi me kokë krevati të lartë të veshur me stof, me vija të arta, dhe dy llamba në formë unaze", en: "A bedroom with a tall upholstered headboard wall with gold lines and two ring chandeliers" },
    ],
    category: "dhoma-gjumi",
    area: null,
    date: { sq: "Shtator 2024", en: "September 2024" },
    href: "https://www.instagram.com/p/C_hx-fKtd4b/",
    source: "instagram",
  },
  {
    photos: ["/photos/projects/C8YrxUXtIGu.webp"],
    alt: [
      { sq: "Sallon me panele druri në mur, divan të madh në ngjyrë krem dhe dy tavolina të rrumbullakëta", en: "A living room with wood wall panels, a large cream sofa and two round tables" },
    ],
    category: "dhoma-ndenje",
    area: null,
    date: { sq: "Qershor 2024", en: "June 2024" },
    href: "https://www.instagram.com/p/C8YrxUXtIGu/",
    source: "instagram",
  },
  {
    photos: ["/photos/work/glass-partition-01.webp", "/photos/work/slat-glass-divider-20.webp"],
    alt: [
      { sq: "Ndarëse me xham dhe korniza të errëta, panel me shirita druri dhe tavolinë konsol me këmbë të arta", en: "A glass partition with dark frames, a wood-slat panel and a console table with gold legs" },
      { sq: "Panel me shirita druri dhe derë rrëshqitëse me xham të valëzuar", en: "A wood-slat panel and a sliding door in fluted glass" },
    ],
    category: "ndarese-veshje",
    area: null,
    date: null,
    href: null,
    source: null,
  },
  {
    photos: ["/photos/projects/C709js9tDy3.webp"],
    alt: [
      { sq: "Kuzhinë në formë L me dollapë të bardhë sipër, dollapë në ngjyrë druri poshtë dhe vitrinë me xham", en: "An L-shaped kitchen with white wall units, wood-colour base units and a glass-front cabinet" },
    ],
    category: "kuzhina",
    area: null,
    date: { sq: "Qershor 2024", en: "June 2024" },
    href: "https://www.instagram.com/p/C709js9tDy3/",
    source: "instagram",
    focus: "50% 55%",
  },
  {
    photos: ["/photos/work/corridor-slats-16.webp"],
    alt: [
      { sq: "Korridor me garderoba të bardha në mur dhe tavan me shirita druri", en: "A corridor with white built-in wardrobes and a wood-slat ceiling" },
    ],
    category: "garderoba",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 55%",
  },
  {
    photos: ["/photos/projects/C1CkfuQohvV.webp"],
    alt: [
      { sq: "Mobilje televizori me oxhak elektrik, mur me pllaka si mermer dhe rafte të larta anash", en: "A TV unit with an electric fireplace, a marble-look wall and tall shelving on either side" },
    ],
    category: "dhoma-ndenje",
    area: { sq: "Itali", en: "Italy" },
    date: { sq: "Dhjetor 2023", en: "December 2023" },
    href: "https://www.instagram.com/p/C1CkfuQohvV/",
    source: "instagram",
    focus: "50% 60%",
  },
  {
    photos: ["/photos/work/bedroom-tv-panel-19.webp"],
    alt: [
      { sq: "Dhomë gjumi me panel televizori të lakuar me shirita druri dhe ndriçim LED; pas tij, garderoba", en: "A bedroom with a curved wood-slat TV panel and LED lighting, with the walk-in wardrobe behind it" },
    ],
    category: "dhoma-gjumi",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "45% 45%",
  },
  {
    photos: ["/photos/work/cabinets-glass-14.webp"],
    alt: [
      { sq: "Dollapë në mur me derë rrëshqitëse me xham të valëzuar, kënd për verërat dhe rafte të ndriçuara", en: "Built-in cabinets with a fluted-glass sliding door, a wine corner and lit shelves" },
    ],
    category: "ndarese-veshje",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "45% 50%",
  },
  {
    photos: ["/photos/work/bedroom-wardrobe-09.webp"],
    alt: [
      { sq: "Garderobë pa doreza në ngjyrë bezhë dhe kokë krevati e veshur me stof", en: "A beige handleless wardrobe and an upholstered headboard" },
    ],
    category: "garderoba",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "35% 45%",
  },
  {
    photos: ["/photos/work/living-corner-sofa-08.webp"],
    alt: [
      { sq: "Sallon me divan këndor gri, perde dhe ndriçim në tavan", en: "A living room with a grey corner sofa, curtains and recessed ceiling lights" },
    ],
    category: "dhoma-ndenje",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 55%",
  },
  {
    photos: ["/photos/work/kitchen-dining-05.webp"],
    alt: [
      { sq: "Kuzhinë e vogël me kolonë me shirita druri dhe tavolinë ngrënieje", en: "A small kitchen with a wood-slat column and a dining table" },
    ],
    category: "kuzhina",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "55% 60%",
  },
  {
    photos: ["/photos/work/bedroom-sliding-wardrobe-06.webp"],
    alt: [
      { sq: "Dhomë gjumi me garderobë me dyer rrëshqitëse dhe krevat të veshur me stof", en: "A bedroom with a sliding-door wardrobe and an upholstered bed" },
    ],
    category: "garderoba",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "45% 50%",
  },
  {
    photos: ["/photos/projects/C0JP7JMtTFC.webp"],
    alt: [
      { sq: "Sallon i hapur me kuzhinë, mobilje e ulët televizori dhe mur me shirita druri", en: "An open-plan living room and kitchen with a low TV unit and a wood-slat wall" },
    ],
    category: "dhoma-ndenje",
    area: null,
    date: { sq: "Nëntor 2023", en: "November 2023" },
    href: "https://www.instagram.com/p/C0JP7JMtTFC/",
    source: "instagram",
    focus: "55% 50%",
  },
  {
    photos: ["/photos/work/kitchen-dining-23.webp"],
    alt: [
      { sq: "Kuzhinë dhe tavolinë ngrënieje, me rafte të hapura në ngjyrë të errët", en: "A kitchen and dining table with dark open shelving" },
    ],
    category: "kuzhina",
    area: null,
    date: { sq: "Nëntor 2023", en: "November 2023" },
    href: "https://www.instagram.com/p/Czo71Pmt-WY/",
    source: "instagram",
    focus: "45% 50%",
  },
  {
    photos: ["/photos/work/kids-room-07.webp"],
    alt: [
      { sq: "Dhomë fëmijësh me krevat të ngritur, shkallë me sirtarë dhe garderobë", en: "A child's room with a raised bed, steps with drawers and a wardrobe" },
    ],
    category: "dhoma-gjumi",
    area: null,
    date: null,
    href: null,
    source: null,
    focus: "50% 55%",
  },
];

export function projectsFor(category: string) {
  return projects.filter((p) => p.category === category);
}
