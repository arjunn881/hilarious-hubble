/**
 * Native-language FAQ & metadata specification formatters for `/flights/<slug>/`
 * pages across all 7 non-English locales (`es`, `ja`, `fr`, `de`, `pt`, `ko`, `it`).
 *
 * Ensures localized `<meta name="description">`, visible FAQ accordions, and
 * `FAQPage` JSON-LD schemas contain zero untranslated English strings.
 */
import type { Lang, NonEnLang } from './config';
import type { FlightAirlinePseo, FlightDestinationPseo } from '../data/flightProgrammatic';

export interface FlightFaqEntry {
  q: string;
  a: string;
}

const NO_WEIGHT_CAP: Record<NonEnLang, string> = {
  es: 'sin límite de kg fijo',
  ja: '重量制限なし（頭上収納可）',
  fr: 'sans limite de poids fixe',
  de: 'kein festes Gewichtslimit',
  pt: 'sem limite fixo de peso',
  ko: '별도 무게 상한 없음',
  it: 'nessun limite fisso di peso',
};

const WEIGHT_NO_CAP_SLUGS = new Set(['delta', 'united', 'american', 'air-canada', 'southwest']);

const WEIGHT_NUM_LABEL: Record<string, string> = {
  ryanair: '10 kg',
  iberia: '10 kg',
  vueling: '10 kg',
  'air-france': '12 kg',
  lufthansa: '8 kg',
  latam: '10–12 kg',
  ana: '10 kg',
  jal: '10 kg',
  'korean-air': '10 kg',
  'ita-airways': '8 kg',
  emirates: '7 kg (15 lb)',
  indigo: '7 kg + 3 kg',
  spirit: '18 kg (40 lb)',
  frontier: '15,8 kg (35 lb)',
  'british-airways': '23 kg (50 lb)',
  'singapore-airlines': '7 kg',
  'air-india': '7 kg',
  easyjet: '15 kg',
  'wizz-air': '10 kg',
  'qatar-airways': '7 kg',
};

/** Returns clean carry-on dimensions without English parenthetical labels for non-English routes. */
export function getLocalizedCarryOnDim(airline: FlightAirlinePseo, lang: Lang): string {
  if (lang === 'en') return airline.carryOnCm;
  return airline.carryOnCm.replace(/\s*\([^)]*\)/g, '').trim();
}

