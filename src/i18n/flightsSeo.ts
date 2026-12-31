import type { Lang } from "./config";

/**
 * Extra SEO / AEO / GEO / E-E-A-T copy for the /flights/ hub (all 8 locales).
 * Additive only: the original strings in ./flights.ts are untouched.
 * Facts were checked against the linked official sources on 12 Dec 2026.
 */

/** Date of the last full review of the /flights/ hub (ISO). Update when the page is re-checked. */
export const FLIGHTS_LAST_REVIEWED = "2026-12-12";

export type FlightsFactId =
  | "liquids"
  | "lithium"
  | "icaoPowerBank"
  | "carryOnSize"
  | "eu261"
  | "usRefund"
  | "realId";

export interface FlightsSourceLink {
  id: FlightsFactId;
  publisher: string;
  url: string;
}

const EU_LANG: Partial<Record<Lang, string>> = { de: "de", es: "es", fr: "fr", it: "it", pt: "pt" };

/** Official primary sources behind each key fact (publisher names are proper nouns, not translated). */
export function getFlightsSources(lang: Lang): FlightsSourceLink[] {
  const euLang = EU_LANG[lang] ?? "en";
  return [
    { id: "liquids", publisher: "TSA", url: "https://www.tsa.gov/travel/security-screening/liquids-aerosols-gels-rule" },
    { id: "lithium", publisher: "FAA PackSafe", url: "https://www.faa.gov/hazmat/packsafe/lithium-batteries" },
    { id: "icaoPowerBank", publisher: "ICAO", url: "https://www.icao.int/news/new-power-bank-restrictions-will-safeguard-international-aviation" },
    { id: "carryOnSize", publisher: "United Airlines", url: "https://www.united.com/en/us/fly/baggage/carry-on-bags.html" },
    { id: "eu261", publisher: "European Union (Your Europe)", url: `https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_${euLang}.htm` },
    { id: "usRefund", publisher: "U.S. Department of Transportation", url: "https://www.transportation.gov/individuals/aviation-consumer-protection/refunds" },
    { id: "realId", publisher: "TSA", url: "https://www.tsa.gov/real-id" },
  ];
}

export interface FlightsSeoCopy {
  quickAnswerLabel: string;
  quickAnswer: string;
  lastReviewedLabel: string;
  keyFactsHeading: string;
  keyFactsSub: string;
  facts: Record<FlightsFactId, string>;
  sourceLabel: string;
  tableCaption: string;
  relatedHeading: string;
  relatedSub: string;
  related: {
    sizeChecker: string;
    packingGenerator: string;
    airlines: string;
    tsaRules: string;
    powerBank: string;
    checklist: string;
  };
  methodHeading: string;
  methodBody: string;
  disclosureTitle: string;
  disclosureBody: string;
  sourcesHeading: string;
  publisherLabel: string;
  extraFaqs: { q: string; a: string }[];
}

