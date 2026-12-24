/**
 * Native, per-language additions to the tool pages (/carry-on-size-checker/ and
 * /packing-list-generator/): a short quick answer, the airlines readers of each
 * language fly most, and extra FAQs. Written for each market, not translated.
 * Bag sizes quoted here mirror data/carryOnSizes.ts (checked 2026-12-12);
 * re-check both together.
 *
 * Everything here is additive: the existing strings in i18n/tools/*.ts stay as they are.
 */
import type { Lang } from "./utils";

export interface Faq { q: string; a: string }
export interface ToolsLocalDict {
  quickLabel: string;
  yourAirline: string;
  sz: { quick: string; localTitle: string; localAirlines: string[]; faqs: Faq[] };
  gen: { quick: string; faqs: Faq[] };
}

export const TOOLS_LOCAL: Record<Lang, ToolsLocalDict> = {
  en: {
    quickLabel: "Quick answer",
    yourAirline: "Your airline",
    sz: {
      quick: "A bag of 22 × 14 × 9 in (55.9 × 35.6 × 22.9 cm) fits the carry-on limit at Delta, United, American, JetBlue and Alaska, and Southwest takes up to 24 × 16 × 10 in. None of these airlines publishes a carry-on weight limit. Frontier does: 35 lb (15.9 kg), and the cabin bag costs extra there.",
      localTitle: "Popular US airlines",
      localAirlines: ["delta", "united", "american", "southwest", "alaska", "jetblue"],
      faqs: [
        { q: "Will my 22 × 14 × 9 in carry-on fit on European airlines?", a: "Often it's about 1 cm too long on paper. Lufthansa, Ryanair and Wizz Air cap the length at 55 cm, and a 22-inch bag is 55.9 cm. Air France, KLM and ITA Airways also cap the width at 35 cm, and yours is 35.6 cm. British Airways and easyJet (56 × 45 × 25 cm) take it." },
        { q: "Does Basic Economy include a carry-on bag?", a: "On Delta and American, yes: Basic Economy still includes a full-size carry-on and a personal item. On United, most Basic Economy fares include only the personal item that fits under the seat, so check your fare before you pack." },
        { q: "Do I need to weigh my carry-on for a US domestic flight?", a: "Usually not. Delta, United, American, Southwest, Alaska and JetBlue publish no carry-on weight limit, so only the size counts. Frontier is the exception at 35 lb. If a connection is on a non-US airline, that airline's weight limit applies on its flight." },
      ],
    },
    gen: {
      quick: "For a week with a carry-on only, most people need about 6–7 tops, 3 bottoms and 8 sets of underwear and socks. Toiletries go in containers of 3.4 oz (100 ml) or less, all in one quart-size clear bag. The generator works out the amounts for your trip and flags anything TSA won't let into a carry-on.",
      faqs: [
        { q: "What changes on the list for an international trip?", a: "Tick “International trip” and the list adds your passport, travel insurance, some cash and a plug adapter. For US domestic flights, adults need a REAL ID–compliant licence or a passport at TSA, which has been enforced since May 7, 2025." },
        { q: "Can I pack full-size sunscreen and shampoo in a checked bag?", a: "Yes. The 3.4 oz limit is only for carry-ons. In checked bags the FAA limits toiletries and aerosols to 70 oz (2 kg or 2 L) per person in total, with no container over 18 oz (500 ml)." },
        { q: "Should I pack differently for Southwest or Frontier?", a: "Southwest still lets you bring a carry-on up to 24 × 16 × 10 in for free. Frontier charges for the cabin bag, so if you choose “Carry-on only” there, either fit everything into the 18 × 14 × 8 in personal item or add the bag when you book." },
      ],
    },
  },

  de: {
    quickLabel: "Kurz gesagt",
    yourAirline: "Ihre Airline",
    sz: {
      quick: "Ein Trolley mit 55 × 40 × 23 cm passt bei Lufthansa, SWISS, Wizz Air und Turkish Airlines. Bei Ryanair und Vueling darf er nur 20 cm tief sein. Lufthansa und SWISS erlauben im Handgepäck nur 8 kg, das ist strenger als bei Ryanair, Wizz Air und Vueling mit 10 kg.",
      localTitle: "Airlines, mit denen Sie ab Deutschland, Österreich und der Schweiz oft fliegen",
      localAirlines: ["lufthansa", "swiss", "ryanair", "easyjet", "wizz-air", "turkish-airlines"],
      faqs: [
        { q: "Ist ein Koffer mit 55 × 40 × 20 cm handgepäcktauglich?", a: "Bei fast allen europäischen Airlines ja. Er passt bei Lufthansa, SWISS, Turkish Airlines, Wizz Air und Vueling sowie bei Ryanair und easyJet, wenn Sie dort das große Handgepäck gebucht haben. Zu breit ist er nur bei Airlines mit 35 cm Breite wie Air France, KLM und ITA Airways." },
        { q: "Warum ist bei Ryanair nur eine kleine Tasche kostenlos?", a: "Im Basistarif ist nur ein persönlicher Gegenstand mit 40 × 30 × 20 cm inklusive, der unter den Vordersitz passt. Den Trolley bis 55 × 40 × 20 cm und 10 kg müssen Sie mit Priority dazubuchen oder als Aufgabegepäck aufgeben." },
        { q: "Wie viel Handgepäck darf ich bei Lufthansa in der Business Class mitnehmen?", a: "In Economy und Premium Economy ist es ein Handgepäckstück bis 8 kg, in Business und First sind es zwei Stück mit jeweils bis zu 8 kg. Dazu kommt in allen Klassen ein persönlicher Gegenstand wie eine Laptoptasche." },
      ],
    },
    gen: {
      quick: "Für eine Woche nur mit Handgepäck reichen meist 6–7 Oberteile, 3 Hosen und 8-mal Unterwäsche und Socken. Kosmetik kommt in Behälter bis 100 ml, alle zusammen in einen durchsichtigen 1-Liter-Beutel. Der Generator rechnet die Mengen für Ihre Reisedauer aus und markiert, was nicht ins Handgepäck darf.",
      faqs: [
        { q: "Reicht der Personalausweis, oder brauche ich den Reisepass?", a: "Im Schengen-Raum genügt Deutschen der Personalausweis. Für Großbritannien brauchen Sie einen Reisepass und seit April 2025 eine elektronische Einreiseerlaubnis (ETA). Haken Sie „Auslandsreise“ an, dann setzt der Generator Pass, Reiseversicherung, Bargeld und Reiseadapter auf die Liste." },
        { q: "Was gehört bei Fernreisen zusätzlich in den Koffer?", a: "Ein Reiseadapter, denn die USA und Japan nutzen Stecker vom Typ A und B und Großbritannien Typ G. Dazu eine Auslandskrankenversicherung und für die USA die ESTA-Genehmigung, die Sie vor dem Abflug online beantragen." },
        { q: "Wie packe ich Medikamente für den Urlaub?", a: "Ins Handgepäck und in der Originalverpackung. Flüssige Medikamente, die Sie während der Reise brauchen, dürfen größer als 100 ml sein und müssen nicht in den 1-Liter-Beutel. Ein ärztliches Attest, am besten auf Englisch, hilft bei der Kontrolle." },
      ],
    },
  },

  es: {
    quickLabel: "Respuesta rápida",
    yourAirline: "Tu aerolínea",
    sz: {
      quick: "Una maleta de 55 × 40 × 20 cm vale en Iberia, Vueling y easyJet, y también en Ryanair si pagas la maleta de cabina. Iberia admite hasta 56 × 40 × 25 cm y 10 kg. En LATAM y Avianca la medida es 55 × 35 × 25 cm y 10 kg, así que ojo con los 35 cm de ancho.",
      localTitle: "Aerolíneas habituales en España y Latinoamérica",
      localAirlines: ["iberia", "vueling", "ryanair", "easyjet", "latam", "avianca"],
      faqs: [
        { q: "¿La maleta de cabina de Vueling es gratis?", a: "En la tarifa más barata solo entra un bolso o una mochila de 40 × 30 × 20 cm debajo del asiento. La maleta de cabina de 55 × 40 × 20 cm y 10 kg se paga aparte o viene incluida en las tarifas superiores." },
        { q: "¿Qué maleta sirve a la vez para Iberia y para Ryanair?", a: "Una de 55 × 40 × 20 cm. Cabe en el límite de Iberia (56 × 40 × 25 cm) y en el de Ryanair (55 × 40 × 20 cm). Si tu maleta tiene 25 cm de fondo, en Iberia pasa pero en Ryanair no." },
        { q: "¿Avianca y LATAM cobran la maleta de mano?", a: "Depende de la tarifa. En las dos la maleta de mano puede medir 55 × 35 × 25 cm y pesar 10 kg, pero algunas tarifas básicas solo incluyen el artículo personal. Mira qué incluye tu billete antes de ir al aeropuerto." },
      ],
    },
    gen: {
      quick: "Para una semana solo con equipaje de mano suelen bastar 6 o 7 camisetas o blusas, 3 pantalones y 8 mudas de ropa interior y calcetines. Los líquidos van en envases de 100 ml como máximo, todos en una bolsa transparente de 1 litro. El generador calcula las cantidades para tu viaje y te avisa de lo que no puede ir en cabina.",
      faqs: [
        { q: "¿Qué añade la lista si el viaje es internacional?", a: "Si marcas «Viaje internacional», la lista suma pasaporte, seguro de viaje, algo de efectivo y un adaptador de enchufe. Dentro del espacio Schengen a los españoles les basta el DNI, pero fuera de él necesitas pasaporte." },
        { q: "¿Puedo llevar comida de casa en el avión?", a: "Sí. La comida sólida, como bocadillos, galletas o fruta, va en cabina sin límite. Las salsas, las cremas para untar, el aceite o los yogures cuentan como líquidos. Al llegar a otro país, la carne y los lácteos suelen estar prohibidos." },
        { q: "¿Cuánta ropa llevo para 15 días?", a: "Si puedes lavar, haz la maleta para 7 días y lava una vez: con la opción de lavandería, el generador deja de sumar ropa a partir del séptimo día. Si no vas a lavar, cuenta una muda de ropa interior por día y una de reserva." },
      ],
    },
  },

  fr: {
    quickLabel: "En bref",
    yourAirline: "Votre compagnie",
    sz: {
      quick: "Chez Air France et KLM, la valise cabine fait au plus 55 × 35 × 25 cm, et les 12 kg comprennent aussi l'accessoire personnel. easyJet accepte 56 × 45 × 25 cm et 15 kg, mais seulement avec un tarif qui inclut le grand bagage cabine. Ryanair et Vueling limitent la valise à 55 × 40 × 20 cm.",
      localTitle: "Les compagnies les plus utilisées au départ de la France",
      localAirlines: ["air-france", "klm", "easyjet", "ryanair", "vueling", "swiss"],
      faqs: [
        { q: "Les 12 kg d'Air France, c'est par bagage ?", a: "Non. En Economy, les 12 kg valent pour la valise cabine et l'accessoire personnel ensemble. Les cabines supérieures ont une limite plus généreuse, à vérifier selon votre billet." },
        { q: "Une valise de 55 × 40 × 20 cm passe-t-elle chez Air France ?", a: "Pas sur le papier : Air France limite la largeur à 35 cm. Elle passe en revanche chez easyJet, chez Ryanair avec le bagage cabine payant, chez Vueling et chez Lufthansa." },
        { q: "Quel sac gratuit passe chez easyJet ?", a: "Un petit sac de 45 × 36 × 20 cm qui tient sous le siège, inclus dans tous les tarifs. La grande valise de 56 × 45 × 25 cm, jusqu'à 15 kg, s'ajoute en option ou fait partie de certains tarifs." },
      ],
    },
    gen: {
      quick: "Pour une semaine en bagage cabine seulement, comptez 6 à 7 hauts, 3 bas et 8 sous-vêtements et paires de chaussettes. Les liquides vont dans des flacons de 100 ml maximum, le tout dans un sachet transparent d'un litre. Le générateur calcule les quantités pour votre voyage et signale ce qui ne passe pas en cabine.",
      faqs: [
        { q: "Carte d'identité ou passeport pour partir ?", a: "Dans l'espace Schengen, la carte d'identité suffit aux Français. Pour le Royaume-Uni, il faut un passeport et, depuis avril 2025, une autorisation de voyage électronique (ETA). Cochez « Voyage international » et la liste ajoute passeport, assurance, espèces et adaptateur." },
        { q: "Peut-on emporter du fromage en cabine ?", a: "Les fromages à pâte dure passent sans souci. Les fromages coulants ou à tartiner sont traités comme des pâtes, donc 100 ml maximum en cabine : mettez-les plutôt en soute. Hors de l'Union européenne, déclarez-les, car beaucoup de pays limitent les produits laitiers." },
        { q: "Que mettre dans la trousse de toilette en cabine ?", a: "Des flacons de 100 ml maximum, tous dans un seul sachet transparent d'un litre. Les produits solides, comme le savon, le shampooing solide ou le déodorant en stick, ne comptent pas comme des liquides et vous font gagner de la place." },
      ],
    },
  },

  it: {
    quickLabel: "In breve",
    yourAirline: "La tua compagnia",
    sz: {
      quick: "Con ITA Airways il bagaglio a mano può misurare 55 × 35 × 25 cm e pesare 8 kg, più un oggetto personale di 45 × 36 × 20 cm. Ryanair e Wizz Air fanno salire gratis solo la borsa da 40 × 30 × 20 cm: il trolley da 10 kg si paga a parte.",
      localTitle: "Le compagnie più usate in partenza dall'Italia",
      localAirlines: ["ita-airways", "ryanair", "wizz-air", "easyjet", "vueling", "lufthansa"],
      faqs: [
        { q: "Un trolley di 55 × 40 × 20 cm va bene per ITA Airways?", a: "Sulla carta no, perché ITA Airways ammette al massimo 35 cm di larghezza. Va bene invece con Ryanair (trolley a pagamento), Vueling, Wizz Air, easyJet e Lufthansa." },
        { q: "Cosa entra nel bagaglio gratuito di Ryanair?", a: "Una borsa o uno zaino di 40 × 30 × 20 cm che stia sotto il sedile davanti. Il trolley di 55 × 40 × 20 cm e 10 kg in cabina richiede Priority, altrimenti puoi imbarcarlo in stiva a pagamento." },
        { q: "Come peso il trolley prima di partire?", a: "Con una bilancia pesavaligie, oppure con la bilancia di casa: pesati con il trolley in mano e senza, e fai la differenza. Con un limite di 8 kg come su ITA Airways e Lufthansa, conviene tenersi mezzo chilo di margine." },
      ],
    },
    gen: {
      quick: "Per una settimana con solo bagaglio a mano bastano di solito 6–7 magliette, 3 pantaloni e 8 cambi di biancheria e calzini. I liquidi vanno in flaconi da 100 ml in una busta trasparente da 1 litro, anche se a Fiumicino (tranne i voli per Stati Uniti e Israele), Linate e Malpensa T1 i nuovi scanner accettano contenitori fino a 2 litri.",
      faqs: [
        { q: "Carta d'identità o passaporto?", a: "Nell'area Schengen agli italiani basta la carta d'identità valida per l'espatrio. Per il Regno Unito serve il passaporto e, da aprile 2025, l'autorizzazione elettronica ETA. Se spunti «Viaggio internazionale», la lista aggiunge passaporto, assicurazione, contanti e adattatore." },
        { q: "Posso portare cibo da casa in aereo?", a: "Sì: panini, biscotti e frutta vanno in cabina senza limiti. Sughi, creme spalmabili, olio e formaggi morbidi contano come liquidi. Fuori dall'Unione europea carne e latticini sono spesso vietati all'arrivo." },
        { q: "Quanti vestiti porto per 10 giorni?", a: "Se puoi lavare, prepara la valigia per 7 giorni: con l'opzione lavanderia il generatore smette di aggiungere vestiti dal settimo giorno. Se non lavi, conta un cambio di biancheria al giorno più uno di scorta." },
      ],
    },
  },

  pt: {
    quickLabel: "Resposta rápida",
    yourAirline: "Sua companhia",
    sz: {
      quick: "Na LATAM a mala de mão vai até 55 × 35 × 25 cm e 10 kg, mais um item pessoal de 45 × 35 × 20 cm. Uma mala de 55 × 40 × 20 cm, comum na Europa, passa 5 cm da largura permitida pela LATAM, então meça antes de comprar.",
      localTitle: "Companhias comuns para quem voa do Brasil e de Portugal",
      localAirlines: ["latam", "avianca", "american", "air-france", "ryanair", "easyjet"],
      faqs: [
        { q: "A tarifa mais barata inclui mala de mão?", a: "Nos voos nacionais no Brasil, LATAM, GOL e Azul continuam incluindo a mala de mão de até 10 kg mesmo na tarifa mais barata. Em alguns voos internacionais as tarifas básicas já não incluem, então confira o que vem no seu bilhete. Na Europa, Ryanair e easyJet só incluem o item pessoal que vai embaixo do assento." },
        { q: "Qual o tamanho da mala de mão na TAP?", a: "Na TAP a mala de cabine pode ter até 55 × 40 × 25 cm e 10 kg, além de um item pessoal de 40 × 30 × 15 cm com até 2 kg." },
        { q: "Uma mala de 55 × 40 × 20 cm serve na Europa?", a: "Serve na Ryanair (mala de cabine paga), easyJet, Vueling, Wizz Air e Lufthansa. Na Air France, KLM e ITA Airways a largura máxima é 35 cm, então ela fica larga demais." },
      ],
    },
    gen: {
      quick: "Para uma semana só com bagagem de mão, costumam bastar 6 ou 7 blusas ou camisetas, 3 calças ou bermudas e 8 peças íntimas e pares de meia. Em voo internacional, os líquidos vão em frascos de até 100 ml num saquinho transparente de 1 litro. Em voo doméstico no Brasil não há esse limite.",
      faqs: [
        { q: "Que documentos preciso para viajar para fora?", a: "Nos países do Mercosul e associados, brasileiros podem entrar com o RG. Para o resto do mundo é passaporte, e para os Estados Unidos também é preciso visto. Marque «Viagem internacional» e a lista acrescenta passaporte, seguro viagem, dinheiro e adaptador." },
        { q: "Quanto posso trazer de compras sem pagar imposto?", a: "Chegando ao Brasil de avião, a cota é de US$ 1.000 por pessoa, mais US$ 1.000 no free shop de desembarque. Acima disso você paga 50% sobre o excedente, e a multa sobe se não declarar." },
        { q: "Posso levar remédio na bagagem de mão?", a: "Pode, e remédios líquidos que você vai usar durante a viagem podem passar de 100 ml. Leve na embalagem original, com a receita, de preferência com o nome do princípio ativo." },
      ],
    },
  },

  ja: {
    quickLabel: "要点",
    yourAirline: "あなたの航空会社",
    sz: {
      quick: "JALとANAの機内持ち込み手荷物は、100席以上の機材なら55×40×25cm以内、重さは身の回り品と合わせて10kgまでです。シンガポール航空やエミレーツは7kg、ルフトハンザは8kgと厳しいので、乗り継ぎがあるときは一番厳しい航空会社に合わせましょう。",
      localTitle: "日本発でよく使われる航空会社",
      localAirlines: ["jal", "ana", "korean-air", "singapore-airlines", "united", "delta"],
      faqs: [
        { q: "国内線と国際線で機内持ち込みのサイズは違いますか？", a: "JALとANAでは、国内線も国際線も100席以上の機材なら55×40×25cm以内、合計10kgまでです。100席未満の小型機では45×35×20cm以内になるので、地方路線では注意してください。" },
        { q: "LCCの機内持ち込みは何kgまでですか？", a: "多くのLCCは身の回り品と合わせて7kgまでで、エアアジアも合計7kgです。ピーチやジェットスター・ジャパンも7kgが基本なので、出発前に必ず量りましょう。" },
        { q: "スーツケースの「機内持ち込み可」表示を信じて大丈夫？", a: "表示は国内大手の55×40×25cmを基準にしていることが多く、7kg制限の航空会社や、ライアンエアーや大韓航空のように奥行き20cmまでの航空会社では通らないことがあります。キャスターと持ち手を含めた外寸を測って確認してください。" },
      ],
    },
    gen: {
      quick: "1週間・機内持ち込みのみなら、トップス6〜7枚、ボトムス3本、下着と靴下8組ほどが目安です。国際線では液体を100ml以下の容器に入れ、容量1リットル以下の透明袋1つにまとめます。ツールが旅行日数に合わせて数を計算し、機内に持ち込めない物を知らせます。",
      faqs: [
        { q: "海外旅行で忘れやすい持ち物は？", a: "パスポート、海外旅行保険の証書、現地通貨、変換プラグです。日本のコンセント（Aタイプ）がそのまま使えない国も多いので確認しましょう。「海外旅行」にチェックを入れると、これらがリストに加わります。" },
        { q: "モバイルバッテリーはどう持っていけばいい？", a: "必ず機内持ち込みにし、預け入れ手荷物には入れません。1人2個まで、160Wh以下が条件です。2027年1月1日からは、IATAの規則で100Whを超えるものは持ち込めません。日本の航空会社では2025年7月から、機内で収納棚に入れず手元で管理するよう求められています。" },
        { q: "長い旅行では服を何日分持てばいい？", a: "洗濯できるなら7日分で十分です。このツールで洗濯ありを選ぶと、7日目以降は服の数が増えません。洗濯しない場合は、下着を1日1組と予備1組で数えてください。" },
      ],
    },
  },

  ko: {
    quickLabel: "핵심 요약",
    yourAirline: "내 항공사",
    sz: {
      quick: "대한항공 이코노미석의 기내 수하물은 55×40×20cm 이내, 개인 소지품과 합쳐 10kg까지입니다. 두께가 20cm라 일본 항공사(55×40×25cm)보다 빡빡하니, 두께 25cm짜리 캐리어는 대한항공에서 걸릴 수 있습니다.",
      localTitle: "한국에서 자주 이용하는 항공사",
      localAirlines: ["korean-air", "jal", "ana", "singapore-airlines", "delta", "emirates"],
      faqs: [
        { q: "20인치 캐리어는 기내에 들고 탈 수 있나요?", a: "20인치는 보통 바퀴를 포함한 높이가 55cm 안쪽이라 대부분 항공사의 높이 기준에는 들어갑니다. 다만 두께가 23~25cm인 제품이 많아 대한항공이나 라이언에어(20cm)에서는 걸릴 수 있으니, 실제 외부 치수를 재 보세요." },
        { q: "개인 소지품도 무게에 포함되나요?", a: "대한항공, JAL, ANA는 기내 수하물과 개인 소지품을 합친 무게로 봅니다. 싱가포르항공과 에미레이트는 기내 수하물 7kg 기준이라 더 엄격합니다." },
        { q: "일본 여행 때는 어떤 크기의 캐리어가 좋나요?", a: "JAL과 ANA는 55×40×25cm, 합계 10kg까지라 대한항공보다 두께가 5cm 여유 있습니다. 하지만 오갈 때 대한항공을 타면 20cm 기준이 적용되니, 왕복 항공사 중 더 엄격한 쪽에 맞추세요." },
      ],
    },
    gen: {
      quick: "기내 수하물만으로 일주일 여행이라면 상의 6~7벌, 하의 3벌, 속옷과 양말 8세트 정도면 충분합니다. 국제선에서는 액체류를 100ml 이하 용기에 담아 1리터 이하 투명 지퍼백 하나에 넣어야 합니다. 도구가 여행 기간에 맞춰 수량을 계산하고, 기내에 못 가져가는 물건을 알려 줍니다.",
      faqs: [
        { q: "해외여행 준비물 중 잘 빠뜨리는 것은?", a: "여권, 여행자 보험 증서, 현지 화폐, 멀티 어댑터입니다. 한국 콘센트(C·F형)가 맞지 않는 나라가 많습니다. '해외여행'에 체크하면 이 물건들이 목록에 추가됩니다." },
        { q: "보조배터리는 어떻게 가져가야 하나요?", a: "반드시 기내에 휴대해야 하고 위탁 수하물에는 넣을 수 없습니다. 1인 2개, 160Wh 이하만 가능하며, 2027년 1월 1일부터는 IATA 규정에 따라 100Wh를 넘는 제품은 가져갈 수 없습니다. 한국에서는 2025년 3월부터 보조배터리를 선반에 넣지 말고, 단자에 절연 테이프를 붙이거나 비닐봉지에 넣어 몸에 지니도록 하고 있습니다." },
        { q: "옷은 며칠 분량을 챙겨야 하나요?", a: "빨래를 할 수 있다면 7일 분량이면 됩니다. 이 도구에서 세탁 가능을 선택하면 7일째부터는 옷 수량이 늘지 않습니다. 빨래를 안 한다면 속옷은 하루 한 벌에 여분 한 벌로 계산하세요." },
      ],
    },
  },
};
