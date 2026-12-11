/**
 * Real content dates, generated from git by `scripts/build-content-dates.mjs`.
 *
 * `published` = first commit of the file, `modified` = last commit that changed
 * real content (bulk bumps of review-date fields are ignored). These replace
 * the bulk-set `lastReviewed` / `lastUpdated` values and the build-time
 * `new Date()` fallbacks, so sitemaps and schema only change when content does.
 */
import contentDates from '../data/contentDates.json';

export interface ContentDates {
  published: string;
  modified: string;
}

const data = contentDates as {
  items: Record<string, ContentDates>;
  articles: Record<string, ContentDates>;
};

export function getItemDates(slug: string): ContentDates | undefined {
  return data.items[slug];
}

export function getArticleDates(slug: string): ContentDates | undefined {
  return data.articles[slug];
}

/** Latest `modified` date across every item and article. */
export function getLatestContentDate(): string {
  let latest = '';
  for (const group of [data.items, data.articles]) {
    for (const d of Object.values(group)) if (d.modified > latest) latest = d.modified;
  }
  return latest;
}

/** Latest `modified` date across the given item slugs. */
export function getLatestItemDate(slugs: string[]): string | undefined {
  let latest: string | undefined;
  for (const s of slugs) {
    const m = data.items[s]?.modified;
    if (m && (!latest || m > latest)) latest = m;
  }
  return latest;
}
