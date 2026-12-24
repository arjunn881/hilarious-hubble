/**
 * Recovery stage 1 (approved by the site owner 24 Dec 2026): these item x airline
 * and item x country pages carry a googlebot-only noindex. They have no
 * pair-specific text and had no Google clicks before 18 Dec 2026. They stay live,
 * linked, in the sitemap and visible to Bing and other search engines.
 *
 * ON HOLD since 24 Dec 2026: the list is empty on purpose, so no page is hidden.
 *
 * To undo: empty this list (or delete entries) and deploy.
 */
export const GOOGLE_HIDDEN_STARTED = "2026-12-24";

export const GOOGLE_HIDDEN_PATHS = new Set([]);
