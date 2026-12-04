# Design system and build spec

Read fully before changing anything. Sources: the user's rules (`/home/claude/mobileri/BRIEF.md`),
the page and section blueprint (`/home/claude/mobileri/BLUEPRINT.md`, evidence in `RESEARCH.md`),
and the v2 system of the air-conditioning sites (Proklima, 3 Dec 2026) this template grew from.

## Store brief

- **Who:** SEA Mobileri ("SEA mobileri" on Google Maps), Rruga Don Bosko, Tiranë 1057. Store
  type A (made to order): "Mobilje me porosi", "Projektim deri në Zbatim"; homes, hotels, shops and
  venues ("Shtëpi; Hotele; Dyqane; Lokale"), in Albania and abroad (posts from Torino and Luxembourg).
- **Sources:** Google Maps listing (5.0 from 3 ratings, no texts; hours; owner photos), Instagram
  @mobileri_sea, TikTok @mobilerisea, Linktree, read 4 Dec 2026 (`/home/claude/mobileri/sea/FACTS.md`).
- **Categories (5, each ≥ 3 own photos):** Kuzhina, Dhoma ndenjeje, Dhoma gjumi, Garderoba,
  Ndarëse dhe veshje muri. Bathrooms (1 photo) and children's rooms (1, under bedrooms) have no
  page; the two venue fit-out photos sit on About ("Punime për lokale").
- **Hero:** `portraits`: three Instagram portraits (1152x1440): the Torino kitchen, the
  upholstered-headboard bedroom, the wood-panelled living room. Their best photos are phone
  portraits, so no single landscape photo is stretched.
- **Logo:** redrawn: the crimson angular "S" traced as one polygon from the 407px profile
  picture; "SEA" Poppins Bold + "MOBILERI" Poppins Regular as glyph outlines; horizontal lockup
  (their original stacks the mark above the words); `tagline` adds "ME POROSI.".
- **Palette (from the logo):** accent `#BB204A` (white text 6.1:1, on white 6.1:1), hover
  `#9C1A3D` (white 8.0:1), ink `#1C1719` (17.7:1), muted `#5E5659` (7.1:1, 6.6:1 on surface-2),
  line `#E7E2E3`, surface-2 `#F7F5F5`. Radius 2px; headings at 104% width.
- **No shop-front photo:** `shop.front = null`; the "Ku na gjeni" block shows address, hours and
  phone without a photo (`sections/visit.tsx` handles null: the one structural change).
- **Not claimed:** prices, delivery times, warranty, years, measuring visit, own workshop, 3D
  renders, board or hardware brands, reviews. The living-room photo with a TV showing a person and
  text, and the bathroom photo (no category), are not used.
- **Open questions for the client:** see README "Before launch".

## Furniture template

### Concept: the catalogue page

A furniture store sells with photographs of finished rooms, so the site reads like a good printed
catalogue: a white page, photos in equal frames with a short caption under each (what it is, where,
when), hairline rules, and plain words. The one moment is the opening: what and where in one line,
WhatsApp, and the store's best room photo with its caption ("Dhoma gjumi: shikoni më shumë").
Everything after it is quiet and repeats five parts. Nothing is decorated; the furniture is.

### Hard rules (from BRIEF.md and the blueprint)

1. **Honesty:** facts only from the store's own listing and posts. No invented prices, materials,
   brands, years, guarantees, reviews or numbers. Counts on the page come from the data
   (`{categories}`, `{projects}`). Stock photos are labelled "illustrative" automatically.
2. **White page.** No coloured section bands. Sections are separated by space and 1px rules;
   `surface-2` only inside components (inputs, photo placeholders).
3. **No** gradient text, glassmorphism, glow, emoji, icon-in-a-square cards, uppercase eyebrows,
   decorative blobs, sliders, chat bubbles or pop-ups. Numbers only for real sequences (the process,
   "what to send us").
4. **Every nav link is its own page.** The current page carries `aria-current` and the accent bar.
5. **Albanian first,** formal "ju"; English mirrors it. All copy in the dictionaries.
6. **Tokens only** in components (`globals.css`); one radius per site (buttons 2-6px, photos ≤ 4px).
7. **Accessibility:** landmarks, ordered headings, visible 2px focus ring (accent-ink), AA contrast,
   44px targets, keyboard lightbox, `prefers-reduced-motion` honoured.

### Five parts (reuse them; do not invent new section forms)

