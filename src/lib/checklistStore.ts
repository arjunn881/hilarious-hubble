/**
 * Shared client-side persistence & rule helpers for BringOnPlane's multi-trip
 * Packing Checklist, Starred Items, Airport-Day Security Mode, Shareable URLs,
 * and Pre-Flight Calendar (.ics) reminders.
 *
 * 100% browser-local (`localStorage` + URL params) — zero backend dependencies.
 */

export type GroupKey =
  | "Documents"
  | "Electronics"
  | "Liquids / Toiletries"
  | "Clothing"
  | "Essentials";

export type RuleStatus = "ALLOWED" | "NOT_ALLOWED" | "RESTRICTED" | "UNKNOWN";

export interface SearchIndexEntry {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug?: string;
  aliases?: string[];
  keywords?: string[];
  carryOn: RuleStatus;
  checked: RuleStatus;
}

export interface ChecklistItemState {
  slug?: string;
  name: string;
  category: GroupKey;
  custom?: boolean;
  checked: boolean;
  qty?: number;
}

export interface TripProfile {
  id: string;
  name: string;
  items: ChecklistItemState[];
  flightDate?: string;
  flightTime?: string;
  updatedAt: string;
}

export interface TripStore {
  activeTripId: string;
  trips: TripProfile[];
}

export type SecurityActionBucket = "liquids" | "electronics" | "batteries" | "medical";

export interface SecurityActionInfo {
  bucket: SecurityActionBucket;
  badge: string;
  reminder: string;
}

export const TRIPS_STORAGE_KEY = "bop_trip_profiles_v1";
export const LEGACY_UNIFIED_KEY = "bop_packing_checklist";
export const LEGACY_ITEM_KEY = "traveler_checklist";
export const FAVORITES_KEY = "traveler_favorites";
export const PWA_DISMISSED_KEY = "bop_pwa_prompt_dismissed";
export const DEFAULT_TRIP_ID = "default-trip";

export const GROUP_ORDER: GroupKey[] = [
  "Documents",
  "Electronics",
  "Liquids / Toiletries",
  "Clothing",
  "Essentials",
];

export const LIQUID_SLUGS = new Set([
  "sunscreen",
  "shampoo",
  "conditioner",
  "toothpaste",
  "perfume",
  "cologne",
  "lotion",
  "deodorant",
  "hand-sanitizer",
  "mouthwash",
  "shaving-cream",
  "beard-oil",
  "baby-lotion",
  "hair-gel",
  "hair-spray",
  "face-wash",
  "dry-shampoo",
  "makeup",
  "mascara",
  "lipstick",
  "nail-polish",
  "peanut-butter",
  "honey",
  "hot-sauce",
  "baby-food",
  "aerosol-insect-repellent",
  "bug-spray",
  "cooking-oil",
  "olive-oil",
  "energy-drink",
  "juice",
  "soda",
  "wine",
  "wine-bottle",
  "beer",
  "whiskey",
  "nail-polish-remover",
  "jam",
  "nutella",
  "maple-syrup",
  "vape-juice",
  "zamzam-water",
  "duty-free-alcohol",
]);

export const MEDICAL_EXEMPT_SLUGS = new Set([
  "baby-formula",
  "baby-milk",
  "breast-milk",
  "formula",
  "liquid-medicine",
  "cough-syrup",
  "insulin",
  "insulin-syringes",
  "syringes",
  "contact-lens-solution",
  "eye-drops",
  "epipen",
  "inhaler",
  "ozempic",
  "nasal-spray",
  "insulin-pump",
]);

export const LARGE_ELECTRONIC_SLUGS = new Set([
  "laptop",
  "ipad",
  "tablet",
  "kindle",
  "e-reader",
  "gaming-console",
  "camera",
  "drone",
  "electric-kettle",
  "hair-dryer",
]);

export const LITHIUM_BATTERY_SLUGS = new Set([
  "power-bank",
  "portable-charger",
  "battery-pack",
  "lithium-batteries",
  "rechargeable-batteries",
  "camera-batteries",
  "camera-battery",
  "vape",
  "e-cigarette",
  "massage-gun",
  "handheld-fan",
  "e-bike-battery",
  "smart-luggage",
]);

