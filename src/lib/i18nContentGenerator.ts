import { group } from "../i18n/itemTypeNotes";
import { POWER_BANKS, powerBankRules } from "../i18n/prose/powerBankRules";
import { classifyItem } from "../data/comboRules";
import { NATIVE, type Ctx, type Kind, type NonEn, type S } from "../i18n/nativeItemText";
/**
 * i18n Content Generator Engine
 *
 * Provides native-language generative content for all 7 non-English locales:
 *  - de (German)
 *  - es (Spanish)
 *  - fr (French)
 *  - it (Italian)
 *  - ja (Japanese)
 *  - ko (Korean)
 *  - pt (Portuguese)
 *
 * Powers:
 *  1. Featured Snippet / Quick Answer (AEO - Answer Engine Optimization)
 *  2. Expanded FAQs (questions and answers for HTML & FAQPage JSON-LD schema)
 *  3. Step-by-Step Category Packing Guides
 *  4. Checkpoint Security Screening Procedures (incorporating local authorities)
 *  5. Hazmat & Aviation Regulatory Details (Geo SEO & E-E-A-T)
 *  6. Airline & International Variations
 *  7. Exceptions, International Considerations & Alternatives
 */
import type { Lang } from '../i18n/config';

type Status = 'ALLOWED' | 'NOT_ALLOWED' | 'RESTRICTED' | 'UNKNOWN';

interface ItemLike {
  slug?: string;
  name: string;
  category: string;
  carryOn: { status: Status; reason?: string; conditions?: string[]; exceptions?: string[] };
  checkedBag: { status: Status; reason?: string; conditions?: string[]; exceptions?: string[] };
  customNote?: string;
  travelTips?: string[];
}

/** Medicine and baby items that are liquids, so the 100 ml exemption is worth explaining. */
const CARE_LIQUIDS = ['baby-formula', 'breast-milk', 'baby-food', 'baby-milk', 'formula', 'liquid-medicine', 'cough-syrup'];
/** Kept out of the hold because of fire. */
const FIRE = ['battery-pack', 'camera-batteries', 'camera-battery', 'e-cigarette', 'lithium-batteries', 'portable-charger', 'power-bank', 'vape', 'lighter', 'matchbox', 'matches', 'e-bike-battery'];
const SHARP = ['corkscrew', 'knife', 'multi-tool', 'pocket-knife', 'straight-razor', 'swiss-army-knife', 'utility-knife', 'razor-blades', 'tent-pegs', 'tent-stakes', 'power-tools'];

function context(item: ItemLike, itemName: string): Ctx {
  const short = (v?: string): S => v === 'NOT_ALLOWED' ? 'N' : v === 'RESTRICTED' ? 'R' : 'A';
  const slug = item.slug ?? '';
  const c = short(item.carryOn?.status);
  const g = group(item as Parameters<typeof group>[0]);
  const kind: Kind = CARE_LIQUIDS.includes(slug) || (g === 'care' && c !== 'R') ? 'care'
    : g === 'battery' || classifyItem(slug, item.category).has('vape') && slug !== 'vape-juice' ? 'battery'
    : g === 'liquid' ? 'liquid' : 'other';
  return { n: itemName, c, h: short(item.checkedBag?.status), kind, fire: FIRE.includes(slug) };
}

const bothOf = (x: Ctx, lang: NonEn): string => NATIVE[lang].both[`${x.c}${x.h}` as const];

// ─────────────────────────────────────────────────────────────────────────────
// 1. QUICK ANSWER / FEATURED SNIPPET (AEO)
// ─────────────────────────────────────────────────────────────────────────────

