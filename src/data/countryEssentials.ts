/**
 * countryEssentials.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Zero-JS Static Travelpayouts Country Config & Deep-Link Builder.
 *
 * Uses your verified Travelpayouts dashboard shortlinks (`tpk.lu`) with clean
 * alphanumeric/underscore `?sub_id=` tracking (`united_states_trip_hotels`,
 * `germany_klook`, etc.):
 *   - Klook:           https://klook.tpk.lu/sp5LYIRr  (Trains, Rail Passes & Attractions)
 *   - Trip.com:        https://trip.tpk.lu/mHFQmo30   (Hotels, Airport Stays & Hotel+Rail)
 *   - Yesim:           https://yesim.tpk.lu/nSZQQkYX  (Prepaid Travel eSIM)
 *   - Kiwitaxi:        https://kiwitaxi.tpk.lu/lTXByX4t (Fixed-Fare Airport Transfers)
 *   - Radical Storage: https://radicalstorage.tpk.lu/7bh3hKRs (Luggage Storage)
 *
 * Pre-configures ALL top GA4 traffic countries (US, UK, Germany, Japan, India,
 * Netherlands, France, South Korea, Italy, Australia) plus Asia/Middle East hubs
 * (Singapore, Thailand, UAE, Malaysia, Canada) and a smart dynamic fallback
 * builder for any other country route (`/country/<slug>` or
 * `/items/<item>/country/<slug>`).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface DestinationConfig {
  countryName: string;
  iataCode: string;
  headline: string;
  primaryCta: {
    label: string;
    url: string;
  };
  hotelCta: {
    label: string;
    url: string;
  };
  esimUrl: string;
  esimButtonLabel?: string;
  transferUrl: string;
  flightsUrl: string;
  storageUrl: string;
}

export const TP_SHORT_LINKS = {
  klook: "https://klook.tpk.lu/sp5LYIRr",
  trip: "https://trip.tpk.lu/mHFQmo30",
  yesim: "https://yesim.tpk.lu/nSZQQkYX",
  kiwitaxi: "https://kiwitaxi.tpk.lu/lTXByX4t",
  radicalStorage: "https://radicalstorage.tpk.lu/7bh3hKRs",
} as const;

/**
 * Appends a Travelpayouts-compliant `sub_id` (alphanumeric + underscore only)
 * to a verified `tpk.lu` partner shortlink.
 */
export function buildTpUrl(baseShortUrl: string, subId: string): string {
  const safeSubId = subId.replace(/[^a-zA-Z0-9_]/g, "_").slice(0, 64);
  const sep = baseShortUrl.includes("?") ? "&" : "?";
  return `${baseUrlWithSub(baseShortUrl, sep)}${encodeURIComponent(safeSubId)}`;
}

function baseUrlWithSub(baseShortUrl: string, sep: string): string {
  return `${baseShortUrl}${sep}sub_id=`;
}

export const COUNTRY_SLUG_ALIASES: Record<string, string> = {
  usa: "united-states",
  us: "united-states",
  uk: "united-kingdom",
  gb: "united-kingdom",
  de: "germany",
  nl: "netherlands",
  fr: "france",
  it: "italy",
  ca: "canada",
  korea: "south-korea",
  kr: "south-korea",
  sg: "singapore",
  jp: "japan",
  th: "thailand",
  ae: "uae",
  au: "australia",
  in: "india",
  my: "malaysia",
};

