import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AIRLINE_ALIAS_PATTERN,
  SITE_ORIGIN,
  isBuiltPageNoindex,
  matchRedirect,
  parseRedirects,
  resolveDistHtmlPath,
} from '../src/lib/redirects.mjs';

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');
const REDIRECTS_PATH = path.join(PROJECT_ROOT, 'public', '_redirects');

const EXCLUDED_PREFIXES = ['/404', '/500', '/api/', '/robots.txt', '/search-index'];
const ASSET_EXT_RE = /\.(png|jpe?g|webp|avif|svg|ico|xml|json|txt|pdf|css|js|webmanifest|woff2?)$/i;

if (!fs.existsSync(DIST_DIR)) {
  console.error('❌ dist/ does not exist. Run `npx astro build` first.');
  process.exit(1);
}

const redirectsRules = parseRedirects(REDIRECTS_PATH);

const sitemapFiles = fs
  .readdirSync(DIST_DIR)
  .filter((f) => f.startsWith('sitemap-') && f.endsWith('.xml') && f !== 'sitemap-index.xml')
  .sort();

if (sitemapFiles.length === 0) {
  console.error('❌ No generated dist/sitemap-*.xml files found.');
  process.exit(1);
}

const errors = [];
const sitemapLocs = new Set();

function checkSitemapUrl(url, kind, sourceFile) {
  if (!url.startsWith(`${SITE_ORIGIN}/`)) {
    errors.push(`[${kind}] Invalid origin in ${sourceFile}: ${url}`);
    return;
  }

  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    errors.push(`[${kind}] Unparseable URL in ${sourceFile}: ${url}`);
    return;
  }

  const pathname = parsed.pathname;
  if (!pathname.endsWith('/')) {
    errors.push(`[${kind}] Missing trailing slash in ${sourceFile}: ${url}`);
  }
  if (pathname === '/en' || pathname === '/en/' || pathname.startsWith('/en/')) {
    errors.push(`[${kind}] Disallowed /en/ prefix in ${sourceFile}: ${url}`);
  }
  if (EXCLUDED_PREFIXES.some((p) => pathname.startsWith(p)) || pathname === '/items/' || /^\/[a-z]{2}\/items\/$/.test(pathname)) {
    errors.push(`[${kind}] Excluded system/redirect path in ${sourceFile}: ${url}`);
  }
  if (AIRLINE_ALIAS_PATTERN.test(pathname)) {
    errors.push(`[${kind}] Airline alias route in ${sourceFile}: ${url}`);
  }

  const redir = matchRedirect(pathname, redirectsRules);
  if (redir) {
    errors.push(`[${kind}] Matches _redirects rule (${redir.src} -> ${redir.dst}) in ${sourceFile}: ${url}`);
  }

  const distFile = resolveDistHtmlPath(pathname, DIST_DIR);
  if (!fs.existsSync(distFile)) {
    errors.push(`[${kind}] Target HTML missing from dist/ in ${sourceFile}: ${url}`);
  } else if (isBuiltPageNoindex(pathname, DIST_DIR)) {
    errors.push(`[${kind}] Page is noindex/meta-refresh in ${sourceFile}: ${url}`);
  }
}

for (const file of sitemapFiles) {
  const xml = fs.readFileSync(path.join(DIST_DIR, file), 'utf8');
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const loc = m[1].trim();
    sitemapLocs.add(loc);
    checkSitemapUrl(loc, 'sitemap:<loc>', file);
  }
  for (const m of xml.matchAll(/<xhtml:link\b[^>]+href="([^"]+)"/g)) {
    const altHref = m[1].trim();
    checkSitemapUrl(altHref, 'sitemap:hreflang', file);
  }
}

