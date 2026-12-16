/**
 * AffiliateConfig.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Central configuration for the BringOnPlane monetization layer.
 *
 * HOW TO UPDATE:
 *   • Swap tracking IDs only here — no page or component files need touching.
 *   • Add new keyword triggers to KEYWORD_CTAs.
 *   • Add new airline slug → luggage brand mappings to AIRLINE_LUGGAGE_MAP.
 *
 * INVARIANT: This file contains ZERO runtime logic. It is pure static config
 * read at build time by the three monetization Astro components.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ─── § 0. New typed affiliate matrix ─────────────────────────────────────────

export type RegionCode = "ASIA" | "NA" | "EU" | "GLOBAL";
export type PageContext = "ITEM_ALLOWED" | "ITEM_RESTRICTED" | "GUIDE_DEST" | "AIRLINE" | "CHECKLIST";

export interface AffiliateOffer {
  id: string;
  name: string;
  category: "FLIGHTS" | "HOTELS" | "ESIM" | "INSURANCE" | "STORAGE" | "TRANSFERS" | "ACTIVITIES" | "COMPENSATION";
  baseUrl: string;
  ctaLabel: string;
  pitch: string;
  regions: RegionCode[];
  contexts: PageContext[];
  priority: number;
}

export const KIWI_AFFILIATE_LINKS = {
  // Country / Market Specific
  US: "https://kiwi.tpk.lu/PRoNbR8A",
  GB: "https://kiwi.tpk.lu/zdAwHpk4",
  UK: "https://kiwi.tpk.lu/zdAwHpk4",
  IN: "https://kiwi.tpk.lu/suZfzffW",
  CZ: "https://kiwi.tpk.lu/4JJAeyYQ",
  FI: "https://kiwi.tpk.lu/j9t7bFL8",
  IT: "https://kiwi.tpk.lu/3cbh2gXF",
  DK: "https://kiwi.tpk.lu/k5RXUFYd",
  DA: "https://kiwi.tpk.lu/k5RXUFYd",
  DE: "https://kiwi.tpk.lu/FNBUJmy6",
  NL: "https://kiwi.tpk.lu/U42dntOs",
  PL: "https://kiwi.tpk.lu/bIz4CwgC",
  BR: "https://kiwi.tpk.lu/xF6eey3B",
  ES: "https://kiwi.tpk.lu/tBWe6mTP",
  FR: "https://kiwi.tpk.lu/47KJwXAa",
  // Route & Intent Specific
  countryToCountry: "https://kiwi.tpk.lu/7m9bs2Ap",
  lastMinute: "https://kiwi.tpk.lu/JFMOmSVL",
  // Default Global Fallback (US EN)
  default: "https://kiwi.tpk.lu/PRoNbR8A",
} as const;

export const TRAVELPAYOUTS_CONFIG = {
  marker: "778331.BringonPlane",
  trs: "574616",
  campaignId: "111",
  promoId: "3414",
  scriptBase: "/api/tp/content",
  directFallbackBase: "https://tpwdg.com/content",
} as const;

/**
 * Travelpayouts short links for the insurance and extra eSIM programs.
 * Join each program in the Travelpayouts dashboard, create a short link
 * (Tools → Link generator) and paste it here. An empty string keeps that
 * offer hidden everywhere, so nothing unearning or broken goes live.
 */
export const NEW_PARTNER_LINKS: Record<"ekta" | "airalo" | "visitorsCoverage" | "compensair" | "getTransfer" | "priorityPass", string> = {
  /** EKTA travel insurance (worldwide) — e.g. "https://ekta.tpk.lu/xxxx" */
  ekta: "",
  /** Airalo eSIM — e.g. "https://airalo.tpk.lu/xxxx" */
  airalo: "",
  /** VisitorsCoverage travel insurance (travellers from 175+ countries) — e.g. "https://visitorscoverage.tpk.lu/xxxx" */
  visitorsCoverage: "https://visitorscoverage.tpk.lu/RbwdiXvr",
  /** Compensair flight delay claims (airline pages) */
  compensair: "https://compensair.tpk.lu/Vn42pNC6",
  /** GetTransfer airport rides (airline pages) */
  getTransfer: "https://gettransfer.tpk.lu/RdWd7gre",
  /** Priority Pass airport lounges (airline pages) — e.g. "https://prioritypass.tpk.lu/xxxx" */
  priorityPass: "",
};

