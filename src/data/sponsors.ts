/**
 * Sponsored luggage-brand spots, sold directly (no ad network).
 *
 * Shown on /carry-on-size-checker/ in all 8 languages, right under the checker,
 * labelled "Sponsored", with rel="sponsored nofollow noopener". The AdSense unit
 * stays further down the page, after the size chart.
 *
 * EMPTY LIST = NOTHING IS SHOWN. To sell a spot, add one object below and rebuild.
 *
 *   {
 *     id: "acme-2027-01",                  // any unique id; used in analytics + UTM tags
 *     brand: "Acme Luggage",
 *     url: "https://acme.example/carry-on",// the brand's landing page (UTM tags are added for you)
 *     headline: "The Acme Glide 55 cabin case",
 *     text: "Lightweight 2.1 kg shell, built to fit most airline cabin limits.",
 *     cta: "See the Glide 55",            // optional, default "Visit <brand>" (localized)
 *     logo: "/sponsors/acme.png",          // optional: file in public/sponsors/ or an https URL
 *     bag: { dims: [55, 35, 20], kg: 2.1 },// optional: we compute "Fits N of 35 airlines" from our own data
 *     start: "2027-01-01",                 // optional, first day shown (YYYY-MM-DD)
 *     end: "2027-01-31",                   // optional, last day shown (YYYY-MM-DD)
 *   }
 *
 * start/end are checked when the site is BUILT (it is a static site), so rebuild
 * and deploy on the first and last day of a booking. At most 2 spots show at once.
 *
 * Impressions and clicks go to Google Analytics 4 as events "sponsor_impression"
 * and "sponsor_click" (parameter sponsor_id), so you can send each brand a report.
 */
export interface Sponsor {
  id: string;
  brand: string;
  url: string;
  headline: string;
  text: string;
  cta?: string;
  logo?: string;
  bag?: { dims: [number, number, number]; kg?: number };
  start?: string;
  end?: string;
}

export const CHECKER_SPONSORS: Sponsor[] = [];

/** Max spots rendered at the same time. */
export const MAX_CHECKER_SPONSORS = 2;

/** Address shown on /advertise/ and in the "Advertise here" link. */
export const ADVERTISE_EMAIL = "partners@bringonplane.com";

/**
 * Optional public price on /advertise/, e.g. "$99 / month". Empty = "Email us for rates".
 */
export const ADVERTISE_FROM_PRICE = "";

/** Sponsors whose start/end window includes `today` (YYYY-MM-DD, UTC). */
export function activeSponsors(list: Sponsor[] = CHECKER_SPONSORS, today = new Date().toISOString().slice(0, 10)): Sponsor[] {
  return list
    .filter((s) => s.url && s.brand && (!s.start || s.start <= today) && (!s.end || s.end >= today))
    .slice(0, MAX_CHECKER_SPONSORS);
}

/** Adds UTM tags so the brand can see the traffic in its own analytics. */
export function sponsorHref(s: Sponsor, placement = "carry-on-size-checker"): string {
  try {
    const u = new URL(s.url);
    if (!u.searchParams.has("utm_source")) u.searchParams.set("utm_source", "bringonplane");
    if (!u.searchParams.has("utm_medium")) u.searchParams.set("utm_medium", "sponsored");
    if (!u.searchParams.has("utm_campaign")) u.searchParams.set("utm_campaign", placement);
    if (!u.searchParams.has("utm_content")) u.searchParams.set("utm_content", s.id);
    return u.toString();
  } catch {
    return s.url;
  }
}
