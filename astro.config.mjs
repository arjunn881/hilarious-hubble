// @ts-check
import { NOINDEX_TEST_PATHS } from "./src/data/noindexTest.mjs";
import { SEARCH_HIDDEN_PATHS } from "./src/data/searchHidden.mjs";
import { defineConfig } from 'astro/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { defaultLang, langCodes, localeMeta, prefixedLangs } from './src/i18n/config';
import { satteriStatusIconsPlugin } from './src/lib/rehypeStatusIcons.mjs';
import {
  AIRLINE_ALIAS_PATTERN,
  SITE_ORIGIN,
  isBuiltPageNoindex,
  matchRedirect,
  parseRedirects,
} from './src/lib/redirects.mjs';
import { createLastmodResolver } from './src/lib/sitemapDates.mjs';

const SITE = SITE_ORIGIN;
const PROJECT_ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');
const REDIRECTS_RULES = parseRedirects(path.join(PROJECT_ROOT, 'public', '_redirects'));
/** Real content dates (git) per URL; see src/lib/sitemapDates.mjs. */
const lastmodFor = createLastmodResolver(PROJECT_ROOT);

// ── Pages excluded from all sitemaps ──────────────────────────────────────────
// Tested against the *locale-stripped* path, so one entry covers all 8 locales.
const EXCLUDED_PATTERNS = [
  '/404',
  '/500',
  '/api/',
  '/robots.txt',
  '/search-index',
];

/**
 * Removes a leading `/es/`-style locale segment.
 * `/de/items/laptop/` → `/items/laptop/`, `/items/laptop/` → `/items/laptop/`.
 * @param {string} path
 * @returns {string}
 */
function stripLocale(path) {
  for (const lang of prefixedLangs) {
    if (path === `/${lang}` || path === `/${lang}/`) return '/';
    if (path.startsWith(`/${lang}/`)) return path.slice(lang.length + 1);
  }
  return path;
}

/**
 * Site-relative, locale-stripped, trailing-slash-free path for the rules below.
 * @param {string} url
 * @returns {string}
 */
