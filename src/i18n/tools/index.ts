import type { Lang } from "../config";
import { en, type ToolKey } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { de } from "./de";
import { it } from "./it";
import { pt } from "./pt";
import { ja } from "./ja";
import { ko } from "./ko";

export type { ToolKey };

const dict: Record<Lang, Partial<Record<ToolKey, string>>> = { en, es, fr, de, it, pt, ja, ko };

/** Translator for the packing-list generator and carry-on size checker strings. */
export function useToolStrings(lang: Lang) {
  return (key: ToolKey, vars?: Record<string, string | number>): string => {
    let s = dict[lang]?.[key] ?? en[key];
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
    return s;
  };
}

/** All strings for one locale, for passing to client scripts. */
export function toolStringsFor(lang: Lang, prefix: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const k of Object.keys(en) as ToolKey[]) {
    if (k.startsWith(prefix)) out[k] = dict[lang]?.[k] ?? en[k];
  }
  return out;
}
