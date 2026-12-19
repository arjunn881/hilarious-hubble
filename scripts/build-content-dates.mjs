#!/usr/bin/env node
/**
 * Builds src/data/contentDates.json: the real first-published and last
 * content-change dates for every item JSON and guide article, taken from git.
 *
 * Commits that only touched bookkeeping fields (item `metadata.lastReviewed` /
 * `nextReviewDue`, article `lastUpdated`) are ignored, so bulk "freshness"
 * bumps don't count as content changes.
 *
 * If git or the history is unavailable (e.g. a shallow CI checkout), the
 * existing JSON is kept as-is so builds never fall back to the build date.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const OUT = path.join(ROOT, 'src', 'data', 'contentDates.json');

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}

function hasHistory() {
  try {
    if (git(['rev-parse', '--is-shallow-repository']).trim() === 'true') return false;
    return Number(git(['rev-list', '--count', 'HEAD']).trim()) > 1;
  } catch {
    return false;
  }
}

function listFiles(dir, ext) {
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith(ext)) out.push(path.relative(ROOT, full).split(path.sep).join('/'));
    }
  };
  walk(path.join(ROOT, dir));
  return out.sort();
}

function normalizeItem(text) {
  try {
    const j = JSON.parse(text);
    if (j.metadata) {
      delete j.metadata.lastReviewed;
      delete j.metadata.nextReviewDue;
    }
    delete j.lastReviewed;
    return JSON.stringify(j);
  } catch {
    return text;
  }
}

function normalizeArticle(text) {
  return text.replace(/\r\n/g, '\n').replace(/^lastUpdated:.*$/m, '').trim();
}

function datesFor(file, normalize) {
  // `--name-only` gives the file's path in each commit, so renames/moves resolve.
  const log = git(['log', '--follow', '--name-only', '--format=@@%H %cI', '--', file]).trim();
  if (!log) return null;
  const commits = log
    .split('@@')
    .filter(Boolean)
    .map((block) => {
      const [head, ...rest] = block.trim().split('\n').filter(Boolean);
      const [hash, date] = head.split(' ');
      return [hash, date, rest[0] || file];
    })
    .reverse(); // oldest first
  const published = commits[0][1].slice(0, 10);
  let modified = published;
  let prev = null;
  for (const [hash, date, pathAtCommit] of commits) {
    let text;
    try {
      text = execFileSync('git', ['show', `${hash}:${pathAtCommit}`], {
        cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'],
      });
    } catch {
      continue; // renamed path in that commit
    }
    const norm = normalize(text);
    if (prev !== null && norm !== prev) modified = date.slice(0, 10);
    prev = norm;
  }
  // Uncommitted edits count as a change today.
  try {
    const current = normalize(fs.readFileSync(path.join(ROOT, file), 'utf8'));
    if (prev !== null && current !== prev) modified = new Date().toISOString().slice(0, 10);
  } catch {}
  return { published, modified };
}

if (!hasHistory()) {
  console.log('[content-dates] No full git history; keeping existing src/data/contentDates.json');
  process.exit(0);
}

/** Source files whose last change dates the hub, legal and programmatic pages. */
const SOURCE_FILES = [
  ...listFiles('src/pages', '.astro'),
  ...listFiles('src/data', '.ts'),
];

function fileDate(file) {
  const log = git(['log', '-1', '--format=%cI', '--', file]).trim();
  const committed = log ? log.slice(0, 10) : null;
  let dirty = false;
  try {
    dirty = git(['status', '--porcelain', '--', file]).trim() !== '';
  } catch {}
  return dirty || !committed ? new Date().toISOString().slice(0, 10) : committed;
}

const result = { items: {}, articles: {}, files: {} };
for (const f of SOURCE_FILES) result.files[f] = fileDate(f);
for (const f of listFiles('src/data/items', '.json')) {
  const slug = path.basename(f, '.json');
  const d = datesFor(f, normalizeItem);
  if (d) result.items[slug] = d;
}
for (const f of listFiles('src/data/articles', '.md')) {
  // Native-language bodies live in src/data/articles/<lang>/; they must not
  // overwrite the English guide's dates, which key on the bare slug.
  if (path.dirname(f) !== 'src/data/articles') continue;
  const slug = path.basename(f, '.md');
  const d = datesFor(f, normalizeArticle);
  if (d) result.articles[slug] = d;
}
fs.writeFileSync(OUT, JSON.stringify(result, null, 1) + '\n');
console.log(`[content-dates] ${Object.keys(result.items).length} items, ${Object.keys(result.articles).length} articles → src/data/contentDates.json`);