export const flightsSeoI18n: Record<Lang, FlightsSeoCopy> = {
  en: {
    quickAnswerLabel: "Quick answer",
    quickAnswer:
      "To book a cheap flight without surprise bag fees, compare the fare and its baggage rules together. Delta, United and American accept a 56×35×23 cm (22×14×9 in) carry-on, but many low-cost and basic fares include only an under-seat bag. Power banks go in your cabin bag only: up to 100 Wh without approval, and no more than two per passenger since March 2026.",
    lastReviewedLabel: "Last reviewed",
    keyFactsHeading: "Key flight and baggage facts for 2026",
    keyFactsSub: "Short, sourced answers to the rules travelers ask about most before booking.",
    facts: {
      liquids: "Liquids in carry-on bags must be in containers of 3.4 oz (100 ml) or less, all fitting in one quart-size (about 1 liter) bag per passenger (TSA 3-1-1 rule).",
      lithium: "Spare lithium batteries and power banks are allowed only in carry-on bags. Up to 100 Wh needs no approval; 100–160 Wh needs airline approval (max two spares); over 160 Wh is forbidden. From January 1, 2027, IATA airline rules no longer allow power banks over 100 Wh.",
      icaoPowerBank: "Since 27 March 2026, ICAO rules limit each passenger to two power banks on international flights, and power banks may not be recharged during the flight.",
      carryOnSize: "The standard carry-on size at the big three US airlines is 22×14×9 in (56×35×23 cm), including wheels and handles.",
      eu261: "Under EU Regulation 261/2004, a delay of 3+ hours at arrival, a cancellation or denied boarding can earn €250 (up to 1,500 km), €400 (1,500–3,500 km) or €600 (over 3,500 km), unless the cause was extraordinary. A reform agreed in 2026 changes parts of these rules from 2027.",
      usRefund: "US airlines must give an automatic cash refund if they cancel or significantly change your flight (a 3+ hour domestic or 6+ hour international delay) and you decline the alternative.",
      realId: "Since 7 May 2025, adults at US TSA checkpoints need a REAL ID-compliant license or another accepted ID such as a passport.",
    },
    sourceLabel: "Source",
    tableCaption: "2026 carry-on size, personal item size and Basic Economy fee risk by airline",
    relatedHeading: "Related tools and guides",
    relatedSub: "Check your bag and your items before you pay for a fare.",
    related: {
      sizeChecker: "Carry-on size checker (35 airlines)",
      packingGenerator: "Packing list generator",
      airlines: "Airline baggage rules",
      tsaRules: "TSA rules 2026",
      powerBank: "Can I bring a power bank on a plane?",
      checklist: "Pre-flight checklist",
    },
    methodHeading: "How we check this page",
    methodBody:
      "BringOnPlane checks the carry-on sizes and fee notes in the table against each airline's own baggage pages, and the rules above against the official TSA, FAA, ICAO, EU and US DOT sources listed below. Fares in the search box come live from our flight-search partners (Travelpayouts, Kiwi.com), not from us; the price and baggage terms on the booking site are the ones that apply.",
    disclosureTitle: "Affiliate disclosure",
    disclosureBody:
      "Partner links on this page are marked as sponsored. If you book through them, BringOnPlane may earn a commission at no extra cost to you. The baggage table, facts and FAQs are not paid placements.",
    sourcesHeading: "Official sources",
    publisherLabel: "Published by BringOnPlane",
    extraFaqs: [
      {
        q: "What carry-on size is accepted by most airlines?",
        a: "Delta, United and American Airlines accept a carry-on of up to 22×14×9 in (56×35×23 cm), wheels and handles included. Many European airlines use 55×40×20 cm, and low-cost fares often include only a smaller under-seat bag, so check the airline's own limit before you book.",
      },
      {
        q: "How much EU 261 compensation can I get for a delayed flight?",
        a: "If you arrive 3 hours or more late on a flight covered by EU 261, you can claim €250 for flights up to 1,500 km, €400 for 1,500–3,500 km, and €600 for longer flights, unless the delay was caused by extraordinary circumstances such as severe weather.",
      },
      {
        q: "How much liquid can I take in my carry-on?",
        a: "Under the TSA 3-1-1 rule, each container must hold 3.4 oz (100 ml) or less, and all containers must fit in one quart-size bag per passenger. Larger amounts go in checked baggage; medicines and baby formula are exempt but must be declared at screening.",
      },
    ],
  },

  es: {
    quickAnswerLabel: "Respuesta rápida",
    quickAnswer:
      "Para reservar un vuelo barato sin cargos sorpresa por equipaje, compara la tarifa y sus reglas de equipaje a la vez. Delta, United y American aceptan una maleta de mano de 56×35×23 cm, pero muchas tarifas low cost y básicas solo incluyen un bolso bajo el asiento. Las power banks van solo en cabina: hasta 100 Wh sin aprobación y un máximo de dos por pasajero desde marzo de 2026.",
    lastReviewedLabel: "Última revisión",
    keyFactsHeading: "Datos clave de vuelos y equipaje para 2026",
    keyFactsSub: "Respuestas breves y con fuente a las normas que más se consultan antes de reservar.",
    facts: {
      liquids: "Los líquidos en el equipaje de mano deben ir en envases de 100 ml como máximo, todos dentro de una bolsa transparente de aproximadamente 1 litro por pasajero (regla 3-1-1 de la TSA).",
      lithium: "Las baterías de litio de repuesto y las power banks solo se permiten en cabina. Hasta 100 Wh no requieren aprobación; de 100 a 160 Wh requieren aprobación de la aerolínea (máximo dos); más de 160 Wh están prohibidas. Desde el 1 de enero de 2027, las normas de la IATA ya no admiten power banks de más de 100 Wh.",
      icaoPowerBank: "Desde el 27 de marzo de 2026, la OACI limita a dos las power banks por pasajero en vuelos internacionales, y no se pueden recargar durante el vuelo.",
      carryOnSize: "El tamaño estándar de equipaje de mano en las tres grandes aerolíneas de EE. UU. es de 56×35×23 cm (22×14×9 in), ruedas y asas incluidas.",
      eu261: "Según el Reglamento (CE) 261/2004, un retraso de 3 horas o más a la llegada, una cancelación o una denegación de embarque pueden dar derecho a 250 € (hasta 1.500 km), 400 € (1.500–3.500 km) o 600 € (más de 3.500 km), salvo circunstancias extraordinarias. Una reforma acordada en 2026 cambia parte de estas normas a partir de 2027.",
      usRefund: "Las aerolíneas de EE. UU. deben reembolsar automáticamente en efectivo si cancelan o cambian de forma significativa tu vuelo (retraso de 3+ horas en vuelos nacionales o 6+ horas en internacionales) y rechazas la alternativa.",
      realId: "Desde el 7 de mayo de 2025, los adultos necesitan en los controles TSA de EE. UU. una licencia compatible con REAL ID u otro documento aceptado, como el pasaporte.",
    },
    sourceLabel: "Fuente",
    tableCaption: "Tamaño de equipaje de mano, artículo personal y riesgo de cargos en tarifa básica por aerolínea (2026)",
    relatedHeading: "Herramientas y guías relacionadas",
    relatedSub: "Revisa tu maleta y tus artículos antes de pagar una tarifa.",
    related: {
      sizeChecker: "Comprobador de tamaño de equipaje de mano (35 aerolíneas)",
      packingGenerator: "Generador de lista de equipaje",
      airlines: "Normas de equipaje por aerolínea",
      tsaRules: "Normas TSA 2026",
      powerBank: "¿Puedo llevar una power bank en el avión?",
      checklist: "Checklist antes del vuelo",
    },
    methodHeading: "Cómo verificamos esta página",
    methodBody:
      "BringOnPlane contrasta las medidas y notas de cargos de la tabla con las páginas de equipaje de cada aerolínea, y las normas anteriores con las fuentes oficiales de la TSA, la FAA, la OACI, la UE y el DOT de EE. UU. enumeradas abajo. Los precios del buscador llegan en directo de nuestros socios de búsqueda de vuelos (Travelpayouts, Kiwi.com), no de nosotros; el precio y las condiciones de equipaje válidos son los del sitio de reserva.",
    disclosureTitle: "Aviso de afiliados",
    disclosureBody:
      "Los enlaces a socios de esta página están marcados como patrocinados. Si reservas a través de ellos, BringOnPlane puede recibir una comisión sin coste extra para ti. La tabla de equipaje, los datos y las preguntas frecuentes no son espacios pagados.",
    sourcesHeading: "Fuentes oficiales",
    publisherLabel: "Publicado por BringOnPlane",
    extraFaqs: [
      {
        q: "¿Qué tamaño de equipaje de mano aceptan la mayoría de aerolíneas?",
        a: "Delta, United y American Airlines aceptan maletas de mano de hasta 56×35×23 cm, ruedas y asas incluidas. Muchas aerolíneas europeas usan 55×40×20 cm, y las tarifas low cost a menudo solo incluyen un bolso bajo el asiento, así que comprueba el límite de tu aerolínea antes de reservar.",
      },
      {
        q: "¿Cuánta compensación EU 261 puedo recibir por un vuelo retrasado?",
        a: "Si llegas con 3 horas o más de retraso en un vuelo cubierto por el EU 261, puedes reclamar 250 € en vuelos de hasta 1.500 km, 400 € entre 1.500 y 3.500 km y 600 € en vuelos más largos, salvo que el retraso se deba a circunstancias extraordinarias como mal tiempo grave.",
      },
      {
        q: "¿Cuánto líquido puedo llevar en el equipaje de mano?",
        a: "Cada envase debe contener 100 ml como máximo y todos deben caber en una bolsa transparente de aproximadamente 1 litro por pasajero. Las cantidades mayores van facturadas; los medicamentos y la leche infantil están exentos, pero deben declararse en el control.",
      },
    ],
  },

  ja: {
    quickAnswerLabel: "結論",
    quickAnswer:
      "追加の手荷物料金なしで格安航空券を予約するには、運賃と手荷物ルールを同時に比較することが大切です。デルタ・ユナイテッド・アメリカン航空は56×35×23 cmの機内持ち込み手荷物を認めていますが、LCCや最安運賃の多くは座席下の小さなバッグのみです。モバイルバッテリーは機内持ち込みのみで、100 Whまでは承認不要、2026年3月からは1人2個までです。",
    lastReviewedLabel: "最終確認日",
    keyFactsHeading: "2026年版 フライトと手荷物の重要ポイント",
    keyFactsSub: "予約前によく確認されるルールを、出典付きで簡潔にまとめました。",
    facts: {
      liquids: "機内持ち込みの液体は1容器100 ml以下で、すべてを容量約1リットルの透明袋1つに入れる必要があります（TSAの3-1-1ルール）。",
      lithium: "予備のリチウム電池とモバイルバッテリーは機内持ち込みのみ可能です。100 Wh以下は承認不要、100〜160 Whは航空会社の承認が必要（2個まで）、160 Wh超は持ち込み禁止です。2027年1月1日からは、IATAの規則で100 Whを超えるモバイルバッテリーは持ち込めません。",
      icaoPowerBank: "2026年3月27日以降、ICAOの規則により国際線ではモバイルバッテリーは1人2個までとなり、機内でのモバイルバッテリーの充電は禁止されています。",
      carryOnSize: "米国大手3社の機内持ち込み手荷物の標準サイズは、車輪と持ち手を含めて56×35×23 cm（22×14×9インチ）です。",
      eu261: "EU規則261/2004では、到着が3時間以上遅れた場合や欠航・搭乗拒否の場合、1,500 kmまで250ユーロ、1,500〜3,500 kmで400ユーロ、3,500 km超で600ユーロの補償を受けられます（異常事態を除く）。2026年に合意された改正により、2027年から一部のルールが変わります。",
      usRefund: "米国の航空会社は、欠航や大幅な変更（国内線3時間以上・国際線6時間以上の遅延）があり、代替便を断った場合、現金で自動的に払い戻す必要があります。",
      realId: "2025年5月7日以降、米国TSAの保安検査では、成人はREAL ID対応の運転免許証またはパスポートなどの認められた身分証明書が必要です。",
    },
    sourceLabel: "出典",
    tableCaption: "航空会社別 2026年 機内持ち込み手荷物・身の回り品サイズとベーシックエコノミーの追加料金リスク",
    relatedHeading: "関連ツールとガイド",
    relatedSub: "運賃を支払う前に、バッグと持ち物を確認しましょう。",
    related: {
      sizeChecker: "機内持ち込みサイズチェッカー（35社）",
      packingGenerator: "持ち物リスト作成ツール",
      airlines: "航空会社別の手荷物ルール",
      tsaRules: "TSAルール 2026",
      powerBank: "モバイルバッテリーは機内に持ち込める？",
      checklist: "出発前チェックリスト",
    },
    methodHeading: "このページの確認方法",
    methodBody:
      "BringOnPlaneは、表の手荷物サイズと料金に関する注記を各航空会社の公式手荷物ページと照合し、上記のルールを下記のTSA・FAA・ICAO・EU・米国運輸省の公式情報と照合しています。検索ボックスの運賃は提携先（Travelpayouts、Kiwi.com）からリアルタイムで表示されるもので、当サイトの価格ではありません。適用される価格と手荷物条件は予約サイトに表示されるものです。",
    disclosureTitle: "アフィリエイトについて",
    disclosureBody:
      "このページの提携リンクには広告（sponsored）の表示があります。リンク経由で予約された場合、お客様の追加負担なくBringOnPlaneが紹介料を受け取ることがあります。手荷物比較表、重要ポイント、よくある質問は広告掲載ではありません。",
    sourcesHeading: "公式情報源",
    publisherLabel: "発行：BringOnPlane",
    extraFaqs: [
      {
        q: "多くの航空会社で認められている機内持ち込み手荷物のサイズは？",
        a: "デルタ航空、ユナイテッド航空、アメリカン航空は、車輪と持ち手を含めて56×35×23 cm（22×14×9インチ）までの手荷物を認めています。欧州の航空会社の多くは55×40×20 cmで、LCCの運賃は座席下の小さなバッグのみの場合が多いため、予約前に航空会社の規定を確認してください。",
      },
      {
        q: "遅延したフライトでEU 261の補償はいくら受け取れますか？",
        a: "EU 261の対象便で到着が3時間以上遅れた場合、1,500 kmまでの便は250ユーロ、1,500〜3,500 kmは400ユーロ、それ以上は600ユーロを請求できます。ただし、悪天候などの異常事態が原因の場合は対象外です。",
      },
      {
        q: "機内持ち込みの液体はどれくらいまでですか？",
        a: "各容器は100 ml以下で、すべての容器を1人1つの容量約1リットルの透明袋に入れる必要があります。それ以上の量は預け荷物に入れてください。医薬品や乳児用ミルクは例外ですが、保安検査で申告が必要です。",
      },
    ],
  },

  fr: {
    quickAnswerLabel: "Réponse rapide",
    quickAnswer:
      "Pour réserver un vol pas cher sans frais de bagage imprévus, comparez le tarif et ses règles bagages en même temps. Delta, United et American acceptent un bagage cabine de 56×35×23 cm, mais beaucoup de tarifs low cost et basiques n'incluent qu'un sac sous le siège. Les batteries externes voyagent uniquement en cabine : jusqu'à 100 Wh sans autorisation, et deux maximum par passager depuis mars 2026.",
    lastReviewedLabel: "Dernière vérification",
    keyFactsHeading: "Faits clés sur les vols et les bagages en 2026",
    keyFactsSub: "Des réponses courtes et sourcées aux règles les plus consultées avant de réserver.",
    facts: {
      liquids: "Les liquides en bagage cabine doivent être dans des contenants de 100 ml maximum, tous placés dans un sac transparent d'environ 1 litre par passager (règle 3-1-1 de la TSA).",
      lithium: "Les batteries lithium de rechange et les batteries externes sont autorisées uniquement en cabine. Jusqu'à 100 Wh, aucune autorisation ; de 100 à 160 Wh, accord de la compagnie (deux maximum) ; au-delà de 160 Wh, interdit. À partir du 1er janvier 2027, les règles de l'IATA n'acceptent plus les batteries externes de plus de 100 Wh.",
      icaoPowerBank: "Depuis le 27 mars 2026, l'OACI limite à deux les batteries externes par passager sur les vols internationaux, et il est interdit de les recharger pendant le vol.",
      carryOnSize: "La taille standard du bagage cabine chez les trois grandes compagnies américaines est de 56×35×23 cm (22×14×9 in), roues et poignées comprises.",
      eu261: "Selon le règlement (CE) 261/2004, un retard de 3 heures ou plus à l'arrivée, une annulation ou un refus d'embarquement peut donner droit à 250 € (jusqu'à 1 500 km), 400 € (1 500 à 3 500 km) ou 600 € (plus de 3 500 km), sauf circonstances extraordinaires. Une réforme adoptée en 2026 modifie une partie de ces règles à partir de 2027.",
      usRefund: "Les compagnies américaines doivent rembourser automatiquement en espèces si elles annulent ou modifient fortement votre vol (retard de 3 h+ en domestique ou 6 h+ à l'international) et que vous refusez l'alternative.",
      realId: "Depuis le 7 mai 2025, les adultes doivent présenter aux contrôles TSA américains un permis conforme REAL ID ou une autre pièce acceptée, comme un passeport.",
    },
    sourceLabel: "Source",
    tableCaption: "Taille du bagage cabine, de l'article personnel et risque de frais en tarif basique par compagnie (2026)",
    relatedHeading: "Outils et guides associés",
    relatedSub: "Vérifiez votre sac et vos objets avant de payer un billet.",
    related: {
      sizeChecker: "Vérificateur de taille bagage cabine (35 compagnies)",
      packingGenerator: "Générateur de liste de bagages",
      airlines: "Règles bagages par compagnie",
      tsaRules: "Règles TSA 2026",
      powerBank: "Peut-on prendre une batterie externe en avion ?",
      checklist: "Checklist avant le vol",
    },
    methodHeading: "Comment nous vérifions cette page",
    methodBody:
      "BringOnPlane compare les dimensions et les notes de frais du tableau avec les pages bagages de chaque compagnie, et les règles ci-dessus avec les sources officielles de la TSA, de la FAA, de l'OACI, de l'UE et du DOT américain listées ci-dessous. Les tarifs du moteur de recherche proviennent en direct de nos partenaires (Travelpayouts, Kiwi.com), pas de nous ; le prix et les conditions bagages applicables sont ceux du site de réservation.",
    disclosureTitle: "Liens affiliés",
    disclosureBody:
      "Les liens partenaires de cette page sont signalés comme sponsorisés. Si vous réservez par leur intermédiaire, BringOnPlane peut percevoir une commission sans coût supplémentaire pour vous. Le tableau des bagages, les faits clés et la FAQ ne sont pas des emplacements payants.",
    sourcesHeading: "Sources officielles",
    publisherLabel: "Publié par BringOnPlane",
    extraFaqs: [
      {
        q: "Quelle taille de bagage cabine est acceptée par la plupart des compagnies ?",
        a: "Delta, United et American Airlines acceptent un bagage cabine jusqu'à 56×35×23 cm, roues et poignées comprises. Beaucoup de compagnies européennes appliquent 55×40×20 cm, et les tarifs low cost n'incluent souvent qu'un petit sac sous le siège : vérifiez la limite de votre compagnie avant de réserver.",
      },
      {
        q: "Combien puis-je obtenir au titre du règlement EU 261 pour un vol retardé ?",
        a: "Si vous arrivez avec 3 heures de retard ou plus sur un vol couvert par l'EU 261, vous pouvez réclamer 250 € jusqu'à 1 500 km, 400 € entre 1 500 et 3 500 km et 600 € au-delà, sauf si le retard est dû à des circonstances extraordinaires comme une forte intempérie.",
      },
      {
        q: "Quelle quantité de liquide puis-je emporter en cabine ?",
        a: "Chaque contenant doit faire 100 ml maximum et tous doivent tenir dans un sac transparent d'environ 1 litre par passager. Les quantités plus importantes vont en soute ; les médicaments et le lait infantile sont exemptés mais doivent être déclarés au contrôle.",
      },
    ],
  },

  de: {
    quickAnswerLabel: "Kurze Antwort",
    quickAnswer:
      "Wer einen günstigen Flug ohne überraschende Gepäckgebühren buchen will, sollte Tarif und Gepäckregeln gemeinsam vergleichen. Delta, United und American erlauben Handgepäck bis 56×35×23 cm, viele Billig- und Basistarife enthalten aber nur eine Tasche unter dem Sitz. Powerbanks gehören nur ins Handgepäck: bis 100 Wh ohne Genehmigung und seit März 2026 höchstens zwei pro Person.",
    lastReviewedLabel: "Zuletzt geprüft",
    keyFactsHeading: "Wichtige Fakten zu Flügen und Gepäck 2026",
    keyFactsSub: "Kurze Antworten mit Quellenangabe zu den Regeln, die vor der Buchung am häufigsten gesucht werden.",
    facts: {
      liquids: "Flüssigkeiten im Handgepäck müssen in Behältern mit höchstens 100 ml sein, alle in einem durchsichtigen Beutel mit etwa 1 Liter Fassungsvermögen pro Person (TSA-3-1-1-Regel).",
      lithium: "Lose Lithiumbatterien und Powerbanks sind nur im Handgepäck erlaubt. Bis 100 Wh ohne Genehmigung, 100–160 Wh mit Genehmigung der Airline (höchstens zwei), über 160 Wh verboten. Ab dem 1. Januar 2027 lassen die IATA-Regeln keine Powerbanks über 100 Wh mehr zu.",
      icaoPowerBank: "Seit dem 27. März 2026 begrenzt die ICAO auf internationalen Flügen Powerbanks auf zwei pro Person; das Aufladen von Powerbanks während des Flugs ist verboten.",
      carryOnSize: "Die Standardgröße für Handgepäck bei den drei großen US-Airlines beträgt 56×35×23 cm (22×14×9 Zoll), inklusive Rollen und Griffen.",
      eu261: "Nach der EU-Verordnung 261/2004 gibt es bei mindestens 3 Stunden Ankunftsverspätung, Annullierung oder Nichtbeförderung 250 € (bis 1.500 km), 400 € (1.500–3.500 km) oder 600 € (über 3.500 km), außer bei außergewöhnlichen Umständen. Eine 2026 beschlossene Reform ändert Teile dieser Regeln ab 2027.",
      usRefund: "US-Airlines müssen automatisch in bar erstatten, wenn sie einen Flug streichen oder erheblich ändern (3+ Stunden Verspätung im Inland, 6+ Stunden international) und Sie die Alternative ablehnen.",
      realId: "Seit dem 7. Mai 2025 brauchen Erwachsene an US-TSA-Kontrollen einen REAL-ID-konformen Führerschein oder einen anderen anerkannten Ausweis wie den Reisepass.",
    },
    sourceLabel: "Quelle",
    tableCaption: "Handgepäck- und Personal-Item-Maße sowie Gebührenrisiko im Basic-Tarif nach Airline (2026)",
    relatedHeading: "Passende Tools und Ratgeber",
    relatedSub: "Prüfen Sie Tasche und Gegenstände, bevor Sie einen Tarif bezahlen.",
    related: {
      sizeChecker: "Handgepäck-Größenrechner (35 Airlines)",
      packingGenerator: "Packlisten-Generator",
      airlines: "Gepäckregeln der Airlines",
      tsaRules: "TSA-Regeln 2026",
      powerBank: "Darf eine Powerbank mit ins Flugzeug?",
      checklist: "Checkliste vor dem Flug",
    },
    methodHeading: "So prüfen wir diese Seite",
    methodBody:
      "BringOnPlane gleicht die Gepäckmaße und Gebührenhinweise der Tabelle mit den Gepäckseiten der jeweiligen Airline ab und die Regeln oben mit den unten genannten offiziellen Quellen von TSA, FAA, ICAO, EU und US-Verkehrsministerium. Die Preise im Suchfeld kommen live von unseren Flugsuche-Partnern (Travelpayouts, Kiwi.com), nicht von uns; maßgeblich sind Preis und Gepäckbedingungen auf der Buchungsseite.",
    disclosureTitle: "Hinweis zu Affiliate-Links",
    disclosureBody:
      "Partnerlinks auf dieser Seite sind als gesponsert gekennzeichnet. Wenn Sie darüber buchen, erhält BringOnPlane eventuell eine Provision, ohne Mehrkosten für Sie. Gepäcktabelle, Fakten und FAQ sind keine bezahlten Platzierungen.",
    sourcesHeading: "Offizielle Quellen",
    publisherLabel: "Herausgegeben von BringOnPlane",
    extraFaqs: [
      {
        q: "Welche Handgepäckgröße akzeptieren die meisten Airlines?",
        a: "Delta, United und American Airlines erlauben Handgepäck bis 56×35×23 cm inklusive Rollen und Griffen. Viele europäische Airlines nutzen 55×40×20 cm, und Billigtarife enthalten oft nur eine kleinere Tasche unter dem Sitz. Prüfen Sie daher vor der Buchung das Limit Ihrer Airline.",
      },
      {
        q: "Wie viel Entschädigung nach EU 261 bekomme ich bei Verspätung?",
        a: "Kommen Sie auf einem Flug, für den EU 261 gilt, mindestens 3 Stunden zu spät an, können Sie 250 € bis 1.500 km, 400 € für 1.500–3.500 km und 600 € für längere Strecken fordern, sofern keine außergewöhnlichen Umstände wie schweres Unwetter vorliegen.",
      },
      {
        q: "Wie viel Flüssigkeit darf ins Handgepäck?",
        a: "Jeder Behälter darf höchstens 100 ml fassen, und alle Behälter müssen in einen durchsichtigen Beutel mit etwa 1 Liter pro Person passen. Größere Mengen gehören ins aufgegebene Gepäck; Medikamente und Babynahrung sind ausgenommen, müssen aber bei der Kontrolle angegeben werden.",
      },
    ],
  },

  pt: {
    quickAnswerLabel: "Resposta rápida",
    quickAnswer:
      "Para reservar um voo barato sem taxas de bagagem inesperadas, compare a tarifa e as regras de bagagem ao mesmo tempo. Delta, United e American aceitam bagagem de mão de 56×35×23 cm, mas muitas tarifas low cost e básicas incluem só uma bolsa sob o assento. Power banks vão apenas na cabine: até 100 Wh sem aprovação e no máximo duas por passageiro desde março de 2026.",
    lastReviewedLabel: "Última revisão",
    keyFactsHeading: "Fatos essenciais sobre voos e bagagem em 2026",
    keyFactsSub: "Respostas curtas e com fonte para as regras mais consultadas antes de reservar.",
    facts: {
      liquids: "Líquidos na bagagem de mão devem estar em frascos de até 100 ml, todos dentro de um saco transparente de cerca de 1 litro por passageiro (regra 3-1-1 da TSA).",
      lithium: "Baterias de lítio avulsas e power banks só são permitidas na bagagem de mão. Até 100 Wh não precisam de aprovação; de 100 a 160 Wh exigem aprovação da companhia (máximo duas); acima de 160 Wh são proibidas. A partir de 1º de janeiro de 2027, as regras da IATA não aceitam mais power banks acima de 100 Wh.",
      icaoPowerBank: "Desde 27 de março de 2026, a OACI limita a duas as power banks por passageiro em voos internacionais, e é proibido recarregá-las durante o voo.",
      carryOnSize: "O tamanho padrão da bagagem de mão nas três maiores companhias dos EUA é 56×35×23 cm (22×14×9 pol.), incluindo rodas e alças.",
      eu261: "Pelo Regulamento (CE) 261/2004, um atraso de 3 horas ou mais na chegada, um cancelamento ou recusa de embarque pode dar direito a €250 (até 1.500 km), €400 (1.500–3.500 km) ou €600 (mais de 3.500 km), salvo circunstâncias extraordinárias. Uma reforma aprovada em 2026 muda parte dessas regras a partir de 2027.",
      usRefund: "Companhias dos EUA devem reembolsar automaticamente em dinheiro se cancelarem ou mudarem significativamente seu voo (atraso de 3+ horas doméstico ou 6+ horas internacional) e você recusar a alternativa.",
      realId: "Desde 7 de maio de 2025, adultos precisam apresentar nos controles da TSA nos EUA uma carteira compatível com REAL ID ou outro documento aceito, como o passaporte.",
    },
    sourceLabel: "Fonte",
    tableCaption: "Tamanho da bagagem de mão, item pessoal e risco de taxas na tarifa básica por companhia (2026)",
    relatedHeading: "Ferramentas e guias relacionados",
    relatedSub: "Confira sua mala e seus itens antes de pagar uma tarifa.",
    related: {
      sizeChecker: "Verificador de tamanho de bagagem de mão (35 companhias)",
      packingGenerator: "Gerador de lista de bagagem",
      airlines: "Regras de bagagem por companhia",
      tsaRules: "Regras da TSA 2026",
      powerBank: "Posso levar power bank no avião?",
      checklist: "Checklist antes do voo",
    },
    methodHeading: "Como verificamos esta página",
    methodBody:
      "A BringOnPlane compara as medidas e notas de taxas da tabela com as páginas de bagagem de cada companhia, e as regras acima com as fontes oficiais da TSA, FAA, OACI, UE e do DOT dos EUA listadas abaixo. Os preços da busca vêm ao vivo de nossos parceiros de busca de voos (Travelpayouts, Kiwi.com), não de nós; valem o preço e as condições de bagagem do site de reserva.",
    disclosureTitle: "Aviso de afiliados",
    disclosureBody:
      "Os links de parceiros desta página estão marcados como patrocinados. Se você reservar por eles, a BringOnPlane pode receber uma comissão sem custo extra para você. A tabela de bagagem, os fatos e as perguntas frequentes não são espaços pagos.",
    sourcesHeading: "Fontes oficiais",
    publisherLabel: "Publicado por BringOnPlane",
    extraFaqs: [
      {
        q: "Qual tamanho de bagagem de mão a maioria das companhias aceita?",
        a: "Delta, United e American Airlines aceitam bagagem de mão de até 56×35×23 cm, incluindo rodas e alças. Muitas companhias europeias usam 55×40×20 cm, e tarifas low cost costumam incluir só uma bolsa menor sob o assento, então confira o limite da sua companhia antes de reservar.",
      },
      {
        q: "Quanto de compensação EU 261 posso receber por um voo atrasado?",
        a: "Se você chegar com 3 horas ou mais de atraso em um voo coberto pelo EU 261, pode pedir €250 em voos de até 1.500 km, €400 entre 1.500 e 3.500 km e €600 em voos mais longos, a menos que o atraso tenha sido causado por circunstâncias extraordinárias, como mau tempo severo.",
      },
      {
        q: "Quanto líquido posso levar na bagagem de mão?",
        a: "Cada frasco deve ter no máximo 100 ml e todos devem caber em um saco transparente de cerca de 1 litro por passageiro. Quantidades maiores vão na bagagem despachada; remédios e leite infantil são exceções, mas devem ser declarados na inspeção.",
      },
    ],
  },

  ko: {
    quickAnswerLabel: "핵심 답변",
    quickAnswer:
      "예상치 못한 수하물 요금 없이 저렴한 항공권을 예약하려면 운임과 수하물 규정을 함께 비교하세요. 델타·유나이티드·아메리칸 항공은 56×35×23 cm 기내 수하물을 허용하지만, 많은 저비용 항공사와 최저 운임은 좌석 아래 가방만 포함합니다. 보조배터리는 기내 반입만 가능하며, 100 Wh까지는 승인이 필요 없고 2026년 3월부터 1인당 최대 2개입니다.",
    lastReviewedLabel: "최종 검토일",
    keyFactsHeading: "2026년 항공편 및 수하물 핵심 정보",
    keyFactsSub: "예약 전에 가장 많이 찾는 규정을 출처와 함께 간단히 정리했습니다.",
    facts: {
      liquids: "기내 수하물의 액체는 용기당 100 ml 이하여야 하며, 모두 1인당 약 1리터 크기의 투명 지퍼백 하나에 넣어야 합니다(TSA 3-1-1 규정).",
      lithium: "여분의 리튬 배터리와 보조배터리는 기내 반입만 허용됩니다. 100 Wh 이하는 승인 불필요, 100~160 Wh는 항공사 승인 필요(최대 2개), 160 Wh 초과는 반입 금지입니다. 2027년 1월 1일부터는 IATA 규정에 따라 100 Wh를 넘는 보조배터리를 가져갈 수 없습니다.",
      icaoPowerBank: "2026년 3월 27일부터 ICAO 규정에 따라 국제선에서 보조배터리는 1인당 2개로 제한되며, 비행 중 보조배터리 충전은 금지됩니다.",
      carryOnSize: "미국 3대 항공사의 표준 기내 수하물 크기는 바퀴와 손잡이를 포함해 56×35×23 cm(22×14×9인치)입니다.",
      eu261: "EU 규정 261/2004에 따라 도착 기준 3시간 이상 지연, 결항 또는 탑승 거부 시 1,500 km 이하 250유로, 1,500~3,500 km 400유로, 3,500 km 초과 600유로를 받을 수 있습니다(불가항력 사유 제외). 2026년에 합의된 개정안으로 2027년부터 일부 규정이 바뀝니다.",
      usRefund: "미국 항공사는 항공편을 취소하거나 크게 변경(국내선 3시간 이상, 국제선 6시간 이상 지연)했는데 승객이 대체편을 거절하면 자동으로 현금 환불해야 합니다.",
      realId: "2025년 5월 7일부터 미국 TSA 보안검색대에서 성인은 REAL ID 호환 운전면허증 또는 여권 등 인정된 신분증이 필요합니다.",
    },
    sourceLabel: "출처",
    tableCaption: "항공사별 2026년 기내 수하물·개인 소지품 크기 및 베이직 이코노미 추가 요금 위험",
    relatedHeading: "관련 도구 및 가이드",
    relatedSub: "운임을 결제하기 전에 가방과 소지품을 확인하세요.",
    related: {
      sizeChecker: "기내 수하물 크기 확인기(35개 항공사)",
      packingGenerator: "짐 목록 생성기",
      airlines: "항공사별 수하물 규정",
      tsaRules: "TSA 규정 2026",
      powerBank: "보조배터리를 비행기에 가지고 탈 수 있나요?",
      checklist: "출발 전 체크리스트",
    },
    methodHeading: "이 페이지의 확인 방법",
    methodBody:
      "BringOnPlane은 표의 수하물 크기와 요금 안내를 각 항공사의 공식 수하물 페이지와 대조하고, 위의 규정을 아래에 나열한 TSA, FAA, ICAO, EU, 미국 교통부 공식 자료와 대조합니다. 검색창의 운임은 항공권 검색 제휴사(Travelpayouts, Kiwi.com)에서 실시간으로 제공되며 당사가 정한 가격이 아닙니다. 실제 적용되는 가격과 수하물 조건은 예약 사이트에 표시된 내용입니다.",
    disclosureTitle: "제휴 링크 안내",
    disclosureBody:
      "이 페이지의 제휴 링크는 스폰서 링크로 표시되어 있습니다. 해당 링크로 예약하면 추가 비용 없이 BringOnPlane이 수수료를 받을 수 있습니다. 수하물 비교표, 핵심 정보, 자주 묻는 질문은 유료 게재가 아닙니다.",
    sourcesHeading: "공식 출처",
    publisherLabel: "발행: BringOnPlane",
    extraFaqs: [
      {
        q: "대부분의 항공사가 허용하는 기내 수하물 크기는 얼마인가요?",
        a: "델타, 유나이티드, 아메리칸 항공은 바퀴와 손잡이를 포함해 56×35×23 cm(22×14×9인치)까지 허용합니다. 많은 유럽 항공사는 55×40×20 cm를 적용하며, 저비용 항공사 운임은 좌석 아래 작은 가방만 포함하는 경우가 많으니 예약 전에 항공사 규정을 확인하세요.",
      },
      {
        q: "항공편이 지연되면 EU 261 보상금은 얼마인가요?",
        a: "EU 261이 적용되는 항공편에서 3시간 이상 늦게 도착하면 1,500 km 이하 250유로, 1,500~3,500 km 400유로, 그 이상은 600유로를 청구할 수 있습니다. 단, 악천후 등 불가항력 사유로 인한 지연은 제외됩니다.",
      },
      {
        q: "기내 수하물에 액체는 얼마나 가져갈 수 있나요?",
        a: "용기당 100 ml 이하이며, 모든 용기는 1인당 약 1리터 크기의 투명 지퍼백 하나에 들어가야 합니다. 그 이상은 위탁 수하물로 보내야 하며, 의약품과 유아용 분유는 예외지만 보안검색 시 신고해야 합니다.",
      },
    ],
  },

  it: {
    quickAnswerLabel: "Risposta rapida",
    quickAnswer:
      "Per prenotare un volo economico senza costi bagaglio a sorpresa, confronta la tariffa e le sue regole bagaglio insieme. Delta, United e American accettano un bagaglio a mano di 56×35×23 cm, ma molte tariffe low cost e base includono solo una borsa sotto il sedile. I power bank viaggiano solo in cabina: fino a 100 Wh senza autorizzazione e al massimo due per passeggero da marzo 2026.",
    lastReviewedLabel: "Ultima verifica",
    keyFactsHeading: "Fatti chiave su voli e bagagli nel 2026",
    keyFactsSub: "Risposte brevi e con fonte alle regole più cercate prima di prenotare.",
    facts: {
      liquids: "I liquidi nel bagaglio a mano devono essere in contenitori da massimo 100 ml, tutti in una busta trasparente da circa 1 litro per passeggero (regola 3-1-1 della TSA).",
      lithium: "Le batterie al litio di ricambio e i power bank sono ammessi solo nel bagaglio a mano. Fino a 100 Wh senza autorizzazione; da 100 a 160 Wh con autorizzazione della compagnia (massimo due); oltre 160 Wh vietati. Dal 1º gennaio 2027 le regole IATA non ammettono più power bank oltre 100 Wh.",
      icaoPowerBank: "Dal 27 marzo 2026 l'ICAO limita a due i power bank per passeggero sui voli internazionali, ed è vietato ricaricarli durante il volo.",
      carryOnSize: "La misura standard del bagaglio a mano presso le tre grandi compagnie statunitensi è 56×35×23 cm (22×14×9 in), ruote e maniglie incluse.",
      eu261: "Secondo il Regolamento (CE) 261/2004, un ritardo di 3 ore o più all'arrivo, una cancellazione o un negato imbarco possono dare diritto a 250 € (fino a 1.500 km), 400 € (1.500–3.500 km) o 600 € (oltre 3.500 km), salvo circostanze eccezionali. Una riforma approvata nel 2026 cambia parte di queste regole dal 2027.",
      usRefund: "Le compagnie statunitensi devono rimborsare automaticamente in denaro se cancellano o modificano in modo significativo il volo (ritardo di 3+ ore sui voli nazionali o 6+ ore su quelli internazionali) e rifiuti l'alternativa.",
      realId: "Dal 7 maggio 2025 gli adulti ai controlli TSA negli USA devono mostrare una patente conforme REAL ID o un altro documento accettato, come il passaporto.",
    },
    sourceLabel: "Fonte",
    tableCaption: "Misure di bagaglio a mano, articolo personale e rischio costi in tariffa base per compagnia (2026)",
    relatedHeading: "Strumenti e guide correlati",
    relatedSub: "Controlla borsa e oggetti prima di pagare una tariffa.",
    related: {
      sizeChecker: "Verifica misure bagaglio a mano (35 compagnie)",
      packingGenerator: "Generatore di lista valigia",
      airlines: "Regole bagaglio per compagnia",
      tsaRules: "Regole TSA 2026",
      powerBank: "Posso portare un power bank in aereo?",
      checklist: "Checklist prima del volo",
    },
    methodHeading: "Come verifichiamo questa pagina",
    methodBody:
      "BringOnPlane confronta le misure e le note sui costi della tabella con le pagine bagagli di ogni compagnia, e le regole qui sopra con le fonti ufficiali di TSA, FAA, ICAO, UE e DOT statunitense elencate sotto. Le tariffe nel motore di ricerca arrivano in tempo reale dai nostri partner di ricerca voli (Travelpayouts, Kiwi.com), non da noi; valgono il prezzo e le condizioni bagaglio del sito di prenotazione.",
    disclosureTitle: "Informativa affiliazioni",
    disclosureBody:
      "I link ai partner in questa pagina sono contrassegnati come sponsorizzati. Se prenoti tramite questi link, BringOnPlane può ricevere una commissione senza costi aggiuntivi per te. Tabella bagagli, fatti chiave e FAQ non sono spazi a pagamento.",
    sourcesHeading: "Fonti ufficiali",
    publisherLabel: "Pubblicato da BringOnPlane",
    extraFaqs: [
      {
        q: "Quale misura di bagaglio a mano accettano la maggior parte delle compagnie?",
        a: "Delta, United e American Airlines accettano un bagaglio a mano fino a 56×35×23 cm, ruote e maniglie incluse. Molte compagnie europee usano 55×40×20 cm, e le tariffe low cost spesso includono solo una borsa più piccola sotto il sedile: verifica il limite della tua compagnia prima di prenotare.",
      },
      {
        q: "Quanto risarcimento EU 261 posso ottenere per un volo in ritardo?",
        a: "Se arrivi con 3 ore o più di ritardo su un volo coperto dall'EU 261, puoi chiedere 250 € per voli fino a 1.500 km, 400 € tra 1.500 e 3.500 km e 600 € per voli più lunghi, a meno che il ritardo sia dovuto a circostanze eccezionali come maltempo grave.",
      },
      {
        q: "Quanti liquidi posso portare nel bagaglio a mano?",
        a: "Ogni contenitore deve avere al massimo 100 ml e tutti devono stare in una busta trasparente da circa 1 litro per passeggero. Quantità maggiori vanno nel bagaglio da stiva; medicinali e latte per neonati sono esenti ma vanno dichiarati al controllo.",
      },
    ],
  },
};
