/**
 * Real words for the About page: the founder's vision and travelers' feedback.
 *
 * ┌──────────────────────────────────────────────────────────────────────┐
 * │ PLACEHOLDERS — fill these only with REAL content.                    │
 * │ Never invent a founder quote, a reviewer, a rating or a review count │
 * │ (Google spam policies; FTC 16 CFR Part 465 bans fake reviews).       │
 * │ While a field is empty, its block is simply not shown on the page.   │
 * └──────────────────────────────────────────────────────────────────────┘
 */
import type { Lang } from "../i18n/utils";

/** The founder, as the owner asked to be shown (20 Dec 2026). */
export const FOUNDER = {
  name: "Arjuna Nayak",
  instagram: "https://instagram.com/_15arj",
};

/**
 * TODO(founder): the founder's own words on why BringOnPlane exists and where
 * it is going. English first; other languages are added only when written
 * natively from the founder's words and approved by the founder (never
 * machine-translated). A language without text shows no founder quote.
 */
export const FOUNDER_VISION: Partial<Record<Lang, string>> = {
  // en: "",
};

/**
 * Optional override for how the quote is signed (defaults to FOUNDER.name).
 */
export const FOUNDER_SIGNATURE: Partial<Record<Lang, string>> = {};

export interface TravelerVoice {
  /** The traveler's words, exactly as sent (light typo fixes only). */
  quote: string;
  /** Language the quote is written in (shown with lang="" for screen readers). */
  quoteLang: Lang;
  /** Name exactly as the traveler agreed to be shown, e.g. "Priya S." */
  name: string;
  /** Optional trip context the traveler gave, e.g. "Delhi → New York". */
  context?: string;
  /** Where the feedback came from: "Email", "Instagram", "Contact form"… */
  source: string;
  /** Date received, YYYY-MM. */
  date: string;
  /** Must be true: written permission to publish name + words. */
  permission: true;
}

/**
 * TODO(reviews): real traveler feedback only, each with written permission.
 * No star ratings or counts, and no Review/AggregateRating schema (self-hosted
 * reviews of your own site are not eligible for review rich results).
 */
export const TRAVELER_VOICES: TravelerVoice[] = [];