/** The insurance link used sitewide: EKTA if set, otherwise VisitorsCoverage. */
export const INSURANCE_LINK = NEW_PARTNER_LINKS.ekta || NEW_PARTNER_LINKS.visitorsCoverage;
export const INSURANCE_BRAND = NEW_PARTNER_LINKS.ekta ? "EKTA" : "VisitorsCoverage";
const INSURANCE_PITCH = NEW_PARTNER_LINKS.ekta
  ? "Medical, trip delay and lost baggage cover for trips worldwide, bought online in minutes."
  : "Compare travel medical and trip insurance plans from leading insurers. Quote and buy in about 5 minutes.";

export const AFFILIATE_MATRIX: AffiliateOffer[] = [
  {
    id: "kiwi_flights",
    name: "Kiwi.com",
    category: "FLIGHTS",
    baseUrl: KIWI_AFFILIATE_LINKS.default,
    ctaLabel: "Find cheapest flights →",
    pitch: "Kiwi's unique combination search finds the cheapest fares across airlines.",
    regions: ["ASIA", "EU", "NA", "GLOBAL"],
    contexts: ["ITEM_ALLOWED", "GUIDE_DEST", "AIRLINE", "CHECKLIST"],
    priority: 1,
  },
  {
    id: "yesim",
    name: "Yesim",
    category: "ESIM",
    baseUrl: "https://yesim.tpk.lu/nSZQQkYX",
    ctaLabel: "Get a travel eSIM →",
    pitch: "Instant eSIM mobile data in 160+ countries — activate before you fly.",
    regions: ["ASIA", "NA", "EU", "GLOBAL"],
    contexts: ["ITEM_ALLOWED", "GUIDE_DEST", "CHECKLIST"],
    priority: 2,
  },
  ...(INSURANCE_LINK
    ? [{
        id: "partner_insurance",
        name: `${INSURANCE_BRAND} Travel Insurance`,
        category: "INSURANCE" as const,
        baseUrl: INSURANCE_LINK,
        ctaLabel: "Compare travel insurance →",
        pitch: INSURANCE_PITCH,
        regions: ["ASIA", "NA", "EU", "GLOBAL"] as RegionCode[],
        contexts: ["GUIDE_DEST", "CHECKLIST"] as PageContext[],
        priority: 2,
      }]
    : []),
  {
    id: "klook",
    name: "Klook",
    category: "ACTIVITIES",
    baseUrl: "https://klook.tpk.lu/sp5LYIRr",
    ctaLabel: "Book airport trains & passes →",
    pitch: "Discounted airport express train passes, tickets, and travel experiences worldwide.",
    regions: ["ASIA", "EU", "NA", "GLOBAL"],
    contexts: ["GUIDE_DEST", "CHECKLIST"],
    priority: 2,
  },
  {
    id: "radical_storage",
    name: "Radical Storage",
    category: "STORAGE",
    baseUrl: "https://radicalstorage.tpk.lu/7bh3hKRs",
    ctaLabel: "Store luggage near the airport →",
    pitch: "Secure luggage storage near airports and train stations in 500+ cities.",
    regions: ["EU", "NA", "ASIA", "GLOBAL"],
    contexts: ["ITEM_RESTRICTED", "AIRLINE"],
    priority: 1,
  },
  {
    id: "airhelp",
    name: "AirHelp",
    category: "COMPENSATION",
    baseUrl: "https://airhelp.tpk.lu/MotuJQgD",
    ctaLabel: "Check flight compensation →",
    pitch: "Check if the airline owes you up to $650 / €600 for delayed or cancelled flights.",
    regions: ["EU", "NA", "GLOBAL"],
    contexts: ["AIRLINE"],
    priority: 1,
  },
  {
    id: "klook_insurance",
    name: "Klook Travel Insurance",
    category: "INSURANCE",
    baseUrl: "https://klook.tpk.lu/sp5LYIRr",
    ctaLabel: "Get travel insurance →",
    pitch: "Comprehensive travel medical & trip protection — instant policy for international travellers.",
    regions: ["EU", "ASIA", "NA", "GLOBAL"],
    contexts: ["GUIDE_DEST", "CHECKLIST"],
    priority: 3,
  },
  {
    id: "kiwitaxi",
    name: "Kiwitaxi",
    category: "TRANSFERS",
    baseUrl: "https://kiwitaxi.tpk.lu/lTXByX4t",
    ctaLabel: "Pre-book airport transfer →",
    pitch: "Pre-book a private airport taxi or shuttle with meet-and-greet in 100+ countries.",
    regions: ["EU", "ASIA", "NA", "GLOBAL"],
    contexts: ["CHECKLIST", "GUIDE_DEST"],
    priority: 3,
  },
  {
    id: "trip_hotels",
    name: "Trip.com Hotels",
    category: "HOTELS",
    baseUrl: "https://trip.tpk.lu/mHFQmo30",
    ctaLabel: "Compare airport & city hotels →",
    pitch: "Compare flexible airport-adjacent hotels, downtown stays, and multi-night bundle rates worldwide.",
    regions: ["NA", "EU", "ASIA", "GLOBAL"],
    contexts: ["GUIDE_DEST"],
    priority: 3,
  },
];