export function getLocalizedWhatIsThis(item: ItemLike, itemName: string, lang: Lang): string {
  if (lang === 'en') return '';
  const x = context(item, itemName);
  return NATIVE[lang].quick(x, bothOf(x, lang));
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. EXPANDED FAQS (HTML ACCORDION + FAQPAGE SCHEMA)
// ─────────────────────────────────────────────────────────────────────────────

/** Questions carry the search phrases and stay as they are; answers come from i18n/nativeItemText.ts. */
export function getLocalizedItemFAQs(
  item: ItemLike,
  itemName: string,
  _categoryLabel: string,
  lang: Lang
): Array<{ question: string; answer: string }> {
  if (lang === 'en') return [];
  const currentYear = new Date().getFullYear();
  const questions: Record<NonEn, string[]> = {
    de: [
      `Darf man ${itemName} im Flugzeug mitnehmen (${currentYear})?`,
      `Darf ${itemName} ins Handgepäck?`,
      `Darf ${itemName} in den Koffer (Aufgabegepäck)?`,
      `Was passiert bei der Sicherheitskontrolle mit ${itemName}?`,
      `Gelten für ${itemName} bei internationalen Flügen andere Regeln?`,
    ],
    es: [
      `¿Se puede llevar ${itemName} en el avión (${currentYear})?`,
      `¿Se puede llevar ${itemName} en la maleta de mano?`,
      `¿Se puede facturar ${itemName} en la maleta?`,
      `¿Qué sucede en el control de seguridad con ${itemName}?`,
      `¿Varían las normas de ${itemName} según la aerolínea o el país?`,
    ],
    fr: [
      `Peut-on emporter ${itemName} en avion (${currentYear}) ?`,
      `Peut-on mettre ${itemName} dans son bagage cabine ?`,
      `Peut-on mettre ${itemName} en soute ?`,
      `Que se passe-t-il au contrôle de sûreté avec ${itemName} ?`,
      `Les règles pour ${itemName} changent-elles selon les pays ou compagnies ?`,
    ],
    it: [
      `Si può portare ${itemName} in aereo (${currentYear})?`,
      `Si può portare ${itemName} nel bagaglio a mano?`,
      `Si può mettere ${itemName} nella valigia in stiva?`,
      `Cosa accade ai controlli di sicurezza con ${itemName}?`,
      `Le regole per ${itemName} variano sui voli internazionali?`,
    ],
    ja: [
      `${itemName}は飛行機に持ち込めますか（${currentYear}年最新）？`,
      `${itemName}は機内持ち込み手荷物に入れられますか？`,
      `${itemName}はスーツケースに入れて預けられますか（受託手荷物）？`,
      `空港の保安検査場で${itemName}を提示する必要はありますか？`,
      `国際線フライトでの${itemName}の取り扱いは国内線と異なりますか？`,
    ],
    ko: [
      `${itemName}을(를) 비행기에 가지고 탈 수 있나요 (${currentYear}년)?`,
      `${itemName} 기내 반입이 가능한가요?`,
      `${itemName} 위탁 수하물(화물칸)로 보낼 수 있나요?`,
      `공항 보안검색대 통과 시 주의할 점은 무엇인가요?`,
      `국제선과 국내선의 ${itemName} 규정에 차이가 있나요?`,
    ],
    pt: [
      `É permitido levar ${itemName} no avião (${currentYear})?`,
      `Posso levar ${itemName} na bagagem de mão?`,
      `Posso despachar ${itemName} na mala de porão?`,
      `O que acontece na inspeção de segurança com ${itemName}?`,
      `As regras para ${itemName} mudam em voos internacionais?`,
    ],
  };
  const x = context(item, itemName);
  const p = NATIVE[lang];
  const answers = POWER_BANKS.includes(item.slug ?? '') ? powerBankRules[lang].answers : p.faq(x, bothOf(x, lang));
  return questions[lang].map((question, i) => ({ question, answer: answers[i] }));
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. SCREENING PROCEDURE (GEO & TECHNICAL SEO)
// ─────────────────────────────────────────────────────────────────────────────

export function getLocalizedScreeningProcedure(item: ItemLike, itemName: string, lang: Lang): string {
  return lang === 'en' ? '' : NATIVE[lang].screen(context(item, itemName));
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. REGULATORY DETAILS (GEO SEO & AUTHORITATIVE E-E-A-T)
// ─────────────────────────────────────────────────────────────────────────────

export function getLocalizedRegulatoryDetails(item: ItemLike, itemName: string, lang: Lang): string {
  return lang === 'en' ? '' : NATIVE[lang].law(context(item, itemName));
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. AIRLINE DIFFERENCES (GEO SEO)
// ─────────────────────────────────────────────────────────────────────────────

export function getLocalizedAirlineDifferences(
  item: ItemLike,
  itemName: string,
  _categoryLabel: string,
  lang: Lang
): string {
  return lang === 'en' ? '' : NATIVE[lang].airline(context(item, itemName));
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. STEP-BY-STEP PACKING GUIDE
// ─────────────────────────────────────────────────────────────────────────────

export function getLocalizedStepByStepPackingGuide(item: ItemLike, itemName: string, lang: Lang): string[] {
  if (lang === 'en') return [];
  const x = context(item, itemName);
  if (x.c !== 'N') return [NATIVE[lang].measure];
  const steps = NATIVE[lang].holdSteps(x);
  return SHARP.includes(item.slug ?? '') ? steps : steps.filter((_, i) => i !== 1);
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. EXCEPTIONS, INTERNATIONAL & ALTERNATIVES
// ─────────────────────────────────────────────────────────────────────────────

export function getLocalizedExceptions(item: ItemLike, itemName: string, lang: Lang): string {
  switch (lang) {
    case 'de':
      return `Ausnahmen von den Standardregeln für ${itemName} gelten insbesondere für medizinisch notwendige Artikel sowie Babynahrung. Solche Artikel müssen vor Beginn der Röntgenkontrolle beim Sicherheitspersonal angemeldet werden.`;
    case 'es':
      return `Las excepciones para ${itemName} aplican principalmente a artículos de prescripción médica demostrable y nutrición infantil esencial. Declare estos artículos al llegar al punto de inspección.`;
    case 'fr':
      return `Des dérogations pour ${itemName} s'appliquent en premier lieu aux nécessités médicales et aux besoins d'alimentation des nourrissons. Signalez-les aux agents dès votre arrivée au filtre.`;
    case 'it':
      return `Eventuali deroghe per ${itemName} riguardano primariamente dispositivi o farmaci salvavita e alimenti per la prima infanzia. È necessario dichiararli al personale prima del passaggio al metal detector.`;
    case 'ja':
      return `${itemName}に関する特例は、処方箋が発行された医薬品や乳幼児用食品などに適用されます。該当する場合は保安検査開始時に検査員へ事前に申告してください。`;
    case 'ko':
      return `${itemName}에 대한 면제 기준은 의사 처방 의약품이나 영유아용 이유식 등에 제한적으로 인정됩니다. 해당 시 검색 시작 전 요원에게 사전 신고하셔야 합니다.`;
    case 'pt':
      return `Isenções para ${itemName} contemplam principalmente medicamentos de uso contínuo com laudo e alimentação infantil essencial. Declare esses itens aos fiscais antes do início da inspeção.`;
    default:
      return '';
  }
}

export function getLocalizedInternational(item: ItemLike, itemName: string, lang: Lang): string {
  switch (lang) {
    case 'de':
      return `Bei internationalen Reisen können Zollbestimmungen und länderspezifische Einfuhrverbote (z. B. für Lebensmittel, Pflanzen oder bestimmte Arzneien) strenger sein als die reinen TSA-Flugsicherheitsregeln. Informieren Sie sich vor der Einreise über die Zollvorschriften Ihres Zielstaates.`;
    case 'es':
      return `En vuelos internacionales, las regulaciones aduaneras del país de destino (especialmente para productos biológicos, alimentos o medicamentos) pueden ser más estrictas que las normas de seguridad del aeropuerto de salida.`;
    case 'fr':
      return `Sur les vols internationaux, les services des douanes de votre pays d'arrivée imposent leurs propres règles d'importation (notamment sur les denrées alimentaires et les produits pharmaceutiques) en complément de la sûreté aéroportuaire.`;
    case 'it':
      return `Sui collegamenti internazionali, le normative doganali della nazione di arrivo possono prevedere restrizioni supplementari all'importazione (in particolare per generi alimentari o farmaci particolari).`;
    case 'ja':
      return `国際線では各国の税関・検疫ルール（生鮮食品・肉製品・植物・指定医薬品の輸入制限など）が空港保安基準とは別に適用されます。渡航先国の最新の税関基準を事前にご確認ください。`;
    case 'ko':
      return `국제선 여행 시 도착 국가의 세관 및 검역 규정(식품, 농축산물, 특정 의약품 반입 제한 등)이 적용되므로 방문 국가의 공식 세관 안내를 사전에 확인하시기 바랍니다.`;
    case 'pt':
      return `Em viagens ao exterior, as alfândegas e órgãos de vigilância sanitária dos países de destino impõem restrições de importação específicas que complementam as diretrizes de segurança aérea.`;
    default:
      return '';
  }
}

export function getLocalizedAlternatives(item: ItemLike, itemName: string, lang: Lang): string {
  switch (lang) {
    case 'de':
      return `Falls Sie ${itemName} nicht im Handgepäck mitnehmen können, erwägen Sie den Kauf nach der Sicherheitskontrolle im Duty-Free-Bereich, feste Alternativprodukte (z. B. feste Seifen statt Flüssigkeiten) oder den Kauf am Reiseziel.`;
    case 'es':
      return `Si no puede viajar con ${itemName} en cabina, valore adquirir versiones sólidas en lugar de líquidas, comprar el artículo tras el control de seguridad o adquirirlo directamente en destino.`;
    case 'fr':
      return `Si ${itemName} ne peut être transporté en cabine, privilégiez des formats solides équivalents, des achats en zone duty-free après le filtre, ou l'achat sur votre lieu de séjour.`;
    case 'it':
      return `Qualora ${itemName} non possa salire a bordo in cabina, valutate formulazioni solide, l'acquisto nell'area duty-free dopo i controlli o l'acquisto diretto all'arrivo.`;
    case 'ja':
      return `${itemName}を機内に持ち込めない場合の代替案として、固形製品への切り替え、保安検査通過後の免税店・売店での購入、または現地調達をご検討ください。`;
    case 'ko':
      return `${itemName}의 기내 반입이 제한되는 경우 고체형 대체품 사용, 보안검색 통과 후 면세 구역 내 구매 또는 여행지 현지 구매를 권장합니다.`;
    case 'pt':
      return `Se não puder transportar ${itemName} na cabine, considere alternativas sólidas em vez de líquidas, compras no duty-free após a segurança ou aquisição no destino.`;
    default:
      return '';
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. CARRY-ON & CHECKED REASON FALLBACKS
// ─────────────────────────────────────────────────────────────────────────────

export function getLocalizedCarryOnReason(item: ItemLike, itemName: string, lang: Lang): string {
  return lang === 'en' ? item.carryOn?.reason || '' : NATIVE[lang].carry(context(item, itemName));
}

export function getLocalizedCheckedReason(item: ItemLike, itemName: string, lang: Lang): string {
  return lang === 'en' ? item.checkedBag?.reason || '' : NATIVE[lang].hold(context(item, itemName));
}