export const DESTINATION_CONFIGS: Record<string, DestinationConfig> = {
  // #1 GA4 Traffic Market (24.97%)
  "united-states": {
    countryName: "United States",
    iataCode: "NYC",
    headline:
      "Flying to the US? Book airport or city hotels on Trip.com, activate a USA eSIM, reserve transfers, or compare flights →",
    primaryCta: {
      label: "US City Passes →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "united_states_klook"),
    },
    hotelCta: {
      label: "US Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "united_states_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "united_states_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "united_states_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "united_states_storage"),
    flightsUrl: "/flights/?to=NYC",
  },
  // #2 GA4 Traffic Market (10.14%)
  "united-kingdom": {
    countryName: "United Kingdom",
    iataCode: "LON",
    headline:
      "Flying to the UK? Book London & airport hotels on Trip.com, pre-book Heathrow rail passes, activate a UK eSIM, or compare flights →",
    primaryCta: {
      label: "UK Rail & London Passes →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "united_kingdom_klook"),
    },
    hotelCta: {
      label: "UK Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "united_kingdom_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "united_kingdom_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "united_kingdom_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "united_kingdom_storage"),
    flightsUrl: "/flights/?to=LON",
  },
  // #3 GA4 Traffic Market (8.83%)
  germany: {
    countryName: "Germany",
    iataCode: "BER",
    headline:
      "Flying to Germany? Book Berlin & Munich airport hotels on Trip.com, grab rail passes, activate a Germany eSIM, or compare flights →",
    primaryCta: {
      label: "Germany Rail & Passes →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "germany_klook"),
    },
    hotelCta: {
      label: "Germany Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "germany_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "germany_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "germany_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "germany_storage"),
    flightsUrl: "/flights/?to=BER",
  },
  // #4 GA4 Traffic Market (8.07%)
  japan: {
    countryName: "Japan",
    iataCode: "TYO",
    headline:
      "Flying to Japan? Pre-book Shinkansen passes, reserve Tokyo & Kyoto hotels on Trip.com, activate a Japan eSIM, or compare flights →",
    primaryCta: {
      label: "Shinkansen & JR Passes →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "japan_klook"),
    },
    hotelCta: {
      label: "Japan Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "japan_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "japan_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "japan_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "japan_storage"),
    flightsUrl: "/flights/?to=TYO",
  },
  // #5 GA4 Traffic Market (5.78%, highest avg engagement time)
  india: {
    countryName: "India",
    iataCode: "DEL",
    headline:
      "Flying to India? Book verified city & airport hotels on Trip.com, arrange pickups, activate an India eSIM, or compare flights →",
    primaryCta: {
      label: "India Passes & Tours →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "india_klook"),
    },
    hotelCta: {
      label: "India Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "india_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "india_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "india_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "india_storage"),
    flightsUrl: "/flights/?to=DEL",
  },
  // #6 GA4 Traffic Market (4.47%)
  netherlands: {
    countryName: "Netherlands",
    iataCode: "AMS",
    headline:
      "Flying to the Netherlands? Book Amsterdam & Schiphol hotels on Trip.com, grab city passes, activate an NL eSIM, or compare flights →",
    primaryCta: {
      label: "Amsterdam & NL Passes →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "netherlands_klook"),
    },
    hotelCta: {
      label: "Amsterdam Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "netherlands_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "netherlands_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "netherlands_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "netherlands_storage"),
    flightsUrl: "/flights/?to=AMS",
  },
  // #7 GA4 Traffic Market (3.60%)
  france: {
    countryName: "France",
    iataCode: "PAR",
    headline:
      "Flying to France? Reserve Paris & CDG airport hotels on Trip.com, pre-book rail passes, activate a France eSIM, or compare flights →",
    primaryCta: {
      label: "France Rail & Paris Passes →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "france_klook"),
    },
    hotelCta: {
      label: "Paris Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "france_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "france_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "france_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "france_storage"),
    flightsUrl: "/flights/?to=PAR",
  },
  // #8 GA4 Traffic Market (3.27%, 29.03% highest engagement rate)
  "south-korea": {
    countryName: "South Korea",
    iataCode: "SEL",
    headline:
      "Flying to South Korea? Pre-book AREX trains, reserve Seoul hotels on Trip.com, activate a Korea eSIM, or compare flights →",
    primaryCta: {
      label: "AREX & Korea Passes →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "south_korea_klook"),
    },
    hotelCta: {
      label: "Seoul Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "south_korea_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "south_korea_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "south_korea_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "south_korea_storage"),
    flightsUrl: "/flights/?to=SEL",
  },
  // #9 GA4 Traffic Market (2.84%)
  italy: {
    countryName: "Italy",
    iataCode: "ROM",
    headline:
      "Flying to Italy? Book Rome & Milan hotels on Trip.com, reserve high-speed train passes, activate an Italy eSIM, or compare flights →",
    primaryCta: {
      label: "Italy Rail & Passes →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "italy_klook"),
    },
    hotelCta: {
      label: "Italy Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "italy_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "italy_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "italy_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "italy_storage"),
    flightsUrl: "/flights/?to=ROM",
  },
  // #10 GA4 Traffic Market (2.62%)
  australia: {
    countryName: "Australia",
    iataCode: "SYD",
    headline:
      "Flying to Australia? Reserve Sydney & Melbourne hotels on Trip.com, pre-book airport express trains, activate an eSIM, or compare flights →",
    primaryCta: {
      label: "Australia Passes & Tours →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "australia_klook"),
    },
    hotelCta: {
      label: "Australia Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "australia_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "australia_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "australia_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "australia_storage"),
    flightsUrl: "/flights/?to=SYD",
  },
  singapore: {
    countryName: "Singapore",
    iataCode: "SIN",
    headline:
      "Flying into Singapore? Pre-book Changi transfers, book Singapore hotels on Trip.com, activate an eSIM, or compare flights →",
    primaryCta: {
      label: "Singapore Passes & MRT →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "singapore_klook"),
    },
    hotelCta: {
      label: "Singapore Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "singapore_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "singapore_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "singapore_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "singapore_storage"),
    flightsUrl: "/flights/?to=SIN",
  },
  thailand: {
    countryName: "Thailand",
    iataCode: "BKK",
    headline:
      "Flying to Thailand? Book Bangkok & island hotels on Trip.com, pre-book Airport Rail Link, activate a Thailand eSIM, or compare flights →",
    primaryCta: {
      label: "Thailand Passes & Ferries →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "thailand_klook"),
    },
    hotelCta: {
      label: "Thailand Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "thailand_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "thailand_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "thailand_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "thailand_storage"),
    flightsUrl: "/flights/?to=BKK",
  },
  uae: {
    countryName: "UAE",
    iataCode: "DXB",
    headline:
      "Flying to the UAE? Book Dubai hotels on Trip.com, pre-book airport transfers & desert passes, activate a UAE eSIM, or compare flights →",
    primaryCta: {
      label: "Dubai & UAE Passes →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "uae_klook"),
    },
    hotelCta: {
      label: "Dubai Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "uae_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "uae_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "uae_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "uae_storage"),
    flightsUrl: "/flights/?to=DXB",
  },
  malaysia: {
    countryName: "Malaysia",
    iataCode: "KUL",
    headline:
      "Flying to Malaysia? Book Kuala Lumpur hotels on Trip.com, grab KLIA Ekspres tickets, activate a Malaysia eSIM, or compare flights →",
    primaryCta: {
      label: "KLIA Ekspres & Passes →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "malaysia_klook"),
    },
    hotelCta: {
      label: "Malaysia Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "malaysia_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "malaysia_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "malaysia_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "malaysia_storage"),
    flightsUrl: "/flights/?to=KUL",
  },
  canada: {
    countryName: "Canada",
    iataCode: "YYZ",
    headline:
      "Flying to Canada? Reserve Toronto & Vancouver hotels on Trip.com, grab rail/city passes, activate a Canada eSIM, or compare flights →",
    primaryCta: {
      label: "Canada Passes & Tours →",
      url: buildTpUrl(TP_SHORT_LINKS.klook, "canada_klook"),
    },
    hotelCta: {
      label: "Canada Hotels (Trip.com) →",
      url: buildTpUrl(TP_SHORT_LINKS.trip, "canada_trip_hotels"),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "canada_yesim"),
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "canada_kiwitaxi"),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "canada_storage"),
    flightsUrl: "/flights/?to=YYZ",
  },
};

