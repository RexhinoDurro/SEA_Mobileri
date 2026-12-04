import type { Text } from "./categories";

/**
 * Materials and finishes, shown as a hairline list on the How-we-work page.
 * SEA Mobileri names no specific boards, finishes or hardware in its posts (only "materiale
 * me cilësi shumë të lartë", "materialet e cilësisë së lartë Europiane"), so the list is empty
 * and the section is hidden. TODO(client): the boards and hardware they use.
 */
export type Material = { name: Text; text: Text; photo?: string; categories?: string[] };

export const materials: Material[] = [];

export function materialsFor(category?: string) {
  return materials.filter((m) => !category || !m.categories || m.categories.includes(category));
}
