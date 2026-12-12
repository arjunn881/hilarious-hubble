/**
 * Smart packing list engine for `/packing-list-generator/`.
 *
 * Pure functions, no DOM: the page runs `generatePackingList()` once at build
 * time (so the default list is in the HTML for crawlers and no-JS visitors)
 * and again in the browser whenever the form changes.
 *
 * Entries either point at an item page (`slug`) — so the TSA carry-on /
 * checked verdict and the item's localized name come from the item database —
 * or at a generic clothing/gear label (`key`) translated in `i18n/tools.ts`.
 */

export type Climate = "hot" | "warm" | "mild" | "cold" | "freezing";
export type Activity =
  | "beach"
  | "hiking"
  | "camping"
  | "skiing"
  | "business"
  | "formal"
  | "fitness"
  | "photography"
  | "baby"
  | "pet";
export type BagPlan = "carry-on" | "checked";
export type GroupId = "documents" | "clothing" | "toiletries" | "electronics" | "health" | "gear" | "baby";

export const CLIMATES: Climate[] = ["hot", "warm", "mild", "cold", "freezing"];
export const ACTIVITIES: Activity[] = [
  "beach", "hiking", "camping", "skiing", "business", "formal", "fitness", "photography", "baby", "pet",
];
export const GROUP_ORDER: GroupId[] = ["documents", "clothing", "toiletries", "electronics", "health", "gear", "baby"];

export interface TripInput {
  days: number;
  climate: Climate;
  rain: boolean;
  international: boolean;
  laundry: boolean;
  bag: BagPlan;
  activities: Activity[];
}

export const DEFAULT_TRIP: TripInput = {
  days: 5,
  climate: "warm",
  rain: false,
  international: false,
  laundry: false,
  bag: "carry-on",
  activities: [],
};

export interface PackEntry {
  /** Item page slug, when the thing has a BringOnPlane item page. */
  slug?: string;
  /** Generic label key (`gen.item.<key>`) when it has no item page. */
  key?: string;
  qty: number;
  group: GroupId;
  /** Why it is on the list: activity or condition that triggered it. */
  reason?: Activity | "rain" | "international" | "cold" | "hot";
}

const clampDays = (d: number) => Math.min(30, Math.max(1, Math.round(Number(d) || 1)));

