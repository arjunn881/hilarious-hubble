/**
 * Text served at /llms.txt and /llm.txt: a plain Markdown map of the site for AI
 * assistants (llmstxt.org format). Built from the same data as the pages, so the
 * rules shown here never differ from the site. Pages hidden from search engines
 * are left out. Google Search does not use this file.
 */
import metadata from "../data/metadata-summary.json";
import { SEARCH_HIDDEN_PATHS } from "../data/searchHidden.mjs";
import { NOINDEX_TEST_PATHS } from "../data/noindexTest.mjs";

const SITE = "https://bringonplane.com";

const visible = (path: string) => !SEARCH_HIDDEN_PATHS.has(path) && !NOINDEX_TEST_PATHS.has(path);
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
const linkText = (s: string) => oneLine(s).replace(/[[\]]/g, "");

const VERDICT: Record<string, string> = {
  ALLOWED: "yes",
  RESTRICTED: "yes, with limits",
  NOT_ALLOWED: "no",
};

/** Short notes, taken from the item pages, where a bare "yes" would mislead. */
const NOTES: Record<string, string> = {
  "battery-pack": "no spares or power banks in checked bags",
  "blanket": "battery-heated blankets: spare lithium batteries in carry-on only",
  "camera": "spare lithium batteries in carry-on only",
  "camera-batteries": "spare lithium batteries in carry-on only",
  "camera-battery": "spare lithium batteries in carry-on only",
  "camping-stove": "only if completely empty and clean of fuel residue",
  "candles": "solid wax only in carry-on; gel candles go in checked bags",
  "cat-food": "wet food over 3.4 oz goes in checked bags",
  "coin-cell-batteries": "loose lithium coin cells in carry-on only",
  "curling-iron": "butane models in carry-on only, with a safety cover",
  "drone": "spare batteries in carry-on only",
  "duty-free-alcohol": "24 to 70% ABV: up to 5 L per person in checked bags",
  "e-bike-battery": "over 160 Wh is not allowed on passenger planes, which rules out most e-bike batteries",
  "electric-kettle": "empty and dry",
  "flashlight": "spare lithium batteries in carry-on only",
  "hair-straightener": "butane models in carry-on only, with a safety cover",
  "hearing-aids": "spare lithium batteries in carry-on only",
  "heating-pad": "spare batteries and power banks in carry-on only",
  "lighter": "one common lighter; torch lighters are not allowed",
  "lithium-batteries": "spares in carry-on only",
  "massage-gun": "spare batteries in carry-on only",
  "matchbox": "one book of safety matches; strike-anywhere matches are not allowed",
  "matches": "one book of safety matches; strike-anywhere matches are not allowed",
  "rechargeable-batteries": "spare lithium batteries in carry-on only",
  "selfie-stick": "spare lithium batteries in carry-on only",
  "thermometer": "mercury thermometers are not allowed in checked bags",
  "thermos": "empty at the checkpoint",
  "water-bottle": "empty at the checkpoint",
};

interface Entry { slug: string; name: string; category: string; carryOn: string; checked: string }

function verdict(status: string, slug: string): string {
  const v = VERDICT[status];
  if (!v) throw new Error(`llms.txt: unknown status "${status}" on item "${slug}"`);
  return v;
}

function itemSections(): string {
  const groups = new Map<string, Entry[]>();
  for (const e of metadata as unknown as Entry[]) {
    if (!visible(`/items/${e.slug}/`)) continue;
    groups.set(e.category, [...(groups.get(e.category) ?? []), e]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([category, entries]) => `### ${category}\n\n` + entries
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((e) => `- [${linkText(e.name)}](${SITE}/items/${e.slug}/): carry-on ${verdict(e.carryOn, e.slug)}; checked bag ${verdict(e.checked, e.slug)}${NOTES[e.slug] ? ` (${NOTES[e.slug]})` : ""}`)
      .join("\n"))
    .join("\n\n");
}

function guideLines(): string {
  const posts = import.meta.glob("../data/articles/*.md", { eager: true }) as Record<
    string, { frontmatter?: { title?: string; description?: string } }
  >;
  return Object.entries(posts)
    .map(([file, m]) => ({ slug: file.split("/").pop()!.replace(/\.md$/, ""), fm: m.frontmatter ?? {} }))
    .filter(({ slug, fm }) => fm.title && visible(`/guide/${slug}/`))
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map(({ slug, fm }) => `- [${linkText(fm.title!)}](${SITE}/guide/${slug}/)${fm.description ? `: ${oneLine(fm.description)}` : ""}`)
    .join("\n");
}

export function buildLlmsTxt(): string {
  return `# BringOnPlane

> Independent site that explains what you can bring on a plane in carry-on and checked bags, checked against published TSA and FAA rules. It is not part of the TSA. The TSA officer at the checkpoint makes the final decision. Available in English, Spanish, French, German, Italian, Portuguese, Japanese and Korean.

The yes and no answers below are for US airport security (TSA). Airlines and other countries can be stricter, so check the airline and country pages for the trip. "Yes, with limits" means a size, quantity or packing limit applies, and the item page explains it.

## Key rules

- Liquids, gels, creams and pastes in a carry-on: containers of 3.4 oz (100 ml) or less, all in one quart-size bag per passenger. Source: [TSA liquids rule](https://www.tsa.gov/travel/security-screening/liquids-aerosols-gels-rule)
- Spare lithium batteries and power banks: carry-on only, never in a checked bag. The FAA limit is 100 Wh per battery without airline approval. Source: [FAA PackSafe, lithium batteries](https://www.faa.gov/hazmat/packsafe/lithium-batteries)
- Vapes and e-cigarettes: carry-on or on your person only, never in a checked bag. Source: [TSA, electronic cigarettes](https://www.tsa.gov/travel/security-screening/whatcanibring/items/electronic-cigarettes-and-vaping-devices)
- Solid food can go in a carry-on or a checked bag. Customs rules can still ban it on arrival. Source: [TSA, solid foods](https://www.tsa.gov/travel/security-screening/whatcanibring/items/solid-foods)

## Free tools

- [Item checker](${SITE}/): search an item and see whether it can go in a carry-on or a checked bag
- [Packing list generator](${SITE}/packing-list-generator/): builds a packing list from trip length, weather and activities, with a rule check on each item
- [Carry-on size checker](${SITE}/carry-on-size-checker/): compares one bag with the published cabin size and weight limits of many airlines
- [Flight packing checklist](${SITE}/checklist/): interactive checklist with starter lists, sharing and PDF printing
- [Compare two items](${SITE}/compare/): carry-on and checked baggage rules side by side

## Rules

- [TSA rules](${SITE}/tsa-rules/): the main US screening rules
- [Airline rules](${SITE}/airlines/): baggage rules by airline
- [Country rules](${SITE}/countries/): rules that differ by country
- [FAQ](${SITE}/faq/): common questions

## Guides

${guideLines()}

## Items

${itemSections()}

## Other languages

- [Español](${SITE}/es/), [Français](${SITE}/fr/), [Deutsch](${SITE}/de/), [Italiano](${SITE}/it/), [Português](${SITE}/pt/), [日本語](${SITE}/ja/), [한국어](${SITE}/ko/)

## Optional

- [About](${SITE}/about/): who runs the site and how rules are checked
- [Contact](${SITE}/contact/): report a mistake or ask a question
- [Disclaimer](${SITE}/disclaimer/): the limits of this information
- [Sitemap](${SITE}/sitemap-index.xml): every page
`;
}

export const llmsTxtResponse = () =>
  new Response(buildLlmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
