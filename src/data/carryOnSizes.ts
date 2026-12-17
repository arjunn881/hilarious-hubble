/**
 * Carry-on (cabin bag) and personal-item limits for the all-airline
 * Carry-On Size Checker (`/carry-on-size-checker/`).
 *
 * Numbers only: every sentence shown to visitors is built from these values by
 * localized templates in `src/i18n/tools.ts`, so the 8 locales never drift.
 *
 * - Airlines with `flightsPage: true` already have a `/flights/<slug>/` page;
 *   their figures mirror `flightProgrammatic.ts` unless a newer official page
 *   says otherwise (see `checked`).
 * - Airlines without a flights page link to the airline's own baggage page.
 * - Dimensions are centimetres, longest side first. Limits that airlines publish
 *   in inches are stored as exact conversions (22 in = 55.9 cm). `null` weight = the
 *   airline publishes no carry-on weight limit.
 */

export type Region = "na" | "eu" | "me" | "asia" | "oceania" | "latam";

export interface CarryOnSpec {
  slug: string;
  name: string;
  iata: string;
  region: Region;
  /** Full-size cabin bag, cm. */
  cabin: [number, number, number];
  /** Linear (L+W+H) cap in cm when the airline states one. */
  linearCm?: number;
  /** Cabin bag weight limit in kg; null = none published. */
  cabinKg: number | null;
  /** True when the kg limit covers cabin bag + personal item together. */
  combinedKg?: boolean;
  /** Under-seat personal item, cm; null = size not published. */
  personal: [number, number, number] | null;
  /**
   * "paid": the cheapest fare includes only the personal item and the cabin
   * bag is an add-on. "basic": some basic-economy fares exclude it.
   */
  cabinFare?: "paid" | "basic";
  flightsPage?: boolean;
  /** Official page used for airlines without a /flights/ page. */
  source?: string;
  /** Date the figures were last checked against the source (YYYY-MM-DD). */
  checked: string;
}

