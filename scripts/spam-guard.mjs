// Spam-policy guard for bringonplane.com.
//
// Runs after `astro build` (it is part of `npm run build`, so `npm run deploy`
// runs it too) and checks the built pages in dist/ against the parts of
// Google's spam policies that code can catch:
//   - ad, pop-under, push or redirect networks we have not approved
//   - scripts or iframes loaded from hosts we have not approved
//   - user-agent cloaking (showing crawlers something different)
//   - sneaky redirects (scripts or meta refresh sending visitors off-site)
//   - affiliate links without rel="sponsored"
//   - any ad network other than AdSense and the one sandboxed Adsterra banner
//   - core-update quality checks: keyword-list "Also known as" lines and
//     contradictory allowance wording ("weight limit of 22 x 14 x 9 in")
//   - bylines or schema authors that are not real people we know
// Errors stop the build, and so the deploy. Warnings are printed only.
// Run it on its own with `npm run spam-guard` after a build.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const SITE_HOST = 'bringonplane.com';

// Real people who may appear as authors or reviewers. Add a name here only
// for a real person who actually writes or checks the content.
// The founder is the named author of guides and item pages (owner approved
// 27 Dec 2026, src/lib/author.ts). Other pages credit "BringOnPlane".
const ALLOWED_AUTHORS = new Set(['Arjuna Nayak']);

// Hosts allowed in <script src> and <iframe src> in our HTML.
const ALLOWED_RESOURCE_HOSTS = new Set([
  'www.googletagmanager.com',
  'pagead2.googlesyndication.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'emrldtp.cc', // Travelpayouts Drive (keep only "Switch Links" on)
  'www.youtube.com',
  'www.youtube-nocookie.com',
]);

// Approved third-party ad hosts other than AdSense, loaded only inside a
// sandboxed iframe. bauval.org serves the phone-only Adsterra 320x50 banner in
// src/components/InPageAd.astro (owner's decision, 1 Jan 2027). No other
// Adsterra format (popunder, social bar, smartlink) is approved.
const APPROVED_AD_HOSTS = ['bauval.org'];

// Ad, pop-under, push and redirect networks. Any mention fails the build.
const BANNED_NETWORKS = [
  'monetag', '5gvci', 'abscloud.org', 'highperformanceformat', 'profitablecpmrate',
  'effectivegatecpm', 'propellerads', 'popads', 'popcash', 'onclickads', 'adcash',
  'hilltopads', 'exoclick', 'juicyads', 'clickadu', 'galaksion', 'richads',
  'pushground', 'evadav', 'adsterra.com', 'admaven', 'ad-maven', 'popunder',
  'pushnami', 'onesignal-push-ad', 'zeroredirect', 'clickaine',
];

// User-agent sniffing for crawlers in client code is a cloaking signal.
const CLOAKING_RE = /(googlebot|bingbot|adsbot|mediapartners|isSearchBot|isBot\b|isCrawler|navigator\.webdriver|HeadlessChrome|Lighthouse)/i;

// Paid / affiliate link hosts that need rel="sponsored". Ko-fi and Gumroad are
// our own tip jar and shop, not paid links, so they are not listed.
const AFFILIATE_RE = /(^|\.)(tpk\.lu|tp\.media|tp\.st|travelpayouts\.com|aviasales\.[a-z]+|jetradar\.com|kiwi\.com|klook\.com|trip\.com|booking\.com|agoda\.com|amazon\.[a-z.]+|amzn\.to|yesim\.app|airalo\.com|holafly\.com|visitorscoverage\.com|airhelp\.com|compensair\.com|gettransfer\.com|prioritypass\.com|radicalstorage\.com|kiwitaxi\.com|ektatraveling\.com|worldnomads\.com|allianztravelinsurance\.com)$/i;

const MIN_WORDS = 300;

const errors = [];
const warnings = new Map(); // kind -> { count, examples }

