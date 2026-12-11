/**
 * Guides that answer the same question as an item page ("Can you bring X on a
 * plane?"). The item page is the quick verdict (status, limits, airline and
 * country rules); the guide is the long read (why the rule exists, customs by
 * country, real checkpoint experience). Both pages link to each other with
 * that split spelled out, so they stop competing for the same query.
 */
export const GUIDE_TO_ITEM: Record<string, string> = {
  "apple-airtag-on-plane": "airtag",
  "bananas-on-plane": "bananas",
  "batteries-on-plane": "lithium-batteries",
  "beard-trimmer-on-plane": "beard-trimmer",
  "box-cutter-on-plane": "utility-knife",
  "candles-on-plane": "candles",
  "candy-on-plane": "candy",
  "cigarettes-on-plane": "cigarettes",
  "dog-food-on-plane": "dog-food",
  "dumbbells-on-plane": "dumbbells",
  "electric-toothbrush-on-plane": "electric-toothbrush",
  "extension-cord-on-plane": "extension-cord",
  "flying-with-medication": "prescription-medicine",
  "flying-with-medication-guidelines": "prescription-medicine",
  "honey-on-plane": "honey",
  "hot-sauce-on-plane": "hot-sauce",
  "jump-rope-on-plane": "jump-rope",
  "laptop-charger-on-plane": "laptop-charger",
  "laptop-on-plane": "laptop",
  "lighter-on-plane": "lighter",
  "lithium-battery-rules": "lithium-batteries",
  "matches-on-plane": "matches",
  "melatonin-on-plane": "melatonin",
  "mouthwash-on-plane": "mouthwash",
  "nicotine-pouches-on-plane": "nicotine-pouches",
  "perfume-on-plane": "perfume",
  "power-bank-on-plane": "power-bank",
  "protein-bars-on-plane": "protein-bars",
  "protein-powder-on-plane": "protein-powder",
  "screwdriver-on-plane": "screwdriver",
  "shampoo-bars-on-plane": "shampoo-bar",
  "shampoo-on-plane": "shampoo",
  "shoes-in-carry-on": "shoes",
  "sunscreen-on-plane": "sunscreen",
  "tent-stakes-on-plane": "tent-stakes",
  "traveling-with-baby-formula": "baby-formula",
  "traveling-with-lithium-batteries": "lithium-batteries",
  "tweezers-on-plane": "tweezers",
  "why-peanut-butter-is-liquid-tsa": "peanut-butter",
};

export function getGuidesForItem(itemSlug: string): string[] {
  return Object.entries(GUIDE_TO_ITEM)
    .filter(([, item]) => item === itemSlug)
    .map(([guide]) => guide);
}