export const CARRY_ON_SPECS: CarryOnSpec[] = [
  // ── North America ──────────────────────────────────────────────
  { slug: "delta", name: "Delta Air Lines", iata: "DL", region: "na", cabin: [55.9, 35.6, 22.9], cabinKg: null, personal: null, flightsPage: true, checked: "2026-12-12" },
  { slug: "united", name: "United Airlines", iata: "UA", region: "na", cabin: [55.9, 35.6, 22.9], cabinKg: null, personal: [43.2, 25.4, 22.9], cabinFare: "basic", flightsPage: true, checked: "2026-12-12" },
  { slug: "american", name: "American Airlines", iata: "AA", region: "na", cabin: [55.9, 35.6, 22.9], cabinKg: null, personal: [45.7, 35.6, 20.3], flightsPage: true, checked: "2026-12-12" },
  { slug: "southwest", name: "Southwest Airlines", iata: "WN", region: "na", cabin: [61, 40.6, 25.4], cabinKg: null, personal: [41.3, 34.3, 20.3], flightsPage: true, checked: "2026-12-12" },
  { slug: "spirit", name: "Spirit Airlines (stopped flying 2 May 2026)", iata: "NK", region: "na", cabin: [55.9, 45.7, 25.4], cabinKg: null, personal: [45.7, 35.6, 20.3], cabinFare: "paid", flightsPage: true, checked: "2026-12-12" },
  { slug: "frontier", name: "Frontier Airlines", iata: "F9", region: "na", cabin: [61, 40.6, 25.4], cabinKg: 15.9, personal: [45.7, 35.6, 20.3], cabinFare: "paid", flightsPage: true, checked: "2026-12-12" },
  { slug: "air-canada", name: "Air Canada", iata: "AC", region: "na", cabin: [55, 40, 23], cabinKg: null, personal: [43, 33, 16], flightsPage: true, checked: "2026-12-12" },
  { slug: "jetblue", name: "JetBlue", iata: "B6", region: "na", cabin: [55.9, 35.6, 22.9], cabinKg: null, personal: [43.2, 33, 20.3], source: "https://www.jetblue.com/help/carry-on-bags", checked: "2026-12-12" },
  { slug: "alaska", name: "Alaska Airlines", iata: "AS", region: "na", cabin: [55.9, 35.6, 22.9], linearCm: 114.3, cabinKg: null, personal: null, source: "https://www.alaskaair.com/content/travel-info/baggage/baggage-carryon", checked: "2026-12-12" },

  // ── Europe ─────────────────────────────────────────────────────
  { slug: "ryanair", name: "Ryanair", iata: "FR", region: "eu", cabin: [55, 40, 20], cabinKg: 10, personal: [40, 30, 20], cabinFare: "paid", flightsPage: true, source: "https://help.ryanair.com/hc/en-gb/articles/12888036565521", checked: "2026-12-12" },
  { slug: "easyjet", name: "easyJet", iata: "U2", region: "eu", cabin: [56, 45, 25], cabinKg: 15, personal: [45, 36, 20], cabinFare: "paid", flightsPage: true, checked: "2026-12-12" },
  { slug: "wizz-air", name: "Wizz Air", iata: "W6", region: "eu", cabin: [55, 40, 23], cabinKg: 10, personal: [40, 30, 20], cabinFare: "paid", flightsPage: true, checked: "2026-12-12" },
  { slug: "vueling", name: "Vueling", iata: "VY", region: "eu", cabin: [55, 40, 20], cabinKg: 10, personal: [40, 30, 20], cabinFare: "paid", flightsPage: true, checked: "2026-12-12" },
  { slug: "british-airways", name: "British Airways", iata: "BA", region: "eu", cabin: [56, 45, 25], cabinKg: 23, personal: [40, 30, 15], flightsPage: true, checked: "2026-12-12" },
  { slug: "lufthansa", name: "Lufthansa", iata: "LH", region: "eu", cabin: [55, 40, 23], cabinKg: 8, personal: [40, 30, 10], flightsPage: true, checked: "2026-12-12" },
  { slug: "air-france", name: "Air France", iata: "AF", region: "eu", cabin: [55, 35, 25], cabinKg: 12, combinedKg: true, personal: [40, 30, 15], flightsPage: true, checked: "2026-12-12" },
  { slug: "klm", name: "KLM", iata: "KL", region: "eu", cabin: [55, 35, 25], cabinKg: 12, combinedKg: true, personal: [40, 30, 15], source: "https://www.klm.com/information/baggage/hand-baggage-allowance", checked: "2026-12-12" },
  { slug: "iberia", name: "Iberia", iata: "IB", region: "eu", cabin: [56, 40, 25], cabinKg: 10, personal: [40, 30, 15], flightsPage: true, checked: "2026-12-12" },
  { slug: "ita-airways", name: "ITA Airways", iata: "AZ", region: "eu", cabin: [55, 35, 25], cabinKg: 8, personal: [45, 36, 20], flightsPage: true, checked: "2026-12-12" },
  { slug: "swiss", name: "SWISS", iata: "LX", region: "eu", cabin: [55, 40, 23], cabinKg: 8, personal: [40, 30, 15], cabinFare: "basic", source: "https://www.swiss.com/us/en/prepare/baggage/hand-baggage", checked: "2026-12-12" },
  { slug: "turkish-airlines", name: "Turkish Airlines", iata: "TK", region: "eu", cabin: [55, 40, 23], cabinKg: 8, personal: null, source: "https://www.turkishairlines.com/en-int/any-questions/carry-on-baggage/", checked: "2026-12-12" },

  // ── Middle East ────────────────────────────────────────────────
  { slug: "emirates", name: "Emirates", iata: "EK", region: "me", cabin: [55, 38, 20], cabinKg: 7, personal: null, flightsPage: true, checked: "2026-12-12" },
  { slug: "qatar-airways", name: "Qatar Airways", iata: "QR", region: "me", cabin: [50, 37, 25], cabinKg: 7, personal: null, flightsPage: true, checked: "2026-12-12" },

  // ── Asia ───────────────────────────────────────────────────────
  { slug: "singapore-airlines", name: "Singapore Airlines", iata: "SQ", region: "asia", cabin: [55, 40, 20], linearCm: 115, cabinKg: 7, personal: [40, 30, 10], flightsPage: true, checked: "2026-12-12" },
  { slug: "ana", name: "ANA", iata: "NH", region: "asia", cabin: [55, 40, 25], cabinKg: 10, combinedKg: true, personal: null, flightsPage: true, checked: "2026-12-12" },
  { slug: "jal", name: "Japan Airlines", iata: "JL", region: "asia", cabin: [55, 40, 25], cabinKg: 10, combinedKg: true, personal: null, flightsPage: true, checked: "2026-12-12" },
  { slug: "korean-air", name: "Korean Air", iata: "KE", region: "asia", cabin: [55, 40, 20], cabinKg: 10, combinedKg: true, personal: [40, 30, 15], flightsPage: true, checked: "2026-12-12" },
  { slug: "thai-airways", name: "Thai Airways", iata: "TG", region: "asia", cabin: [56, 45, 25], cabinKg: 7, personal: null, source: "https://www.thaiairways.com/en-gb/content/baggage/carry-on-baggage/", checked: "2026-12-12" },
  { slug: "airasia", name: "AirAsia", iata: "AK", region: "asia", cabin: [56, 36, 23], cabinKg: 7, combinedKg: true, personal: [40, 30, 10], source: "https://newsroom.airasia.com/news/travel-advisory-airasia-cabin-baggage-guidelines", checked: "2026-12-12" },
  { slug: "indigo", name: "IndiGo", iata: "6E", region: "asia", cabin: [55, 35, 25], linearCm: 115, cabinKg: 7, personal: [40, 30, 15], flightsPage: true, checked: "2026-12-12" },
  { slug: "air-india", name: "Air India", iata: "AI", region: "asia", cabin: [55, 40, 20], linearCm: 115, cabinKg: 7, personal: [40, 30, 15], flightsPage: true, checked: "2026-12-12" },

  // ── Oceania ────────────────────────────────────────────────────
  { slug: "qantas", name: "Qantas", iata: "QF", region: "oceania", cabin: [56, 36, 23], cabinKg: 7, personal: null, source: "https://qantas.com/travel/airlines/carry-on-baggage/global/en", checked: "2026-12-12" },
  { slug: "air-new-zealand", name: "Air New Zealand", iata: "NZ", region: "oceania", cabin: [55, 40, 23], linearCm: 118, cabinKg: 7, personal: [35, 30, 15], source: "https://www.airnewzealand.com/carry-on-baggage", checked: "2026-12-12" },

  // ── Latin America ──────────────────────────────────────────────
  { slug: "latam", name: "LATAM", iata: "LA", region: "latam", cabin: [55, 35, 25], cabinKg: 10, personal: [45, 35, 20], flightsPage: true, checked: "2026-12-12" },
  { slug: "avianca", name: "Avianca", iata: "AV", region: "latam", cabin: [55, 35, 25], cabinKg: 10, personal: null, cabinFare: "basic", source: "https://ayuda.avianca.com/hc/en-us/articles/13080259544219", checked: "2026-12-12" },
];

export const REGION_ORDER: Region[] = ["na", "eu", "me", "asia", "oceania", "latam"];

export const CM_PER_IN = 2.54;
export const LB_PER_KG = 2.20462;

export function cmToIn(cm: number): number {
  return Math.round((cm / CM_PER_IN) * 10) / 10;
}
