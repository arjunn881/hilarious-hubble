/**
 * Real `<lastmod>` values for the sitemap, from src/data/contentDates.json
 * (generated from git by scripts/build-content-dates.mjs).
 *
 * Each URL maps to the data it is built from, so a page's lastmod only moves
 * when that content changes, never on every build. URLs with no known source
 * get no lastmod at all rather than a made-up one.
 */
import fs from 'node:fs';
import path from 'node:path';

/** @param {string} root */
export function createLastmodResolver(root) {
  const read = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
  /** @type {{items: Record<string,{modified:string}>, articles: Record<string,{modified:string}>, files: Record<string,string>}} */
  const dates = read('src/data/contentDates.json');
  /** @type {Array<{slug:string, category:string}>} */
  const summary = read('src/data/metadata-summary.json');
  const files = dates.files || {};
  /** Per-page dates for item×airline / item×country rules (scripts/build-combo-dates.mjs). @type {Record<string,[string,string]>} */
  const comboDates = read('src/data/comboDates.json');

  const max = (...vals) => vals.filter(Boolean).sort().pop();
  const itemDate = (slug) => dates.items[slug]?.modified;
  const allItems = max(...Object.values(dates.items).map((d) => d.modified));
  const allArticles = max(...Object.values(dates.articles).map((d) => d.modified));
  const catSlug = (c) => c.toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const byCategory = new Map();
  for (const it of summary) {
    const key = catSlug(it.category);
    byCategory.set(key, max(byCategory.get(key), itemDate(it.slug)));
  }
  const page = (name) => files[`src/pages/[...lang]/${name}.astro`];

  /**
   * @param {string} strippedPath locale-stripped path without trailing slash, e.g. `/items/laptop`
   * @returns {string | undefined} YYYY-MM-DD
   */
  return function lastmodFor(strippedPath) {
    const parts = strippedPath.split('/').filter(Boolean);
    if (parts.length === 0) return max(allItems, allArticles, page('index'));
    const [section, slug, sub] = parts;
    if (section === 'items' && slug === 'page') return max(allItems, files['src/pages/[...lang]/items/page/[page].astro']);
    if (section === 'items' && slug && !sub) return itemDate(slug);
    if (section === 'items' && slug && (sub === 'airline' || sub === 'country')) {
      return max(itemDate(slug), comboDates[`/${parts.join('/')}`]?.[1]);
    }
    if (section === 'guide' && slug) return dates.articles[slug]?.modified;
    if (section === 'category' && slug) return byCategory.get(slug);
    if (section === 'flights') return max(files['src/data/flightProgrammatic.ts'], page(slug ? 'flights/[slug]' : 'flights'));
    if (section === 'packing-list') return page('packing-list/[slug]');
    if (section === 'guides') return max(allArticles, page('guides'));
    return page(section);
  };
}
