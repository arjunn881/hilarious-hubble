/**
 * Recovery test (decided by the site owner 22 Dec 2026): these item×airline and
 * item×country pages get `noindex, follow`. All had no clicks or impressions in
 * six months of Search Console data. They stay live and linked, and stay in the
 * sitemap so Google re-crawls them and sees the tag.
 *
 * To undo: empty this list (or delete entries) and deploy.
 */
export const NOINDEX_TEST_STARTED = "2026-12-22";

export const NOINDEX_TEST_PATHS = new Set([
  "/items/makeup-brushes/airline/air-france/",
  "/items/makeup-brushes/airline/american/",
  "/items/makeup-brushes/airline/british-airways/",
  "/items/makeup-brushes/airline/delta/",
  "/items/makeup-brushes/airline/emirates/",
  "/items/makeup-brushes/airline/lufthansa/",
  "/items/makeup-brushes/airline/ryanair/",
  "/items/makeup-brushes/airline/singapore-airlines/",
  "/items/makeup-brushes/airline/united/",
  "/items/makeup-brushes/country/canada/",
  "/items/makeup-brushes/country/france/",
  "/items/makeup-brushes/country/germany/",
  "/items/makeup-brushes/country/japan/",
  "/items/makeup-brushes/country/singapore/",
  "/items/makeup-brushes/country/uk/",
  "/items/makeup-brushes/country/usa/",
  "/items/shampoo-bar/airline/air-france/",
  "/items/shampoo-bar/airline/american/",
  "/items/shampoo-bar/airline/british-airways/",
  "/items/shampoo-bar/airline/delta/",
  "/items/shampoo-bar/airline/emirates/",
  "/items/shampoo-bar/airline/lufthansa/",
  "/items/shampoo-bar/airline/ryanair/",
  "/items/shampoo-bar/airline/singapore-airlines/",
  "/items/shampoo-bar/airline/united/",
  "/items/shampoo-bar/country/australia/",
  "/items/shampoo-bar/country/canada/",
  "/items/shampoo-bar/country/france/",
  "/items/shampoo-bar/country/germany/",
  "/items/shampoo-bar/country/japan/",
  "/items/shampoo-bar/country/singapore/",
  "/items/shampoo-bar/country/usa/",
]);
