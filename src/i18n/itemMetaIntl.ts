/**
 * Unified programmatic high-CTR metadata builder across all 7 non-English
 * locales (`es`, `fr`, `de`, `pt`, `it`, `ja`, `ko`).
 *
 * Maps every TSA item's `carryOn.status` / `checkedBag.status` / liquid rule
 * into verdict-first localized `<title>` and `<meta name="description">` tags
 * enforcing per-locale character budgets:
 *   - Latin locales (`es`, `fr`, `de`, `pt`, `it`): title <= 58, desc 140–155
 *   - Japanese (`ja`): title <= 34, desc 90–120
 *   - Korean (`ko`): title <= 36, desc 95–130
 *
 * Custom query overrides defined in `src/i18n/prose/*.ts` take precedence over
 * this programmatic generator in `[...lang]/items/[slug].astro`.
 */

import type { NonEnLang } from './config';

export type VerdictBucket =
  | 'ALLOWED_BOTH'
  | 'CARRY_ONLY'
  | 'LIQUID_100ML'
  | 'CHECKED_ONLY'
  | 'PROHIBITED';

export interface ItemMetaInput {
  slug: string;
  name: string;
  category?: string;
  description?: string;
  faa?: { applicable?: boolean };
  carryOn?: { status?: string; reason?: string };
  checkedBag?: { status?: string; reason?: string };
}

interface LocaleBudget {
  titleMax: number;
  descMin: number;
  descMax: number;
  padPools: string[];
  compactSuffix?: (year: number) => string;
}

const LOCALE_BUDGETS: Record<NonEnLang, LocaleBudget> = {
  es: {
    titleMax: 58,
    descMin: 140,
    descMax: 155,
    padPools: [
      ' Consulta medidas de aerolíneas y control TSA/IATA.',
      ' Revisa límites de peso y control TSA/IATA 2026.',
      ' Normas de cabina, bodega y aduana actualizadas.',
      ' Reglas de control aéreo y equipaje.',
      ' Consulta límites de equipaje.',
      ' Normativa aérea.',
    ],
  },
  fr: {
    titleMax: 58,
    descMin: 140,
    descMax: 155,
    padPools: [
      ' Vérifiez les limites de compagnie, TSA et IATA.',
      ' Consultez les règles de contrôle DGAC et TSA 2026.',
      ' Règles de soute, cabine et douane actualisées.',
      ' Normes aériennes cabine et soute.',
      ' Règles de sûreté aérienne.',
      ' Normes de voyage.',
    ],
  },
  de: {
    titleMax: 58,
    descMin: 140,
    descMax: 155,
    padPools: [
      ' Beachten Sie die 100-ml-Regel, Akku-Limits und Zoll 2026.',
      ' Alle Limits zu Kabine, Koffer & Zollbestimmungen 2026.',
      ' Gilt für Handgepäck, Koffer & Zoll 2026.',
      ' Inklusive Airline- und Zoll-Hinweise 2026.',
      ' Alle TSA- & Airline-Regeln 2026.',
      ' Stand 2026.',
    ],
  },
  pt: {
    titleMax: 58,
    descMin: 140,
    descMax: 155,
    padPools: [
      ' Confira limites de 100 ml, lítio e regras ANAC, TSA e IATA.',
      ' Veja regras de bagagem de mão, porão e alfândega em 2026.',
      ' Normas de cabine, despachada e alfândega 2026.',
      ' Consulte normas ANAC, TSA e IATA.',
      ' Regras de bagagem 2026.',
      ' Guia 2026.',
    ],
  },
  it: {
    titleMax: 58,
    descMin: 140,
    descMax: 155,
    padPools: [
      ' Scopri limiti 100 ml, batterie al litio e norme ENAC e TSA 2026.',
      ' Regole aggiornate per cabina, stiva, dogana e compagnie 2026.',
      ' Limiti per bagaglio a mano, stiva e controlli 2026.',
      ' Norme ENAC, TSA e IATA 2026.',
      ' Regole bagaglio 2026.',
      ' Guida 2026.',
    ],
  },
  ja: {
    titleMax: 34,
    descMin: 90,
    descMax: 120,
    padPools: [
      '国際線・国内線の持ち込み可否や海外税関の注意点も詳しく解説。',
      '搭乗前の手荷物確認や各航空会社ルールも一覧でチェック。',
      '保安検査・税関の注意点も網羅。',
      '最新基準を掲載。',
    ],
  },
  ko: {
    titleMax: 36,
    descMin: 95,
    descMax: 130,
    padPools: [
      ' 주요 항공사 및 해외 입국 세관 주의사항까지 한눈에 살펴보세요.',
      ' 공항 보안검색 통과 팁과 해외 세관 주의사항도 확인하세요.',
      ' 항공사별 수하물 기준도 함께 안내합니다.',
      ' 최신 기준 안내.',
    ],
  },
};