/** Returns localized short weight label for `<meta name="description">` and FAQ #1. */
export function getLocalizedWeightShort(airline: FlightAirlinePseo, lang: Lang): string {
  if (lang === 'en') return airline.weightLimit.split(/[;(]/)[0].trim();
  const l = lang as NonEnLang;
  if (WEIGHT_NO_CAP_SLUGS.has(airline.slug)) return NO_WEIGHT_CAP[l];
  return WEIGHT_NUM_LABEL[airline.slug] ?? airline.weightLimit.split(/[;(]/)[0].trim();
}

const BASIC_INCLUDED_SLUGS = new Set([
  'delta',
  'american',
  'iberia',
  'air-france',
  'lufthansa',
  'ana',
  'jal',
  'korean-air',
  'ita-airways',
  'emirates',
  'indigo',
  'british-airways',
  'singapore-airlines',
  'air-india',
  'qatar-airways',
  'southwest',
]);

function extractPersonalDim(airline: FlightAirlinePseo): string {
  const m = airline.personalItem.match(/\d+\s*×\s*\d+\s*×\s*\d+\s*(?:cm|in)/i);
  return m ? m[0] : '';
}

/** Native FAQ #1–#3 for all 19 airlines across all 8 locales. */
export function buildLocalizedAirlineFaqs(
  airline: FlightAirlinePseo,
  year: string,
  lang: Lang,
): FlightFaqEntry[] {
  if (lang === 'en') {
    return [
      {
        q: `What are ${airline.name}'s exact carry-on dimensions and weight limit in ${year}?`,
        a: `${airline.name} (${airline.code}) allows overhead cabin bags measuring up to ${airline.carryOnCm} (${airline.carryOnIn}). Weight allowance: ${airline.weightLimit}. Under-seat personal item limit: ${airline.personalItem}.`,
      },
      {
        q: `Does ${airline.name} Basic Economy allow an overhead carry-on bag?`,
        a: airline.basicEconomyNote,
      },
      {
        q: `Can I pack power banks and liquids in ${airline.name} carry-on luggage?`,
        a: `${airline.batteryRule} Liquids: ${airline.liquidRule}`,
      },
    ];
  }

  const l = lang as NonEnLang;
  const dim = getLocalizedCarryOnDim(airline, lang);
  const w = getLocalizedWeightShort(airline, lang);
  const pDim = extractPersonalDim(airline);
  const includesBasic = BASIC_INCLUDED_SLUGS.has(airline.slug);
  const isKoreaSeatRule = airline.slug === 'korean-air';

  switch (l) {
    case 'es':
      return [
        {
          q: `¿Cuáles son las medidas y peso del equipaje de mano en ${airline.name} en ${year}?`,
          a: `${airline.name} (${airline.code}) permite equipaje de cabina de hasta ${dim} (${w}).${pDim ? ` Artículo personal bajo el asiento: hasta ${pDim}.` : ' Permite 1 artículo personal bajo el asiento delantero.'}`,
        },
        {
          q: `¿La tarifa básica de ${airline.name} incluye maleta de mano en el compartimento superior?`,
          a: includesBasic
            ? `Sí, la tarifa básica de ${airline.name} incluye equipaje de cabina (${dim}, ${w}) dentro de las medidas permitidas.`
            : `No: la tarifa básica más económica de ${airline.name} solo incluye el bolso personal bajo el asiento${pDim ? ` (${pDim})` : ''}; para llevar trolley superior debes añadir prioridad o tarifa superior.`,
        },
        {
          q: `¿Cómo llevar baterías externas y líquidos en vuelos de ${airline.name}?`,
          a: `Las baterías externas (power bank de hasta 100 Wh) y vapers deben viajar obligatoriamente en cabina y nunca facturados en bodega. Los líquidos siguen el límite de 100 ml por envase dentro de 1 bolsa transparente de 1 litro.`,
        },
      ];

    case 'ja':
      return [
        {
          q: `${year}年現在、${airline.name}（${airline.code}）の機内持ち込み手荷物サイズと重量は？`,
          a: `${airline.name}の頭上収納サイズ上限は ${dim}、重量規定は「${w}」です。${pDim ? `座席下収納の身の回り品サイズは ${pDim} です。` : '加えて座席下に収まる小型身の回り品1個を持ち込めます。'}`,
        },
        {
          q: `${airline.name}の最安・ベーシック運賃には頭上収納の機内持ち込みバッグが含まれますか？`,
          a: includesBasic
            ? `はい、${airline.name}の基本運賃でも規定サイズ（${dim}・${w}）の機内持ち込み手荷物が含まれます。`
            : `いいえ、${airline.name}の最安ベーシック運賃には座席下に入る小型バッグ${pDim ? `（${pDim}）` : ''}のみが含まれ、頭上棚用スーツケースには有料アップグレードが必要です。`,
        },
        {
          q: `${airline.name}でのモバイルバッテリーと液体物の持ち込みルールは？`,
          a: `予備リチウム電池・モバイルバッテリー（100Wh以下）は預け入れ禁止で機内持ち込みのみ可能です。国際線液体物は100ml以下容器を1リットル透明ジップ袋1枚にまとめてください。`,
        },
      ];

    case 'fr':
      return [
        {
          q: `Quelles sont les dimensions et le poids du bagage cabine chez ${airline.name} en ${year} ?`,
          a: `${airline.name} (${airline.code}) accepte en cabine un bagage jusqu’à ${dim} (${w}).${pDim ? ` Accessoire personnel sous le siège : ${pDim}.` : ' Un petit accessoire personnel sous le siège est également prévu selon votre tarif.'}`,
        },
        {
          q: `Le tarif Basic de ${airline.name} inclut-il un bagage cabine en coffre supérieur ?`,
          a: includesBasic
            ? `Oui, même le tarif standard/Basic de ${airline.name} inclut le transport d’un bagage cabine (${dim}, ${w}).`
            : `Non : l’offre d’entrée de gamme chez ${airline.name} n’inclut qu’un petit sac sous le siège${pDim ? ` (${pDim})` : ''} ; le grand bagage en coffre requiert une option payante.`,
        },
        {
          q: `Comment transporter batteries externes et liquides sur ${airline.name} ?`,
          a: `Les batteries externes au lithium (≤100 Wh) et cigarettes électroniques voyagent exclusivement en bagage cabine (interdites en soute). Les liquides restent limités à 100 ml par flacon dans un sac transparent d’un litre.`,
        },
      ];

    case 'de':
      return [
        {
          q: `Welche Maße und Gewichtsgrenzen gelten bei ${airline.name} im Jahr ${year}?`,
          a: `${airline.name} (${airline.code}) erlaubt im Handgepäck maximal ${dim} (${w}).${pDim ? ` Persönlicher Gegenstand unter dem Vordersitz: ${pDim}.` : ' Zusätzlich darf ein kleines persönliches Gepäckstück unter dem Sitz mitfliegen.'}`,
        },
        {
          q: `Enthält der Basic-Tarif von ${airline.name} ein Handgepäckstück im Gepäckfach?`,
          a: includesBasic
            ? `Ja, auch im Basis-Tarif von ${airline.name} ist reguläres Handgepäck (${dim}, ${w}) im Ticketpreis enthalten.`
            : `Nein: Im günstigsten Basistarif von ${airline.name} ist nur eine kleine Tasche unter dem Sitz${pDim ? ` (${pDim})` : ''} inbegriffen; ein Trolley im Gepäckfach kostet Aufpreis.`,
        },
        {
          q: `Welche Regeln gelten für Powerbanks und Flüssigkeiten bei ${airline.name}?`,
          a: `Powerbanks (bis 100 Wh) und E-Zigaretten gehören zwingend ins Handgepäck und sind im Aufgabegepäck verboten. Flüssigkeiten dürfen maximal 100 ml je Flakon im 1-Liter-Beutel betragen.`,
        },
      ];

    case 'pt':
      return [
        {
          q: `Quais são as dimensões e o peso da bagagem de mão na ${airline.name} em ${year}?`,
          a: `A ${airline.name} (${airline.code}) aceita mala de cabine de até ${dim} (${w}).${pDim ? ` Item pessoal sob o assento: até ${pDim}.` : ' Também é permitido levar um item pessoal compacto sob o assento.'}`,
        },
        {
          q: `A tarifa Basic da ${airline.name} inclui mala de mão no compartimento superior?`,
          a: includesBasic
            ? `Sim, os bilhetes padrão e Basic da ${airline.name} incluem bagagem de cabine (${dim}, ${w}) sem taxa adicional dentro do gabarito.`
            : `Não: a tarifa mais básica da ${airline.name} dá direito apenas a uma mochila pequena sob o assento${pDim ? ` (${pDim})` : ''}; malas no bagageiro superior exigem pacote pago.`,
        },
        {
          q: `Quais as regras para power bank e líquidos na ${airline.name}?`,
          a: `Carregadores portáteis (até 100 Wh) e cigarros eletrônicos são proibidos no porão e devem ir exclusivamente na bagagem de mão. Líquidos internacionais seguem limite de 100 ml em embalagem transparente de 1 litro.`,
        },
      ];

    case 'ko':
      return [
        {
          q: `${year}년 ${airline.name}(${airline.code}) 기내 수하물 규격과 무게 제한은 얼마인가요?`,
          a: `${airline.name} 선반용 기내 수하물 최대 크기는 ${dim}, 무게 기준은 ${w}입니다.${pDim ? ` 좌석 밑 개인 휴대품 기준은 ${pDim}입니다.` : ' 좌석 아래에 들어가는 소형 개인 가방 규격도 함께 확인하세요.'}`,
        },
        {
          q: `${airline.name} 최저가·베이직 운임에도 선반용 기내 수하물이 포함되나요?`,
          a: includesBasic
            ? `네, ${airline.name} 기본 운임에서도 규정(${dim}, ${w}) 내 기내 수하물을 무료로 반입할 수 있습니다.`
            : `아니요, ${airline.name} 초저가 기본 운임에는 좌석 밑 소형 가방${pDim ? `(${pDim})` : ''}만 포함되며 선반용 기내 캐리어는 유료 옵션이 필요합니다.`,
        },
        {
          q: `${airline.name} 탑승 시 보조배터리와 액체류 반입 규정은 어떻게 되나요?`,
          a: isKoreaSeatRule
            ? `보조배터리(100Wh 이하)는 위탁 금지이며 2026년 항공안전 규정에 따라 선반이 아닌 몸에 지니거나 좌석 앞 주머니에 단자 절연 후 보관해야 합니다. 액체류는 100ml 이하 1L 지퍼백 기준이 적용됩니다.`
            : `리튬 보조배터리(100Wh 이하)와 전자담배는 반드시 기내 휴대만 가능하며 위탁수하물 반입이 금지됩니다. 국제선 액체류는 100ml 이하 용기를 1L 투명 지퍼백에 담아야 합니다.`,
        },
      ];

    case 'it':
      return [
        {
          q: `Quali sono dimensioni e peso del bagaglio a mano su ${airline.name} nel ${year}?`,
          a: `${airline.name} (${airline.code}) ammette un bagaglio da cappelliera fino a ${dim} (${w}).${pDim ? ` Accessorio sotto il sedile: massimo ${pDim}.` : ' È inoltre consentito un piccolo oggetto personale sotto il sedile.'}`,
        },
        {
          q: `La tariffa base di ${airline.name} include un bagaglio a mano in cappelliera?`,
          a: includesBasic
            ? `Sì, anche le tariffe base standard di ${airline.name} includono il bagaglio a mano in cappelliera (${dim}, ${w}).`
            : `No: la tariffa base economica di ${airline.name} include solo una borsa piccola sotto il sedile${pDim ? ` (${pDim})` : ''}; per il trolley in cappelliera serve un supplemento.`,
        },
        {
          q: `Quali sono le regole su power bank e liquidi con ${airline.name}?`,
          a: `Power bank (fino a 100 Wh) e sigarette elettroniche devono viaggiare solo nel bagaglio a mano (mai in stiva). I liquidi rispettano il limite di 100 ml per flacone in una busta trasparente da 1 litro.`,
        },
      ];
  }
}

interface LocalizedDestCopy {
  customsSummary: Record<NonEnLang, string>;
  transitSummary: Record<NonEnLang, string>;
  esimSummary: Record<NonEnLang, string>;
}

const DEST_LOCALIZED_RULES: Record<string, LocalizedDestCopy> = {
  london: {
    customsSummary: {
      es: 'Heathrow y Gatwick ya admiten líquidos en envases de hasta 2 L; en los demás aeropuertos de Londres, no pases de 100 ml salvo que se indique otra cosa. La mayoría de la carne y todos los lácteos están prohibidos, también desde la UE.',
      ja: 'ヒースローとガトウィックでは2リットルまでの容器の液体を持ち込めます。ロンドンのほかの空港では、案内がない限り100ml以下にしてください。肉のほとんどと乳製品は、EUからでも持ち込み禁止です。',
      fr: 'Heathrow et Gatwick acceptent désormais les liquides en contenants de 2 L maximum ; dans les autres aéroports de Londres, restez à 100 ml sauf indication contraire. La plupart des viandes et tous les produits laitiers sont interdits, même depuis l’UE.',
      de: 'Heathrow und Gatwick erlauben inzwischen Flüssigkeiten in Behältern bis 2 Liter. An den anderen Londoner Flughäfen gelten 100 ml, wenn nichts anderes ausgeschildert ist. Fast alle Fleisch- und alle Milchprodukte sind verboten, auch aus der EU.',
      pt: 'Heathrow e Gatwick já aceitam líquidos em frascos de até 2 L; nos outros aeroportos de Londres, fique nos 100 ml, a menos que haja outra indicação. A maioria das carnes e todos os laticínios são proibidos, mesmo vindos da UE.',
      ko: '히스로와 개트윅에서는 2리터 이하 용기의 액체를 가지고 들어갈 수 있습니다. 런던의 다른 공항에서는 별도 안내가 없으면 100ml 이하로 준비하세요. 대부분의 육류와 모든 유제품은 EU에서 가져와도 반입이 금지됩니다.',
      it: 'Heathrow e Gatwick ora accettano liquidi in contenitori fino a 2 litri; negli altri aeroporti di Londra resta sui 100 ml, salvo indicazioni diverse. Quasi tutte le carni e tutti i latticini sono vietati, anche dall’UE.',
    },
    transitSummary: {
      es: 'El tren Heathrow Express (15 min a Paddington) o Gatwick Express permiten pago contactless o reserva anticipada.',
      ja: 'ヒースロー・エクスプレス（パディントン駅まで約15分）やガトウィック・エクスプレス、非接触クレジットカード乗車が便利です。',
      fr: 'Heathrow Express (15 min vers Paddington) et Gatwick Express fonctionnent par carte sans contact ou billet réservé.',
      de: 'Heathrow Express (15 Min. bis Paddington) und Gatwick Express fahren direkt ins Zentrum.',
      pt: 'Heathrow Express (15 min até Paddington) e Gatwick Express aceitam pagamento por aproximação ou bilhete antecipado.',
      ko: '히스로 익스프레스(패딩턴까지 15분) 및 개트윅 익스프레스를 이용하면 런던 시내로 빠르게 이동할 수 있습니다.',
      it: 'Heathrow Express (15 min fino a Paddington) e Gatwick Express collegano rapidamente il centro con pagamento contactless.',
    },
    esimSummary: {
      es: 'Activa una eSIM Europa/Reino Unido antes de aterrizar para mostrar el ETA británico y usar tarjetas digitales en el transporte.',
      ja: '渡航前に英国対応eSIMを設定しておくと、入国後のUK ETA確認や鉄道乗車アプリの提示がスムーズです。',
      fr: 'Activez une eSIM Royaume-Uni avant le départ pour accéder à votre statut UK ETA et aux titres de métro.',
      de: 'Aktivieren Sie vor Ankunft in LHR/LGW eine UK-eSIM für UK-ETA-Nachweise und digitale Bahntickets.',
      pt: 'Ative uma eSIM Reino Unido antes de pousar para acessar a autorização UK ETA e aplicativos de metrô e trem.',
      ko: '착륙 전 영국 지원 eSIM을 개통하면 UK ETA 확인 및 교통 카드 앱 사용이 바로 가능합니다.',
      it: 'Attiva una eSIM Regno Unito prima dell’atterraggio per avere subito UK ETA e pass digitali per i trasporti.',
    },
  },
  tokyo: {
    customsSummary: {
      es: 'Japón prohíbe estimulantes y antigripales con pseudoefedrina (como Sudafed o inhaladores Vicks); limita medicación recetada a 1 mes y no ingreses fruta ni carne.',
      ja: '日本入国では覚醒剤原料・プソイドエフェドリン含有市販薬（一部海外風邪薬）の持込が禁止され、処方薬は1ヶ月分以内、生鮮果物や肉類は持込不可です。',
      fr: 'Le Japon interdit stimulants et remèdes à la pseudoéphédrine (Sudafed) ; ordonnances limitées à 1 mois et interdiction stricte des fruits et viandes.',
      de: 'Japan verbietet Stimulanzien und Pseudoephedrin-Mittel; Rezepte max. für 1 Monat mitführen, frisches Obst und Fleischwaren sind verboten.',
      pt: 'O Japão proíbe estimulantes e descongestionantes com pseudoefedrina; medicamentos pessoais limitam-se a 1 mês e frutas ou carnes são estritamente barradas.',
      ko: '일본 입국 시 슈도에페드린 성분 감기약과 각성제 반입이 금지되며 처방약은 1개월분 이내, 생과일 및 육가공품 반입이 엄격히 금지됩니다.',
      it: 'Il Giappone vieta stimolanti e farmaci con pseudoefedrina; scorta medica limitata a 1 mese e divieto assoluto per frutta fresca e carni.',
    },
    transitSummary: {
      es: 'Los trenes Narita Express o Skyliner conectan rápido con Tokio; también puedes reservar traslado privado en llegadas nocturnas.',
      ja: '成田からは成田エクスプレス・スカイライナー、羽田深夜便には定額送迎やモノレール・京急線が便利です。',
      fr: 'Le Narita Express et le Skyliner rejoignent rapidement le centre de Tokyo depuis NRT.',
      de: 'Narita Express und Keisei Skyliner verbinden NRT schnell mit dem Zentrum Tokios.',
      pt: 'Os trens Narita Express e Skyliner levam rapidamente ao centro de Tóquio, além de transfers reservados para chegadas noturnas em Haneda.',
      ko: '나리타 익스프레스·스카이라이너 열차 또는 하네다 공항 심야 픽업 차량을 이용하면 시내로 편리하게 이동할 수 있습니다.',
      it: 'Narita Express e Skyliner raggiungono rapidamente il centro di Tokyo dagli scali aeroportuali.',
    },
    esimSummary: {
      es: 'Instala tu eSIM de Japón antes del vuelo para abrir los códigos QR aduaneros de Visit Japan Web al llegar.',
      ja: '出発前に日本向けeSIMを設定しておくと、入国・税関のVisit Japan Web画面をすぐ提示できます。',
      fr: 'Installez une eSIM Japon avant l’embarquement pour afficher les QR codes Visit Japan Web dès l’arrivée.',
      de: 'Installieren Sie Ihre Japan-eSIM vor dem Abflug für den schnellen Zugriff auf Visit Japan Web QR-Codes.',
      pt: 'Configure sua eSIM Japão antes do embarque para apresentar os códigos QR do Visit Japan Web na imigração.',
      ko: '출국 전 일본 eSIM을 활성화하면 입국 심사 시 Visit Japan Web QR코드를 즉시 열 수 있습니다.',
      it: 'Installa la tua eSIM Giappone prima di partire per mostrare i codici QR Visit Japan Web all’arrivo.',
    },
  },
  singapore: {
    customsSummary: {
      es: 'En Changi están estrictamente PROHIBIDOS cigarrillos electrónicos, vapers, bolsas de nicotina (ZYN) y chicles; no hay franquicia libre para tabaco (declara todo en Canal Rojo).',
      ja: 'チャンギ空港では電子たばこ・VAPE・ZYNニコチンパウチ・チューインガムが厳禁です。たばこの免税枠もゼロのため必ず赤色通路で申告が必要です。',
      fr: 'À Changi, vapoteuses, sachets de nicotine (ZYN) et chewing-gums sont illégaux ; zéro franchise tabac sans déclaration au canal rouge.',
      de: 'Am Flughafen Changi sind E-Zigaretten, Vapes, ZYN-Nikotinbeutel und Kaugummi verboten; für Tabak gilt keine Freimenge (Roter Ausgang).',
      pt: 'Em Changi são proibidos vapes, sachês de nicotina (ZYN) e chiclete; não há cota isenta para cigarros — declare tudo no Canal Vermelho.',
      ko: '창이공항에서는 전자담배, ZYN 니코틴 파우치, 껌 반입이 엄격히 불법이며 담배 면세 한도가 0개비이므로 반드시 세관에 신고해야 합니다.',
      it: 'A Changi sono vietati sigarette elettroniche, bustine di nicotina (ZYN) e gomme da masticare; nessuna franchigia sul tabacco (dichiarare al Canale Rosso).',
    },
    transitSummary: {
      es: 'Changi realiza el control de seguridad en cada puerta de embarque: lleva power banks ≤100 Wh a mano y vacía botellas antes de pasar a puerta.',
      ja: 'チャンギ空港は搭乗ゲート前で手荷物検査を実施するため、100Wh以下のバッテリーを出しやすくし飲み物はゲート前に飲み切ってください。',
      fr: 'Le contrôle de sûreté s’effectue directement à chaque porte d’embarquement à Changi : gardez vos batteries ≤100 Wh accessibles.',
      de: 'In Changi findet die Sicherheitskontrolle direkt am Abfluggate statt – Powerbanks ≤100 Wh griffbereit halten und Flaschen leeren.',
      pt: 'Em Changi o raio-X fica direto em cada portão de embarque: mantenha power banks ≤100 Wh à mão e esvazie garrafas antes do portão.',
      ko: '창이공항은 탑승 게이트 앞에서 보안검색을 진행하므로 100Wh 이하 보조배터리를 꺼내기 쉽게 두고 음료수는 미리 비우세요.',
      it: 'A Changi i controlli di sicurezza si svolgono direttamente a ogni gate d’imbarco: tieni power bank ≤100 Wh a portata di mano.',
    },
    esimSummary: {
      es: 'La SG Arrival Card exige envío digital previo: aterriza con tu eSIM activa para pedir transporte y acceder al metro MRT.',
      ja: 'SGアライバルカードの事前登録が必要なため、到着前からeSIMを有効にしておくとMRTや配車アプリがすぐ使えます。',
      fr: 'Avec la SG Arrival Card numérique obligatoire, une eSIM active dès l’arrivée facilite les trajets en MRT et VTC.',
      de: 'Die digitale SG Arrival Card vorab einreichen und mit aktiver eSIM direkt MRT und Taxis buchen.',
      pt: 'O SG Arrival Card exige envio digital antes da chegada; chegue com eSIM ativa para usar o metrô MRT e apps de transporte.',
      ko: '싱가포르 전자입국카드(SG Arrival Card) 사전 제출이 필수이며 eSIM이 있으면 도착 즉시 MRT와 그랩을 이용할 수 있습니다.',
      it: 'La SG Arrival Card va inviata online prima del volo; una eSIM attiva agevola subito metro MRT e taxi.',
    },
  },
  'new-york': {
    customsSummary: {
      es: 'En vuelos en EE. UU. la TSA exige REAL ID o pasaporte (sin ID válida aplica tarifa opcional de 45 USD TSA ConfirmID en 2026); declara alimentos y efectivo sobre 10.000 USD.',
      ja: '米国出発・乗り継ぎではTSAによりREAL IDまたはパスポート提示が必須（不携帯時は2026年導入の45ドル ConfirmID審査対象）、1万ドル超の現金・食品はCBP申告が必要です。',
      fr: 'Aux contrôles TSA à New York, REAL ID ou passeport exigé (taxe optionnelle ConfirmID de 45 $ sans pièce valide) ; déclarez denrées et espèces >10 000 $.',
      de: 'Am US-Checkpoint gilt REAL ID oder Reisepass (sonst optional 45 $ ConfirmID-Prüfgebühr 2026); Lebensmittel und Bargeld ab 10.000 $ beim Zoll CBP anmelden.',
      pt: 'Nos EUA a TSA exige REAL ID ou passaporte (sem documento válido há taxa ConfirmID de US$ 45 em 2026); declare alimentos e valores acima de US$ 10.000 à CBP.',
      ko: '미국 TSA 보안검색은 REAL ID 또는 여권 제시가 필수이며(미소지 시 2026년 45달러 ConfirmID 심사 적용) 1만 달러 초과 현금과 음식물은 세관에 신고해야 합니다.',
      it: 'Negli aeroporti USA è richiesto REAL ID o passaporto (tariffa ConfirmID da 45 $ se sprovvisti nel 2026); dichiara alimenti e contanti oltre 10.000 $ alla CBP.',
    },
    transitSummary: {
      es: 'AirTrain JFK con conexión LIRR/Metro o tren NJ Transit desde Newark evitan atascos de túneles hacia Manhattan.',
      ja: 'JFKからはAirTrain＋LIRR鉄道、ニューアークからはNJトランジット鉄道がマンハッタン直通で渋滞を回避できます。',
      fr: 'L’AirTrain JFK relié au train LIRR ou le NJ Transit depuis Newark évitent les embouteillages vers Manhattan.',
      de: 'AirTrain JFK plus LIRR bzw. NJ Transit ab Newark bringen Reisende staufrei nach Manhattan.',
      pt: 'AirTrain JFK com LIRR ou trem NJ Transit desde Newark evitam o trânsito pesado nos túneis rumo a Manhattan.',
      ko: 'JFK 공항 에어트레인+LIRR 철도 또는 뉴어크 NJ 트랜짓 열차를 타면 터널 정체 없이 맨해튼에 도착합니다.',
      it: 'AirTrain JFK più treno LIRR o NJ Transit da Newark evitano il traffico stradale verso Manhattan.',
    },
    esimSummary: {
      es: 'Una eSIM Norteamérica permite conectividad inmediata en aduanas de JFK o EWR para pedir transporte y abrir reservas.',
      ja: '北米eSIMを使えばJFK・EWR入国審査直後から配車アプリやホテル予約確認がスムーズです。',
      fr: 'Une eSIM Amérique du Nord offre du réseau dès la sortie des douanes à JFK et EWR.',
      de: 'Eine Nordamerika-eSIM liefert direkt in der Ankunftshalle an JFK/EWR stabiles Internet für Fahrten.',
      pt: 'Uma eSIM América do Norte garante sinal imediato no desembarque de JFK e EWR para Uber e mapas.',
      ko: '북미 eSIM이 있으면 JFK·EWR 입국장 통과 직후부터 바로 차량 호출과 지도 검색을 할 수 있습니다.',
      it: 'Una eSIM Nord America garantisce connessione subito allo sbarco a JFK e EWR per taxi e mappe.',
    },
  },
  dubai: {
    customsSummary: {
      es: 'Emiratos Árabes Unidos prohíbe semillas de amapola, CBD y analgésicos controlados sin receta oficial e informe médico; los power banks van solo en cabina en escalas en DXB.',
      ja: 'UAE（ドバイ）はケシの実・CBD製品および医師証明のない一部鎮痛薬（トラマドール・コデイン等）の持ち込みを禁止しており、モバイルバッテリーも機内持込専用です。',
      fr: 'Les Émirats interdisent graines de pavot, CBD et antalgiques contrôlés sans ordonnance visée ; batteries externes en cabine uniquement à DXB.',
      de: 'Die VAE verbieten Mohnsamen, CBD sowie verschreibungspflichtige Schmerzmittel ohne ärztliches Attest; Powerbanks auch im DXB-Transit nur im Handgepäck.',
      pt: 'Os Emirados Árabes proíbem sementes de papoula, CBD e analgésicos controlados sem receita e laudo; power banks vão somente na cabine em conexões em DXB.',
      ko: '아랍에미리트(두바이)는 CBD 제품·양귀비 씨앗 및 처방전·소견서 없는 마약성 진통제 반입을 엄격히 금지하며 보조배터리는 환승 시에도 기내 전용입니다.',
      it: 'Gli EAU vietano semi di papavero, prodotti CBD e antidolorifici controllati senza prescrizione medica; power bank solo in cabina anche in transito a DXB.',
    },
    transitSummary: {
      es: 'La Línea Roja del metro de Dubái conecta las Terminales 1 y 3 de DXB con el centro, además de taxis oficiales y traslados reservados.',
      ja: 'ドバイメトロ・レッドラインがDXB第1・第3ターミナルに直結しており、市内中心部へ快適に移動できます。',
      fr: 'La ligne rouge du métro de Dubaï dessert les terminaux 1 et 3 de DXB directement vers le centre.',
      de: 'Die rote Linie der Dubai Metro verbindet Terminal 1 und 3 direkt mit der Innenstadt.',
      pt: 'A Linha Vermelha do metrô de Dubai atende os terminais 1 e 3 de DXB, além de táxis e transfers com tarifa fixa.',
      ko: '두바이 메트로 레드라인이 DXB 1·3터미널과 직결되어 도심 주요 지역으로 빠르게 이동할 수 있습니다.',
      it: 'La Linea Rossa della metropolitana di Dubai serve i Terminal 1 e 3 di DXB collegandoli al centro.',
    },
    esimSummary: {
      es: 'Activa una eSIM para EAU antes de aterrizar en DXB, ya que el wifi gratuito del aeropuerto tiene límites de acceso.',
      ja: '空港Wi-Fiは一部通話アプリ等の制限があるため、DXB到着前にUAE向けeSIMを有効にしておくのが便利です。',
      fr: 'Activez une eSIM Émirats avant d’atterrir à DXB pour éviter les limitations du Wi-Fi gratuit de l’aéroport.',
      de: 'Aktivieren Sie Ihre VAE-eSIM bereits vor der Landung in DXB für unterbrechungsfreies mobiles Internet.',
      pt: 'Ative uma eSIM Emirados Árabes antes do pouso em DXB para não depender de limites do Wi-Fi do terminal.',
      ko: '공항 무료 와이파이는 일부 서비스 제한이 있으므로 착륙 전 UAE eSIM을 미리 준비하세요.',
      it: 'Attiva una eSIM Emirati Arabi prima dell’arrivo a DXB per avere subito dati mobili illimitati.',
    },
  },
  paris: {
    customsSummary: {
      es: 'París CDG y Orly aplican la norma europea de envases líquidos ≤100 ml en bolsa transparente de 1 L; las compras duty-free en tránsito requieren bolsa STEB sellada con ticket.',
      ja: 'パリ（CDG・オルリー）ではEU共通の液体100ml・1L透明袋ルールが厳格に適用され、免税酒類等は未開封STEB袋とレシートが必要です。',
      fr: 'Paris CDG et Orly appliquent la règle européenne de 100 ml en pochette d’un litre ; les bouteilles duty-free en correspondance exigent un sac STEB scellé.',
      de: 'Paris CDG und Orly kontrollieren die 100-ml-Regel im 1-Liter-Beutel; Duty-free-Flaschen beim Umstieg benötigen eine versiegelte STEB-Tüte mit Kassenbon.',
      pt: 'Paris CDG e Orly aplicam o teto europeu de 100 ml em saco de 1 litro; garrafas de duty-free em conexão exigem sacola lacrada STEB com recibo.',
      ko: '파리 CDG·오를리 공항은 EU 100ml 액체·1L 지퍼백 기준이 적용되며 면세점 주류 등은 봉인된 STEB 봉투와 영수증을 유지해야 합니다.',
      it: 'Parigi CDG e Orly applicano il limite europeo da 100 ml in busta da 1 L; gli acquisti duty-free in transito richiedono busta STEB sigillata.',
    },
    transitSummary: {
      es: 'El tren RER B llega al centro de París en unos 35 minutos desde CDG.',
      ja: 'CDGからはRER B線でパリ市内中心部まで約35分で移動できます。',
      fr: 'Le train RER B relie l’aéroport Charles-de-Gaulle au centre de Paris en environ 35 minutes.',
      de: 'Die Schnellbahn RER B verbindet Paris CDG in rund 35 Minuten mit der Pariser Innenstadt.',
      pt: 'O trem RER B liga CDG ao centro de Paris em cerca de 35 minutos.',
      ko: '샤를드골(CDG) 공항에서 RER B 열차를 타면 파리 시내까지 약 35분 만에 도착합니다.',
      it: 'Il treno RER B collega l’aeroporto CDG al centro di Parigi in circa 35 minuti.',
    },
    esimSummary: {
      es: 'Una eSIM Unión Europea funciona al instante en el metro de París y redes ferroviarias.',
      ja: '欧州対応eSIMを入れておけばパリ到着直後からメトロ乗換検索やチケット利用が快適です。',
      fr: 'Une eSIM Europe reste active instantanément dans le métro parisien et vos déplacements en train.',
      de: 'Eine EU-eSIM funktioniert direkt nach Ankunft in der Pariser Metro und beim Nahverkehr.',
      pt: 'Uma eSIM União Europeia funciona de imediato para mapas, metrô de Paris e aplicativos de trem.',
      ko: '유럽 eSIM을 준비하면 파리 도착 직후부터 지하철 노선 앱과 승차권 조회를 바로 이용할 수 있습니다.',
      it: 'Una eSIM Europa funziona subito sulla rete metropolitana di Parigi e per i biglietti digitali.',
    },
  },
  bangkok: {
    customsSummary: {
      es: 'Tailandia prohíbe terminantemente vapers y cigarrillos electrónicos en todo el país bajo fuertes multas; mantén la capacidad Wh (≤100 Wh) legible en tus power banks.',
      ja: 'タイは国全体で電子たばこ・VAPEの持ち込みと所持を違法としており高額罰金の対象です。モバイルバッテリーはWh表示（100Wh以下）が見える状態にしてください。',
      fr: 'La Thaïlande interdit strictement l’importation de cigarettes électroniques et vapes sous peine d’amendes ; gardez la capacité Wh (≤100 Wh) visible sur vos batteries.',
      de: 'Thailand verbietet landesweit E-Zigaretten und Vapes bei hohen Strafen; bei Powerbanks muss die Wh-Angabe (≤100 Wh) klar lesbar sein.',
      pt: 'A Tailândia proíbe cigarros eletrônicos (vapes) em todo o país com risco de multa e apreensão; mantenha a indicação Wh (≤100 Wh) visível em power banks.',
      ko: '태국은 전국적으로 전자담배·액상형 베이프 반입 및 소지가 엄격히 불법이며, 보조배터리는 100Wh 이하 용량 표기가 선명히 보여야 합니다.',
      it: 'La Thailandia vieta in tutto il paese sigarette elettroniche e vape con sanzioni severe; conserva l’indicazione Wh leggibile sui power bank (≤100 Wh).',
    },
    transitSummary: {
      es: 'El Airport Rail Link conecta Suvarnabhumi (BKK) con la red BTS, y hay traslados fijos para llegadas nocturnas a Don Mueang.',
      ja: 'スワンナプーム空港からはエアポート・レール・リンクが市内BTSへ直結しており便利です。',
      fr: 'L’Airport Rail Link relie Suvarnabhumi (BKK) au réseau aérien BTS du centre de Bangkok.',
      de: 'Der Airport Rail Link verbindet Suvarnabhumi (BKK) direkt mit dem BTS-Skytrain.',
      pt: 'O trem Airport Rail Link liga Suvarnabhumi (BKK) ao BTS no centro, além de transfers fixos para pousos noturnos em Don Mueang.',
      ko: '수완나품 공항(BKK)에서는 공항철도(ARL)로 시내 BTS역까지 빠르게 연결됩니다.',
      it: 'L’Airport Rail Link collega rapidamente Suvarnabhumi (BKK) alla rete BTS cittadina.',
    },
    esimSummary: {
      es: 'Llevar una eSIM de Tailandia evita las largas colas en mostradores SIM de Suvarnabhumi.',
      ja: 'タイ対応eSIMを事前準備すると到着ロビーのSIM販売窓口での待ち時間を省けます。',
      fr: 'Une eSIM Thaïlande évite les files d’attente aux comptoirs de cartes SIM à Suvarnabhumi.',
      de: 'Mit einer vorab installierten Thailand-eSIM sparen Sie lange Wartezeiten am SIM-Schalter.',
      pt: 'Uma eSIM Tailândia evita longas filas nos guichês de chips telefônicos ao desembarcar em BKK.',
      ko: '태국 eSIM을 미리 설치하면 공항 내 유심 부스 긴 대기 줄을 건너뛸 수 있습니다.',
      it: 'Una eSIM Thailandia evita le lunghe code agli sportelli telefonici all’arrivo a Bangkok.',
    },
  },
  madrid: {
    customsSummary: {
      es: 'Madrid Barajas (T1/T4) aplica el límite europeo de líquidos ≤100 ml, controla rigurosamente los medidores de Ryanair/Vueling y prohíbe alimentos cárnicos o lácteos de fuera de la UE.',
      ja: 'マドリード・バラハス空港はEUの100ml制限およびLCCの座席下サイズ規定に厳格で、EU圏外からの肉・乳製品の持ち込みは禁止されています。',
      fr: 'Madrid Barajas contrôle strictement les liquides ≤100 ml, les gabarits Ryanair/Vueling et interdit viandes et produits laitiers hors UE.',
      de: 'Madrid Barajas prüft streng das 100-ml-Flüssigkeitslimit, Handgepäckmaße von Billigfliegern sowie das EU-Einfuhrverbot für Fleisch und Milch.',
      pt: 'Madri Barajas aplica o teto europeu de 100 ml, fiscaliza rigorosamente os gabaritos da Ryanair/Vueling e proíbe carnes e laticínios de fora da UE.',
      ko: '마드리드 공항(MAD)은 EU 100ml 액체 규정 및 저가항공 수하물 규격 단속이 엄격하며 비EU발 육류·유제품 반입을 금지합니다.',
      it: 'Madrid Barajas applica il limite UE da 100 ml, controlla rigorosamente i misuratori low-cost e vieta carni e latticini extra-UE.',
    },
    transitSummary: {
      es: 'El tren Cercanías C1 y la Línea 8 de Metro conectan rápidamente el aeropuerto con Atocha y el centro de Madrid.',
      ja: '近郊鉄道Cercanías C1や地下鉄8号線で空港からアトーチャ駅や市内中心部へ素早く移動できます。',
      fr: 'Le train Cercanías C1 et le métro ligne 8 relient rapidement l’aéroport à Atocha et au centre.',
      de: 'S-Bahn Cercanías C1 und Metro-Linie 8 verbinden Madrid-Barajas schnell mit dem Zentrum.',
      pt: 'O trem Cercanías C1 e a Linha 8 do metrô ligam o aeroporto rapidamente a Atocha e ao centro de Madri.',
      ko: '세르카니아스 C1 철도와 지하철 8호선을 이용하면 아토차역 및 마드리드 시내까지 빠르게 이동합니다.',
      it: 'Il treno Cercanías C1 e la Metro Linea 8 collegano velocemente Barajas al centro e ad Atocha.',
    },
    esimSummary: {
      es: 'Una eSIM España/Europa funciona desde el aterrizaje en rutas urbanas y trenes AVE.',
      ja: 'スペイン・欧州eSIMがあればマドリード到着直後から市内交通や高速鉄道AVE検索に使えます。',
      fr: 'Une eSIM Espagne/Europe couvre immédiatement Madrid et le réseau ferroviaire AVE.',
      de: 'Eine Spanien-/EU-eSIM deckt sofort den Nahverkehr in Madrid und das gesamte Bahnnetz ab.',
      pt: 'Uma eSIM Espanha/Europa funciona desde o pouso para trens AVE e metrô em Madri.',
      ko: '스페인·유럽 eSIM을 사용하면 도착 즉시 마드리드 지하철 및 고속열차 이동이 편리합니다.',
      it: 'Una eSIM Spagna/Europa funziona da subito per trasporti urbani e treni alta velocità AVE.',
    },
  },
  rome: {
    customsSummary: {
      es: 'Fiumicino T1/T3 dispone de carriles CT 3D donde líquidos y portátiles permanecen dentro en ciertos filtros, mientras Ciampino revisa estrictamente bolsas ≤40×30×20 cm y bolsas de 100 ml.',
      ja: 'ローマ・フィウミチーノ空港T1/T3の一部CT検査レーンでは電子機器等を出さずに通過できますが、チャンピーノ空港等では40×30×20cmサイズ計測と100ml袋規定が厳格です。',
      fr: 'Rome Fiumicino (T1/T3) dispose de files CT 3D sur certains contrôles, tandis que Ciampino applique strictement gabarits et pochettes de 100 ml.',
      de: 'Rom Fiumicino besitzt teils moderne CT-Scanner, während in Ciampino streng auf das 100-ml-Limit und 40×30×20-cm-Handgepäckmaße geachtet wird.',
      pt: 'Fiumicino (FCO) conta com raias CT 3D em partes do T1/T3, enquanto Ciampino (CIA) fiscaliza rigorosamente medidas de 40×30×20 cm e líquidos em 100 ml.',
      ko: '로마 피우미치노(FCO) 공항 일부 3D CT 라인은 전자기기 수납 통과가 가능하지만 참피노(CIA) 등에서는 규격 측정 및 100ml 액체 기준이 엄격합니다.',
      it: 'A Roma Fiumicino T1/T3 le corsie CT 3D consentono di lasciare liquidi ed elettronica in borsa su varchi abilitati; a Ciampino restano attivi controlli da 100 ml e misuratori 40×30×20 cm.',
    },
    transitSummary: {
      es: 'El tren Leonardo Express une Fiumicino con Roma Termini en 32 minutos sin paradas.',
      ja: 'レオナルド・エクスプレスならフィウミチーノ空港からローマ・テルミニ駅まで直通約32分です。',
      fr: 'Le train direct Leonardo Express rejoint la gare de Roma Termini depuis Fiumicino en 32 minutes.',
      de: 'Der Leonardo Express fährt ab Fiumicino in 32 Minuten ohne Zwischenhalt nach Roma Termini.',
      pt: 'O trem Leonardo Express liga Fiumicino à estação Roma Termini em 32 minutos sem paradas.',
      ko: '레오나르도 익스프레스 직통 열차를 이용하면 피우미치노 공항에서 로마 테르미니역까지 32분 만에 도착합니다.',
      it: 'Il treno diretto Leonardo Express collega Fiumicino a Roma Termini in soli 32 minuti.',
    },
    esimSummary: {
      es: 'Una eSIM Italia permite consultar billetes regionales y mapas inmediatamente al llegar a Roma.',
      ja: 'イタリア向けeSIMならローマ到着後から鉄道・観光チケット予約をすぐに行えます。',
      fr: 'Une eSIM Italie fonctionne immédiatement dans les transports romains et sur les lignes Trenitalia.',
      de: 'Eine Italien-eSIM sorgt direkt bei Ankunft für Zugriff auf Trenitalia-Tickets und Stadtpläne.',
      pt: 'Uma eSIM Itália garante acesso imediato a bilhetes Trenitalia e aplicativos de mapa em Roma.',
      ko: '이탈리아 eSIM을 사용하면 로마 도착 직후 열차 티켓 조회와 내비게이션 이용이 가능합니다.',
      it: 'Una eSIM Italia consente subito l’accesso a biglietti Trenitalia, metro e mappe turistiche.',
    },
  },
  seoul: {
    customsSummary: {
      es: 'Corea del Sur exige llevar los power banks (≤100 Wh) bajo el asiento o contigo—NO en compartimentos superiores—con puertos protegidos; prohíbe carne y fruta fresca en Incheon.',
      ja: '韓国の2026年航空保安基準によりモバイルバッテリーは頭上棚に入れず手元／座席ポケットに端子絶縁して保管必須です。また仁川での肉類・生鮮果物持込は厳禁です。',
      fr: 'La réglementation coréenne 2026 impose de garder les batteries externes sur soi ou sous le siège (jamais dans les coffres supérieurs) et interdit viandes et fruits à Incheon.',
      de: 'Südkoreanische Luftfahrtregeln 2026 verlangen die Aufbewahrung von Powerbanks am Sitz oder Körper (nicht im Gepäckfach) mit geschützten Polen; Fleisch und Frischobst sind in Incheon verboten.',
      pt: 'Regras coreanas de 2026 determinam transportar power banks junto ao assento/bolso—nunca no bagageiro superior—com terminais protegidos; carnes e frutas são barradas em Incheon.',
      ko: '2026년 국토교통부 보안 규정에 따라 보조배터리(100Wh 이하)는 기내 선반이 아닌 몸에 소지하거나 좌석 앞 주머니에 단자 절연 후 보관해야 하며, 육포·생과일 등 축산·농산물 반입이 엄격히 금지됩니다.',
      it: 'Le norme sudcoreane 2026 impongono di tenere i power bank su di sé o sotto il sedile (mai in cappelliera) con poli isolati; carni e frutta fresca sono vietate a Incheon.',
    },
    transitSummary: {
      es: 'El tren expreso AREX conecta el aeropuerto de Incheon directamente con la Estación de Seúl.',
      ja: '仁川国際空港からは空港鉄道AREX直通列車でソウル駅までノンストップで移動できます。',
      fr: 'Le train express AREX relie directement l’aéroport d’Incheon à la gare centrale de Séoul.',
      de: 'Der AREX Express Train fährt direkt vom Flughafen Incheon zur Seoul Station.',
      pt: 'O trem expresso AREX liga o Aeroporto de Incheon diretamente à Estação de Seul.',
      ko: '인천공항철도(AREX) 직통열차 또는 리무진 버스를 이용하면 서울역 및 도심까지 편리하게 이동할 수 있습니다.',
      it: 'Il treno espresso AREX collega direttamente l’aeroporto di Incheon alla stazione di Seoul.',
    },
    esimSummary: {
      es: 'Activa tu eSIM de Corea del Sur antes de salir para usar Naver Map, Kakao T y tarjetas de tránsito nada más aterrizar en ICN.',
      ja: '出国前に韓国eSIMを設定しておけば、仁川到着直後からNaver MapやKakao Tが利用できます。',
      fr: 'Activez votre eSIM Corée du Sud avant le départ pour utiliser Naver Map et Kakao T dès Incheon.',
      de: 'Aktivieren Sie Ihre Südkorea-eSIM vor dem Flug für Naver Map und Kakao T ab Ankunft in ICN.',
      pt: 'Ative sua eSIM Coreia do Sul antes do voo para abrir Naver Map e Kakao T ao desembarcar em Incheon.',
      ko: '출국 전 한국 eSIM이나 로밍을 준비하면 인천 도착 직후 네이버 지도와 카카오T 사용이 가능합니다.',
      it: 'Attiva una eSIM Corea del Sud prima di partire per usare subito Naver Map e trasporti a Incheon.',
    },
  },
  berlin: {
    customsSummary: {
      es: 'En Berlín Brandeburgo (BER) la policía federal aplica la bolsa transparente de 1 L (≤100 ml), suele pesar maletas de cabina (8 kg en Lufthansa/Eurowings) y fija franquicia de 430 € fuera de la UE.',
      ja: 'ベルリン空港（BER）では100ml液体袋規定に加えルフトハンザ等の8kg重量計測が厳しく、EU圏外からの免税枠は430ユーロまでです。',
      fr: 'À Berlin (BER), la police fédérale applique le sac transparent 100 ml, pèse souvent les bagages cabine (8 kg) et fixe la franchise hors UE à 430 €.',
      de: 'Am Flughafen BER kontrolliert die Bundespolizei streng den 1-Liter-Beutel (100 ml) und Airlines wie Lufthansa/Eurowings wiegen teils auf 8 kg; Reisefreimenge aus Nicht-EU liegt bei 430 €.',
      pt: 'Em Berlim (BER) aplica-se o padrão europeu de 100 ml em 1 L, pesagem rígida de bagagem de 8 kg na Lufthansa/Eurowings e cota de € 430 fora da UE.',
      ko: '베를린 브란덴부르크 공항(BER)은 1L 투명팩(100ml) 및 루프트한자 8kg 무게 검사를 엄격히 적용하며 비EU 입국 면세 한도는 430유로입니다.',
      it: 'A Berlino (BER) si applicano rigorosamente busta trasparente da 100 ml, controlli peso 8 kg e franchigia extra-UE di 430 €.',
    },
    transitSummary: {
      es: 'El tren expreso FEX y los regionales RE8 llegan directos a Berlin Hauptbahnhof.',
      ja: '空港特急FEXや快速RE8でベルリン中央駅へ直通アクセスできます。',
      fr: 'Le train express FEX et le RE8 desservent directement la gare centrale Berlin Hauptbahnhof.',
      de: 'Der Airport Express FEX und die Regionalbahn RE8 fahren direkt zum Berliner Hauptbahnhof.',
      pt: 'Os trens FEX Airport Express e RE8 levam diretamente à estação central de Berlim.',
      ko: 'FEX 공항 급행열차 및 RE8 열차를 이용하면 베를린 중앙역까지 바로 이동할 수 있습니다.',
      it: 'I treni FEX Airport Express e RE8 collegano direttamente BER alla stazione centrale Hauptbahnhof.',
    },
    esimSummary: {
      es: 'Una eSIM UE permite comprar billetes BVG y DB Navigator desde la terminal BER.',
      ja: 'ドイツ・EU対応eSIMを使えば到着後すぐにBVGやドイツ鉄道のモバイル乗車券を購入できます。',
      fr: 'Une eSIM Allemagne/UE donne un accès instantané aux titres numériques BVG et DB.',
      de: 'Eine EU-eSIM bietet direkt ab Landung vollen Zugriff auf BVG- und DB-Navigator-Tickets.',
      pt: 'Uma eSIM Alemanha/UE garante compra instantânea de bilhetes digitais BVG e DB ao pousar.',
      ko: '독일·유럽 eSIM으로 도착 직후 BVG 대중교통 및 DB 기차표를 바로 구매할 수 있습니다.',
      it: 'Una eSIM Germania/UE consente di acquistare biglietti BVG e DB Navigator appena atterrati.',
    },
  },
  'sao-paulo': {
    customsSummary: {
      es: 'Brasil (ANAC/Receita Federal) establece maleta de mano de hasta 10 kg (55×35×25 cm), límite de 100 ml en vuelos internacionales y declaración de bienes que superen 1.000 USD en Guarulhos.',
      ja: 'ブラジル（ANAC）は機内持ち込み10kg（55×35×25cm）上限を定め、国際線では100ml制限、グアルーリョス入国時の免税枠は1,000ドルです。',
      fr: 'Au Brésil, l’ANAC fixe le bagage cabine à 10 kg (55×35×25 cm), limite les liquides à 100 ml à l’international et impose une déclaration douanière au-delà de 1 000 USD.',
      de: 'Brasilien (ANAC) erlaubt 10 kg Handgepäck (55×35×25 cm), begrenzt Flüssigkeiten auf Auslandsflügen auf 100 ml und verlangt bei Einfuhr über 1.000 USD eine Zollanmeldung.',
      pt: 'A ANAC define mala de mão de até 10 kg (55×35×25 cm) e 100 ml em voos internacionais; na chegada internacional por Guarulhos, bens do exterior acima de US$ 1.000 devem ser declarados à Receita Federal.',
      ko: '브라질 ANAC는 기내 수하물 최대 10kg(55×35×25cm)을 규정하며 국제선 100ml 액체 제한 및 미화 1,000달러 초과 물품 세관 신고가 적용됩니다.',
      it: 'In Brasile l’ANAC fissa il bagaglio a mano a 10 kg (55×35×25 cm), liquidi internazionali entro 100 ml e franchigia doganale di 1.000 USD a Guarulhos.',
    },
    transitSummary: {
      es: 'Guarulhos (GRU) está a unos 25 km del centro; la Línea 13-Jade de tren o traslados de tarifa fija evitan recargos al salir de la T3.',
      ja: 'グアルーリョス空港（GRU）は中心部から約25kmにあり、CPTM鉄道13号線や事前予約の定額送迎が安心です。',
      fr: 'Guarulhos (GRU) se situe à ~25 km du centre ; la ligne de train 13-Jade ou un transfert réservé à tarif fixe évite les majorations.',
      de: 'Guarulhos (GRU) liegt ca. 25 km vom Zentrum entfernt – Zuglinie 13 oder Festpreistransfers ersparen hohe Zuschläge.',
      pt: 'Guarulhos (GRU) fica a cerca de 25 km do centro; use o Expresso Aeroporto (Linha 13-Jade) ou transfer/táxi com tarifa fixa no desembarque.',
      ko: '과룰류스 공항(GRU)은 시내에서 약 25km 떨어져 있어 공항철도 13호선 또는 정액 픽업 차량 이용이 안전합니다.',
      it: 'Guarulhos (GRU) dista ~25 km dal centro; la linea ferroviaria 13-Jade o transfer a tariffa fissa evitano rincari.',
    },
    esimSummary: {
      es: 'Una eSIM Brasil/LATAM se conecta nada más aterrizar en GRU/CGH para pedir movilidad y avisar al hotel.',
      ja: 'ブラジル・中南米eSIMがあればGRU/CGH到着直後にUber等の配車や連絡が可能です。',
      fr: 'Une eSIM Brésil/LATAM permet de commander un chauffeur VTC dès votre sortie en salle d’arrivée à GRU.',
      de: 'Mit einer Brasilien-eSIM rufen Sie direkt nach der Landung in GRU/CGH bequem Fahrdienste.',
      pt: 'Uma eSIM Brasil/LATAM conecta imediatamente em GRU/CGH para aplicativos de carro, mapas e check-in.',
      ko: '브라질 eSIM을 개통해 두면 공항 도착 즉시 차량 호출 앱과 호텔 위치 확인이 가능합니다.',
      it: 'Una eSIM Brasile/LATAM si attiva appena atterrati a GRU/CGH per app taxi e indicazioni hotel.',
    },
  },
  'los-angeles': {
    customsSummary: {
      es: 'En LAX la TSA exige REAL ID o pasaporte (sin ID válida aplica verificación opcional ConfirmID de 45 USD en 2026) y regla 3-1-1; la CBP restringe cítricos frescos y carnes.',
      ja: 'ロサンゼルス（LAX）ではTSAによるREAL ID／パスポート確認（不携帯時45ドル ConfirmID制度）と100mlルール、さらにCBPによる果物・肉類の検疫が厳格です。',
      fr: 'À LAX, la TSA exige REAL ID ou passeport (taxe ConfirmID 45 $ sans pièce valide) ainsi que la règle 3-1-1 ; la CBP bloque agrumes frais et viandes.',
      de: 'In Los Angeles (LAX) gelten REAL ID/Reisepass (sonst optional 45 $ ConfirmID-Gebühr) und 3-1-1-Limit; die US-Zollbehörde beschlagnahmt Zitrusfrüchte und Fleisch.',
      pt: 'Em LAX a TSA exige REAL ID ou passaporte (sem ID válido aplica-se taxa opcional ConfirmID de US$ 45 em 2026) e regra 3-1-1; a CBP barra frutas cítricas e carnes.',
      ko: '로스앤젤레스(LAX) 공항은 REAL ID·여권 확인(미소지 시 45달러 ConfirmID 심사) 및 3-1-1 규정을 시행하며 미국 세관은 감귤류·육류 반입을 제한합니다.',
      it: 'A Los Angeles (LAX) sono obbligatori REAL ID o passaporto (eventuale tariffa ConfirmID 45 $ nel 2026) più regola 3-1-1; la CBP vieta agrumi e carni.',
    },
    transitSummary: {
      es: 'Los autobuses FlyAway conectan con Union Station y Van Nuys, y los puntos LAX-it o traslados reservados ordenan la recogida en terminal.',
      ja: 'ユニオン駅方面へのFlyAwayバスやLAX-it乗車エリア、事前手配送迎車が便利です。',
      fr: 'Les navettes FlyAway desservent Union Station et Van Nuys tandis que la zone LAX-it centralise les VTC.',
      de: 'FlyAway-Busse fahren direkt zur Union Station; Fahrdienste starten an der Zone LAX-it.',
      pt: 'Os ônibus FlyAway ligam à Union Station e Van Nuys, além da área LAX-it e transfers agendados.',
      ko: '플라이어웨이(FlyAway) 셔틀버스가 유니온역까지 운행하며 차량 호출은 LAX-it 구역에서 탑승합니다.',
      it: 'Gli autobus FlyAway raggiungono Union Station e Van Nuys; per i taxi è attiva la zona dedicata LAX-it.',
    },
    esimSummary: {
      es: 'Una eSIM EE. UU. funciona dentro de la Terminal Internacional Tom Bradley para abrir la app Mobile Passport Control (MPC).',
      ja: '米国eSIMがあればトム・ブラッドレー国際線ターミナル内ですぐにMPC入国アプリ等を使えます。',
      fr: 'Une eSIM USA fonctionne dès le terminal Tom Bradley pour accéder à l’application douanière MPC.',
      de: 'Eine USA-eSIM bietet sofort im Tom Bradley International Terminal Empfang für die MPC-App.',
      pt: 'Uma eSIM EUA garante sinal já dentro do Terminal Tom Bradley para abrir o app aduaneiro MPC.',
      ko: '미국 eSIM이 있으면 톰 브래들리 국제선 터미널 도착 직후 MPC 세관 앱을 이용할 수 있습니다.',
      it: 'Una eSIM USA offre connessione già nel Terminal Tom Bradley per l’app doganale MPC.',
    },
  },
  mumbai: {
    customsSummary: {
      es: 'La normativa india BCAS prohíbe power banks y vapers en bodega y veta la importación de cigarrillos electrónicos y coco seco; lleva visible la etiqueta de 7 kg en cabina en BOM.',
      ja: 'インド（BCAS）規則によりモバイルバッテリーと電子たばこの預け入れ、および乾燥ココナッツ・VAPEの持ち込みは全面禁止です。手荷物の7kgタグ表示も厳格です。',
      fr: 'Les règles indiennes BCAS bannissent batteries externes en soute, noix de coco sèche et interdisent l’importation de vapoteuses ; respectez les 7 kg en cabine à BOM.',
      de: 'Indiens BCAS verbietet Powerbanks im Aufgabegepäck, getrocknete Kokosnüsse sowie jegliche E-Zigaretten; auf 7-kg-Handgepäck-Anhänger achten.',
      pt: 'A agência indiana BCAS proíbe power banks na mala despachada, coco seco e a importação de cigarros eletrônicos; respeite a etiqueta de 7 kg na cabine em BOM.',
      ko: '인도(BCAS) 항공 규정에 따라 위탁수하물 내 보조배터리·건조 코코넛 및 전자담배 반입이 금지되며, BOM 출발 시 7kg 기내 수하물 태그 부착이 엄격합니다.',
      it: 'Le norme indiane BCAS vietano power bank in stiva, cocco secco e l’importazione di sigarette elettroniche; rispetta l’etichetta da 7 kg in cabina a BOM.',
    },
    transitSummary: {
      es: 'La Terminal 2 (internacional) y la T1 (nacional) están separadas en Bombay: deja margen mínimo de 3 horas en billetes separados.',
      ja: 'ムンバイ空港の国際線（T2）と国内線（T1）は離れた場所にあるため、乗り継ぎには十分な時間が必要です。',
      fr: 'Les terminaux T2 international et T1 domestique sont éloignés à Mumbai : prévoyez au moins 3 heures en billets séparés.',
      de: 'Internationales Terminal T2 und Inlands-Terminal T1 liegen in Mumbai getrennt – bei separaten Tickets mind. 3 Stunden einplanen.',
      pt: 'Os terminais T2 Internacional e T1 Doméstico ficam separados em Mumbai — reserve ao menos 3 horas entre bilhetes distintos.',
      ko: '뭄바이 국제선(T2)과 국내선(T1) 터미널은 분리되어 있으므로 개별 항공권 환승 시 3시간 이상 여유를 두세요.',
      it: 'I terminal T2 Internazionale e T1 Nazionale a Mumbai sono separati: calcola almeno 3 ore su biglietti distinti.',
    },
    esimSummary: {
      es: 'Activa una eSIM de viaje para India antes de llegar a BOM, ya que el alta local de SIM física suele demorar.',
      ja: 'インド国内の物理SIM発行手続きには時間がかかるため、渡航前にeSIMを設定しておくのがおすすめです。',
      fr: 'Activez une eSIM Inde avant d’atterrir à Mumbai, l’enregistrement local d’une SIM physique étant long.',
      de: 'Aktivieren Sie eine Indien-eSIM vor dem Flug nach BOM, da lokale SIM-Freischaltungen viel Zeit brauchen.',
      pt: 'Ative uma eSIM Índia antes de pousar em BOM, já que o registro presencial de chip local leva tempo.',
      ko: '인도는 현지 유심 개통 절차가 까다로우므로 출발 전 인도 eSIM을 준비하는 것이 좋습니다.',
      it: 'Attiva una eSIM India prima dell’arrivo a BOM, poiché la verifica locale delle SIM fisiche richiede tempo.',
    },
  },
  amsterdam: {
    customsSummary: {
      es: 'Schiphol utiliza escáneres CT modernos pero mantiene el límite europeo de 100 ml por envase líquido en cabina; conserva bolsas STEB precintadas con recibo si conectas vuelos.',
      ja: 'スキポール空港は最新型CTスキャナーを導入しつつもEU規定の100ml容器制限が維持されています。乗継の免税液体はSTEB封印袋の維持が必要です。',
      fr: 'Bien qu’équipé de scanners CT modernes, Amsterdam Schiphol maintient le plafond de 100 ml par contenant liquide selon les directives européennes.',
      de: 'Schiphol nutzt moderne CT-Scanner, hält aber gemäß EU-Vorgabe am 100-ml-Limit fest; versiegelte STEB-Duty-free-Beutel beim Umsteigen ungeöffnet lassen.',
      pt: 'Schiphol opera scanners CT modernos, porém mantém o teto europeu de 100 ml por frasco líquido; conserve sacolas STEB lacradas com recibo em conexões.',
      ko: '암스테르담 스키폴 공항은 첨단 CT 검색대를 운영하지만 EU 지침상 액체 용기 100ml 제한이 유지되므로 면세품은 STEB 봉인 상태로 유지하세요.',
      it: 'Schiphol usa scanner CT avanzati pur mantenendo il limite europeo da 100 ml per flacone; conserva intatte le buste STEB duty-free nei transiti.',
    },
    transitSummary: {
      es: 'Los trenes NS Sprinter e Intercity salen directamente bajo Schiphol Plaza hacia Amsterdam Centraal en solo 15 minutos.',
      ja: 'スキポール・プラザ地下駅発のオランダ鉄道（NS）でアムステルダム中央駅まで約15分で直通です。',
      fr: 'Les trains NS Sprinter et Intercity partent directement sous Schiphol Plaza vers Amsterdam Centraal en 15 minutes.',
      de: 'NS-Züge fahren direkt unter der Schiphol Plaza in nur 15 Minuten zum Bahnhof Amsterdam Centraal.',
      pt: 'Os trens NS partem diretamente sob a Schiphol Plaza rumo a Amsterdam Centraal em apenas 15 minutos.',
      ko: '스키폴 플라자 지하역에서 NS 열차를 타면 암스테르담 중앙역까지 약 15분 만에 도착합니다.',
      it: 'I treni NS Sprinter e Intercity partono direttamente sotto Schiphol Plaza per Amsterdam Centraal in 15 minuti.',
    },
    esimSummary: {
      es: 'Una eSIM Europa permite comprar billetes NS digitales y orientarte por los canales apenas aterrices en AMS.',
      ja: '欧州eSIMがあればAMS到着直後からNS鉄道のモバイル乗車券購入やマップ検索が可能です。',
      fr: 'Une eSIM Europe permet d’acheter vos billets NS en ligne et de vous orienter dès l’atterrissage.',
      de: 'Mit einer EU-eSIM laden Sie NS-Bahntickets und Stadtpläne unmittelbar nach der Landung.',
      pt: 'Uma eSIM Europa permite comprar bilhetes NS digitais e usar mapas logo ao desembarcar em AMS.',
      ko: '유럽 eSIM을 사용하면 AMS 도착 직후부터 NS 모바일 승차권 구매와 길 찾기가 가능합니다.',
      it: 'Una eSIM Europa permette di acquistare biglietti digitali NS e usare mappe appena atterrati a AMS.',
    },
  },
};

/** Native FAQ #1–#3 for all destinations across all 8 locales. */
export function buildLocalizedDestFaqs(
  destination: FlightDestinationPseo,
  localizedCity: string,
  lang: Lang,
): FlightFaqEntry[] {
  if (lang === 'en') {
    return [
      {
        q: `What airport security and customs rules apply when flying to ${localizedCity} (${destination.airportCodes})?`,
        a: `${destination.customsAgency} checks: ${destination.customsAlert}`,
      },
      {
        q: `What is the best way to get from ${localizedCity} airports into the city center?`,
        a: destination.transitTip,
      },
      {
        q: `How do travelers stay connected upon landing at ${destination.airportCodes}?`,
        a: destination.esimReadyNote,
      },
    ];
  }

  const l = lang as NonEnLang;
  const copy = DEST_LOCALIZED_RULES[destination.slug];
  const customsText = copy?.customsSummary[l] ?? destination.customsAlert;
  const transitText = copy?.transitSummary[l] ?? destination.transitTip;
  const esimText = copy?.esimSummary[l] ?? destination.esimReadyNote;

  switch (l) {
    case 'es':
      return [
        { q: `¿Qué reglas de seguridad y aduana aplican al volar a ${localizedCity} (${destination.airportCodes})?`, a: `Control de ${destination.customsAgency}: ${customsText}` },
        { q: `¿Cómo ir desde el aeropuerto de ${localizedCity} hasta el centro?`, a: transitText },
        { q: `¿Cómo tener internet móvil al aterrizar en ${destination.airportCodes}?`, a: esimText },
      ];
    case 'ja':
      return [
        { q: `${localizedCity}（${destination.airportCodes}）到着時の保安検査・税関の注意点は？`, a: `${destination.customsAgency}の検査規定：${customsText}` },
        { q: `${localizedCity}の空港から市内中心部への便利な移動手段は？`, a: transitText },
        { q: `${destination.airportCodes}到着直後からスマホのデータ通信を使うには？`, a: esimText },
      ];
    case 'fr':
      return [
        { q: `Quelles règles de sécurité et de douane s’appliquent vers ${localizedCity} (${destination.airportCodes}) ?`, a: `Contrôles (${destination.customsAgency}) : ${customsText}` },
        { q: `Comment rejoindre le centre-ville depuis les aéroports de ${localizedCity} ?`, a: transitText },
        { q: `Comment obtenir de la data dès l’atterrissage à ${destination.airportCodes} ?`, a: esimText },
      ];
    case 'de':
      return [
        { q: `Welche Sicherheits- und Zollregeln gelten bei Flügen nach ${localizedCity} (${destination.airportCodes})?`, a: `Hinweise (${destination.customsAgency}): ${customsText}` },
        { q: `Wie kommt man vom Flughafen ${localizedCity} am schnellsten ins Zentrum?`, a: transitText },
        { q: `Wie bleibt man nach der Landung in ${destination.airportCodes} sofort online?`, a: esimText },
      ];
    case 'pt':
      return [
        { q: `Quais regras de segurança e alfândega valem ao voar para ${localizedCity} (${destination.airportCodes})?`, a: `Fiscalização (${destination.customsAgency}): ${customsText}` },
        { q: `Como ir do aeroporto de ${localizedCity} até o centro da cidade?`, a: transitText },
        { q: `Como garantir internet no desembarque em ${destination.airportCodes}?`, a: esimText },
      ];
    case 'ko':
      return [
        { q: `${localizedCity}(${destination.airportCodes}) 도착 시 공항 보안·세관 주의사항은 무엇인가요?`, a: `${destination.customsAgency} 기준: ${customsText}` },
        { q: `${localizedCity} 공항에서 시내 중심까지 가장 편한 이동 방법은?`, a: transitText },
        { q: `${destination.airportCodes} 도착 직후 모바일 데이터를 바로 쓰려면 어떻게 해야 하나요?`, a: esimText },
      ];
    case 'it':
      return [
        { q: `Quali regole di sicurezza e dogana valgono volando a ${localizedCity} (${destination.airportCodes})?`, a: `Controlli (${destination.customsAgency}): ${customsText}` },
        { q: `Qual è il modo migliore per raggiungere il centro dagli aeroporti di ${localizedCity}?`, a: transitText },
        { q: `Come restare connessi subito dopo l’atterraggio a ${destination.airportCodes}?`, a: esimText },
      ];
  }
}
