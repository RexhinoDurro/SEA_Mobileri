# SEA Mobileri website

Demo site for **SEA Mobileri** (Google Maps: "SEA mobileri"), a made-to-order furniture business
on Rruga Don Bosko, Tiranë 1057: kitchens, living rooms, bedrooms, wardrobes, glass partitions and
wood-slat walls, for homes, hotels, shops and venues, in Albania and abroad (Torino, Luxembourg).
Next.js 16, Albanian first (`/sq`), English (`/en`). Demo URL: https://seamobileri.direktmarketing.dev
(host port 3235). Built from the Mobileri template; design and brief in `docs/DESIGN.md`.

Sources (read 4 Dec 2026): Google Maps listing, Instagram @mobileri_sea, TikTok @mobilerisea,
Linktree linktr.ee/mobilerisea2, Facebook "Mobilje me Porosi Sea". Facts: `/home/claude/mobileri/sea/FACTS.md`.

## Before launch (TODO(client))

- Domain, email, NIPT; confirm WhatsApp is on +355 69 255 5093; whether 049 250 250 is theirs.
- Original logo file (the site's logo is redrawn from the Instagram/Linktree profile picture).
- A photo of the entrance on Rruga Don Bosko, and whether it is a showroom or a workshop.
- Founding year, own workshop, measuring visit, 3D design, production time, delivery and fitting
  abroad, warranty, payment terms, board and hardware brands: none is stated on the site.
- Hotels furnished (bio says so; no hotel project found); permission to name partners and clients.
- Quote form delivery: set `LEAD_WEBHOOK_URL` (without it the form hands the request to WhatsApp).

---

## 1. The files a store builder edits, in order

Find every placeholder with `npm run todo` (lists `TODO(store)`, "Shembull" and stock photo paths).
When the site is done it should print only lines you have decided to keep.

| # | File | What to set |
|---|---|---|
| 1 | `src/content/site.ts` | Name (sign) and Google name, URL, phone (`phoneDisplay`, `phoneHref`, `whatsapp` digits with 355), email or null, address (street, area or null, city, postal code or null, lat/lng from the Maps pin), **hours** (`hours`: one block per run of days with the same hours, closed days left out; feeds the schema and the Contact hours table), Google `rating`/`reviewCount` (or null), `mapsUrl`, `embedUrl`, `socials` (only accounts the store runs; `handle` shown on About), NIPT or null. |
| 2 | `src/content/config.ts` | `hero` variant, `nav` (which pages exist), `sections` switches, `homeProjects`. See sections 2 and 3 below. |
| 3 | `src/content/categories.ts` | Only the categories the store really makes or sells (≥ 3 own photos each; merge thin ones), in the store's order. Per category: `slug`, `title` (plural), `item` (singular, for project captions), `seoTitle`, `short`, `intro`, `photo` + `photoAlt` + `focus`, `options` (only stated choices; empty hides), `send` (optional override), `gallery` (extra photos), `faqs` (only known answers; < 3 hides). |
| 4 | `src/content/projects.ts` | One entry per post: `photos` (cover first), `alt` (one per photo), `category`, `area` (only if the post says it), `date` (month and year of the post), `href` + `source` (the post), `render: true` for 3D renders, `focus`. Best first, categories mixed: the first 6 are the home "Recent work". |
| 5 | `src/content/media.ts` | `hero.photo` (the single best room photo) + `hero.category` (its caption link), `hero.portraits` (3 upright photos, for the portraits variant), `shop.front` (shop front / showroom entrance: showroom block), `shop.showroom` (3 or 6, About), `shop.workshop` (3 or 6, or empty), `processPhotos` (one per step or null). |
| 6 | `src/content/materials.ts`, `marquee.ts`, `reviews.ts` | Optional data. Empty array = the section disappears. Materials and brands only as the store names them; reviews only real Google texts (≥ 3), word for word. |
| 7 | `src/i18n/dictionaries/sq.ts` then `en.ts` | All copy. `sq.ts` is typed as the English `Dictionary`, so both must keep the same shape. Tokens filled from the data everywhere: `{store}`, `{phone}`, `{street}`, `{city}`, `{categories}`, `{projects}`. Rewrite at least: `meta`, `hero` (title, sub, `hoursShort`), `categories`, `products.madeOrReady`, `why` (3-4 verified facts), `projects`, `process.steps` (only steps the store does) and `process.terms`, `visit.landmark`, `about.story` / `about.facts`, `closing`, `faq` (only known answers), `contact.hoursValue` (and `days` stay), `heroes`, `footer`, `wa` (WhatsApp messages, blueprint §10). Formal "ju", correct Albanian. |
| 8 | `src/components/ui/logo.tsx` | Redraw the store's logo as vector paths (glyph outlines via fontTools, no `<text>`, no external fonts). Keep `Logo({ className, tone = "dark", title, tagline = false })`, the `useId` title pattern, and a lockup no wider than 294:40. Colour through classes (`fill-ink`, `fill-accent`) or the logo's own hex. |
| 9 | `src/app/icon.svg` | Favicon from the logo's mark, readable at 16px. |
| 10 | `src/app/globals.css` | `:root` tokens from the logo: `--c-accent` (main logo colour: primary buttons, active chip, current page bar), `--c-accent-hover` (darker, for the button hover), `--c-accent-ink` (accent for small text and the focus ring on white), `--c-on-accent` (text on the accent), `--c-ink` (darkest logo/sign tone), `--c-muted`, `--c-line`, `--c-surface-2`; `--radius-btn` (2-6px) and `--radius-media` (≤ 4px); `--heading-stretch` (100%; 104-110% for a wide logo). Contrast: text ≥ 4.5:1 on white; on-accent ≥ 4.5:1 on both accent and accent-hover. If the logo colour is light (gold, beige, light wood), use a darker shade of the same hue as accent. |
| 11 | `src/app/[lang]/layout.tsx` | `viewport.themeColor` = the ink colour. |
| 12 | `public/photos/` | Copy the store's `photos/{shop,work,projects}/`. Delete `public/photos/stock/` once nothing points at it (`npm run todo`). `npm run photos` refreshes `src/content/photo-sizes.json` (it also runs before `dev` and `build`). |
| 13 | `public/og.jpg` | With the site running: `python3 tools/og.py http://localhost:<port> /photos/<best-photo>.webp` (logo, H1, address and phone left, the photo right, 1200x630). |
| 14 | `docker-compose.yml`, `package.json` | Host port and `NEXT_PUBLIC_SITE_URL` for the store; `name` = the store slug. |
| 15 | `docs/DESIGN.md`, this README | Replace the "Store brief" section of DESIGN.md (who, sources, palette with ratios, hero choice, open questions) and the top of this README with the store's own. |

Nothing else should need editing. If a store needs a structural change, make it in the template
first (or note it in the report), so the 13 sites stay one system.

## 2. Optional sections (`src/content/config.ts` → `sections`, plus `nav`)

Every optional section also hides itself when its data is empty.

| Section | Where | Off when (blueprint §12) | How |
|---|---|---|---|
| Projects page | nav, home link | < 9 project photos | remove `"projects"` from `nav` (route 404s, home link goes to Products) |
| How we work page | nav, home link | showroom-only store with no service facts | remove `"process"` from `nav`; the home steps stay unless `process.steps` is emptied |
| About page | nav | never in practice | remove `"about"` from `nav` |
| Process step (e.g. "Projekt 3D", "Prodhim në punishte") | home + How we work | not stated / no renders / no workshop | delete the step from `process.steps` (both dictionaries) and its `processPhotos` slot |
| Facts "Pse ne" | home | < 3 verified facts | `sections.why = false` or fewer than 3 `why.items` |
| "Me porosi apo gati?" | Products | store is only one type | `sections.madeOrReady = false` |
| Options ("Çfarë zgjidhni ju") | category page | choices not stated | `options: []` on the category |
| Category FAQ / FAQ | category page / How we work | < 3 known answers | fewer than 3 entries hides it |
| Timing and payment | How we work | nothing stated | `process.terms: []` |
| Materials | How we work | not named by the store | `materials: []` or `sections.materials = false` |
| Reviews | home | < 3 Google text reviews | `reviews: []` (default) or `sections.reviews = false` |
| Showroom block | home, About, Contact, footer | workshop nobody visits | `sections.showroom = false` |
| Map | About, Contact | no coordinates | `sections.map = false` |
| Brand / material strip (marquee) | home | default off (blueprint: no marquees) | `sections.marquee = true` only with several brands the store names |
| Workshop photo row | About | no workshop photos without faces | `shop.workshop = []` |
| Rating in the hero fact line | home | < 10 reviews or < 4.3 | automatic from `site.google` |
| Single category | nav, Products | the store sells one kind of furniture | keep one category: "Products" in the nav becomes that category's name and opens its page |

## 3. Hero variants (`config.hero`)

- **`split`** (default, blueprint §2.1): H1, one sentence, WhatsApp + "Shikoni punimet", and a quiet
  fact line (address · hours · Google rating when ≥ 4.3 from ≥ 10 reviews) on the left; the best photo
  on the right, **4:3 when it is landscape, 4:5 when portrait** (read from the real pixel size). Phones:
  text and buttons first, photo under them. Photo ≥ 1200px wide.
- **`wide`**: H1 left and the sentence + buttons right on one baseline, then one landscape photo across
  the content width (4:3 phones, 16:9 tablets, 2:1 laptops), the caption and the fact line under it.
  Only for a sharp landscape photo ≥ 1600px wide.
- **`portraits`**: centred H1, sentence, buttons, fact line, then three equal upright photos
  (`hero.portraits`, 4:5). For stores whose best photos are phone portraits or reel stills.

All three: no text on photos, no slider, no gradient; under the photo a caption links to
`hero.category` and says "illustrative" for stock.

## 4. Photos

- Grids choose one ratio from the photos they hold (blueprint §8.1): ≥ 60% portrait → 4:5,
  ≥ 60% landscape → 4:3, mixed → 1:1. Set `focus` ("50% 60%") where the crop cuts the subject.
- Never show a photo wider than it is: hero ≥ 1200px wide, gallery tiles ≥ 700px, small tiles ≥ 500px.
  The lightbox draws each photo at most at its real size. `tools/checks.py` reports upscaled photos.
- Stock photos (`/photos/stock/`) are labelled "illustrative" automatically (captions and notes
  appear when a stock path is used). Real stores should not need them; never in hero or projects.
- Alt text says only what is visible, in both languages.

## 5. The quote form and WhatsApp

`/contact#oferta` (blueprint §9): name, phone (+355 prefilled), categories as chips (from
`categories.ts`, plus "Tjetër"), dimensions, area, when, up to 3 files (10 MB), preferred contact,
message. `?lloji=<slug>` pre-selects a category (category pages link with it). The server action
(`src/app/actions.ts`) posts multipart to `LEAD_WEBHOOK_URL` when set (in `.env` next to
docker-compose.yml); without it (the demo) it hands the written-out request to WhatsApp (template W6).
Every WhatsApp link uses a message from `wa` in the dictionaries.

## 6. Store type (blueprint §0)

- **A, made to measure:** keep as is (projects + process + "send us your measurements").
- **B, showroom retail:** H1 like "Mobilje për çdo dhomë, në showroom-in tonë në Tiranë"; rename
  `nav.process` to "Si blini" with 3 confirmed steps or drop it; `sections.madeOrReady = false`;
  `wa.general` can ask "a e keni gjendje?".
- **A+B:** lead with A, keep the showroom page and `madeOrReady`.

## 7. Checks (all must pass)

The machine is shared: run heavy commands through the lock.

```bash
flock /tmp/mobileri-build.lock sh -c 'npx next typegen && npx tsc --noEmit && npx eslint src'
flock /tmp/mobileri-build.lock npm run build
npx next start -p <port> &          # your port only; stop with: fuser -k <port>/tcp
flock /tmp/mobileri-build.lock python3 tools/checks.py http://localhost:<port>    # overflow 375/768/1024/1440, contrast, upscaled photos, focus
flock /tmp/mobileri-build.lock python3 tools/shoot.py http://localhost:<port> <out-dir>   # every sitemap page at 1440 and 390 (or list paths)
npm run todo                        # leftovers of the sample store
```

Then Read the screenshots and fix what looks broken, generic or AI-made. `tools/checks.py` must
print `OVERFLOW: none` and no CONTRAST or UPSCALED lines.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Self-hosting: `docker compose up -d --build` (see `docker-compose.yml`).