export const DEFAULT_DESTINATION: DestinationConfig = {
  countryName: "International",
  iataCode: "",
  headline:
    "Flying internationally? Book airport hotels on Trip.com, activate a travel eSIM, pre-book transfers & trains, or compare flight fares →",
  primaryCta: {
    label: "Trains & City Passes →",
    url: buildTpUrl(TP_SHORT_LINKS.klook, "global_klook"),
  },
  hotelCta: {
    label: "Hotels & Stays (Trip.com) →",
    url: buildTpUrl(TP_SHORT_LINKS.trip, "global_trip_hotels"),
  },
  esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, "global_yesim"),
  esimButtonLabel: "Travel eSIM →",
  transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, "global_kiwitaxi"),
  storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, "global_storage"),
  flightsUrl: "/flights/",
};

export function formatCountrySlugToName(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export function resolveDestinationConfig(rawSlug?: string): DestinationConfig {
  const cleanSlug = (rawSlug || "").trim().toLowerCase();
  if (!cleanSlug) return DEFAULT_DESTINATION;

  const canonical = COUNTRY_SLUG_ALIASES[cleanSlug] || cleanSlug;
  if (DESTINATION_CONFIGS[canonical]) {
    return DESTINATION_CONFIGS[canonical];
  }

  const formattedCountryName = formatCountrySlugToName(canonical);
  if (!formattedCountryName) return DEFAULT_DESTINATION;

  const subPrefix = canonical.replace(/[^a-z0-9]/g, "_");
  return {
    countryName: formattedCountryName,
    iataCode: "",
    headline: `Flying to ${formattedCountryName}? Reserve hotels on Trip.com, grab local passes, activate a ${formattedCountryName} eSIM, or compare flights →`,
    primaryCta: {
      label: `${formattedCountryName} Passes & Tours →`,
      url: buildTpUrl(TP_SHORT_LINKS.klook, `${subPrefix}_klook`),
    },
    hotelCta: {
      label: `${formattedCountryName} Hotels (Trip.com) →`,
      url: buildTpUrl(TP_SHORT_LINKS.trip, `${subPrefix}_trip_hotels`),
    },
    esimUrl: buildTpUrl(TP_SHORT_LINKS.yesim, `${subPrefix}_yesim`),
    esimButtonLabel: `${formattedCountryName} eSIM →`,
    transferUrl: buildTpUrl(TP_SHORT_LINKS.kiwitaxi, `${subPrefix}_kiwitaxi`),
    storageUrl: buildTpUrl(TP_SHORT_LINKS.radicalStorage, `${subPrefix}_storage`),
    flightsUrl: "/flights/",
  };
}
