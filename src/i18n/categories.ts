/**
 * Localized category labels.
 *
 * Item data stores categories as English display names ("Personal Care"), while
 * routes and the UI dictionary key them by slug (`cat.personal-care`). These
 * helpers bridge the two so a category renders natively in every locale while
 * URLs stay stable — the slug is part of the canonical path and must not change
 * per language.
 */
import type { UIKey } from './ui';
import { useTranslations, type Lang } from './utils';

/** "Personal Care" → "personal-care". Idempotent for values already slugged. */
export function categorySlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Native label for a category, accepting either a display name or a slug.
 * Unknown categories fall through to the value supplied by the caller.
 */
export function getCategoryName(category: string, lang: Lang): string {
  if (!category) return category;
  const slug = categorySlug(category);
  const t = useTranslations(lang);
  const key = `cat.${slug}` as UIKey;
  const translated = t(key);
  // `t()` echoes the key back when nothing matches in any locale.
  return translated === key ? category : translated;
}

/** Maps a list of `{ name, slug }` categories into the active locale. */
export function localizeCategories<T extends { name: string; slug: string }>(
  categories: readonly T[],
  lang: Lang,
): Array<T & { name: string }> {
  return categories.map((category) => ({
    ...category,
    name: getCategoryName(category.slug, lang),
  }));
}

const GUIDE_CATEGORY_TARGET_MAP: Record<string, { path: string; categorySlug?: string; navKey?: UIKey }> = {
  'food-and-snacks': { path: '/category/food/', categorySlug: 'food' },
  'food-snacks': { path: '/category/food/', categorySlug: 'food' },
  'tools-and-sharp-objects': { path: '/category/tools/', categorySlug: 'tools' },
  'tools-sharp-objects': { path: '/category/tools/', categorySlug: 'tools' },
  'sports-and-outdoors': { path: '/category/sports/', categorySlug: 'sports' },
  'sports-outdoors': { path: '/category/sports/', categorySlug: 'sports' },
  'fire-and-hazardous': { path: '/category/flammables/', categorySlug: 'flammables' },
  'fire-hazardous': { path: '/category/flammables/', categorySlug: 'flammables' },
  'flammables-and-hazmat': { path: '/category/flammables/', categorySlug: 'flammables' },
  'household-items': { path: '/category/household/', categorySlug: 'household' },
  'medicine-and-health': { path: '/category/medicine/', categorySlug: 'medicine' },
  security: { path: '/category/documents/', categorySlug: 'documents' },
  'carry-on-rules': { path: '/guides/', navKey: 'nav.travelGuides' },
  'travel-security': { path: '/guides/', navKey: 'nav.travelGuides' },
  'tobacco-and-smoking': { path: '/items/page/1/', navKey: 'nav.searchItems' },
  'tobacco-smoking': { path: '/items/page/1/', navKey: 'nav.searchItems' },
  'clothing-and-accessories': { path: '/items/page/1/', navKey: 'nav.searchItems' },
  'clothing-accessories': { path: '/items/page/1/', navKey: 'nav.searchItems' },
  weapons: { path: '/items/page/1/', navKey: 'nav.searchItems' },
};

/**
 * Resolves an item or guide category name/slug into its canonical `200 OK`
 * destination path and localized display label (never returning redirecting alias category URLs).
 */
export function resolveCategoryTarget(
  category: string,
  lang: Lang,
): { path: string; label: string; canonicalSlug?: string } {
  const slug = categorySlug(category);
  const mapped = GUIDE_CATEGORY_TARGET_MAP[slug];
  if (mapped) {
    if (mapped.categorySlug) {
      return {
        path: mapped.path,
        label: getCategoryName(mapped.categorySlug, lang),
        canonicalSlug: mapped.categorySlug,
      };
    }
    const t = useTranslations(lang);
    return {
      path: mapped.path,
      label: mapped.navKey ? t(mapped.navKey) : getCategoryName(category, lang),
    };
  }
  return {
    path: `/category/${slug}/`,
    label: getCategoryName(category, lang),
    canonicalSlug: slug,
  };
}
