// Core-update guard for bringonplane.com.
//
// Runs after `astro build` and spam-guard (it is part of `npm run build`, so
// `npm run deploy` runs it too). spam-guard checks Google's spam policies;
// this guard checks the things Google's core updates reward or punish, and
// stops a build that would make them worse:
//
//   1. Keep existing SEO: every page in the baseline must still be built, with
//      the same <title> and <h1>, a meta description, a canonical link and at
//      least as many hreflang links as before. (Project rule: never remove or
//      disturb SEO or keywords that are already live.)
//   2. Native language: on non-English pages, English sentences are counted.
//      A page that is mostly English fails, and so does a language whose
//      average English share rises above its baseline.
//   3. No copied pages: a non-English page that repeats most of its English
//      sibling word for word fails (an untranslated copy).
//   4. No new duplicate titles or meta descriptions within one language.
//   5. <html lang> must match the language folder.
//   Report only (warnings): template text shared across sibling item pages,
//   and very short non-English guides.
//
// Errors stop the build, and so the deploy. Warnings are printed only.
//   node scripts/core-update-guard.mjs                    check against baseline
//   node scripts/core-update-guard.mjs --update-baseline  accept the current
//     build as the new baseline (only after you have checked a change on
//     purpose, for example a page you renamed with a redirect)

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { NOINDEX_TEST_PATHS } from '../src/data/noindexTest.mjs';
import { SEARCH_HIDDEN_PATHS } from '../src/data/searchHidden.mjs';

const DIST = 'dist';
const BASELINE = 'scripts/core-guard-baseline.json';
const LANGS = ['de', 'es', 'fr', 'it', 'pt', 'ja', 'ko'];
const CJK = new Set(['ja', 'ko']);
const UPDATE = process.argv.includes('--update-baseline');

// Limits. Per-page limits are absolute; per-language limits ratchet against
// the baseline so the site can only get better.
const PAGE_ENGLISH_MAX = 0.4; // share of a non-English page's text in English
const LANG_ENGLISH_SLACK = 0.01; // allowed rise of a language's average
const COPY_MAX = 0.5; // share of shingles copied from the English sibling
const SHARED_WARN = 0.8; // sibling template share that triggers a warning
const GUIDE_MIN_UNITS = { default: 450, ja: 1200, ko: 900 }; // words (chars for ja)

const EN_STOP = new Set(('the a an and or of to in on for with is are be must may can not no your you it this that ' +
  'if at by from as only all any per bag bags carry-on checked allowed must should will do does ' +
  'before after during inside each more less than up over under when keep pack place use').split(' '));