// ─── § 1. Tracking IDs ───────────────────────────────────────────────────────

/** Amazon Associates tag for USA & international visitors (amazon.com) */
export const AMAZON_TAG_US = "bringonplan01-20";
export const AMAZON_DOMAIN_US = "amazon.com";

/** Amazon Associates tag for Indian visitors (amazon.in) */
export const AMAZON_TAG_IN = "arjunanayak-21";
export const AMAZON_DOMAIN_IN = "amazon.in";

/** Default Amazon store domain and tag (USA & international visitors). */
export const AMAZON_TAG = AMAZON_TAG_US;
export const AMAZON_DOMAIN = AMAZON_DOMAIN_US;

/**
 * ShareASale / Impact publisher IDs — kept here for future use.
 * These are not yet active; wire them up when you have an approved account.
 */
export const PARTNER_IDS = {
  /** Airalo eSIM — affiliate network: Impact */
  airalo: "AIRALO_IMPACT_ID",
  /** Holafly eSIM — direct referral */
  holafly: "HOLAFLY_REF_CODE",
  /** World Nomads travel insurance — ShareASale */
  worldNomads: "WORLD_NOMADS_SHAREASALE_ID",
  /** Allianz travel insurance — direct / CJ */
  allianz: "ALLIANZ_CJ_ID",
} as const;

// ─── § 2. Keyword → CTA Dictionary (Module A) ────────────────────────────────

/**
 * Each entry maps a set of match terms to a CTA that `TsaGearSuggester` renders.
 *
 * Priority: first match wins.
 *   - `matchTerms` are checked (case-insensitive) against the item name,
 *     category, and keywords array.
 *   - `amazonSearch` is the search query forwarded to Amazon.
 */
export interface KeywordCta {
  /** Substrings that trigger this CTA (lowercased, checked against item signals). */
  matchTerms: string[];
  /** Emoji + short button label shown to the user. */
  label: string;
  /** Amazon search query — avoids 404s, always shows live stock. */
  amazonSearch: string;
  /** One-line reason shown as tooltip / sub-text. */
  why: string;
  /** Optional badge label. */
  badge?: string;
}

