/**
 * Search CTR test for English item pages (started 2026-12-14).
 *
 * Only items WITHOUT their own `seoTitle` take part. A fixed hash of the slug
 * splits them into two groups: "test" pages get the verdict-led title and
 * description below, "control" pages keep the original `item.title` /
 * `item.description` template. Compare the two groups in Search Console
 * (page filter) 4+ weeks after deploy, then roll the winner out to all items.
 * Both variants keep the same target phrases: "can you bring {item} on a
 * plane", "carry-on", "TSA rules" and the year.
 */
export const CTR_TEST_START = "2026-12-14";

export function isCtrTestItem(slug: string): boolean {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h % 2 === 0;
}

export function buildCtrTestTitle(item: string, carryOnStatus: string, year: number): string {
  if (carryOnStatus === "ALLOWED") return `Can You Bring ${item} on a Plane? Yes, Carry-On (${year} TSA Rules)`;
  if (carryOnStatus === "NOT_ALLOWED") return `Can You Bring ${item} on a Plane? Not in Carry-On (${year} TSA Rules)`;
  return `Can You Bring ${item} on a Plane? Carry-On Limits (${year} TSA Rules)`;
}

export function buildCtrTestDescription(carryOn: string, checked: string, item: string, year: number): string {
  const full = `${carryOn} & ${checked}. Official ${year} TSA rules for ${item}: exact limits, the one packing catch, and customs rules abroad.`;
  if (full.length <= 160) return full;
  return `${carryOn} & ${checked}. Official ${year} TSA rules for ${item}: exact limits and the one packing catch.`;
}