export function classifyItemVerdict(item: ItemMetaInput): VerdictBucket {
  const carry = item.carryOn?.status || 'ALLOWED';
  const checked = item.checkedBag?.status || 'ALLOWED';
  const cat = (item.category || '').toLowerCase();
  const reason = `${item.carryOn?.reason || ''} ${item.description || ''}`.toLowerCase();

  if (carry === 'NOT_ALLOWED' && checked === 'NOT_ALLOWED') return 'PROHIBITED';
  if (carry === 'ALLOWED' && checked === 'NOT_ALLOWED') return 'CARRY_ONLY';
  if (
    carry === 'RESTRICTED' &&
    (cat === 'liquids' || /\b(3-1-1|3\.4\s*oz|100\s*ml|liquid|aerosol|gel|cream|paste)\b/i.test(reason))
  ) {
    return 'LIQUID_100ML';
  }
  if (carry === 'NOT_ALLOWED' && checked !== 'NOT_ALLOWED') return 'CHECKED_ONLY';
  if (carry === 'RESTRICTED' && checked === 'NOT_ALLOWED') return 'CARRY_ONLY';
  return 'ALLOWED_BOTH';
}

function getLabelVariants(rawName: string): string[] {
  const clean = rawName.trim();
  const noParens = clean.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  // Also allow taking primary part before slash if still clear and longer
  const beforeSlash = noParens.split(/\s*[／/]\s*/)[0].trim();
  const out = [clean];
  if (noParens && !out.includes(noParens)) out.push(noParens);
  if (beforeSlash && beforeSlash.length >= 2 && !out.includes(beforeSlash)) out.push(beforeSlash);
  return out;
}