export const CLOTHING_SLUGS = new Set([
  "suit",
  "wedding-dress",
  "shoes",
  "sneakers",
  "boots",
  "high-heels",
  "belt",
  "umbrella",
  "bicycle-helmet",
]);

export const STARTER_PRESETS: Record<
  string,
  {
    label: string;
    slugs: string[];
    custom: Array<{ name: string; category: GroupKey; qty?: number }>;
  }
> = {
  weekend: {
    label: "Weekend Carry-On",
    slugs: [
      "passport",
      "laptop",
      "phone-charger",
      "power-bank",
      "sunscreen",
      "toothpaste",
      "deodorant",
      "headphones",
      "shoes",
    ],
    custom: [
      { name: "T-Shirts & Tops", category: "Clothing", qty: 3 },
      { name: "Underwear & Socks", category: "Clothing", qty: 3 },
    ],
  },
  international: {
    label: "International Flight",
    slugs: [
      "passport",
      "boarding-pass",
      "travel-insurance",
      "drivers-license",
      "laptop",
      "phone-charger",
      "power-bank",
      "headphones",
      "prescription-pills",
      "toothpaste",
      "deodorant",
      "water-bottle",
    ],
    custom: [
      { name: "Universal Plug Adapter", category: "Electronics", qty: 1 },
      { name: "Extra Change of Clothes", category: "Clothing", qty: 1 },
    ],
  },
  baby: {
    label: "Traveling with Baby",
    slugs: [
      "baby-formula",
      "breast-milk",
      "baby-food",
      "baby-wipes",
      "diapers",
      "collapsible-stroller",
      "passport",
      "power-bank",
      "prescription-pills",
    ],
    custom: [
      { name: "Extra Infant Outfits", category: "Clothing", qty: 3 },
      { name: "Changing Pad & Pacifiers", category: "Essentials", qty: 2 },
    ],
  },
  beach: {
    label: "Beach Vacation",
    slugs: [
      "passport",
      "sunscreen",
      "lotion",
      "water-bottle",
      "camera",
      "power-bank",
      "phone-charger",
      "shoes",
    ],
    custom: [
      { name: "Swimsuits", category: "Clothing", qty: 2 },
      { name: "Sunglasses & Sun Hat", category: "Clothing", qty: 1 },
      { name: "Quick-Dry Beach Towel", category: "Essentials", qty: 1 },
    ],
  },
  business: {
    label: "Business Trip",
    slugs: [
      "passport",
      "boarding-pass",
      "laptop",
      "laptop-charger",
      "power-bank",
      "headphones",
      "suit",
      "shoes",
      "cologne",
      "deodorant",
    ],
    custom: [{ name: "Button-Down Shirts", category: "Clothing", qty: 3 }],
  },
};

export function clampQty(raw: unknown): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 1) return 1;
  return Math.min(99, Math.floor(n));
}

export function normalizeGroup(rawCat: string | undefined, slug?: string): GroupKey {
  if (slug && CLOTHING_SLUGS.has(slug)) return "Clothing";
  const c = (rawCat || "").toLowerCase().trim();
  if (c === "documents" || c === "document") return "Documents";
  if (c === "electronics" || c === "electronic" || c === "tech") return "Electronics";
  if (
    c === "liquids / toiletries" ||
    c === "liquids" ||
    c === "personal care" ||
    c === "personal-care" ||
    c === "beauty" ||
    c === "medicine" ||
    c === "health"
  ) {
    return "Liquids / Toiletries";
  }
  if (c === "clothing") return "Clothing";
  return "Essentials";
}

export function formatSlugFallbackName(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function customKey(name: string): string {
  return "c:" + name.trim().toLowerCase();
}

export function emitStorageUpdated(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("bop:storageupdated"));
  }
}

export function getFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((s): s is string => typeof s === "string") : [];
  } catch {
    return [];
  }
}

export function sanitizeItemList(items: ChecklistItemState[]): ChecklistItemState[] {
  return items
    .filter((it) => it && typeof it.name === "string" && it.name.trim().length > 0)
    .map((it) => ({
      ...(it.slug ? { slug: String(it.slug).trim().toLowerCase() } : {}),
      name: String(it.name).trim(),
      category: normalizeGroup(it.category, it.slug),
      custom: Boolean(it.custom || !it.slug),
      checked: Boolean(it.checked),
      qty: clampQty(it.qty),
    }));
}

