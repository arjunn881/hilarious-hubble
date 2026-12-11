import type { TSAItem, TSAItemSummary } from '../types/item';
import metadataSummary from '../data/metadata-summary.json';
import fs from 'fs';
import path from 'path';
import { getItemDates } from './contentDates';

/**
 * Returns a list of all TSA items metadata summary in the database.
 * This summary represents a lightweight dataset suitable for sitemaps, search indices, and category stats.
 */
const summaries: TSAItemSummary[] = (metadataSummary as TSAItemSummary[]).map((item) => {
  const dates = getItemDates(item.slug);
  return dates ? { ...item, lastReviewed: dates.modified } : item;
});

export function getAllItems(): TSAItemSummary[] {
  return summaries;
}

/** Swaps the bulk-set review date for the real last content change from git. */
function withRealDates(item: TSAItem): TSAItem {
  const dates = getItemDates(item.slug);
  if (!dates) return item;
  return {
    ...item,
    lastReviewed: dates.modified,
    metadata: item.metadata ? { ...item.metadata, lastReviewed: dates.modified } : item.metadata,
  } as TSAItem;
}

/**
 * Retrieves a detailed TSA item by its slug on-demand from disk.
 * Queries the metadata summary to resolve the correct category subdirectory.
 */
export function getItemBySlug(slug: string): TSAItem | undefined {
  if (!slug) return undefined;
  
  // Find category from the pre-compiled metadata summary
  const summaryItem = metadataSummary.find(item => item.slug === slug);
  const categorySlug = summaryItem ? summaryItem.category.toLowerCase().trim().replace(/\s+/g, '-') : '';
  
  try {
    if (categorySlug) {
      const filePath = path.resolve(process.cwd(), `src/data/items/${categorySlug}/${slug}.json`);
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf8');
        return withRealDates(JSON.parse(raw) as TSAItem);
      }
    }

    // Fallback: search across all subdirectories of src/data/items
    const baseDir = path.resolve(process.cwd(), 'src/data/items');
    if (fs.existsSync(baseDir)) {
      const subdirs = fs.readdirSync(baseDir, { withFileTypes: true })
        .filter(d => d.isDirectory())
        .map(d => d.name);

      for (const dir of subdirs) {
        const candidate = path.join(baseDir, dir, `${slug}.json`);
        if (fs.existsSync(candidate)) {
          const raw = fs.readFileSync(candidate, 'utf8');
          return withRealDates(JSON.parse(raw) as TSAItem);
        }
      }
    }
  } catch (err) {
    console.error(`[items-pipeline] Error loading item slug "${slug}":`, err);
  }
  
  return undefined;
}

/**
 * Searches items by query against name, aliases, keywords, and category.
 * Queries the lightweight metadata summary for peak performance.
 */
export function searchItems(query: string): TSAItemSummary[] {
  if (!query) return [];
  const normalizedQuery = query.toLowerCase().trim();
  
  return getAllItems().filter((item) => {
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.aliases.some((alias) => alias.toLowerCase().includes(normalizedQuery)) ||
      item.keywords.some((keyword) => keyword.toLowerCase().includes(normalizedQuery))
    );
  });
}

/**
 * Gets related items for a given item. 
 * First resolves items explicitly listed in relatedItems.
 * If less than 4 related items are found, fills the remaining slots with items in the same category.
 */
export function getRelatedItems(item: TSAItem): TSAItemSummary[] {
  if (!item) return [];
  
  const allItems = getAllItems();
  const relatedSlugs = new Set(item.relatedItems || []);
  
  // 1. Get explicit relations
  const explicitRelated = allItems.filter((i) => relatedSlugs.has(i.slug) && i.slug !== item.slug);
  
  // 2. Fill from same category if needed
  if (explicitRelated.length < 4) {
    const categoryRelated = allItems.filter(
      (i) => i.category === item.category && i.slug !== item.slug && !relatedSlugs.has(i.slug)
    );
    return [...explicitRelated, ...categoryRelated].slice(0, 4);
  }
  
  return explicitRelated.slice(0, 4);
}
