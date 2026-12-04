/**
 * Switches for one store's site. Change these, not the components.
 * See README.md ("Optional sections" and "Hero variants") and the blueprint
 * (/home/claude/mobileri/BLUEPRINT.md §12) for when to switch something off.
 */
export type HeroVariant = "split" | "wide" | "portraits";
export type NavKey = "products" | "projects" | "process" | "about" | "contact";

export const config = {
  /**
   * The home opening (photo in src/content/media.ts, `hero`):
   * - "split" (default, blueprint §2.1): headline, line, buttons and fact line on the left, the best
   *   photo on the right (4:3 when it is landscape, 4:5 when portrait).
   * - "wide": headline and buttons above one wide landscape photo across the page. Only for a
   *   sharp landscape photo at least 1600px wide.
   * - "portraits": centred headline over three equal upright photos (phone photos, reel stills).
   */
  hero: "portraits" as HeroVariant,

  /**
   * Header links, in order. Every link is its own page. A page left out of this list leaves the
   * header, the footer and the sitemap, and its route answers 404. Products and Contact always
   * exist (other pages link to them). Blueprint: drop "projects" with fewer than 9 project
   * photos (galleries then live on the category pages); drop "process" for a showroom-only store
   * with no service facts.
   */
  nav: ["products", "projects", "process", "about", "contact"] as NavKey[],

  /** Optional sections (blueprint §12). Each also hides itself when its data is empty. */
  sections: {
    /** Home "Pse ne": 3-4 verified facts in one row (dictionary `why`). Off with fewer than 3. */
    why: true,
    /** Products page "Me porosi apo gati?": off, SEA Mobileri only makes to order. */
    madeOrReady: false,
    /** Materials and finishes the store names (src/content/materials.ts): none named, off. */
    materials: false,
    /** Quoted Google reviews (src/content/reviews.ts): none with text, off. */
    reviews: false,
    /**
     * Showroom block (shop front, address, hours). On as "where to find us": Google Maps lists the
     * address with opening hours; there is no shop-front photo, so the block shows none.
     */
    showroom: true,
    /** Google map on Contact and About (needs coordinates). */
    map: true,
    /**
     * Moving strip of brands / materials under the home opening (src/content/marquee.ts).
     * Off by default (blueprint §11: no marquees); only for a store that names several brands.
     */
    marquee: false,
  },

  /** Projects in the home "Recent work": 6 (3x2, blueprint) or 3. */
  homeProjects: 6 as 3 | 6,
};

export function inNav(key: NavKey) {
  return config.nav.includes(key);
}