export const KEYWORD_CTAs: KeywordCta[] = [
  // ── Liquids / Gels / Creams ──────────────────────────────────────────────
  {
    matchTerms: [
      "liquid", "gel", "cream", "lotion", "serum", "shampoo", "conditioner",
      "soap", "toothpaste", "sunscreen", "moisturizer", "toner", "perfume",
      "cologne", "fragrance", "mouthwash", "sanitizer", "spray",
    ],
    label: "Buy TSA-Approved Travel Bottle Kits on Amazon",
    amazonSearch: "tsa approved travel bottles set leak proof silicone 3.4 oz 100ml",
    why: "Transfers your product into a cabin-safe 100 ml bottle that clears the TSA 3-1-1 rule every time.",
    badge: "TSA Essential",
  },
  // ── Overweight / Luggage / Heavy items ──────────────────────────────────
  {
    matchTerms: [
      "overweight", "heavy", "luggage", "suitcase", "baggage", "bag",
      "duffel", "duffle", "backpack", "trolley", "scale",
    ],
    label: "Get a Digital Luggage Scale on Amazon to Avoid Fees",
    amazonSearch: "portable digital luggage scale travel weight accurate 50kg",
    why: "Weigh your bag before the airport and avoid surprise overweight fees at the check-in counter.",
    badge: "Must-Have",
  },
  // ── Electronics / Gadgets / Lithium batteries ───────────────────────────
  {
    matchTerms: [
      "power bank", "charger", "laptop", "tablet", "camera", "drone",
      "battery", "electronic", "gadget", "cable", "adapter",
    ],
    label: "Shop Airline-Safe Power Banks on Amazon",
    amazonSearch: "airline approved power bank portable charger carry on under 100wh",
    why: "FAA-compliant power banks (under 100Wh) must travel in carry-on — find safe, certified options.",
    badge: "Airline Safe",
  },
  // ── Sharp / Tools ────────────────────────────────────────────────────────
  {
    matchTerms: ["knife", "scissors", "razor", "blade", "tool", "sharp"],
    label: "Shop TSA-Compliant Travel Tool Sets on Amazon",
    amazonSearch: "tsa compliant travel multi-tool keychain safety kit",
    why: "Keep tools that comply with TSA blade-length rules — skip the checkpoint confiscation.",
    badge: "Travel Safe",
  },
  // ── Medicine / Health ────────────────────────────────────────────────────
  {
    matchTerms: ["medicine", "medication", "pill", "tablet", "prescription", "health", "first aid"],
    label: "Shop Compact Travel Pill Organizers on Amazon",
    amazonSearch: "travel pill organizer moisture proof compact case 7 day",
    why: "Keep prescriptions organised, dry, and accessible at security checkpoints.",
    badge: "Travel Pick",
  },
];

// ─── § 3. Airline Slug → Luggage Brand Map (Module B) ────────────────────────

export interface LuggageBrand {
  /** Brand name shown in the CTA. */
  name: string;
  /** Affiliate search term forwarded to Amazon. */
  amazonSearch: string;
  /** One-line pitch. */
  pitch: string;
}

/**
 * Maps an airline slug to a curated carry-on brand recommendation.
 * Brands are chosen to match each airline's exact size restrictions.
 * Add slugs as needed; unmapped airlines fall back to LUGGAGE_FALLBACK.
 */