/** Builds a de-duplicated list; the larger quantity wins when a thing is added twice. */
export function generatePackingList(raw: TripInput): PackEntry[] {
  const input: TripInput = { ...raw, days: clampDays(raw.days) };
  const has = (a: Activity) => input.activities.includes(a);
  const cold = input.climate === "cold" || input.climate === "freezing";
  const hot = input.climate === "hot" || input.climate === "warm";
  // Clothing cycle: laundry caps the rotation at 7 days.
  const cycle = input.laundry ? Math.min(input.days, 7) : input.days;

  const out = new Map<string, PackEntry>();
  const add = (e: PackEntry) => {
    const id = e.slug ? `s:${e.slug}` : `k:${e.key}`;
    const prev = out.get(id);
    if (!prev || e.qty > prev.qty) out.set(id, prev ? { ...prev, qty: e.qty } : e);
  };

  // Documents
  if (input.international) {
    add({ slug: "passport", qty: 1, group: "documents", reason: "international" });
    add({ slug: "travel-insurance", qty: 1, group: "documents", reason: "international" });
    add({ slug: "cash", qty: 1, group: "documents", reason: "international" });
  } else {
    add({ slug: "drivers-license", qty: 1, group: "documents" });
  }
  add({ slug: "boarding-pass", qty: 1, group: "documents" });

  // Clothing
  add({ key: "underwear", qty: cycle + 1, group: "clothing" });
  add({ key: "socks", qty: cycle + (cold ? 2 : 1), group: "clothing" });
  add({ key: "tops", qty: Math.max(2, Math.ceil(cycle * (hot ? 1 : 0.8))), group: "clothing" });
  add({ key: "bottoms", qty: Math.max(1, Math.ceil(cycle / 3)), group: "clothing" });
  add({ key: "sleepwear", qty: input.days > 4 ? 2 : 1, group: "clothing" });
  add({ slug: "sneakers", qty: 1, group: "clothing" });
  if (input.climate === "hot") {
    add({ key: "shorts", qty: Math.max(1, Math.ceil(cycle / 2)), group: "clothing", reason: "hot" });
    add({ key: "sunHat", qty: 1, group: "clothing", reason: "hot" });
    add({ key: "sunglasses", qty: 1, group: "clothing", reason: "hot" });
  }
  if (input.climate === "warm") add({ key: "sunglasses", qty: 1, group: "clothing" });
  if (input.climate === "mild") add({ key: "lightJacket", qty: 1, group: "clothing" });
  if (cold) {
    add({ key: "warmCoat", qty: 1, group: "clothing", reason: "cold" });
    add({ key: "sweater", qty: Math.max(1, Math.ceil(cycle / 3)), group: "clothing", reason: "cold" });
    add({ key: "hatGloves", qty: 1, group: "clothing", reason: "cold" });
    add({ slug: "boots", qty: 1, group: "clothing", reason: "cold" });
  }
  if (input.climate === "freezing") add({ key: "thermals", qty: 2, group: "clothing", reason: "cold" });
  if (input.rain) {
    add({ slug: "umbrella", qty: 1, group: "clothing", reason: "rain" });
    add({ key: "rainJacket", qty: 1, group: "clothing", reason: "rain" });
  }

  // Toiletries
  add({ slug: "toothbrush", qty: 1, group: "toiletries" });
  add({ slug: "toothpaste", qty: 1, group: "toiletries" });
  add({ slug: "deodorant", qty: 1, group: "toiletries" });
  add({ slug: "shampoo", qty: 1, group: "toiletries" });
  add({ slug: "lotion", qty: 1, group: "toiletries" });
  add({ slug: "lip-balm", qty: 1, group: "toiletries" });
  add({ slug: "hand-sanitizer", qty: 1, group: "toiletries" });
  if (input.days > 3) add({ slug: "razor", qty: 1, group: "toiletries" });
  if (hot || has("beach") || has("skiing")) add({ slug: "sunscreen", qty: 1, group: "toiletries", reason: has("beach") ? "beach" : "hot" });

  // Electronics
  add({ slug: "smartphone", qty: 1, group: "electronics" });
  add({ slug: "phone-charger", qty: 1, group: "electronics" });
  add({ slug: "power-bank", qty: 1, group: "electronics" });
  add({ slug: "earbuds", qty: 1, group: "electronics" });
  if (input.international) add({ key: "plugAdapter", qty: 1, group: "electronics", reason: "international" });

  // Health
  add({ slug: "prescription-medicine", qty: 1, group: "health" });
  add({ slug: "ibuprofen", qty: 1, group: "health" });
  if (input.days > 3 || has("hiking") || has("camping")) add({ slug: "first-aid-kit", qty: 1, group: "health" });
  if (input.days > 6) add({ slug: "pill-organizer", qty: 1, group: "health" });
  add({ slug: "water-bottle", qty: 1, group: "health" });

  // Activities
  if (has("beach")) {
    add({ key: "swimsuit", qty: input.days > 4 ? 2 : 1, group: "clothing", reason: "beach" });
    add({ key: "sandals", qty: 1, group: "clothing", reason: "beach" });
    add({ key: "beachTowel", qty: 1, group: "gear", reason: "beach" });
    add({ key: "sunglasses", qty: 1, group: "clothing", reason: "beach" });
  }
  if (has("hiking")) {
    add({ slug: "boots", qty: 1, group: "clothing", reason: "hiking" });
    add({ slug: "backpack", qty: 1, group: "gear", reason: "hiking" });
    add({ slug: "trekking-poles", qty: 1, group: "gear", reason: "hiking" });
    add({ slug: "bug-spray", qty: 1, group: "toiletries", reason: "hiking" });
    add({ slug: "flashlight", qty: 1, group: "gear", reason: "hiking" });
  }
  if (has("camping")) {
    add({ slug: "tent", qty: 1, group: "gear", reason: "camping" });
    add({ slug: "sleeping-bag", qty: 1, group: "gear", reason: "camping" });
    add({ slug: "camping-stove", qty: 1, group: "gear", reason: "camping" });
    add({ slug: "tent-stakes", qty: 1, group: "gear", reason: "camping" });
    add({ slug: "multi-tool", qty: 1, group: "gear", reason: "camping" });
    add({ slug: "flashlight", qty: 1, group: "gear", reason: "camping" });
    add({ slug: "bug-spray", qty: 1, group: "toiletries", reason: "camping" });
  }
  if (has("skiing")) {
    add({ slug: "ski-equipment", qty: 1, group: "gear", reason: "skiing" });
    add({ key: "skiWear", qty: 1, group: "clothing", reason: "skiing" });
    add({ key: "thermals", qty: 2, group: "clothing", reason: "skiing" });
    add({ key: "hatGloves", qty: 1, group: "clothing", reason: "skiing" });
    add({ key: "goggles", qty: 1, group: "gear", reason: "skiing" });
  }
  if (has("business")) {
    add({ slug: "laptop", qty: 1, group: "electronics", reason: "business" });
    add({ slug: "laptop-charger", qty: 1, group: "electronics", reason: "business" });
    add({ slug: "suit", qty: 1, group: "clothing", reason: "business" });
    add({ key: "dressShirts", qty: Math.max(1, Math.min(cycle, 5)), group: "clothing", reason: "business" });
    add({ key: "dressShoes", qty: 1, group: "clothing", reason: "business" });
    add({ slug: "belt", qty: 1, group: "clothing", reason: "business" });
  }
  if (has("formal")) {
    add({ key: "formalOutfit", qty: 1, group: "clothing", reason: "formal" });
    add({ key: "dressShoes", qty: 1, group: "clothing", reason: "formal" });
    add({ slug: "jewelry", qty: 1, group: "clothing", reason: "formal" });
    add({ slug: "makeup", qty: 1, group: "toiletries", reason: "formal" });
    add({ slug: "perfume", qty: 1, group: "toiletries", reason: "formal" });
  }
  if (has("fitness")) {
    add({ key: "workoutClothes", qty: Math.max(1, Math.ceil(cycle / 2)), group: "clothing", reason: "fitness" });
    add({ slug: "yoga-mat", qty: 1, group: "gear", reason: "fitness" });
    add({ slug: "jump-rope", qty: 1, group: "gear", reason: "fitness" });
  }
  if (has("photography")) {
    add({ slug: "camera", qty: 1, group: "electronics", reason: "photography" });
    add({ slug: "camera-batteries", qty: 2, group: "electronics", reason: "photography" });
    add({ slug: "tripod", qty: 1, group: "electronics", reason: "photography" });
    add({ slug: "drone", qty: 1, group: "electronics", reason: "photography" });
  }
  if (has("baby")) {
    add({ slug: "diapers", qty: Math.min(60, input.days * 7), group: "baby", reason: "baby" });
    add({ slug: "baby-wipes", qty: Math.max(1, Math.ceil(input.days / 4)), group: "baby", reason: "baby" });
    add({ slug: "baby-formula", qty: 1, group: "baby", reason: "baby" });
    add({ slug: "baby-food", qty: Math.min(30, input.days * 2), group: "baby", reason: "baby" });
    add({ slug: "collapsible-stroller", qty: 1, group: "baby", reason: "baby" });
    add({ slug: "car-seat", qty: 1, group: "baby", reason: "baby" });
    add({ slug: "baby-toy", qty: 2, group: "baby", reason: "baby" });
    add({ key: "babyClothes", qty: input.days * 2, group: "baby", reason: "baby" });
  }
  if (has("pet")) {
    add({ slug: "pet-carrier", qty: 1, group: "gear", reason: "pet" });
    add({ slug: "leash", qty: 1, group: "gear", reason: "pet" });
    add({ slug: "dog-food", qty: 1, group: "gear", reason: "pet" });
    add({ slug: "pet-medication", qty: 1, group: "health", reason: "pet" });
  }

  return [...out.values()];
}