function buildTitleCandidates(
  lang: NonEnLang,
  itemLabel: string,
  bucket: VerdictBucket,
  year: number,
): string[] {
  const y = String(year);
  const labels = getLabelVariants(itemLabel);
  const out: string[] = [];

  for (const l of labels) {
    switch (lang) {
      case 'es':
        if (bucket === 'PROHIBITED')
          out.push(
            `${l} en el avión: PROHIBIDO en cabina y bodega (${y})`,
            `${l} en el avión: PROHIBIDO a bordo (${y})`,
            `${l}: PROHIBIDO en avión (${y})`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `${l} en el avión: SOLO en equipaje de mano (Reglas ${y})`,
            `${l} en el avión: SOLO en cabina (${y})`,
            `${l}: SOLO en cabina (${y})`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `${l} en el avión: Regla de 100 ml y bodega (${y})`,
            `${l} en el avión: Regla 100 ml (${y})`,
            `${l}: Regla 100 ml (${y})`,
            `${l}: Límite 100 ml (${y})`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `${l} en el avión: SOLO facturado en bodega (${y})`,
            `${l} en el avión: SOLO en bodega (${y})`,
            `${l}: SOLO en bodega (${y})`,
          );
        else
          out.push(
            `${l} en el avión: Equipaje de mano y facturado (${y})`,
            `${l} en el avión: Cabina y bodega (${y})`,
            `${l} en avión: Cabina y bodega (${y})`,
            `${l}: Cabina y bodega (${y})`,
          );
        break;

      case 'fr':
        if (bucket === 'PROHIBITED')
          out.push(
            `${l} en avion : INTERDIT en cabine et soute (${y})`,
            `${l} en avion : INTERDIT à bord (${y})`,
            `${l} : INTERDIT en avion (${y})`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `${l} en avion : Bagage cabine UNIQUEMENT (Règles ${y})`,
            `${l} en avion : Cabine UNIQUEMENT (${y})`,
            `${l} : Cabine UNIQUEMENT (${y})`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `${l} en avion : Règle des 100 ml et soute (${y})`,
            `${l} en avion : Règle 100 ml (${y})`,
            `${l} : Règle 100 ml (${y})`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `${l} en avion : En soute UNIQUEMENT (Règles ${y})`,
            `${l} en avion : En soute UNIQUEMENT (${y})`,
            `${l} : Soute UNIQUEMENT (${y})`,
          );
        else
          out.push(
            `${l} en avion : Bagage cabine et soute autorisés (${y})`,
            `${l} en avion : Cabine et soute (${y})`,
            `${l} : Cabine et soute (${y})`,
          );
        break;

      case 'de':
        if (bucket === 'PROHIBITED')
          out.push(
            `${l} im Flugzeug: VERBOTEN in Kabine & Koffer (${y})`,
            `${l} im Flugzeug: VERBOTEN (${y})`,
            `${l}: VERBOTEN im Flugzeug (${y})`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `${l} im Flugzeug: NUR im Handgepäck erlaubt (${y})`,
            `${l} im Flugzeug: NUR Handgepäck (${y})`,
            `${l}: NUR im Handgepäck (${y})`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `${l} im Flugzeug: 100-ml-Regel & Koffer (${y})`,
            `${l} im Flugzeug: 100-ml-Regel (${y})`,
            `${l}: 100-ml-Regel (${y})`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `${l} im Flugzeug: NUR im Aufgabegepäck (${y})`,
            `${l} im Flugzeug: NUR im Koffer (${y})`,
            `${l}: NUR im Koffer (${y})`,
          );
        else
          out.push(
            `${l} im Flugzeug: Handgepäck & Koffer erlaubt (${y})`,
            `${l} im Flugzeug: Handgepäck & Koffer (${y})`,
            `${l}: Kabine & Koffer (${y})`,
          );
        break;

      case 'pt':
        if (bucket === 'PROHIBITED')
          out.push(
            `${l} no avião: PROIBIDO na cabine e despachada (${y})`,
            `${l} no avião: PROIBIDO no voo (${y})`,
            `${l}: PROIBIDO no avião (${y})`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `${l} no avião: APENAS na mala de mão (Regras ${y})`,
            `${l} no avião: APENAS mala de mão (${y})`,
            `${l}: APENAS mala de mão (${y})`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `${l} no avião: Regra de 100 ml e despachada (${y})`,
            `${l} no avião: Regra de 100 ml (${y})`,
            `${l}: Regra 100 ml (${y})`,
            `${l}: Limite 100 ml (${y})`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `${l} no avião: APENAS mala despachada (${y})`,
            `${l} no avião: Só despachada (${y})`,
            `${l}: Só despachada (${y})`,
          );
        else
          out.push(
            `${l} no avião: Mala de mão e despachada OK (${y})`,
            `${l} no avião: Cabine e porão (${y})`,
            `${l}: Mão e despachada (${y})`,
          );
        break;

      case 'it':
        if (bucket === 'PROHIBITED')
          out.push(
            `${l} in aereo: VIETATO in cabina e stiva (${y})`,
            `${l} in aereo: VIETATO a bordo (${y})`,
            `${l}: VIETATO in aereo (${y})`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `${l} in aereo: SOLO nel bagaglio a mano (Regole ${y})`,
            `${l} in aereo: SOLO bagaglio a mano (${y})`,
            `${l}: SOLO bagaglio a mano (${y})`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `${l} in aereo: Regola 100 ml e stiva (${y})`,
            `${l} in aereo: Regola 100 ml (${y})`,
            `${l}: Limite 100 ml (${y})`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `${l} in aereo: SOLO in stiva (Regole ${y})`,
            `${l} in aereo: SOLO in stiva (${y})`,
            `${l}: SOLO in stiva (${y})`,
          );
        else
          out.push(
            `${l} in aereo: Bagaglio a mano e stiva ammessi (${y})`,
            `${l} in aereo: Mano e stiva (${y})`,
            `${l}: Mano e stiva (${y})`,
          );
        break;

      case 'ja':
        if (bucket === 'PROHIBITED')
          out.push(
            `【${y}最新】${l}は飛行機持ち込み・預け入れともに禁止`,
            `【${y}最新】${l}の飛行機持込・預け入れ禁止`,
            `【${y}最新】${l}は搭乗時持込・預け禁止`,
            `【${y}】${l}・機内と預け入れ禁止`,
            `【${y}】${l}・飛行機持込禁止`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `【${y}最新】${l}は機内持ち込みのみ可・預け入れ禁止ルール`,
            `【${y}最新】${l}は機内持込のみ・預け不可`,
            `【${y}最新】${l}・機内持込のみOK`,
            `【${y}】${l}・機内持込専用ルール`,
            `【${y}】${l}・機内のみ持ち込み可`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `【${y}最新】${l}の飛行機持ち込み：100ml制限と預け入れ`,
            `【${y}最新】${l}：機内100ml制限・預け可`,
            `【${y}最新】${l}の100ml制限ルール`,
            `【${y}】${l}・機内100ml制限ルール`,
            `【${y}】${l}・100mlと預けルール`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `【${y}最新】${l}の飛行機：預け入れのみ可・機内禁止`,
            `【${y}最新】${l}は預け手荷物のみOK`,
            `【${y}最新】${l}・預け入れ専用ルール`,
            `【${y}】${l}・預け入れのみ持ち込み可`,
          );
        else
          out.push(
            `【${y}最新】${l}は飛行機に持ち込める？機内・預け入れOK`,
            `【${y}最新】${l}は機内・預け入れともOK`,
            `【${y}最新】${l}の機内・預け入れ規則`,
            `【${y}】${l}・機内と預け入れOK`,
            `【${y}】${l}の飛行機持ち込み規則`,
          );
        break;

      case 'ko':
        if (bucket === 'PROHIBITED')
          out.push(
            `[${y} 최신] ${l} 비행기 기내·위탁수하물 반입 금지 품목`,
            `[${y} 최신] ${l} 기내·위탁 반입 금지`,
            `[${y}] ${l} 비행기 반입 금지`,
            `${l} 기내·위탁 반입 금지 (${y})`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `[${y} 최신] ${l} 기내반입만 가능·위탁수하물 금지 규정`,
            `[${y} 최신] ${l} 기내만 가능·위탁 금지`,
            `[${y} 최신] ${l} 기내 반입 전용 규정`,
            `[${y}] ${l} 기내반입만 가능`,
            `${l} 기내반입만 가능 (${y})`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `[${y} 최신] ${l} 비행기 반입: 100ml 액체 제한 및 위탁 규정`,
            `[${y} 최신] ${l} 기내 100ml 제한·위탁 가능`,
            `[${y} 최신] ${l} 100ml 액체 제한 규정`,
            `[${y}] ${l} 기내 100ml·위탁 규정`,
            `${l} 100ml 제한·위탁 규정 (${y})`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `[${y} 최신] ${l} 비행기 반입: 위탁수하물만 가능 규정`,
            `[${y} 최신] ${l} 위탁만 가능·기내 금지`,
            `[${y}] ${l} 위탁수하물 전용 규정`,
            `${l} 위탁만 가능·기내 금지 (${y})`,
          );
        else
          out.push(
            `[${y} 최신] ${l} 비행기 반입 가능? 기내·위탁수하물 규정`,
            `[${y} 최신] ${l} 기내·위탁수하물 허용 규정`,
            `[${y} 최신] ${l} 기내·위탁 모두 가능`,
            `[${y}] ${l} 기내·위탁 반입 규정`,
            `${l} 기내·위탁 반입 규정 (${y})`,
          );
        break;
    }
  }
  return out;
}