export function loadTripStore(): TripStore {
  const now = new Date().toISOString();
  if (typeof window === "undefined") {
    return {
      activeTripId: DEFAULT_TRIP_ID,
      trips: [{ id: DEFAULT_TRIP_ID, name: "Default Trip", items: [], updatedAt: now }],
    };
  }

  let parsedStore: TripStore | null = null;
  try {
    const raw = localStorage.getItem(TRIPS_STORAGE_KEY);
    if (raw) {
      const candidate = JSON.parse(raw);
      if (candidate && Array.isArray(candidate.trips) && candidate.trips.length > 0) {
        parsedStore = {
          activeTripId: String(candidate.activeTripId || candidate.trips[0].id || DEFAULT_TRIP_ID),
          trips: candidate.trips.map((trip: any, idx: number) => ({
            id: String(trip.id || `trip-${idx + 1}`),
            name: String(trip.name || `Trip ${idx + 1}`).trim() || `Trip ${idx + 1}`,
            items: Array.isArray(trip.items) ? sanitizeItemList(trip.items) : [],
            flightDate: typeof trip.flightDate === "string" ? trip.flightDate : "",
            flightTime: typeof trip.flightTime === "string" ? trip.flightTime : "09:00",
            updatedAt: typeof trip.updatedAt === "string" ? trip.updatedAt : now,
          })),
        };
      }
    }
  } catch {}

  if (parsedStore) {
    if (!parsedStore.trips.some((t) => t.id === parsedStore!.activeTripId)) {
      parsedStore.activeTripId = parsedStore.trips[0].id;
    }
    return parsedStore;
  }

  // Migrate legacy single-list keys seamlessly into "Default Trip"
  let initialItems: ChecklistItemState[] = [];
  let unifiedCleared = false;
  try {
    const rawUnified = localStorage.getItem(LEGACY_UNIFIED_KEY);
    if (rawUnified) {
      const parsed = JSON.parse(rawUnified);
      unifiedCleared = Boolean(parsed?.cleared);
      if (Array.isArray(parsed?.items)) {
        initialItems = sanitizeItemList(parsed.items);
      }
    }
  } catch {}

  try {
    const legacyArr = JSON.parse(localStorage.getItem(LEGACY_ITEM_KEY) || "[]");
    if (Array.isArray(legacyArr) && legacyArr.length > 0 && !unifiedCleared) {
      legacyArr.forEach((leg: any) => {
        if (!leg || !leg.id) return;
        const slug = String(leg.id).trim().toLowerCase();
        if (!initialItems.some((x) => x.slug === slug)) {
          initialItems.push({
            slug,
            name: String(leg.name || formatSlugFallbackName(slug)),
            category: normalizeGroup(leg.category, slug),
            custom: false,
            checked: Boolean(leg.checkedOff),
            qty: 1,
          });
        }
      });
    }
  } catch {}

  const freshStore: TripStore = {
    activeTripId: DEFAULT_TRIP_ID,
    trips: [
      {
        id: DEFAULT_TRIP_ID,
        name: "Default Trip",
        items: initialItems,
        flightDate: "",
        flightTime: "09:00",
        updatedAt: now,
      },
    ],
  };

  return freshStore;
}

export function getActiveTrip(store: TripStore): TripProfile {
  return store.trips.find((t) => t.id === store.activeTripId) || store.trips[0];
}

export function saveTripStore(store: TripStore): void {
  if (typeof window === "undefined") return;
  const active = getActiveTrip(store);
  try {
    localStorage.setItem(TRIPS_STORAGE_KEY, JSON.stringify(store));
    localStorage.setItem(
      LEGACY_UNIFIED_KEY,
      JSON.stringify({
        items: active.items,
        cleared: active.items.length === 0,
      })
    );
  } catch {}
  emitStorageUpdated();
}

export function getActiveChecklistCount(): number {
  const store = loadTripStore();
  return getActiveTrip(store).items.length;
}

