import type { RegionCode, PageContext, AffiliateOffer } from "../components/monetization/AffiliateConfig";
import { AFFILIATE_MATRIX, KIWI_AFFILIATE_LINKS, INSURANCE_LINK } from "../components/monetization/AffiliateConfig";

// Country code → RegionCode mapping
const ASIA_CODES = new Set(["KR","JP","SG","HK","MY","TW","TH","VN","PH","ID"]);
const NA_CODES = new Set(["US","CA"]);
const EU_CODES = new Set(["GB","DE","IT","FR","ES","NL","CH","AT","IE","SE","PL","PT","BE","FI","DK","NO"]);

export function detectRegion(countryCode?: string, locale?: string): RegionCode {
  if (countryCode) {
    const cc = countryCode.toUpperCase();
    if (ASIA_CODES.has(cc)) return "ASIA";
    if (NA_CODES.has(cc)) return "NA";
    if (EU_CODES.has(cc)) return "EU";
    return "GLOBAL";
  }
  // locale fallback e.g. "ko", "ja", "de", "fr", "es", "pt"
  if (locale) {
    const l = locale.toLowerCase().slice(0, 2);
    if (["ko","ja","zh","th","vi","ms","id","tl"].includes(l)) return "ASIA";
    if (["de","fr","it","es","nl","pt","pl","sv","fi","da","no"].includes(l)) return "EU";
  }
  return "GLOBAL";
}

export function getKiwiAffiliateUrl(
  countryOrLocale?: string,
  variant?: "default" | "countryToCountry" | "lastMinute"
): string {
  if (variant === "countryToCountry") return KIWI_AFFILIATE_LINKS.countryToCountry;
  if (variant === "lastMinute") return KIWI_AFFILIATE_LINKS.lastMinute;
  if (!countryOrLocale) return KIWI_AFFILIATE_LINKS.default;

  const upper = countryOrLocale.toUpperCase();
  if (upper in KIWI_AFFILIATE_LINKS) {
    return KIWI_AFFILIATE_LINKS[upper as keyof typeof KIWI_AFFILIATE_LINKS];
  }

  const lang = countryOrLocale.toLowerCase().slice(0, 2);
  const langToKey: Record<string, keyof typeof KIWI_AFFILIATE_LINKS> = {
    en: "US",
    hi: "IN",
    cs: "CZ",
    fi: "FI",
    it: "IT",
    da: "DK",
    de: "DE",
    nl: "NL",
    pl: "PL",
    pt: "BR",
    es: "ES",
    fr: "FR",
  };

  const key = langToKey[lang];
  return key ? KIWI_AFFILIATE_LINKS[key] : KIWI_AFFILIATE_LINKS.default;
}

export function buildAffiliateUrl(
  baseUrl: string,
  meta: { slug: string; slot: "pill" | "inline_verdict" | "search_widget" | "footer_card"; region: RegionCode }
): string {
  const sanitizedSlug = meta.slug.replace(/[^a-z0-9-]/gi, "-").slice(0, 30);
  const subId = `${meta.region}_${sanitizedSlug}_${meta.slot}`.slice(0, 64);
  const sep = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${sep}sub_id=${encodeURIComponent(subId)}`;
}

export function getOffersForContext(
  context: PageContext,
  region: RegionCode,
  limit = 3,
  countryOrLocale?: string
): AffiliateOffer[] {
  return AFFILIATE_MATRIX
    .filter(o => o.contexts.includes(context) && (o.regions.includes(region) || o.regions.includes("GLOBAL")))
    // The "Klook Travel Insurance" card links to Klook's home page; once a real
    // insurance program (EKTA or VisitorsCoverage) is set, show that instead.
    .filter(o => !(o.id === "klook_insurance" && INSURANCE_LINK))
    .sort((a, b) => a.priority - b.priority)
    .slice(0, limit)
    .map(offer => {
      if (offer.id === "kiwi_flights") {
        const variant = context === "GUIDE_DEST" ? "countryToCountry" : "default";
        return {
          ...offer,
          baseUrl: getKiwiAffiliateUrl(countryOrLocale, variant),
        };
      }
      return offer;
    });
}