function buildDescriptionVariants(
  lang: NonEnLang,
  itemLabel: string,
  bucket: VerdictBucket,
  year: number,
  isBatteryOrFaa: boolean,
): string[] {
  const y = String(year);
  const labels = getLabelVariants(itemLabel);
  const out: string[] = [];

  for (const n of labels) {
    const nl = n.toLowerCase();
    switch (lang) {
      case 'es':
        if (bucket === 'PROHIBITED')
          out.push(
            `PROHIBIDO en cabina y bodega en ${y}: no puedes llevar ${nl} en ningún avión según reglas TSA e IATA. Descubre por qué y qué alternativas sí pasan.`,
            `PROHIBIDO en avión (${y}): ${nl} está vetado en equipaje de mano y facturado por seguridad TSA e IATA. Consulta alternativas seguras antes de volar.`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            isBatteryOrFaa
              ? `PROHIBIDO en bodega. Lleva ${nl} SOLO en equipaje de mano (batería de litio hasta 100 Wh) bajo normas FAA, TSA e IATA ${y}. Ver excepciones.`
              : `PROHIBIDO en bodega. Lleva ${nl} SOLO en equipaje de mano en ${y} siguiendo límites de seguridad TSA e IATA. Consulta las condiciones de cabina.`,
            `PROHIBIDO en equipaje facturado: ${nl} debe viajar únicamente en cabina${isBatteryOrFaa ? ' (≤100 Wh)' : ''} según normativa aérea ${y}. Consulta límites de aerolínea.`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `Sí, lleva ${nl} en equipaje de mano en envases de hasta 100 ml (3.4 oz) dentro de una bolsa de 1 litro. Cantidades mayores van en bodega (TSA ${y}).`,
            `Sí, permitido en cabina en envases ≤100 ml (3.4 oz) en bolsa transparente 3-1-1. Envases grandes de ${nl} deben ir facturados según normas ${y}.`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `PROHIBIDO en cabina. Empaca ${nl} únicamente en tu equipaje facturado bien protegido según normativa TSA e IATA ${y}. Consulta límites y excepciones.`,
            `PROHIBIDO en equipaje de mano: lleva ${nl} solo en la maleta facturada en bodega bajo reglas aéreas ${y}. Ver condiciones de embalaje y aduanas.`,
          );
        else
          out.push(
            `Sí, ${nl} está permitido en equipaje de mano y facturado sin límite de 100 ml bajo normas TSA e IATA ${y}. Consulta consejos de control y aerolíneas.`,
            `Sí, puedes llevar ${nl} en equipaje de mano y en bodega en vuelos nacionales e internacionales (${y}). Conoce detalles de control y aduanas TSA.`,
          );
        break;

      case 'fr':
        if (bucket === 'PROHIBITED')
          out.push(
            `INTERDIT en cabine et en soute en ${y} : ${nl} ne peut pas voyager en avion selon les règles TSA et IATA. Découvrez pourquoi et quelles options choisir.`,
            `INTERDIT à bord (${y}) : ${nl} est strictement banni en bagage cabine et en soute par sécurité TSA et IATA. Consultez les alternatives pour votre vol.`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            isBatteryOrFaa
              ? `INTERDIT en soute. Emportez ${nl} en bagage cabine UNIQUEMENT (limite 100 Wh) selon les règles FAA, DGAC et IATA ${y}. Vérifiez les exceptions.`
              : `INTERDIT en soute. Transportez ${nl} en bagage cabine UNIQUEMENT selon les règles de sûreté TSA et IATA ${y}. Consultez les conditions de vol.`,
            `INTERDIT en bagage enregistré : ${nl} doit voyager uniquement en cabine${isBatteryOrFaa ? ' (≤100 Wh)' : ''} selon la réglementation ${y}. Voir limites compagnies.`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `Oui, ${nl} est autorisé en bagage cabine en flacon de 100 ml (3,4 oz) max dans un sac de 1 litre. Les grands formats voyagent en soute (règles ${y}).`,
            `Oui, en cabine jusqu'à 100 ml par flacon dans un sac transparent 1 L. Pour de plus gros contenants, placez ${nl} en bagage en soute (${y}).`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `INTERDIT en cabine. Placez ${nl} uniquement dans votre bagage en soute bien protégé selon les règles TSA, DGAC et IATA ${y}. Voir limites et poids.`,
            `INTERDIT en bagage cabine : rangez ${nl} exclusivement en soute avant le contrôle de sûreté (${y}). Consultez les conditions d'emballage et douane.`,
          );
        else
          out.push(
            `Oui, ${nl} est autorisé en bagage cabine et en soute sans limite de 100 ml selon les règles DGAC, TSA et IATA ${y}. Conseils de passage et compagnies.`,
            `Oui, vous pouvez emporter ${nl} en bagage cabine et en soute sur vols nationaux et internationaux (${y}). Vérifiez le contrôle et les douanes.`,
          );
        break;

      case 'de':
        if (bucket === 'PROHIBITED')
          out.push(
            `Verboten: ${n} ist im Handgepäck und Koffer unzulässig. Beachten Sie die 100-ml-Flüssigkeitsregel, Akku-Grenzwerte und Zollbestimmungen ${y}.`,
            `Verboten an Bord (${y}): ${n} darf weder ins Handgepäck noch in den Koffer. Beachten Sie Sicherheits-, Akku- und Zollbestimmungen.`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `Ja, im Handgepäck: ${n} ist im Koffer verboten${isBatteryOrFaa ? ' (Akku ≤100 Wh)' : ''}. Beachten Sie die 100-ml-Flüssigkeitsregel, Akku-Grenzwerte und Zollbestimmungen ${y}.`,
            `Nur Handgepäck: ${n} darf nicht in den aufgegebenen Koffer${isBatteryOrFaa ? ' (≤100 Wh)' : ''}. Beachten Sie Akku-Grenzwerte, Luftverkehrs- & Zollregeln ${y}.`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `Ja, bis 100 ml: ${n} darf im 1-L-Beutel ins Handgepäck, große Flaschen in den Koffer. Beachten Sie die 100-ml-Flüssigkeitsregel & Zoll ${y}.`,
            `Ja: ${n} unterliegt der 100-ml-Flüssigkeitsregel im Handgepäck; größere Mengen gehören in den Koffer. Alle Airline- & Zollregeln ${y}.`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `Im Handgepäck verboten: ${n} darf nur sicher im Aufgabegepäck reisen. Beachten Sie Gewichts-, Akku-Grenzwerte und Zollbestimmungen ${y}.`,
            `Nur im Koffer: ${n} ist an Bord nicht erlaubt und muss aufgegeben werden. Beachten Sie Sicherheits-, Akku- und Zollbestimmungen ${y}.`,
          );
        else
          out.push(
            `Ja: ${n} ist im Handgepäck und aufgegebenen Koffer erlaubt. Beachten Sie die 100-ml-Flüssigkeitsregel, Akku-Grenzwerte und Zollbestimmungen ${y}.`,
            `Ja, erlaubt in Kabine und Aufgabegepäck: Alle Regeln zu ${n} inklusive 100-ml-Limit, Akku-Grenzwerten, TSA- & Zollbestimmungen ${y}.`,
          );
        break;

      case 'pt':
        if (bucket === 'PROHIBITED')
          out.push(
            `Proibido: ${n} não pode ir na mala de mão nem na despachada. Confira limites de 100 ml, baterias de lítio e normas ANAC, TSA e IATA ${y}.`,
            `Proibido em voos (${y}): ${n} é vetado na cabine e no porão pela segurança aérea. Confira limites, lítio e normas ANAC, TSA e IATA.`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `Proibido despachar: ${n} vai APENAS na mala de mão${isBatteryOrFaa ? ' (até 100 Wh)' : ''}. Confira limites de 100 ml, baterias de lítio e normas ANAC, TSA e IATA ${y}.`,
            `Sim, só na cabine: ${n} deve ir apenas na bagagem de mão${isBatteryOrFaa ? ' (≤100 Wh)' : ''}. Confira limites, lítio e normas ANAC, TSA e IATA ${y}.`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `Sim, até 100 ml na cabine: frascos maiores de ${nl} devem ir na bagagem despachada. Confira limites de 100 ml, lítio e normas ANAC, TSA e IATA ${y}.`,
            `Sim, com limite de 100 ml na mão e liberado no porão: leve ${nl} seguindo o saco de 1 L e normas ANAC, TSA e IATA atualizadas para ${y}.`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `Proibido na cabine: leve ${nl} APENAS na bagagem despachada bem protegido. Confira limites de peso, baterias de lítio e normas ANAC, TSA e IATA ${y}.`,
            `Apenas no porão: ${n} é proibido na mala de mão e só vai despachado. Confira regras de 100 ml, lítio e normas ANAC, TSA e IATA ${y}.`,
          );
        else
          out.push(
            `Sim: ${n} é permitido na bagagem de mão e na mala despachada. Confira limites de 100 ml, baterias de lítio e normas ANAC, TSA e IATA ${y}.`,
            `Sim, liberado na cabine e no porão: veja regras de ${nl}, limites de 100 ml, baterias de lítio e normas ANAC, TSA e IATA em ${y}.`,
          );
        break;

      case 'it':
        if (bucket === 'PROHIBITED')
          out.push(
            `Vietato: ${n} è proibito sia in cabina sia in stiva sui voli. Scopri i limiti di 100 ml, batterie al litio e norme ENAC, TSA e IATA ${y}.`,
            `Vietato a bordo (${y}): ${n} non può viaggiare in aereo né a mano né in stiva. Scopri limiti, batterie al litio e norme ENAC, TSA e IATA.`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `Solo in cabina: ${n} è vietato in stiva${isBatteryOrFaa ? ' (fino a 100 Wh)' : ''}. Scopri i limiti di 100 ml, batterie al litio e norme ENAC, TSA e IATA ${y}.`,
            `Sì, solo nel bagaglio a mano: ${n} è vietato in stiva${isBatteryOrFaa ? ' (≤100 Wh)' : ''}. Scopri limiti di 100 ml, batterie e norme ENAC, TSA e IATA ${y}.`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `Sì, fino a 100 ml in cabina: flaconi più grandi di ${nl} vanno in stiva. Scopri limiti di 100 ml, batterie al litio e norme ENAC, TSA e IATA ${y}.`,
            `Sì, in cabina max 100 ml (busta da 1 L) e libero in stiva: scopri tutte le regole per ${nl}, litio e norme ENAC, TSA e IATA aggiornate ${y}.`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `Vietato in cabina: porta ${nl} SOLO nel bagaglio da stiva ben protetto. Scopri limiti di peso, batterie e norme ENAC, TSA e IATA ${y}.`,
            `Solo in stiva: ${n} non passa i controlli in cabina e va imbarcato. Scopri limiti di 100 ml, litio e norme ENAC, TSA e IATA aggiornate al ${y}.`,
          );
        else
          out.push(
            `Sì: ${n} è consentito sia nel bagaglio a mano sia in stiva. Scopri limiti di 100 ml, batterie al litio e norme ENAC, TSA e IATA aggiornate ${y}.`,
            `Sì, ammesso a mano e in stiva: scopri come portare ${nl} in aereo, limiti 100 ml, litio e norme ENAC, TSA e IATA aggiornate al ${y}.`,
          );
        break;

      case 'ja':
        if (bucket === 'PROHIBITED')
          out.push(
            `【持込・預け禁止】${n}の飛行機ルールを${y}年最新基準で解説。危険物・保安規定により機内持ち込み・受託手荷物ともに不可となる理由と代替案を確認。`,
            `機内・預けともに禁止：${n}の${y}年最新航空ルールを解説。100ml規定・リチウム電池制限や禁止理由、代替品を一覧で確認できます。`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `【機内持ち込みのみ可】${n}の飛行機ルールを${y}年最新基準で解説。預け入れ禁止理由、${isBatteryOrFaa ? 'リチウム電池100Wh制限・' : ''}保安検査での注意点を確認。`,
            `機内のみ可（預け入れ禁止）：${n}の飛行機ルールを${y}年最新基準で解説。${isBatteryOrFaa ? '100Wh電池規定や' : ''}国際線・国内線の持ち込み条件を確認。`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `【機内100ml制限・預け可】${n}の飛行機ルールを${y}年最新基準で解説。100ml容器と透明袋規定、受託手荷物の条件や海外税関の注意点を確認。`,
            `100ml以下は機内可・超える場合は預け入れ：${n}の${y}年最新基準を解説。1L透明袋ルールや海外税関の注意点も一覧で確認できます。`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `【預け入れのみ可】${n}の飛行機ルールを${y}年最新基準で解説。機内持ち込み不可の理由とスーツケース預け入れ時の保護梱包ポイントを確認。`,
            `預け手荷物のみ可（機内禁止）：${n}の${y}年最新航空基準を解説。スーツケースでの安全な梱包方法と国際線税関の注意点も確認できます。`,
          );
        else
          out.push(
            `${n}の飛行機ルールを${y}年最新基準で解説。機内持ち込みと受託手荷物（預け入れ）の可否、100ml液体制限やリチウム電池規定、海外税関の注意点を一覧で確認。`,
            `${n}は機内・預け入れともOK。${y}年最新航空ルール・100ml液体規定・電池制限・海外税関注意点を一覧で確認できます。`,
          );
        break;

      case 'ko':
        if (bucket === 'PROHIBITED')
          out.push(
            `[기내·위탁 반입 금지] ${n} 비행기 반입 규정을 ${y}년 최신 기준으로 확인하세요. 기내 휴대 및 위탁수하물 모두 금지되는 사유와 안전한 대안을 안내합니다.`,
            `반입 금지 품목 안내: ${n} 비행기 규정을 ${y}년 최신 기준으로 확인하세요. 기내·위탁 불가 이유와 대체 물품, 항공사 안전 수칙을 정리했습니다.`,
          );
        else if (bucket === 'CARRY_ONLY')
          out.push(
            `[기내반입만 가능] ${n} 비행기 규정을 ${y}년 최신 기준으로 확인하세요. 위탁수하물(부치는 짐) 금지 사유와 ${isBatteryOrFaa ? '100Wh 배터리 제한·' : ''}기내 휴대 조건을 안내합니다.`,
            `기내 반입 전용(위탁 금지): ${n} 비행기 규정을 ${y}년 최신 기준으로 확인하세요. ${isBatteryOrFaa ? '100Wh 배터리 안전 기준과 ' : ''}검색대 통과 요령을 안내합니다.`,
          );
        else if (bucket === 'LIQUID_100ML')
          out.push(
            `[기내 100ml 제한] ${n} 비행기 반입 규정을 ${y}년 최신 기준으로 확인하세요. 100ml 투명 지퍼백 조건 및 대용량 위탁수하물 반입 기준을 안내합니다.`,
            `100ml 이하 기내 가능·초과 시 위탁 필수: ${n} 규정을 ${y}년 최신 기준으로 확인하세요. 액체류 기준 및 항공사 안전 수칙을 안내합니다.`,
          );
        else if (bucket === 'CHECKED_ONLY')
          out.push(
            `[위탁수하물만 가능] ${n} 비행기 반입 규정을 ${y}년 최신 기준으로 확인하세요. 기내 반입 금지 이유와 위탁 캐리어 포장 시 안전 수칙을 안내합니다.`,
            `위탁 전용(기내 반입 불가): ${n} 비행기 규정을 ${y}년 최신 기준으로 확인하세요. 안전 포장 요령과 국제선 수하물 규정을 안내합니다.`,
          );
        else
          out.push(
            `${n} 비행기 반입 규정을 ${y}년 최신 기준으로 확인하세요. 기내 반입 및 위탁수하물(부치는 짐) 허용 여부, 100ml 액체류 제한, 배터리 안전 규정을 안내합니다.`,
            `${n} 기내·위탁 모두 가능! ${y}년 최신 비행기 반입 규정, 100ml 액체류 제한, 배터리 기준 및 공항 검색 주의사항을 확인하세요.`,
          );
        break;
    }
  }
  return out;
}