export function isItemInActiveChecklist(slug: string): boolean {
  const target = slug.trim().toLowerCase();
  const store = loadTripStore();
  const active = getActiveTrip(store);
  if (active.items.some((x) => x.slug === target)) return true;
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_ITEM_KEY) || "[]");
    if (Array.isArray(legacy) && legacy.some((x: any) => x && x.id === target)) return true;
  } catch {}
  return false;
}

export function addItemToActiveChecklist(item: {
  slug: string;
  name: string;
  category: string;
  carryOn?: string;
  checked?: string;
}): void {
  if (typeof window === "undefined") return;
  const slug = item.slug.trim().toLowerCase();
  const store = loadTripStore();
  const active = getActiveTrip(store);

  if (!active.items.some((entry) => entry.slug === slug)) {
    active.items.push({
      slug,
      name: item.name,
      category: normalizeGroup(item.category, slug),
      custom: false,
      checked: false,
      qty: 1,
    });
    active.updatedAt = new Date().toISOString();
  }

  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_ITEM_KEY) || "[]");
    const list = Array.isArray(legacy) ? legacy : [];
    if (!list.some((entry: any) => entry && entry.id === slug)) {
      list.push({
        id: slug,
        name: item.name,
        category: item.category,
        carryOn: item.carryOn || "UNKNOWN",
        checked: item.checked || "UNKNOWN",
        checkedOff: false,
      });
      localStorage.setItem(LEGACY_ITEM_KEY, JSON.stringify(list));
    }
  } catch {}

  saveTripStore(store);
}

export function removeItemFromActiveChecklist(slug: string): void {
  if (typeof window === "undefined") return;
  const target = slug.trim().toLowerCase();
  if (!target) return;

  const store = loadTripStore();
  const active = getActiveTrip(store);
  const nextItems = active.items.filter((entry) => (entry.slug || "").toLowerCase() !== target);
  if (nextItems.length !== active.items.length) {
    active.items = nextItems;
    active.updatedAt = new Date().toISOString();
  }

  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_ITEM_KEY) || "[]");
    if (Array.isArray(legacy)) {
      const filtered = legacy.filter((entry: any) => entry && String(entry.id || "").toLowerCase() !== target);
      localStorage.setItem(LEGACY_ITEM_KEY, JSON.stringify(filtered));
    }
  } catch {}

  saveTripStore(store);
}

export function buildPresetItems(
  presetKey: string,
  dbMap: Map<string, SearchIndexEntry>,
  /** Native names for the preset's custom rows (non-English pages). */
  customName: (name: string) => string = (name) => name
): ChecklistItemState[] {
  const preset = STARTER_PRESETS[presetKey] || STARTER_PRESETS.weekend;
  const list: ChecklistItemState[] = [];
  preset.slugs.forEach((slug) => {
    const db = dbMap.get(slug);
    list.push({
      slug,
      name: db ? db.name : formatSlugFallbackName(slug),
      category: normalizeGroup(db?.categorySlug || db?.category, slug),
      custom: false,
      checked: false,
      qty: 1,
    });
  });
  preset.custom.forEach((c) => {
    list.push({
      name: customName(c.name),
      category: c.category,
      custom: true,
      checked: false,
      qty: clampQty(c.qty),
    });
  });
  return list;
}

