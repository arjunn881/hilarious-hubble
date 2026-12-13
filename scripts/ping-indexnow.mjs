#!/usr/bin/env node
/**
 * scripts/ping-indexnow.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 * BringOnPlane — IndexNow Submission Script (Bing + Global IndexNow Network)
 *
 * Reads built sitemaps in `dist/` (preserving `<lastmod>` from contentDates),
 * optionally verifies the live key file, and submits new/updated URLs in batches
 * of up to 10,000 URLs per request to IndexNow endpoints.
 *
 * Usage:
 *   node scripts/ping-indexnow.mjs                      # Submit URLs changed in last 7 days
 *   node scripts/ping-indexnow.mjs --all                # Submit all canonical sitemap URLs
 *   node scripts/ping-indexnow.mjs --days=2             # Submit URLs updated in last 2 days
 *   node scripts/ping-indexnow.mjs --since=2026-12-10   # Submit URLs with lastmod >= date
 *   node scripts/ping-indexnow.mjs --url=https://bringonplane.com/items/vape/
 *   node scripts/ping-indexnow.mjs --endpoint=indexnow  # indexnow | bing | both (default: both)
 *   node scripts/ping-indexnow.mjs --dry-run            # Preview filtered URLs without sending
 *   node scripts/ping-indexnow.mjs --skip-verify        # Skip live key file check before POST
 *
 * IndexNow spec: https://www.indexnow.org/documentation
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');

const SITE = 'https://bringonplane.com';
const HOST = 'bringonplane.com';
const INDEXNOW_KEY = 'fc30209b4bdec22414ec2b19f4f9ef43';
const KEY_LOCATION = `${SITE}/${INDEXNOW_KEY}.txt`;
const BATCH_SIZE = 10_000;
const DEFAULT_CHANGED_DAYS = 7;

const ENDPOINTS = {
  indexnow: { name: 'IndexNow (Global)', url: 'https://api.indexnow.org/indexnow' },
  bing: { name: 'Bing IndexNow', url: 'https://www.bing.com/indexnow' },
};

function printHelp() {
  console.log(`
BringOnPlane IndexNow Submitter

Options:
  --changed            Submit URLs updated within --days (default mode)
  --all                Submit every URL in dist/sitemap-*.xml
  --days=<N>           Window in days for changed URLs (default: ${DEFAULT_CHANGED_DAYS})
  --since=<YYYY-MM-DD> Submit URLs with <lastmod> on or after this UTC date
  --url=<URL>          Submit specific URL(s) directly (repeatable or comma-separated)
  --endpoint=<target>  indexnow | bing | both (default: both)
  --skip-verify        Skip live ${KEY_LOCATION} pre-check
  --dry-run            Show URL counts and sample URLs without making HTTP requests
  --help, -h           Show this help text
`);
}

function parseCliArgs(argv) {
  const opts = {
    mode: 'changed',
    days: DEFAULT_CHANGED_DAYS,
    since: null,
    urls: [],
    endpoint: 'both',
    dryRun: false,
    verifyKey: true,
    help: false,
  };

  for (const arg of argv) {
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--all') {
      opts.mode = 'all';
    } else if (arg === '--changed') {
      opts.mode = 'changed';
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--skip-verify') {
      opts.verifyKey = false;
    } else if (arg.startsWith('--days=')) {
      const parsed = Number.parseInt(arg.slice('--days='.length), 10);
      if (!Number.isFinite(parsed) || parsed < 0) {
        throw new Error(`Invalid --days value: "${arg}"`);
      }
      opts.days = parsed;
      opts.mode = 'changed';
    } else if (arg.startsWith('--since=')) {
      const dateStr = arg.slice('--since='.length).trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        throw new Error(`Invalid --since date (expected YYYY-MM-DD): "${dateStr}"`);
      }
      opts.since = dateStr;
      opts.mode = 'changed';
    } else if (arg.startsWith('--url=')) {
      const raw = arg.slice('--url='.length);
      for (const item of raw.split(',')) {
        const trimmed = item.trim();
        if (trimmed) opts.urls.push(trimmed);
      }
      opts.mode = 'url';
    } else if (arg.startsWith('--endpoint=')) {
      const target = arg.slice('--endpoint='.length).trim().toLowerCase();
      if (!['indexnow', 'bing', 'both'].includes(target)) {
        throw new Error(`Invalid --endpoint value: "${target}" (use indexnow, bing, or both)`);
      }
      opts.endpoint = target;
    } else {
      throw new Error(`Unknown argument: "${arg}". Pass --help for usage.`);
    }
  }

  return opts;
}

function extractLocs(xmlContent) {
  const matches = xmlContent.match(/<loc>([^<]+)<\/loc>/g) || [];
  return matches.map((m) => m.slice(5, -6).trim());
}

/**
 * Extracts `{ loc, lastmod }` entries from a sitemap `<urlset>` XML string.
 * @param {string} xmlContent
 * @returns {Array<{ loc: string, lastmod: string | null }>}
 */