/** Parses `?d=5&c=warm&r=1&i=0&l=0&b=carry-on&a=beach,hiking` into a trip. */
export function tripFromParams(params: URLSearchParams): TripInput | null {
  if (![...params.keys()].some((k) => ["d", "c", "a", "b"].includes(k))) return null;
  const climate = params.get("c") as Climate;
  const bag = params.get("b") as BagPlan;
  const acts = (params.get("a") || "").split(",").filter((a): a is Activity => (ACTIVITIES as string[]).includes(a));
  return {
    days: clampDays(Number(params.get("d") || DEFAULT_TRIP.days)),
    climate: CLIMATES.includes(climate) ? climate : DEFAULT_TRIP.climate,
    rain: params.get("r") === "1",
    international: params.get("i") === "1",
    laundry: params.get("l") === "1",
    bag: bag === "checked" ? "checked" : "carry-on",
    activities: acts,
  };
}

export function tripToParams(trip: TripInput): string {
  const p = new URLSearchParams({
    d: String(trip.days),
    c: trip.climate,
    r: trip.rain ? "1" : "0",
    i: trip.international ? "1" : "0",
    l: trip.laundry ? "1" : "0",
    b: trip.bag,
  });
  if (trip.activities.length) p.set("a", trip.activities.join(","));
  return p.toString();
}