// ---------- helpers ----------
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}
const h8 = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);
const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
function tag(html, re) { const m = html.match(re); return m ? decode(m[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim() : ''; }
function mainText(html) {
  let s = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<header[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>|<nav[\s\S]*?<\/nav>/gi, ' ');
  const m = s.match(/<main[\s\S]*?<\/main>/i);
  if (m) s = m[0];
  // Blocks marked data-guard-ignore (brand names, code, legal notices) are skipped.
  s = s.replace(/<(\w+)[^>]*data-guard-ignore[\s\S]*?<\/\1>/gi, ' ');
  return decode(s.replace(/<[^>]+>/g, '\n')).replace(/[ \t]+/g, ' ');
}
function englishShare(text, lang) {
  const parts = text.split(/\n+|(?<=[.!?。！？])\s+/).map((x) => x.trim()).filter(Boolean);
  let total = 0, en = 0;
  for (const p of parts) {
    total += p.length;
    const words = p.toLowerCase().match(/[a-z][a-z'-]*/g) || [];
    if (words.length < 4) continue;
    if (CJK.has(lang)) {
      if (!/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(p)) en += p.length;
    } else {
      const stop = words.filter((w) => EN_STOP.has(w)).length;
      const nonAscii = /[àâäçéèêëîïôöùûüÿñáíóúãõßœ]/i.test(p);
      if (stop / words.length >= 0.3 && !nonAscii) en += p.length;
    }
  }
  return total ? en / total : 0;
}
function tokens(text, lang) {
  return lang === 'ja' ? [...text.replace(/\s+/g, '')] : (text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
}
function shingles(tk, n) { const s = new Set(); for (let i = 0; i + n <= tk.length; i++) s.add(tk.slice(i, i + n).join(' ')); return s; }

// ---------- read the build ----------
if (!existsSync(DIST)) { console.error('core-update-guard: no dist/ folder, run astro build first.'); process.exit(1); }
const files = walk(DIST);
const pages = {}; // url -> info
for (const f of files) {
  const rel = relative(DIST, f).split(sep).join('/');
  if (!rel.endsWith('index.html') || rel.startsWith('404')) continue;
  const html = readFileSync(f, 'utf8');
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) continue;
  const first = rel.split('/')[0];
  const lang = LANGS.includes(first) ? first : 'en';
  pages[rel] = {
    lang,
    html,
    title: tag(html, /<title[^>]*>([\s\S]*?)<\/title>/i),
    h1: tag(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i),
    desc: (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || [])[1] || '',
    canonical: /<link[^>]+rel=["']canonical["']/i.test(html),
    hreflang: (html.match(/hreflang=/gi) || []).length,
    htmlLang: (html.match(/<html[^>]+lang=["']([^"']+)["']/i) || [])[1] || '',
  };
}

const errors = [];
const warnings = [];
const err = (rule, list) => list.length && errors.push(`${rule}: ${list.length} page(s), e.g. ${list.slice(0, 5).join(', ')}`);
const warn = (rule, list) => list.length && warnings.push(`${rule}: ${list.length} page(s), e.g. ${list.slice(0, 5).join(', ')}`);

// ---------- 5. html lang ----------
err('<html lang> does not match the language folder', Object.entries(pages)
  .filter(([, p]) => p.htmlLang && !p.htmlLang.toLowerCase().startsWith(p.lang)).map(([u, p]) => `${u} (${p.htmlLang})`));

// ---------- 2 + 3. native language and copies (items, guides, tools) ----------
const isContent = (u) => /\/(items|guide|guides)\/[^/]+\/index\.html$/.test(u) || /(carry-on-size-checker|packing-list-generator)\/index\.html$/.test(u);
const langEnglish = {};
const mostlyEnglish = [];
const copies = [];
const shortGuides = [];
for (const [u, p] of Object.entries(pages)) {
  if (p.lang === 'en' || !isContent(u)) continue;
  const text = mainText(p.html);
  const share = englishShare(text, p.lang);
  (langEnglish[p.lang] ??= []).push(share);
  if (share > PAGE_ENGLISH_MAX) mostlyEnglish.push(`${u} (${Math.round(share * 100)}%)`);
  const enUrl = u.slice(p.lang.length + 1);
  if (pages[enUrl]) {
    const n = p.lang === 'ja' ? 16 : 8;
    const mine = shingles(tokens(text, p.lang), n);
    const theirs = shingles(tokens(mainText(pages[enUrl].html), 'en'), n);
    let same = 0; for (const s of mine) if (theirs.has(s)) same++;
    const r = mine.size ? same / mine.size : 0;
    if (r > COPY_MAX) copies.push(`${u} (${Math.round(r * 100)}%)`);
  }
  if (/\/(guide|guides)\//.test(u)) {
    const units = tokens(text, p.lang).length;
    const min = GUIDE_MIN_UNITS[p.lang] ?? GUIDE_MIN_UNITS.default;
    if (units < min) shortGuides.push(`${u} (${units})`);
  }
}
// Pages that already failed when the baseline was taken are known problems:
// they are reported as warnings until fixed, and any new page that fails is
// an error. Fixed pages drop off the list at the next --update-baseline.
const prior = existsSync(BASELINE) && !UPDATE ? JSON.parse(readFileSync(BASELINE, 'utf8')) : null;
const urlOf = (x) => x.split(' ')[0];
const split = (list, key) => {
  if (UPDATE || !prior) return [[], list];
  const known = new Set(prior?.known?.[key] || []);
  return [list.filter((x) => !known.has(urlOf(x))), list.filter((x) => known.has(urlOf(x)))];
};
const [newEnglish, oldEnglish] = split(mostlyEnglish, 'english');
const [newCopies, oldCopies] = split(copies, 'copies');
err(`Non-English page is more than ${PAGE_ENGLISH_MAX * 100}% English text`, newEnglish);
err(`Non-English page copies more than ${COPY_MAX * 100}% of its English page word for word`, newCopies);
warn(`Known: non-English page still more than ${PAGE_ENGLISH_MAX * 100}% English text`, oldEnglish);
warn(`Known: non-English page still copies more than ${COPY_MAX * 100}% of its English page`, oldCopies);
warn('Short non-English guide (words, or characters in Japanese)', shortGuides);
const langAvg = Object.fromEntries(Object.entries(langEnglish).map(([l, a]) => [l, +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(4)]));

// ---------- 4. duplicate titles / descriptions ----------
const dupCount = (field) => {
  const out = {};
  for (const l of ['en', ...LANGS]) {
    const seen = new Map();
    for (const [u, p] of Object.entries(pages)) {
      if (p.lang !== l || !p[field] || /\/page\/\d+\//.test(u)) continue;
      seen.set(p[field], (seen.get(p[field]) || 0) + 1);
    }
    out[l] = [...seen.values()].filter((c) => c > 1).reduce((x, c) => x + c, 0);
  }
  return out;
};
const dupTitles = dupCount('title');
const dupDescs = dupCount('desc');

// ---------- report: template sharing on item pages ----------
const shareReport = {};
for (const l of ['en', ...LANGS]) {
  const urls = Object.keys(pages).filter((u) => pages[u].lang === l && /\/items\/[^/]+\/index\.html$/.test(u));
  if (urls.length < 10) continue;
  const step = Math.max(1, Math.floor(urls.length / 40));
  const sample = urls.filter((_, i) => i % step === 0).slice(0, 40);
  const n = l === 'ja' ? 12 : 6;
  const sets = sample.map((u) => shingles(tokens(mainText(pages[u].html), l), n));
  const cnt = new Map();
  for (const s of sets) for (const x of s) cnt.set(x, (cnt.get(x) || 0) + 1);
  const th = sets.length / 2;
  const avg = sets.reduce((a, s) => { let k = 0; for (const x of s) if (cnt.get(x) >= th) k++; return a + (s.size ? k / s.size : 0); }, 0) / sets.length;
  shareReport[l] = +avg.toFixed(3);
  if (avg > SHARED_WARN) warnings.push(`Item pages in "${l}" share ${Math.round(avg * 100)}% of their text with sibling pages (template text)`);
}

// ---------- 1. keep existing SEO ----------
const current = {};
for (const [u, p] of Object.entries(pages)) current[u] = [h8(p.title), h8(p.h1), p.desc ? 1 : 0, p.canonical ? 1 : 0, p.hreflang];
const metrics = { langEnglish: langAvg, dupTitles, dupDescs };

if (UPDATE || !existsSync(BASELINE)) {
  writeFileSync(BASELINE, JSON.stringify({ updated: new Date().toISOString(), metrics, known: { english: mostlyEnglish.map(urlOf), copies: copies.map(urlOf) }, pages: current }));
  console.log(`core-update-guard: baseline ${UPDATE ? 'updated' : 'created'} with ${Object.keys(current).length} pages.`);
} else {
  const base = JSON.parse(readFileSync(BASELINE, 'utf8'));
  const missing = [], retitled = [], reh1 = [], lostDesc = [], lostCanon = [], lostHreflang = [];
  for (const [u, b] of Object.entries(base.pages)) {
    const c = current[u];
    // Pages in the owner-approved noindex test (src/data/noindexTest.mjs) are skipped on purpose.
    if (!c && NOINDEX_TEST_PATHS.has('/' + u.replace(/index\.html$/, ''))) continue;
    // Same for the owner-approved hidden pages (src/data/searchHidden.mjs).
    if (!c && SEARCH_HIDDEN_PATHS.has('/' + u.replace(/index\.html$/, ''))) continue;
    if (!c) { missing.push(u); continue; }
    if (c[0] !== b[0]) retitled.push(u);
    if (c[1] !== b[1]) reh1.push(u);
    if (b[2] && !c[2]) lostDesc.push(u);
    if (b[3] && !c[3]) lostCanon.push(u);
    if (c[4] < b[4]) lostHreflang.push(u);
  }
  err('Live page is no longer built (removed SEO)', missing);
  err('<title> changed (existing keywords)', retitled);
  err('<h1> changed (existing keywords)', reh1);
  err('Meta description removed', lostDesc);
  err('Canonical link removed', lostCanon);
  err('Fewer hreflang links than before', lostHreflang);
  const bm = base.metrics || {};
  for (const [l, v] of Object.entries(langAvg)) {
    const b = bm.langEnglish?.[l];
    if (b !== undefined && v > b + LANG_ENGLISH_SLACK) errors.push(`English text in "${l}" pages rose from ${(b * 100).toFixed(1)}% to ${(v * 100).toFixed(1)}%`);
  }
  for (const [name, now] of [['duplicate titles', dupTitles], ['duplicate meta descriptions', dupDescs]]) {
    for (const [l, v] of Object.entries(now)) {
      const b = bm[name === 'duplicate titles' ? 'dupTitles' : 'dupDescs']?.[l];
      if (b !== undefined && v > b) errors.push(`More ${name} in "${l}": ${b} before, ${v} now`);
    }
  }
}

console.log('core-update-guard: English text share by language: ' + Object.entries(langAvg).map(([l, v]) => `${l} ${(v * 100).toFixed(1)}%`).join(', '));
console.log('core-update-guard: item template share: ' + Object.entries(shareReport).map(([l, v]) => `${l} ${Math.round(v * 100)}%`).join(', '));
for (const w of warnings) console.warn('core-update-guard warning: ' + w);
if (errors.length) {
  for (const e of errors) console.error('core-update-guard ERROR: ' + e);
  console.error(`core-update-guard: ${errors.length} problem(s). Fix them, or if a change was on purpose, run with --update-baseline.`);
  process.exit(1);
}
console.log(`core-update-guard: ${Object.keys(pages).length} pages checked, no core-update problems (${warnings.length} warning type(s)).`);