function extractUrlEntries(xmlContent) {
  const entries = [];
  const urlBlocks = xmlContent.match(/<url>[\s\S]*?<\/url>/g);
  if (!urlBlocks) {
    for (const loc of extractLocs(xmlContent)) {
      entries.push({ loc, lastmod: null });
    }
    return entries;
  }

  for (const block of urlBlocks) {
    const locMatch = block.match(/<loc>([^<]+)<\/loc>/);
    if (!locMatch) continue;
    const modMatch = block.match(/<lastmod>([^<]+)<\/lastmod>/);
    const rawMod = modMatch ? modMatch[1].trim() : null;
    const lastmod = rawMod && /^\d{4}-\d{2}-\d{2}/.test(rawMod) ? rawMod.slice(0, 10) : null;
    entries.push({ loc: locMatch[1].trim(), lastmod });
  }
  return entries;
}

function readSitemapFile(filename) {
  const fullPath = join(DIST, filename);
  if (!existsSync(fullPath)) {
    console.warn(`  ⚠ File not found: ${filename} — skipping`);
    return '';
  }
  return readFileSync(fullPath, 'utf8');
}

function collectSitemapEntries() {
  const sitemapIndex = readSitemapFile('sitemap-index.xml');
  if (!sitemapIndex) {
    throw new Error('sitemap-index.xml not found in dist/. Run astro build first.');
  }

  const childSitemapFiles = extractLocs(sitemapIndex)
    .filter((u) => u.includes('/sitemap-') && u.endsWith('.xml'))
    .map((u) => u.replace(`${SITE}/`, '').replace(SITE, ''));

  const byUrl = new Map();
  for (const file of childSitemapFiles) {
    const content = readSitemapFile(file);
    if (!content) continue;
    const entries = extractUrlEntries(content).filter(
      ({ loc }) => loc.startsWith(SITE) && !loc.includes('/api/') && !loc.includes('/404') && !loc.includes('/500')
    );
    for (const entry of entries) {
      const prev = byUrl.get(entry.loc);
      if (!prev || (entry.lastmod && (!prev.lastmod || entry.lastmod > prev.lastmod))) {
        byUrl.set(entry.loc, entry);
      }
    }
    console.log(`  ✓ ${file}: ${entries.length} URLs`);
  }

  return [...byUrl.values()];
}

function computeCutoffDate(days) {
  const now = new Date();
  now.setUTCHours(0, 0, 0, 0);
  now.setUTCDate(now.getUTCDate() - days);
  return now.toISOString().slice(0, 10);
}

function resolveUrlsToSubmit(opts) {
  if (opts.mode === 'url') {
    const valid = [];
    for (const u of opts.urls) {
      const normalized = u.startsWith('/') ? `${SITE}${u}` : u;
      if (!normalized.startsWith(SITE)) {
        throw new Error(`URL must belong to ${SITE}: "${u}"`);
      }
      valid.push(normalized);
    }
    return { urls: [...new Set(valid)], cutoff: null, totalSitemapUrls: null };
  }

  const allEntries = collectSitemapEntries();
  if (opts.mode === 'all') {
    return {
      urls: allEntries.map((e) => e.loc),
      cutoff: null,
      totalSitemapUrls: allEntries.length,
    };
  }

  const cutoff = opts.since ?? computeCutoffDate(opts.days);
  const filtered = allEntries
    .filter((entry) => entry.lastmod && entry.lastmod >= cutoff)
    .map((entry) => entry.loc);

  return {
    urls: filtered,
    cutoff,
    totalSitemapUrls: allEntries.length,
  };
}