export const AIRLINE_LUGGAGE_MAP: Record<string, LuggageBrand> = {
  // Samsonite for size-strict European carriers
  "ryanair": {
    name: "Samsonite",
    amazonSearch: "samsonite ryanair cabin bag 40x30x20 underseat",
    pitch: "Guaranteed to fit Ryanair's 40×30×20 cm under-seat personal item slot.",
  },
  "lufthansa": {
    name: "Samsonite",
    amazonSearch: "samsonite cabin luggage 55x40x23 carry on trolley",
    pitch: "Fits Lufthansa's 55×40×23 cm overhead cabin allowance without hassle.",
  },
  "air-france": {
    name: "Samsonite",
    amazonSearch: "samsonite spinner carry on 55cm cabin bag lightweight",
    pitch: "Meets Air France's 55×35×25 cm carry-on dimension limit exactly.",
  },
  "british-airways": {
    name: "Samsonite",
    amazonSearch: "samsonite 55cm carry on spinner cabin approved british airways",
    pitch: "British Airways allows a generous 56×45×25 cm — maximise every centimetre.",
  },

  // Matein for Asian budget and mid-range carriers
  "singapore-airlines": {
    name: "Matein",
    amazonSearch: "matein travel laptop backpack cabin carry on personal item singapore airlines",
    pitch: "Slim, TSA-friendly backpack that fits Singapore Airlines' under-seat slot and 7 kg limit.",
  },
  "emirates": {
    name: "Matein",
    amazonSearch: "matein 40L travel backpack cabin carry on emirates 55x38x20",
    pitch: "Maximises Emirates' Economy 7 kg cabin allowance with a flight-ready organisational layout.",
  },

  // Nomatic for US domestic travellers
  "united-airlines": {
    name: "Nomatic",
    amazonSearch: "nomatic carry on travel bag 22x14x9 united airlines approved",
    pitch: "Engineered for US domestic overhead bins — fits United's 22×14×9 in limit.",
  },
  "delta-air-lines": {
    name: "Nomatic",
    amazonSearch: "nomatic travel bag carry on 22 inch delta airlines overhead",
    pitch: "Nomatic's modular carry-on nails Delta's 22×14×9 in cabin allowance.",
  },
  "american-airlines": {
    name: "Nomatic",
    amazonSearch: "nomatic 30l travel bag american airlines carry on 22x14x9",
    pitch: "Built for American Airlines overhead bins — packed with smart organisational pockets.",
  },
};

/** Shown when an airline slug isn't in AIRLINE_LUGGAGE_MAP. */
export const LUGGAGE_FALLBACK: LuggageBrand = {
  name: "top-rated carry-on luggage",
  amazonSearch: "best carry on luggage spinner airline approved lightweight",
  pitch: "Find a carry-on sized for your airline's limits (check the listed dimensions before you buy).",
};

// ─── § 4. eSIM & Insurance partners (Module C) ───────────────────────────────

export const ESIM_PARTNERS = {
  yesim: {
    name: "Yesim",
    url: "https://yesim.tpk.lu/nSZQQkYX",
    pitch: "Instant eSIM mobile data in 160+ countries — activate before you fly.",
  },
  airalo: {
    name: "Airalo",
    url: NEW_PARTNER_LINKS.airalo || "https://www.airalo.com/",
    pitch: "eSIMs for 200+ countries — buy before you fly, activate on arrival.",
  },
  holafly: {
    name: "Holafly",
    url: "https://esim.holafly.com/",
    pitch: "Unlimited data eSIMs with 24/7 live support for international travellers.",
  },
} as const;

export const INSURANCE_PARTNERS = {
  klookInsurance: {
    name: "Klook Travel Insurance",
    url: "https://klook.tpk.lu/sp5LYIRr",
    pitch: "Comprehensive travel medical & trip protection — instant policy for international travellers.",
  },
  ekta: {
    name: INSURANCE_LINK ? `${INSURANCE_BRAND} Travel Insurance` : "Klook Travel Insurance",
    url: INSURANCE_LINK || "https://klook.tpk.lu/sp5LYIRr",
    pitch: INSURANCE_LINK
      ? INSURANCE_PITCH
      : "Comprehensive travel medical & trip protection — instant policy for international travellers.",
  },
  worldNomads: {
    name: "World Nomads",
    url: "https://www.worldnomads.com/",
    pitch: "Adventure & medical cover for travellers in 150+ countries.",
  },
  allianz: {
    name: "Allianz Travel Insurance",
    url: "https://www.allianztravelinsurance.com/",
    pitch: "Comprehensive trip cancellation, medical, and baggage protection.",
  },
} as const;

