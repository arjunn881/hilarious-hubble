import fs from 'node:fs';
import path from 'node:path';

export const SITE_ORIGIN = 'https://bringonplane.com';

/** Short IATA codes & long/legacy airline alias slugs that 301-redirect to canonical airline slugs. */
export const AIRLINE_ALIAS_SLUGS = [
  'ba',
  'singapore',
  'delta-air-lines',
  'delta-airlines',
  'american-airlines',
  'united-airlines',
  'dl',
  'ua',
  'aa',
  'lh',
  'af',
  'fr',
  'ek',
  'sq',
];

export const AIRLINE_ALIAS_PATTERN = new RegExp(
  `/airline/(?:${AIRLINE_ALIAS_SLUGS.join('|')})/?$`,
);

/**
 * Parses Cloudflare Pages `_redirects` into exact static rules and dynamic (`:param` / `*`) regex rules.
 * Skips host/protocol-level redirect lines (`http://...`, `https://...`).
 *
 * @param {string} redirectsPath
 */
export function parseRedirects(redirectsPath) {
  /** @type {Map<string, { src: string, dst: string, code: string }>} */
  const exactSources = new Map();
  /** @type {Array<{ src: string, dst: string, code: string, regex: RegExp }>} */
  const dynamicRules = [];

  if (!fs.existsSync(redirectsPath)) {
    return { exactSources, dynamicRules };
  }

  const lines = fs.readFileSync(redirectsPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split(/\s+/);
    if (parts.length < 2) continue;

    const [src, dst, code = '301'] = parts;
    if (!src.startsWith('/') || src.startsWith('//')) continue;

    if (src.includes(':') || src.includes('*')) {
      const escaped = src
        .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
        .replace(/\*/g, '(.*)')
        .replace(/:[a-zA-Z0-9_]+/g, '([^/]+)');
      dynamicRules.push({
        src,
        dst,
        code,
        regex: new RegExp(`^${escaped}$`),
      });
    } else {
      exactSources.set(src, { src, dst, code });
    }
  }

  return { exactSources, dynamicRules };
}

/**
 * Checks whether a root-relative `pathname` matches a source rule in `_redirects`.
 * Note: An unslashed rule like `/compare /compare/ 301` matches `/compare`, NOT the
 * canonical destination `/compare/`.
 *
 * @param {string} pathname
 * @param {{ exactSources: Map<string, { src: string, dst: string, code: string }>, dynamicRules: Array<{ src: string, dst: string, code: string, regex: RegExp }> }} rules
 */
export function matchRedirect(pathname, rules) {
  const exact = rules.exactSources.get(pathname);
  if (exact) return exact;

  for (const rule of rules.dynamicRules) {
    if (rule.regex.test(pathname)) return rule;
  }
  return null;
}

/**
 * Maps a URL `pathname` to its built HTML file path inside `distDir`.
 *
 * @param {string} pathname
 * @param {string} distDir
 */
export function resolveDistHtmlPath(pathname, distDir) {
  if (!pathname || pathname === '/') {
    return path.join(distDir, 'index.html');
  }
  const clean = pathname.startsWith('/') ? pathname.slice(1) : pathname;
  if (clean.endsWith('/')) {
    return path.join(distDir, clean, 'index.html');
  }
  if (clean.endsWith('.html')) {
    return path.join(distDir, clean);
  }
  const dirCandidate = path.join(distDir, clean, 'index.html');
  if (fs.existsSync(dirCandidate)) return dirCandidate;
  return path.join(distDir, `${clean}.html`);
}

/**
 * Returns `true` if a built page in `dist/` is marked `noindex` or `http-equiv="refresh"`.
 *
 * @param {string} pathname
 * @param {string} distDir
 */
export function isBuiltPageNoindex(pathname, distDir) {
  const htmlPath = resolveDistHtmlPath(pathname, distDir);
  if (!fs.existsSync(htmlPath)) return false;

  const CHUNK_BYTES = 65536;
  const fd = fs.openSync(htmlPath, 'r');
  try {
    const stat = fs.fstatSync(fd);
    const readSize = Math.min(stat.size, CHUNK_BYTES);
    const buf = Buffer.allocUnsafe(readSize);
    fs.readSync(fd, buf, 0, readSize, 0);
    let head = buf.toString('utf8');
    if (stat.size > CHUNK_BYTES && !head.includes('</head>')) {
      head = fs.readFileSync(htmlPath, 'utf8');
    } else {
      const headEndIdx = head.indexOf('</head>');
      if (headEndIdx !== -1) head = head.slice(0, headEndIdx + 7);
    }

    const robotsMeta =
      head.match(/<meta\b[^>]*\bname=["']robots["'][^>]*>/i)?.[0] || '';
    if (/\bnoindex\b/i.test(robotsMeta)) return true;
    if (/<meta\b[^>]*\bhttp-equiv=["']refresh["'][^>]*>/i.test(head)) return true;
    return false;
  } finally {
    fs.closeSync(fd);
  }
}