function getSelectedEndpoints(target) {
  if (target === 'both') return [ENDPOINTS.indexnow, ENDPOINTS.bing];
  return [ENDPOINTS[target]];
}

async function verifyRemoteKeyFile() {
  process.stdout.write(`  Verifying live key file ${KEY_LOCATION}... `);
  const res = await fetch(KEY_LOCATION, {
    headers: { 'User-Agent': 'BringOnPlane-IndexNow/2.0' },
  });
  const body = (await res.text()).trim();
  if (!res.ok || body !== INDEXNOW_KEY) {
    throw new Error(
      `Live key verification failed (${res.status} ${res.statusText}; body="${body.slice(0, 60)}"). Deploy first or pass --skip-verify.`
    );
  }
  console.log('✅ 200 OK (exact match)');
}

async function pingBatch(endpointUrl, urls) {
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  return fetch(endpointUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }

  const targets = getSelectedEndpoints(opts.endpoint);

  console.log('\n🔔 BringOnPlane — IndexNow Submitter');
  console.log('─────────────────────────────────────');
  console.log('  Site      :', SITE);
  console.log('  Key       :', KEY_LOCATION);
  console.log('  Mode      :', opts.mode);
  console.log('  Endpoints :', targets.map((t) => t.name).join(', '));

  const { urls, cutoff, totalSitemapUrls } = resolveUrlsToSubmit(opts);
  if (totalSitemapUrls !== null) {
    console.log(`\n  Sitemap URLs total : ${totalSitemapUrls}`);
  }
  if (cutoff) {
    console.log(`  Lastmod filter >=  : ${cutoff}`);
  }
  console.log(`  URLs to submit     : ${urls.length}\n`);

  if (urls.length === 0) {
    if (opts.mode === 'changed') {
      console.log('ℹ No URLs matched the changed-date window. Pass --all to submit all sitemap URLs.\n');
      return;
    }
    throw new Error('No URLs selected for submission.');
  }

  if (opts.dryRun) {
    console.log('  [dry-run] Sample URLs (first 10):');
    for (const sample of urls.slice(0, 10)) {
      console.log(`    - ${sample}`);
    }
    console.log('\n✅ Dry run complete (no HTTP requests sent).\n');
    return;
  }

  if (opts.verifyKey) {
    await verifyRemoteKeyFile();
  }

  const batches = [];
  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    batches.push(urls.slice(i, i + BATCH_SIZE));
  }

  console.log(`  Sending ${batches.length} batch(es) of up to ${BATCH_SIZE} URLs...\n`);

  let failures = 0;
  for (const target of targets) {
    console.log(`  ▸ ${target.name} (${target.url})`);
    for (let i = 0; i < batches.length; i++) {
      const batch = batches[i];
      process.stdout.write(`    Batch ${i + 1}/${batches.length} (${batch.length} URLs)... `);
      try {
        const res = await pingBatch(target.url, batch);
        if (res.status === 200) {
          console.log('✅ 200 OK');
        } else if (res.status === 202) {
          console.log('✅ 202 Accepted (key verification pending/queued)');
        } else {
          failures++;
          const body = await res.text().catch(() => '');
          console.log(`⚠ ${res.status} ${res.statusText} — ${body.slice(0, 200)}`);
        }
      } catch (err) {
        failures++;
        console.log(`✗ Network error: ${err.message}`);
      }

      if (i < batches.length - 1) {
        await new Promise((r) => setTimeout(r, 1000));
      }
    }
  }

  if (failures > 0) {
    throw new Error(`IndexNow submission completed with ${failures} failed batch(es).`);
  }

  console.log('\n✅ IndexNow submission complete. Search engines will crawl submitted URLs shortly.');
  console.log('   Monitor indexing at: https://www.bing.com/webmasters/\n');
}

main().catch((err) => {
  console.error('\n✗ IndexNow submission failed:', err.message || err);
  process.exit(1);
});