function warn(kind, example) {
  const w = warnings.get(kind) ?? { count: 0, examples: [] };
  w.count++;
  if (w.examples.length < 5) w.examples.push(example);
  warnings.set(kind, w);
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function hostOf(url) {
  try {
    return new URL(url, `https://${SITE_HOST}/`).hostname.toLowerCase();
  } catch {
    return '';
  }
}

function isOwnHost(h) {
  return h === SITE_HOST || h.endsWith(`.${SITE_HOST}`);
}

function visibleText(html) {
  return html
    .replace(/<head[\s\S]*?<\/head>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function collectPeople(node, out) {
  if (Array.isArray(node)) node.forEach((n) => collectPeople(n, out));
  else if (node && typeof node === 'object') {
    if (node['@type'] === 'Person' && node.name) out.push(String(node.name));
    if (node['@type'] === 'Review' || node['@type'] === 'AggregateRating') out.push('@@rating');
    Object.values(node).forEach((v) => collectPeople(v, out));
  }
  return out;
}

if (!existsSync(DIST)) {
  console.error('spam-guard: dist/ not found. Run `astro build` first.');
  process.exit(1);
}

const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const jsFiles = files.filter((f) => f.endsWith('.js') || f.endsWith('.mjs'));

// Our own JavaScript bundles: banned networks and crawler sniffing.
for (const file of jsFiles) {
  const rel = relative(DIST, file);
  const src = readFileSync(file, 'utf8');
  const lower = src.toLowerCase();
  for (const bad of BANNED_NETWORKS) {
    if (lower.includes(bad)) errors.push(`${rel}: references ad/redirect network "${bad}"`);
  }
  if (CLOAKING_RE.test(src)) errors.push(`${rel}: script checks for crawler user agents (cloaking risk)`);
}

for (const file of htmlFiles) {
  const rel = relative(DIST, file);
  const html = readFileSync(file, 'utf8');
  const lower = html.toLowerCase();

  for (const bad of BANNED_NETWORKS) {
    if (lower.includes(bad)) errors.push(`${rel}: references ad/redirect network "${bad}"`);
  }

  // Inline scripts: crawler sniffing, off-site redirects, unsandboxed ads.
  for (const [, body] of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
    if (body.trimStart().startsWith('{') || body.trimStart().startsWith('[')) continue; // JSON-LD
    if (CLOAKING_RE.test(body)) errors.push(`${rel}: inline script checks for crawler user agents (cloaking risk)`);
    for (const [, target] of body.matchAll(/(?:window\.|document\.|top\.|self\.)?location(?:\.href)?\s*=\s*['"`]([^'"`]+)/g)) {
      const h = hostOf(target);
      if (h && !isOwnHost(h)) errors.push(`${rel}: script redirects visitors to ${h} (sneaky redirect)`);
    }
    for (const [, target] of body.matchAll(/location\.(?:replace|assign)\(\s*['"`]([^'"`]+)/g)) {
      const h = hostOf(target);
      if (h && !isOwnHost(h)) errors.push(`${rel}: script redirects visitors to ${h} (sneaky redirect)`);
    }
    if (APPROVED_AD_HOSTS.length && APPROVED_AD_HOSTS.some((h) => body.includes(h))) {
      // The approved ad host may only be loaded inside the sandboxed iframe.
      if (!/srcdoc/.test(body) || !/setAttribute\(\s*["']sandbox["']/.test(body)) {
        errors.push(`${rel}: ${APPROVED_AD_HOSTS.join('/')} is loaded outside the sandboxed ad iframe`);
      }
      const sandbox = body.match(/setAttribute\(\s*["']sandbox["']\s*,\s*["']([^"']*)["']/);
      if (sandbox && /allow-top-navigation/.test(sandbox[1])) {
        errors.push(`${rel}: ad iframe sandbox allows top navigation (ads could redirect visitors)`);
      }
      if (sandbox && /allow-same-origin/.test(sandbox[1])) {
        errors.push(`${rel}: ad iframe sandbox allows same origin (the ad could reach into our page)`);
      }
    }
  }

  // External scripts and iframes must come from approved hosts.
  // Strip inline script bodies first: the sandboxed ad's own HTML lives in a
  // srcdoc string inside one, and is checked separately above.
  const markup = html.replace(/(<script(?![^>]*\bsrc=)[^>]*>)[\s\S]*?(<\/script>)/gi, '$1$2');
  for (const [, tag, url] of markup.matchAll(/<(script|iframe)\b[^>]*?\bsrc=["']([^"']+)["']/gi)) {
    if (!/^(https?:)?\/\//i.test(url)) continue;
    const h = hostOf(url);
    if (!isOwnHost(h) && !ALLOWED_RESOURCE_HOSTS.has(h)) {
      errors.push(`${rel}: loads <${tag}> from unapproved host ${h}`);
    }
  }

  // Meta refresh to another site.
  const refresh = html.match(/<meta[^>]+http-equiv=["']refresh["'][^>]*content=["'][^"']*url=([^"'>]+)/i);
  if (refresh && !isOwnHost(hostOf(refresh[1]))) errors.push(`${rel}: meta refresh to ${hostOf(refresh[1])}`);

  // Affiliate links must be marked sponsored.
  for (const [a, href] of html.matchAll(/<a\b[^>]*\bhref=["'](https?:\/\/[^"']+)["'][^>]*>/gi)) {
    if (AFFILIATE_RE.test(hostOf(href)) && !/\brel=["'][^"']*sponsored/i.test(a)) {
      errors.push(`${rel}: affiliate link without rel="sponsored": ${href.slice(0, 90)}`);
    }
  }

  // Structured data: only real, known people as authors; flag ratings.
  for (const [, json] of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let data;
    try {
      data = JSON.parse(json);
    } catch {
      warn('JSON-LD that does not parse', rel);
      continue;
    }
    for (const name of collectPeople(data, [])) {
      if (name === '@@rating') warn('Review/rating schema (must be real reviews)', rel);
      else if (!ALLOWED_AUTHORS.has(name)) errors.push(`${rel}: schema names a person who is not in ALLOWED_AUTHORS: "${name}"`);
    }
  }

  // Core-update quality: a visible "Also known as" line must list real names,
  // not dozens of search phrases (keyword stuffing). Pages use getDisplayAliases.
  for (const [, list] of html.matchAll(/Also known as:<\/span>([^<]*)</g)) {
    const n = list.split(',').filter((x) => x.trim()).length;
    if (n > 8) errors.push(`${rel}: "Also known as" lists ${n} phrases (use getDisplayAliases, max 6)`);
  }
  // Core-update quality: never call a bag size a weight limit.
  if (/weight (?:limit|allowance) of \d+(?:\.\d+)? ?x ?\d/i.test(visibleText(html))) {
    errors.push(`${rel}: text calls a bag size a weight limit ("weight limit of NN x NN ...")`);
  }

  // Hidden text: inline-styled hidden blocks that carry real text.
  for (const [, inner] of html.matchAll(
    /<(?:div|p|span|section)\b[^>]*style=["'][^"']*(?:visibility\s*:\s*hidden|font-size\s*:\s*0|text-indent\s*:\s*-\d{3,}|color\s*:\s*transparent)[^"']*["'][^>]*>([\s\S]{0,4000}?)<\/(?:div|p|span|section)>/gi,
  )) {
    const words = visibleText(inner).split(' ').filter(Boolean).length;
    if (words >= 25) warn('Text inside a block hidden with CSS tricks', rel);
  }

  // Thin pages, indexable only.
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) continue;
  if (/^(404|500)\.html$/.test(rel)) continue;
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i);
  const words = visibleText(main ? main[1] : html).split(' ').filter(Boolean).length;
  if (words < MIN_WORDS) warn(`Indexable page with under ${MIN_WORDS} words of main text`, `${rel} (${words})`);
}

for (const [kind, w] of warnings) {
  console.warn(`spam-guard warning: ${kind}: ${w.count} page(s), e.g. ${w.examples.join(', ')}`);
}
if (errors.length) {
  const shown = errors.slice(0, 50);
  for (const e of shown) console.error(`spam-guard ERROR: ${e}`);
  if (errors.length > shown.length) console.error(`spam-guard: ...and ${errors.length - shown.length} more`);
  console.error(`spam-guard: ${errors.length} problem(s) found. Fix them before deploying.`);
  process.exit(1);
}
console.log(`spam-guard: ${htmlFiles.length} pages checked, no spam-policy problems (${warnings.size} warning type(s)).`);
