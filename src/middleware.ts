/**
 * Build-time middleware: on /<lang>/ pages, swap English text that shared
 * widgets still print for native wording (see src/i18n/uiNative.ts).
 * Every visitor and crawler gets the same HTML; nothing depends on user agent.
 */
import { defineMiddleware } from 'astro:middleware';
import { nativizeHtml } from './i18n/uiNative';
import { fixKoreanParticles } from './i18n/nativeItemText';
import type { Lang } from './i18n/config';

const LANGS = new Set(['de', 'es', 'fr', 'it', 'pt', 'ja', 'ko']);

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  const first = ctx.url.pathname.split('/')[1];
  if (!LANGS.has(first)) return res;
  const type = res.headers.get('content-type') || '';
  if (type && !type.includes('text/html')) return res;
  let html = nativizeHtml(await res.text(), first as Lang);
  // Titles, descriptions and h1 are left exactly as they are.
  if (first === 'ko') html = html.split(/(<title>[\s\S]*?<\/title>|<meta[^>]*>|<h1[\s\S]*?<\/h1>)/i).map((p, i) => i % 2 ? p : fixKoreanParticles(p)).join('');
  return new Response(html, { status: res.status, headers: res.headers });
});
