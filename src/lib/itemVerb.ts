/**
 * Grammar for sentences built around an item name: "Spices are", "Boarding Pass is".
 * A trailing bracket is ignored, so "Firearms (Guns)" is judged on "Firearms".
 */
const PLURAL_COMPOUNDS = new Set([
  "cake & pie",
  "ground coffee & brewed coffee",
  "ice cream & frozen food",
  "raw meat & seafood",
  "seashells & coral",
  "shampoo and conditioner",
]);

export function isPluralItem(name: string): boolean {
  const base = name.replace(/\s*\([^)]*\)\s*$/, "").trim().toLowerCase();
  return PLURAL_COMPOUNDS.has(base) || (base.endsWith("s") && !base.endsWith("ss"));
}

export const itemVerb = (name: string): "is" | "are" => (isPluralItem(name) ? "are" : "is");
export const itemPronoun = (name: string): "it" | "them" => (isPluralItem(name) ? "them" : "it");