export function buildShareQueryString(
  items: ChecklistItemState[],
  tripName?: string
): string {
  const itemTokens: string[] = [];
  const customTokens: string[] = [];
  const checkedTokens: string[] = [];

  items.forEach((i) => {
    const q = clampQty(i.qty);
    if (i.slug && !i.custom) {
      itemTokens.push(q > 1 ? `${i.slug}:${q}` : i.slug);
      if (i.checked) checkedTokens.push(i.slug);
    } else {
      customTokens.push(q > 1 ? `${i.name}|${i.category}|${q}` : `${i.name}|${i.category}`);
      if (i.checked) checkedTokens.push(customKey(i.name));
    }
  });

  const params = new URLSearchParams();
  if (itemTokens.length > 0) params.set("items", itemTokens.join(","));
  if (customTokens.length > 0) params.set("custom", customTokens.join(","));
  if (checkedTokens.length > 0) params.set("checked", checkedTokens.join(","));
  if (tripName && tripName !== "Default Trip" && items.length > 0) {
    params.set("trip", tripName);
  }

  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export function parseFromSearchParams(
  search: string,
  dbMap: Map<string, SearchIndexEntry>
): { items: ChecklistItemState[]; tripName: string } | null {
  const params = new URLSearchParams(search);
  const itemsParam = params.get("items");
  const customParam = params.get("custom");
  const checkedParam = params.get("checked");
  const tripParam = (params.get("trip") || "").trim();

  if (!itemsParam && !customParam) return null;

  const checkedSet = new Set(
    (checkedParam || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  );

  const loaded: ChecklistItemState[] = [];
  const seenSlugs = new Set<string>();

  if (itemsParam) {
    itemsParam.split(",").forEach((raw) => {
      const token = raw.trim();
      if (!token) return;
      const parts = token.split(":");
      const slug = parts[0].trim().toLowerCase();
      const qty = parts.length > 1 ? clampQty(parts[1]) : 1;
      if (!slug || seenSlugs.has(slug)) return;
      seenSlugs.add(slug);
      const db = dbMap.get(slug);
      loaded.push({
        slug,
        name: db ? db.name : formatSlugFallbackName(slug),
        category: normalizeGroup(db?.categorySlug || db?.category, slug),
        custom: false,
        checked: checkedSet.has(slug),
        qty,
      });
    });
  }

  if (customParam) {
    customParam.split(",").forEach((raw) => {
      const parts = raw.split("|");
      const name = (parts[0] || "").trim();
      const rawCat = (parts[1] || "Essentials").trim();
      const qty = parts.length > 2 ? clampQty(parts[2]) : 1;
      if (!name) return;
      loaded.push({
        name,
        category: normalizeGroup(rawCat),
        custom: true,
        checked: checkedSet.has(customKey(name)),
        qty,
      });
    });
  }

  return {
    items: loaded,
    tripName: tripParam || "Shared Trip",
  };
}

export function getAirportSecurityAction(
  entry: ChecklistItemState,
  db?: SearchIndexEntry
): SecurityActionInfo | null {
  const slug = (entry.slug || "").toLowerCase();
  const catSlug = (db?.categorySlug || db?.category || "").toLowerCase();
  const nameLower = (entry.name || "").toLowerCase();

  if (
    MEDICAL_EXEMPT_SLUGS.has(slug) ||
    /\b(formula|breast\s*milk|insulin|epipen|cough\s*syrup|eye\s*drop|contact\s*lens\s*solution|liquid\s*medic)\b/i.test(
      nameLower
    )
  ) {
    return {
      bucket: "medical",
      badge: "Medical / Baby Exempt",
      reminder:
        "Declare baby formula, breast milk, or medically necessary liquids (>3.4 oz / 100 ml OK) to TSA before X-ray screening.",
    };
  }

  if (
    LITHIUM_BATTERY_SLUGS.has(slug) ||
    /\b(power\s*bank|portable\s*charger|battery\s*pack|lithium|spare\s*batter|vape|e-?cig)\b/i.test(
      nameLower
    )
  ) {
    return {
      bucket: "batteries",
      badge: "Power Bank / Lithium",
      reminder:
        "Keep in carry-on only (never checked bags) with terminals protected; international flights cap personal power banks at 2 units.",
    };
  }

  if (
    LARGE_ELECTRONIC_SLUGS.has(slug) ||
    /\b(laptop|macbook|ipad|tablet|kindle|e-?reader|playstation|xbox|nintendo|switch|gaming\s*console|dslr|camera|drone)\b/i.test(
      nameLower
    )
  ) {
    return {
      bucket: "electronics",
      badge: "Large Electronic (>Phone)",
      reminder:
        "Pull devices larger than a cell phone out of your carry-on into a separate bin unless your lane uses 3D CT scanners.",
    };
  }

  const isLiquidCat =
    catSlug === "liquids" ||
    catSlug === "beauty" ||
    (LIQUID_SLUGS.has(slug) && slug !== "water-bottle" && slug !== "shampoo-bar");

  if (
    isLiquidCat ||
    /\b(liquid|sunscreen|shampoo|conditioner|lotion|perfume|cologne|toothpaste|sanitizer|mouthwash|aerosol|cream|gel|serum)\b/i.test(
      nameLower
    )
  ) {
    if (slug === "water-bottle" || slug === "shampoo-bar") return null;
    return {
      bucket: "liquids",
      badge: "3-1-1 Liquid / Gel",
      reminder:
        "Pack in ≤3.4 oz (100 ml) containers inside one clear 1-quart zip bag and pull out for screening at standard X-ray lanes.",
    };
  }

  return null;
}

function escapeIcsText(val: string): string {
  return String(val || "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function formatIcsLocalTimestamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    date.getFullYear().toString() +
    pad(date.getMonth() + 1) +
    pad(date.getDate()) +
    "T" +
    pad(date.getHours()) +
    pad(date.getMinutes()) +
    "00"
  );
}

export function buildFlightReminderCalendar(options: {
  flightDate: string;
  flightTime?: string;
  tripName: string;
  items: ChecklistItemState[];
  dbMap: Map<string, SearchIndexEntry>;
  shareUrl: string;
  /** Page strings (i18n/checklistTool.ts) so the reminder is in the page's language. */
  tr: (key: string, vars?: Record<string, string | number>) => string;
  /** Localized label for a carry-on / checked status. */
  statusLabel: (status: RuleStatus) => string;
  dateLocale: string;
}): {
  icsContent: string;
  googleCalendarUrl: string;
  reminderDateLabel: string;
} {
  const timeStr = /^\d{2}:\d{2}$/.test(options.flightTime || "")
    ? (options.flightTime as string)
    : "09:00";
  const parts = options.flightDate.split("-").map((n) => parseInt(n, 10));
  const [hh, mm] = timeStr.split(":").map((n) => parseInt(n, 10));

  const flightDt =
    parts.length === 3 && !parts.some(Number.isNaN)
      ? new Date(parts[0], parts[1] - 1, parts[2], hh || 9, mm || 0, 0)
      : new Date(Date.now() + 48 * 3600 * 1000);

  const reminderStart = new Date(flightDt.getTime() - 24 * 3600 * 1000);
  const reminderEnd = new Date(reminderStart.getTime() + 30 * 60 * 1000);

  const flaggedLines: string[] = [];
  options.items.forEach((entry) => {
    const db = entry.slug ? options.dbMap.get(entry.slug) : undefined;
    const action = getAirportSecurityAction(entry, db);
    const qtyPrefix = clampQty(entry.qty) > 1 ? `${clampQty(entry.qty)}x ` : "";
    if (action) {
      flaggedLines.push(`• ${qtyPrefix}${entry.name} [${options.tr(`sec.${action.bucket}`)}]`);
    } else if (db && (db.carryOn !== "ALLOWED" || db.checked !== "ALLOWED")) {
      flaggedLines.push(
        `• ${qtyPrefix}${entry.name} [${options.tr("cal.bags", { a: options.statusLabel(db.carryOn), b: options.statusLabel(db.checked) })}]`
      );
    }
  });

  const { tr } = options;
  const summary = tr("cal.title", { name: options.tripName });
  const detailsLines = [
    tr("cal.trip", { name: options.tripName, n: options.items.length }),
    "",
    flaggedLines.length > 0
      ? tr("cal.flagged")
      : tr("cal.none"),
    ...(flaggedLines.length > 0
      ? flaggedLines
      : [`• ${tr("cal.noneLine")}`]),
    "",
    tr("cal.open", { url: options.shareUrl }),
  ];
  const plainDetails = detailsLines.join("\n");

  const startStamp = formatIcsLocalTimestamp(reminderStart);
  const endStamp = formatIcsLocalTimestamp(reminderEnd);
  const dtStamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const uid = `bop-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@bringonplane.com`;

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//BringOnPlane//TSA Multi-Trip Packing Checklist//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${startStamp}`,
    `DTEND:${endStamp}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(plainDetails)}`,
    `URL:${escapeIcsText(options.shareUrl)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  const gcalParams = new URLSearchParams({
    action: "TEMPLATE",
    text: summary,
    dates: `${startStamp}/${endStamp}`,
    details: plainDetails,
  });

  return {
    icsContent,
    googleCalendarUrl: `https://calendar.google.com/calendar/render?${gcalParams.toString()}`,
    reminderDateLabel: reminderStart.toLocaleString(options.dateLocale, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }),
  };
}
