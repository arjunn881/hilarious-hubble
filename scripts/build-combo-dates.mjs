#!/usr/bin/env node
/**
 * Builds src/data/comboDates.json: the last date each item×airline and
 * item×country page's own rules changed.
 *
 * Those pages share src/data/comboRules.ts and comboFacts.ts, so a file date
 * would mark every page as changed after any edit. Instead, each page's rules
 * are generated and fingerprinted, and a page only gets a new date when its
 * own fingerprint changes. Used by src/lib/sitemapDates.mjs for `<lastmod>`,
 * and through the sitemap by scripts/ping-indexnow.mjs.
 *
 * If the rules can't be read, the existing JSON is kept as-is.
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src', 'data', 'comboDates.json');

export function loadItems(root = ROOT) {
  return fs
    .readdirSync(path.join(root, 'src', 'data', 'items'), { recursive: true })
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'items', f), 'utf8')))
    .sort((a, b) => (a.slug < b.slug ? -1 : 1));
}

export async function loadRules(entry) {
  const { build } = await import('esbuild');
  const out = await build({ entryPoints: [entry], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' });
  return import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);
}

/** @returns {Record<string, string>} page path (no trailing slash) → fingerprint of its rules */
export function fingerprints(rules, items) {
  const hash = (v) => createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0, 12);
  const pages = {};
  for (const item of items) {
    for (const a of Object.keys(rules.AIRLINES)) {
      pages[`/items/${item.slug}/airline/${a}`] = hash(rules.getAirlineContent(item, a));
    }
    for (const c of Object.keys(rules.COUNTRIES)) {
      pages[`/items/${item.slug}/country/${c}`] = hash([rules.getCountryContent(item, c), rules.getEntryBan?.(item, c) ?? null]);
    }
  }
  return pages;
}

/** Keeps the date of every unchanged page; new or changed pages get `date`. */
export function mergeDates(previous, pages, date) {
  const next = {};
  for (const [page, hash] of Object.entries(pages)) {
    const old = previous[page];
    next[page] = old && old[0] === hash ? old : [hash, date];
  }
  return next;
}

export const serialize = (dates) =>
  `{\n${Object.entries(dates).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`;

async function main() {
  let previous = {};
  if (fs.existsSync(OUT)) previous = JSON.parse(fs.readFileSync(OUT, 'utf8'));
  let pages;
  try {
    pages = fingerprints(await loadRules(path.join(ROOT, 'src', 'data', 'comboRules.ts')), loadItems());
  } catch (err) {
    console.warn(`[combo-dates] Couldn't read the rules (${err.message}); keeping existing comboDates.json`);
    return;
  }
  const next = mergeDates(previous, pages, new Date().toISOString().slice(0, 10));
  const changed = Object.keys(next).filter((k) => next[k] !== previous[k]).length;
  const text = serialize(next);
  if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') !== text) fs.writeFileSync(OUT, text);
  console.log(`[combo-dates] ${Object.keys(next).length} pages, ${changed} changed → src/data/comboDates.json`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
