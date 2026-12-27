import { FOUNDER } from "../data/aboutVoices";
import { ABOUT_PAGE } from "../i18n/aboutPage";
import type { Lang } from "../i18n/utils";

/**
 * The named author on guides and item pages (owner approved 27 Dec 2026).
 * Name and role come from the About page data, so both always match.
 */
export const authorByline = (lang: Lang = "en"): string => `${FOUNDER.name}, ${ABOUT_PAGE[lang].founderSignature}`;

/** schema.org author for guides and item pages. */
export const AUTHOR_SCHEMA = {
  "@type": "Person",
  "name": FOUNDER.name,
  "jobTitle": "Founder of BringOnPlane",
  "url": "https://bringonplane.com/about/#founder",
  "sameAs": [FOUNDER.instagram],
};
