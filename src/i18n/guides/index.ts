/**
 * Localized SEO titles and descriptions for the 56 editorial travel guides.
 *
 * Keeps URLs canonical (`/es/guide/<slug>/`, etc.) while ensuring `<title>`,
 * `<meta name="description">`, OpenGraph, Twitter Cards, and guide index cards
 * render in the active locale with zero English fallback.
 */
import type { Lang } from '../config';
import { es } from './es';
import { ja } from './ja';
import { fr } from './fr';
import { de } from './de';
import { pt } from './pt';
import { ko } from './ko';
import { it } from './it';

export interface GuideMeta {
  readonly title: string;
  readonly description: string;
  readonly seoTitle?: string;
  readonly seoDescription?: string;
}

export type GuideMetaMap = Readonly<Record<string, GuideMeta>>;

export const guideMeta: Partial<Record<Lang, GuideMetaMap>> = {
  es,
  ja,
  fr,
  de,
  pt,
  ko,
  it,
};

/** Returns the localized guide title and description, falling back only if missing. */
export function getGuideMeta(
  slug: string,
  fallbackTitle: string,
  fallbackDescription: string,
  lang: Lang,
  fallbackSeoTitle?: string,
  fallbackSeoDescription?: string,
): GuideMeta {
  if (lang === 'en') {
    return {
      title: fallbackTitle,
      description: fallbackDescription,
      ...(fallbackSeoTitle ? { seoTitle: fallbackSeoTitle } : {}),
      ...(fallbackSeoDescription ? { seoDescription: fallbackSeoDescription } : {}),
    };
  }
  const entry = guideMeta[lang]?.[slug];
  return {
    title: entry?.title || fallbackTitle,
    description: entry?.description || fallbackDescription,
    ...(entry?.seoTitle ? { seoTitle: entry.seoTitle } : {}),
    ...(entry?.seoDescription ? { seoDescription: entry.seoDescription } : {}),
  };
}
