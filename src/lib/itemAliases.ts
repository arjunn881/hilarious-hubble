/**
 * Item `aliases` hold two kinds of entries: real alternative names ("seasoning",
 * "PS5") and the search phrases people type ("can i take seasoning through tsa").
 * The full list stays in the item JSON and powers on-site search. Pages only show
 * (and put in structured data) the real names, so the visible text does not read
 * as a keyword list.
 */
const SEARCH_PHRASE =
  /\b(can|could|may|bring|take|taking|carry|carrying|pack|packing|put|allowed|allow|plane|planes|airplane|aeroplane|flight|flights|fly|flying|tsa|luggage|baggage|bag|bags|carry-on|carry on|checked|through|security|airport|airline|airlines|how|what|which|where|why|is|are|do|does|rules?|limit|limits|international|customs|allowance|duty|caa|faa|iata|avion|aereo|aéreo|avião|aviao|voo|vuelo|flugzeug|handgepäck|mitnehmen|equipaje|bagaglio|bagagem|cabine|kabine|emirates|ryanair|lufthansa|delta|united|american|qantas|singapore|japan|korea|uk|usa|us|eu|europe|australia|canada|germany|france|dubai|india|china|british|airways|korean|air|stansted|seoul|saudia|sardinia|koffer|aufgabegepäck|check|policy|under|as|on|im|in)\b|\?/i;
/** Hangul or kana/kanji: on this site those aliases are search phrases, not names. */
const CJK = /[぀-ヿ㐀-鿿가-힯]/;

export function getDisplayAliases(aliases: string[] | undefined, itemName: string, max = 6): string[] {
  const seen = new Set<string>([itemName.trim().toLowerCase()]);
  const out: string[] = [];
  for (const raw of aliases ?? []) {
    const a = raw.trim();
    const key = a.toLowerCase();
    if (!a || seen.has(key)) continue;
    if (a.split(/\s+/).length > 4 || SEARCH_PHRASE.test(a) || CJK.test(a)) continue;
    seen.add(key);
    out.push(a);
    if (out.length >= max) break;
  }
  return out;
}
