/**
 * The moving strip under the home opening: brands or materials the store works with.
 * Off for SEA Mobileri: they name no brands or materials (config.sections.marquee = false).
 */
import type { Text } from "./categories";

export const marquee: { name: string; note: Text | null; logo: string | null }[] = [];