function fitDescription(variants: string[], lang: NonEnLang, year: number): string {
  const { descMin, descMax, padPools } = LOCALE_BUDGETS[lang];

  for (const v of variants) {
    if (v.length >= descMin && v.length <= descMax) return v;
  }

  for (const base of variants) {
    if (base.length <= descMax && base.length >= descMin) return base;
    if (base.length < descMin) {
      for (const pad of padPools) {
        const joined = `${base}${pad.replace('2026', String(year))}`;
        if (joined.length >= descMin && joined.length <= descMax) return joined;
      }
      if (padPools.length >= 4) {
        const combo = `${base}${padPools[0].replace('2026', String(year))}${padPools[3].replace('2026', String(year))}`;
        if (combo.length >= descMin && combo.length <= descMax) return combo;
      }
    }
  }

  const sorted = [...variants].sort(
    (a, b) =>
      Math.abs(a.length - (descMin + descMax) / 2) -
      Math.abs(b.length - (descMin + descMax) / 2),
  );
  let pick = sorted[0];
  if (pick.length > descMax) {
    const isCjk = lang === 'ja';
    if (isCjk) {
      // Slice back cleanly to previous Japanese punctuation (。 / 、) if possible
      const sub = pick.slice(0, descMax);
      const lastStop = Math.max(sub.lastIndexOf('。'), sub.lastIndexOf('、'));
      pick =
        lastStop >= descMin - 1
          ? `${sub.slice(0, lastStop)}。`
          : `${sub.slice(0, descMax - 1)}。`;
    } else {
      pick =
        pick
          .slice(0, descMax - 1)
          .replace(/\s+\S*$/, '')
          .replace(/[,;:\-–—]+$/, '') + '.';
    }
  }
  return pick;
}