function normalizePath(url) {
  const path = stripLocale(url.replace(SITE, '') || '/');
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

/**
 * Returns the SEO priority (0.0–1.0) for a given URL path.
 * Higher = crawled more often and ranked more prominently in sitemap.
 * Translations share their English counterpart's priority — the hreflang
 * cluster, not the priority hint, is what tells Google they are equivalents.
 * @param {string} url
 * @returns {number}
 */
function getPriority(url) {
  const path = normalizePath(url);

  if (path === '/' || path === '') return 1.0;

  // Core hub pages
  if (['/faq', '/about', '/contact', '/checklist', '/compare', '/guides', '/tsa-rules', '/flights', '/packing-list-generator', '/carry-on-size-checker'].includes(path)) return 0.9;

  // Programmatic flight hubs (airlines & destinations)
  if (path.startsWith('/flights/')) return 0.8;

  // Top-level content hubs
  if (['/airlines', '/countries'].includes(path)) return 0.85;

  // Item detail pages — highest-traffic long-tail targets
  if (path.startsWith('/items/') && !path.includes('/page/')) return 0.8;

  // Paginated catalog pages — now indexed, valuable for i18n discovery
  if (path.startsWith('/items/page/') || path.includes('/items/page/')) return 0.6;

  // Category pages
  if (path.startsWith('/category/')) return 0.75;

  // Individual guide articles
  if (path.startsWith('/guide/')) return 0.7;

  // Packing list pages
  if (path.startsWith('/packing-list/')) return 0.65;

  // Legal/company pages
  if (['/privacy-policy', '/terms', '/disclaimer'].includes(path)) return 0.6;

  return 0.5;
}

/**
 * Returns the changefreq for a given URL path.
 * @param {string} url
 * @returns {ChangeFreqEnum}
 */
function getChangefreq(url) {
  const path = normalizePath(url);

  if (path === '/' || path === '') return ChangeFreqEnum.DAILY;
  if (path.startsWith('/items/') && !path.includes('/page/')) return ChangeFreqEnum.WEEKLY;
  if (path.includes('/items/page/') || path.startsWith('/flights/')) return ChangeFreqEnum.WEEKLY;
  if (['/faq', '/guides', '/airlines', '/countries', '/tsa-rules', '/flights'].includes(path)) return ChangeFreqEnum.WEEKLY;
  if (['/about', '/contact', '/privacy-policy', '/terms', '/disclaimer'].includes(path)) return ChangeFreqEnum.MONTHLY;
  if (path.startsWith('/guide/')) return ChangeFreqEnum.MONTHLY;
  if (path.startsWith('/packing-list/')) return ChangeFreqEnum.WEEKLY;
  if (path.startsWith('/category/')) return ChangeFreqEnum.WEEKLY;

  return ChangeFreqEnum.MONTHLY;
}

/**
 * Cloudflare Pages serves the directory form, so every entry ends in a slash.
 * @param {string} url
 * @returns {string}
 */
function withTrailingSlash(url) {
  return url.endsWith('/') ? url : `${url}/`;
}

// https://astro.build/config
export default defineConfig({
  server: {
    port: 3000,
  },
  site: SITE,
  trailingSlash: 'always',

  integrations: [
    sitemap({
      // Emits <xhtml:link rel="alternate" hreflang> clusters. The integration
      // groups URLs by their locale-stripped path and only links locales that
      // actually built, so the English-only item×airline and item×country
      // pages stay alternate-free.
      i18n: {
        defaultLocale: defaultLang,
        locales: Object.fromEntries(langCodes.map((lang) => [lang, localeMeta[lang].hreflang])),
      },
      // Exclude redirecting routes (_redirects, /en/, IATA/airline aliases, /items/),
      // non-content endpoints (404, 500, /api/, /search-index), and any noindex page.
      filter: (page) => {
        const pathname = new URL(page, SITE).pathname;
        const strippedPath = stripLocale(pathname);

        if (pathname === '/en' || pathname === '/en/' || pathname.startsWith('/en/')) {
          return false;
        }
        if (EXCLUDED_PATTERNS.some((pattern) => strippedPath.startsWith(pattern))) {
          return false;
        }
        if (strippedPath === '/items' || strippedPath === '/items/') {
          return false;
        }
        if (AIRLINE_ALIAS_PATTERN.test(strippedPath)) {
          return false;
        }
        if (matchRedirect(pathname, REDIRECTS_RULES)) {
          return false;
        }
        // Recovery noindex test pages stay listed so Google re-crawls them and sees the tag.
        if (NOINDEX_TEST_PATHS.has(pathname)) {
          return true;
        }
        // Owner-approved hidden pages stay listed for the same reason.
        if (SEARCH_HIDDEN_PATHS.has(pathname)) {
          return true;
        }
        if (isBuiltPageNoindex(pathname, DIST_DIR)) {
          return false;
        }
        return true;
      },
      // Customize each URL entry: set priority + changefreq, force trailing slashes,
      // and inject x-default into every hreflang cluster (required by Google for
      // proper international ranking; @astrojs/sitemap i18n doesn't add it automatically).
      serialize: (item) => {
        const normalizedUrl = withTrailingSlash(item.url);
        let links = item.links?.map((link) => ({ ...link, url: withTrailingSlash(link.url) }));

        // Add x-default pointing at the English (un-prefixed) URL whenever
        // the page has a full hreflang cluster (i.e. is a multilingual page).
        if (links && links.length > 1) {
          // Find the English URL in the cluster (no locale prefix after SITE).
          const englishLink = links.find((l) => {
            const path = l.url.replace(SITE, '');
            return !prefixedLangs.some((lang) => path === `/${lang}/` || path.startsWith(`/${lang}/`));
          });
          if (englishLink && !links.some((l) => l.lang === 'x-default')) {
            links = [...links, { lang: 'x-default', url: englishLink.url }];
          }
        }

        return {
          ...item,
          url: normalizedUrl,
          links,
          priority: getPriority(item.url),
          changefreq: getChangefreq(item.url),
          // Real content date, never the build date. Omitted when unknown.
          lastmod: lastmodFor(normalizePath(item.url)) || undefined,
        };
      },
    }),
  ],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover'
  },
  markdown: {
    processor: satteri({
      hastPlugins: [satteriStatusIconsPlugin],
    }),
  },
  build: {
    concurrency: 1,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