// Walk all built HTML pages to audit canonicals, hreflangs, and internal <a href> links.
const htmlFiles = [];
function walkHtml(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walkHtml(DIST_DIR);

const builtRoutes = new Set();
const htmlRecords = [];
for (const file of htmlFiles) {
  let route = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/');
  if (route === '/index.html') route = '/';
  else if (route.endsWith('/index.html')) route = route.slice(0, -10);
  builtRoutes.add(route);
  htmlRecords.push({ file, route });
}

let canonicalChecked = 0;
let hreflangChecked = 0;
let internalLinksChecked = 0;
const badInternalLinks = new Map();

for (const { file, route } of htmlRecords) {
  const html = fs.readFileSync(file, 'utf8');
  const isNoindex = isBuiltPageNoindex(route, DIST_DIR);

  const canonical =
    html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1] ||
    html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i)?.[1];

  if (!isNoindex) {
    canonicalChecked++;
    if (!canonical) {
      errors.push(`[canonical] Missing canonical on ${route}`);
    } else {
      const cp = canonical.startsWith(SITE_ORIGIN) ? canonical.slice(SITE_ORIGIN.length) : canonical;
      if (!canonical.startsWith(`${SITE_ORIGIN}/`) || !cp.endsWith('/')) {
        errors.push(`[canonical] Non-canonical URL on ${route}: ${canonical}`);
      }
      if (matchRedirect(cp, redirectsRules)) {
        errors.push(`[canonical] Redirecting canonical on ${route}: ${canonical}`);
      }
      if (!sitemapLocs.has(canonical)) {
        errors.push(`[canonical] Indexable page canonical missing from sitemap on ${route}: ${canonical}`);
      }
    }

    for (const m of html.matchAll(/<link\b[^>]*rel=["']alternate["'][^>]*>/gi)) {
      const tag = m[0];
      if (/rss|atom|opensearch/i.test(tag)) continue;
      const href = tag.match(/href=["']([^"']+)["']/i)?.[1];
      if (!href) continue;
      hreflangChecked++;
      if (!sitemapLocs.has(href)) {
        errors.push(`[hreflang] Alternate href not in sitemap on ${route}: ${href}`);
      }
    }
  }

  // Strip inline scripts & styles so client JS template literals aren't mistaken for DOM links.
  const bodyWithoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  for (const am of bodyWithoutScripts.matchAll(/<a\b[^>]+href=["']([^"']+)["']/gi)) {
    const raw = am[1].trim();
    if (
      !raw ||
      raw.startsWith('#') ||
      raw.startsWith('mailto:') ||
      raw.startsWith('tel:') ||
      raw.startsWith('javascript:') ||
      raw.startsWith('data:')
    ) {
      continue;
    }

    let pathname;
    if (raw.startsWith('http://') || raw.startsWith('https://')) {
      if (!raw.startsWith(SITE_ORIGIN)) continue;
      pathname = new URL(raw).pathname;
    } else {
      pathname = raw.split(/[?#]/)[0];
    }

    if (ASSET_EXT_RE.test(pathname)) continue;
    internalLinksChecked++;

    if (!pathname.startsWith('/')) {
      badInternalLinks.set(`${raw} (non-root on ${route})`, (badInternalLinks.get(`${raw} (non-root on ${route})`) || 0) + 1);
      continue;
    }
    if (pathname !== '/' && !pathname.endsWith('/')) {
      badInternalLinks.set(`${raw} (missing trailing slash; e.g. ${route})`, (badInternalLinks.get(`${raw} (missing trailing slash; e.g. ${route})`) || 0) + 1);
      continue;
    }
    const hit = matchRedirect(pathname, redirectsRules);
    if (hit) {
      badInternalLinks.set(`${raw} (redirects ${hit.src} -> ${hit.dst}; e.g. ${route})`, (badInternalLinks.get(`${raw} (redirects ${hit.src} -> ${hit.dst}; e.g. ${route})`) || 0) + 1);
      continue;
    }
    if (!builtRoutes.has(pathname)) {
      badInternalLinks.set(`${raw} (404 not built; e.g. ${route})`, (badInternalLinks.get(`${raw} (404 not built; e.g. ${route})`) || 0) + 1);
    }
  }
}

for (const [desc, count] of [...badInternalLinks.entries()].sort((a, b) => b[1] - a[1])) {
  errors.push(`[internal-link x${count}] ${desc}`);
}

console.log('=========================================');
console.log('SITEMAP & REDIRECT AUDIT REPORT');
console.log('=========================================');
console.log(`Sitemap files checked:    ${sitemapFiles.join(', ')}`);
console.log(`Sitemap <loc> URLs:       ${sitemapLocs.size}`);
console.log(`HTML pages audited:       ${htmlRecords.length}`);
console.log(`Canonicals verified:      ${canonicalChecked}`);
console.log(`Hreflang tags verified:   ${hreflangChecked}`);
console.log(`Internal <a> links check: ${internalLinksChecked}`);
console.log(`Errors found:             ${errors.length}`);
console.log('=========================================');

if (errors.length > 0) {
  console.error('\n❌ Failures:');
  for (const err of errors.slice(0, 50)) {
    console.error('  -', err);
  }
  if (errors.length > 50) {
    console.error(`  ... and ${errors.length - 50} more errors.`);
  }
  process.exit(1);
}

console.log('\n✅ ZERO redirecting URLs in sitemaps, canonicals, hreflangs, or internal links!');