/**
 * Computes verdict-aware programmatic `title` and `description` strictly
 * adhering to each non-English locale's SERP character budget.
 */
export function buildIntlProgrammaticMeta(
  item: ItemMetaInput,
  localizedName: string,
  lang: NonEnLang,
  year: number,
): { title: string; description: string } {
  const { titleMax } = LOCALE_BUDGETS[lang];
  const bucket = classifyItemVerdict(item);
  const isBattery = Boolean(
    item.faa?.applicable ||
      /\b(lithium|battery|batteries|power|watt|wh)\b/i.test(
        `${item.slug} ${item.carryOn?.reason || ''} ${item.checkedBag?.reason || ''}`,
      ),
  );

  const titleCandidates = buildTitleCandidates(lang, localizedName, bucket, year);
  const title =
    titleCandidates.find((t) => t.length <= titleMax) ??
    (() => {
      const base = titleCandidates[titleCandidates.length - 1];
      if (base.length <= titleMax) return base;
      if (lang === 'ja') return `${base.slice(0, titleMax - 1)}他`;
      return `${base.slice(0, titleMax - 7).replace(/[\s:·\-]+$/, '')} (${year})`;
    })();

  const descCandidates = buildDescriptionVariants(
    lang,
    localizedName,
    bucket,
    year,
    isBattery,
  );
  const description = fitDescription(descCandidates, lang, year);

  return { title, description };
}
