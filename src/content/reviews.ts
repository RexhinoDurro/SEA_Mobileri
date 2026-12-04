import type { Text } from "./categories";

/**
 * Google reviews quoted on the site, word for word (blueprint §2.6).
 * SEA Mobileri has 3 Google ratings (5.0) and no review texts (4 Dec 2026), so nothing is quoted
 * and the reviews block stays hidden. Add real texts only, never paraphrased.
 */
export type Review = { name: string; lang: "sq" | "en"; text: string; stars: number; date: Text | null };

export const reviews: Review[] = [];