export const AIRPORT_PARTNERS = {
  airhelp: {
    name: "AirHelp",
    url: "https://airhelp.tpk.lu/MotuJQgD",
    pitch: "Check if the airline owes you up to $650 / €600 for delayed or cancelled flights.",
  },
  radicalStorage: {
    name: "Radical Storage",
    url: "https://radicalstorage.tpk.lu/7bh3hKRs",
    pitch: "Secure luggage storage near airports and train stations in 500+ cities.",
  },
  kiwitaxi: {
    name: "Kiwitaxi",
    url: "https://kiwitaxi.tpk.lu/lTXByX4t",
    pitch: "Pre-book a private airport taxi or shuttle with meet-and-greet in 100+ countries.",
  },
  klook: {
    name: "Klook",
    url: "https://klook.tpk.lu/sp5LYIRr",
    pitch: "Discounted airport express train passes, tickets, and travel experiences worldwide.",
  },
} as const;

export const HOTEL_PARTNERS = {
  tripCom: {
    name: "Trip.com",
    url: "https://trip.tpk.lu/mHFQmo30",
    pitch: "Airport-adjacent stays, flexible cancellation hotels, and rail+hotel deals across US, UK, EU, and Asia.",
  },
} as const;

// ─── § 5. Klook Rail Passes, Yesim eSIM & Kiwitaxi Deep Links (Asia & Global) ─

export function buildPartnerSubIdUrl(baseUrl: string, subId: string): string {
  const sep = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${sep}sub_id=${encodeURIComponent(subId.slice(0, 64))}`;
}

export const KLOOK_YESIM_LINKS = {
  singaporePasses: buildPartnerSubIdUrl(AIRPORT_PARTNERS.klook.url, "SG_klook_tourist_pass"),
  singaporeEsim: buildPartnerSubIdUrl(ESIM_PARTNERS.yesim.url, "SG_yesim_esim"),
  singaporeTransfers: buildPartnerSubIdUrl(AIRPORT_PARTNERS.kiwitaxi.url, "SG_kiwitaxi_changi"),
  japanRail: buildPartnerSubIdUrl(AIRPORT_PARTNERS.klook.url, "JP_klook_shinkansen"),
  japanEsim: buildPartnerSubIdUrl(ESIM_PARTNERS.yesim.url, "JP_yesim_esim"),
  japanTransfers: buildPartnerSubIdUrl(AIRPORT_PARTNERS.kiwitaxi.url, "JP_kiwitaxi_airport"),
  koreaArex: buildPartnerSubIdUrl(AIRPORT_PARTNERS.klook.url, "KR_klook_arex"),
  koreaEsim: buildPartnerSubIdUrl(ESIM_PARTNERS.yesim.url, "KR_yesim_esim"),
  koreaTransfers: buildPartnerSubIdUrl(AIRPORT_PARTNERS.kiwitaxi.url, "KR_kiwitaxi_incheon"),
  asiaPasses: buildPartnerSubIdUrl(AIRPORT_PARTNERS.klook.url, "ASIA_klook_passes"),
  asiaEsim: buildPartnerSubIdUrl(ESIM_PARTNERS.yesim.url, "ASIA_yesim_esim"),
  asiaTransfers: buildPartnerSubIdUrl(AIRPORT_PARTNERS.kiwitaxi.url, "ASIA_kiwitaxi_pickup"),
  westEsim: buildPartnerSubIdUrl(ESIM_PARTNERS.yesim.url, "WEST_yesim_esim"),
  westPasses: buildPartnerSubIdUrl(AIRPORT_PARTNERS.klook.url, "WEST_klook_passes"),
} as const;