1. **Opening.** Home: `Hero` (variants `split` / `wide` / `portraits`, `config.hero`). Inner pages:
   `PageHead`: breadcrumb, H1 (≤ 18ch), one sentence, actions; category pages add the category's
   best photo on the right (4:3 landscape or 4:5 portrait, never stretched). Other inner pages have no
   big photo: their content (the grid, the steps, the form) starts right away.
2. **Section head.** `SectionHead align="split"`: H2 and its one line stacked left, the one action
   right, on the bottom edge (categories, recent work, steps). Long lists use two equal halves with the
   title held sticky on the left (FAQ, materials, options).
3. **Tile.** `.card` + `.tile`: photo in one ratio for the whole grid, caption *below* (title,
   one quiet meta line), whole tile clickable, hover 1.025 zoom over 300ms and an underline. Grids of
   2, 3 or 6; leftovers centred, never left hanging.
4. **Hairline list.** An ink rule on top, line rules between rows: facts, options (`dl`), steps, hours,
   contact rows, materials, FAQ (native `details`).
5. **Action.** Primary = WhatsApp (accent button with the glyph, never WhatsApp green), secondary =
   outlined ink. The closing block (`ClosingCta`) ends every page except Contact: H2, one line,
   WhatsApp with the page's message + "Plotësoni formularin" → `/contact#oferta`, between two ink rules.

### Components (`src/components`)

| Component | Use |
|---|---|
| `layout/site-header` | Logo, page links (centred), phone as a text link (≥ 1400px), language, WhatsApp button; phones: logo + menu. |
| `layout/floating-contact` | Phones: fixed bar, Telefononi + WhatsApp. |
| `layout/site-footer` | Logo + line, products, pages, showroom, contact + socials as text, legal row with language. |
| `sections/hero` | Home opening, three variants, quiet fact line, photo caption. |
| `sections/category-grid` | Category tiles (home: 3/2 columns; Products: 2 or 3 columns with photo count). |
| `sections/recent-work` | First 6 projects with the lightbox. |
| `sections/project-browser` | Projects page: text filter chips (when ≥ 2 categories have ≥ 3 projects) + grid. |
| `ui/photo-grid` | Equal tiles + native `<dialog>` lightbox: arrows, Left/Right, swipe, Escape, "2 / 5" counter, post link and "something similar" WhatsApp, focus returns, never upscaled. |
| `sections/process-steps` | Home steps in one row (phones: list), numbered, a line that draws in once. |
| `sections/why` | "Pse ne": 3-4 facts in a row under thin rules. |
| `sections/reviews` | 3 real Google reviews (hidden with fewer). |
| `sections/visit` | Showroom block: shop front + address, landmark, hours, phone, directions, call (+ map on About). |
| `sections/materials`, `sections/faq`, `sections/hours-table`, `sections/marquee` | Optional blocks. |
| `forms/quote-form` | Blueprint §9 form; webhook or WhatsApp hand-over. |
| `ui/page-head`, `ui/section-head`, `ui/faq-list`, `ui/logo`, `ui/icons`, `ui/json-ld` | Building blocks. |

Removed from the air-conditioning template: sizer, rooms, inverter compare, year calendar, unit-type
sketches, care/cleaning, install checks, spaces, guide, brand product list, nameplate, video frames,
stock video, Instagram photo row, the technical-drawing page frame.

### Type

Archivo variable only (self-hosted, covers ë and ç). H1 34 → 56px, H2 26 → 32px, H3 18 → 20px, body
16 → 18px at line-height 1.6, captions 14px. Weights 400 / 500 (buttons, labels) / 600 (headings).
Sentence case. `--heading-stretch` widens headings when the logo is wide.

### Space and layout

1280px container, 24px gutters (16 on phones), sections 64 / 96 / 112px. Two equal halves or three
equal columns. Header 72px (64 on phones).

### Photos

One ratio per grid from the photos it holds (≥ 60% portrait 4:5, ≥ 60% landscape 4:3, else 1:1),
`focus` per photo for the crop, real pixel sizes from `src/content/photo-sizes.json` (generated),
never drawn wider than the file. Order: best first, categories alternating, renders last and labelled
"Projekt 3D".

### Motion

150-300ms, transform and opacity only: the opening photo settles once, buttons press, the process
line draws in, the lightbox fades, the header gains a shadow on scroll, FAQ opens. No scroll reveals,
no marquee (optional strip off by default), no counters. All static under reduced motion.

### Checks

See README §7: typegen, tsc, eslint, build, `tools/checks.py` (overflow at 375/768/1024/1440,
contrast, upscaled photos, focus), `tools/shoot.py` screenshots read by a person, `npm run todo`.
