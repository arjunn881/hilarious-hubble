/**
 * Per-locale rules for the client-side comparison cards on `/<lang>/compare/`.
 * English keeps using `/api/items/<slug>.json`; the other languages load this
 * one file so the cards show the same native text as the item pages.
 */
import type { APIRoute } from 'astro';
import { prefixedLangs, type Lang } from '../i18n/config';
import { getItemName } from '../i18n/items';
import { getItemProse, localizeItemProse } from '../i18n/prose';
import { getAllItems, getItemBySlug } from '../lib/items';
import { getLocalizedCarryOnReason, getLocalizedCheckedReason } from '../lib/i18nContentGenerator';

export function getStaticPaths() {
  return prefixedLangs.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  const out: Record<string, unknown> = {};
  for (const { slug } of getAllItems()) {
    const raw = getItemBySlug(slug);
    if (!raw) continue;
    const item = localizeItemProse(raw, lang);
    const name = getItemName(slug, raw.name, lang);
    const prose = getItemProse(slug, lang);
    out[slug] = {
      slug,
      name,
      category: raw.category,
      carryOn: {
        status: raw.carryOn.status,
        reason: prose?.carryOnReason ?? getLocalizedCarryOnReason(raw, name, lang),
        conditions: item.carryOn.conditions,
      },
      checkedBag: {
        status: raw.checkedBag.status,
        reason: prose?.checkedReason ?? getLocalizedCheckedReason(raw, name, lang),
      },
    };
  }
  return new Response(JSON.stringify(out), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
};
