/**
 * Native wording for English text that shared widgets (partner links, Amazon
 * boxes, verdict callouts, related links) still print on non-English pages.
 * Keyed by the exact English text node as rendered (entities decoded,
 * whitespace collapsed). src/middleware.ts swaps whole text nodes only, on
 * /<lang>/ pages. Each line is written natively per language, not machine
 * translated. Brand names (Trip.com, Kiwi, Amazon, TSA, FAA) stay as they are.
 */
import type { Lang } from './config';
import { UI_NATIVE_MORE } from './uiNativeMore';
import { NEW_TRANSLATIONS_LIVE } from './newTranslations';
import { PAGE_LANGS, UI_NATIVE_PAGES, UI_NATIVE_PATTERNS } from './uiNativePages';

type Row = [en: string, t: Partial<Record<Exclude<Lang, 'en'>, string>>];

const ROWS: Row[] = [
  ['Partner links · Booking through our verified travel partners supports BringOnPlane at no extra cost.', {
    de: 'Partnerlinks · Wenn Sie über unsere geprüften Reisepartner buchen, unterstützen Sie BringOnPlane, ohne dass es Sie mehr kostet.',
    es: 'Enlaces de socios · Si reservas con nuestros socios de viaje verificados, apoyas a BringOnPlane sin pagar nada más.',
    fr: 'Liens partenaires · Réserver via nos partenaires de voyage vérifiés soutient BringOnPlane, sans frais en plus pour vous.',
    it: 'Link partner · Prenotando tramite i nostri partner di viaggio verificati sostieni BringOnPlane, senza costi in più.',
    pt: 'Links de parceiros · Ao reservar com nossos parceiros de viagem verificados, você apoia o BringOnPlane sem pagar nada a mais.',
    ja: '提携リンク：信頼できる旅行パートナー経由で予約すると、追加料金なしでBringOnPlaneの運営を応援できます。',
    ko: '제휴 링크 · 검증된 여행 파트너를 통해 예약하면 추가 비용 없이 BringOnPlane을 응원할 수 있어요.',
  }],
  ['Travel Essentials & Services', {
    de: 'Reisebedarf & Services', es: 'Esenciales y servicios de viaje', fr: 'Essentiels et services de voyage',
    it: 'Servizi e accessori di viaggio', pt: 'Itens e serviços de viagem', ja: '旅の準備に役立つサービス', ko: '여행 준비 필수 서비스',
  }],
  ['The links above are sponsored affiliate referrals.', {
    de: 'Die Links oben sind gesponserte Partnerlinks.', es: 'Los enlaces de arriba son enlaces de afiliado patrocinados.',
    fr: 'Les liens ci-dessus sont des liens d’affiliation sponsorisés.', it: 'I link qui sopra sono link di affiliazione sponsorizzati.',
    pt: 'Os links acima são links de afiliado patrocinados.', ja: '上のリンクはアフィリエイト（広告）リンクです。', ko: '위 링크는 광고 제휴 링크입니다.',
  }],
  ['BringOnPlane may earn a commission at no extra cost to you.', {
    de: 'BringOnPlane erhält dafür eventuell eine Provision, für Sie ändert sich der Preis nicht.',
    es: 'BringOnPlane puede recibir una comisión, sin coste extra para ti.',
    fr: 'BringOnPlane peut toucher une commission, sans surcoût pour vous.',
    it: 'BringOnPlane può ricevere una commissione, senza costi aggiuntivi per te.',
    pt: 'O BringOnPlane pode receber uma comissão, sem custo extra para você.',
    ja: 'ご購入・ご予約によりBringOnPlaneが手数料を受け取ることがありますが、料金は変わりません。',
    ko: '이를 통해 BringOnPlane이 수수료를 받을 수 있지만, 결제 금액은 달라지지 않아요.',
  }],
  ['The links above are sponsored affiliate referrals. BringOnPlane may earn a commission at no extra cost to you.', {
    de: 'Die Links oben sind gesponserte Partnerlinks. BringOnPlane erhält dafür eventuell eine Provision, für Sie ändert sich der Preis nicht.',
    es: 'Los enlaces de arriba son enlaces de afiliado patrocinados. BringOnPlane puede recibir una comisión, sin coste extra para ti.',
    fr: 'Les liens ci-dessus sont des liens d’affiliation sponsorisés. BringOnPlane peut toucher une commission, sans surcoût pour vous.',
    it: 'I link qui sopra sono link di affiliazione sponsorizzati. BringOnPlane può ricevere una commissione, senza costi aggiuntivi per te.',
    pt: 'Os links acima são links de afiliado patrocinados. O BringOnPlane pode receber uma comissão, sem custo extra para você.',
    ja: '上のリンクはアフィリエイト（広告）リンクです。ご購入・ご予約によりBringOnPlaneが手数料を受け取ることがありますが、料金は変わりません。',
    ko: '위 링크는 광고 제휴 링크입니다. 이를 통해 BringOnPlane이 수수료를 받을 수 있지만, 결제 금액은 달라지지 않아요.',
  }],
  ['Trains & City Passes →', {
    de: 'Bahn & City-Pässe →', es: 'Trenes y pases turísticos →', fr: 'Trains et city pass →', it: 'Treni e city pass →',
    pt: 'Trens e passes turísticos →', ja: '鉄道・観光パス →', ko: '기차·시티패스 →',
  }],
  ['Hotels & Stays (Trip.com) →', {
    de: 'Hotels & Unterkünfte (Trip.com) →', es: 'Hoteles y alojamiento (Trip.com) →', fr: 'Hôtels et hébergements (Trip.com) →',
    it: 'Hotel e alloggi (Trip.com) →', pt: 'Hotéis e hospedagem (Trip.com) →', ja: 'ホテル・宿泊（Trip.com） →', ko: '호텔·숙소 (Trip.com) →',
  }],
  ['Book airport hotels on Trip.com, activate a travel eSIM, pre-book transfers & trains, or compare flight fares →', {
    de: 'Flughafenhotel bei Trip.com buchen, Reise-eSIM aktivieren, Transfer und Zug vorab reservieren oder Flugpreise vergleichen →',
    es: 'Reserva hotel junto al aeropuerto en Trip.com, activa una eSIM de viaje, reserva traslados y trenes o compara vuelos →',
    fr: 'Réservez un hôtel près de l’aéroport sur Trip.com, activez une eSIM voyage, réservez transferts et trains ou comparez les vols →',
    it: 'Prenota un hotel vicino all’aeroporto su Trip.com, attiva una eSIM da viaggio, prenota transfer e treni o confronta i voli →',
    pt: 'Reserve hotel perto do aeroporto na Trip.com, ative um eSIM de viagem, reserve traslados e trens ou compare passagens →',
    ja: 'Trip.comで空港近くのホテルを予約、旅行用eSIMの準備、送迎・鉄道の事前予約、航空券の比較ができます →',
    ko: 'Trip.com 공항 호텔 예약, 여행용 eSIM 개통, 공항 픽업·기차 사전 예약, 항공권 가격 비교 →',
  }],
  ['As an Amazon Associate, we earn from qualifying purchases.', {
    de: 'Als Amazon-Partner verdienen wir an qualifizierten Verkäufen.',
    es: 'Como Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.',
    fr: 'En tant que Partenaire Amazon, nous réalisons un bénéfice sur les achats remplissant les conditions requises.',
    it: 'In qualità di Affiliato Amazon, ricevo un guadagno dagli acquisti idonei.',
    pt: 'Como associado da Amazon, ganhamos com compras qualificadas.',
    ja: 'Amazonのアソシエイトとして、当サイトは適格販売により収入を得ています。',
    ko: '아마존 어소시에이트로서 BringOnPlane은 적격 구매에 대해 수수료를 받습니다.',
  }],
  ['In India? Shop this on Amazon.in', {
    de: 'In Indien? Bei Amazon.in ansehen', es: '¿Estás en la India? Cómpralo en Amazon.in', fr: 'En Inde ? À voir sur Amazon.in',
    it: 'Sei in India? Lo trovi su Amazon.in', pt: 'Está na Índia? Veja na Amazon.in', ja: 'インドにお住まいの方はAmazon.inで', ko: '인도에 계신가요? Amazon.in에서 보기',
  }],
  ['Shop this on Amazon.in', {
    de: 'Bei Amazon.in ansehen', es: 'Cómpralo en Amazon.in', fr: 'À voir sur Amazon.in', it: 'Lo trovi su Amazon.in',
    pt: 'Veja na Amazon.in', ja: 'Amazon.inで見る', ko: 'Amazon.in에서 보기',
  }],
  ['View on Amazon', {
    de: 'Bei Amazon ansehen', es: 'Ver en Amazon', fr: 'Voir sur Amazon', it: 'Vedi su Amazon', pt: 'Ver na Amazon', ja: 'Amazonで見る', ko: '아마존에서 보기',
  }],
  ['View Product on Amazon →', {
    de: 'Produkt bei Amazon ansehen →', es: 'Ver producto en Amazon →', fr: 'Voir le produit sur Amazon →', it: 'Vedi il prodotto su Amazon →',
    pt: 'Ver produto na Amazon →', ja: 'Amazonで商品を見る →', ko: '아마존에서 상품 보기 →',
  }],
  ["What You'll Need for This Trip", {
    de: 'Das brauchen Sie für diese Reise', es: 'Lo que necesitarás para este viaje', fr: 'Ce qu’il vous faut pour ce voyage',
    it: 'Cosa ti serve per questo viaggio', pt: 'O que você vai precisar nesta viagem', ja: 'この旅で用意したいもの', ko: '이번 여행에 챙기면 좋은 것',
  }],
  ['Book before you fly', {
    de: 'Vor dem Abflug buchen', es: 'Resérvalo antes de volar', fr: 'À réserver avant le départ', it: 'Da prenotare prima di partire',
    pt: 'Reserve antes de voar', ja: '出発前に予約しておきたいもの', ko: '출발 전에 예약해 두세요',
  }],
  ['We may earn a commission if you buy through these links, at no extra cost to you.', {
    de: 'Wenn Sie über diese Links kaufen, erhalten wir eventuell eine Provision, ohne Mehrkosten für Sie.',
    es: 'Si compras a través de estos enlaces podemos recibir una comisión, sin coste extra para ti.',
    fr: 'Nous pouvons toucher une commission si vous achetez via ces liens, sans surcoût pour vous.',
    it: 'Se acquisti tramite questi link possiamo ricevere una commissione, senza costi in più per te.',
    pt: 'Se você comprar por estes links, podemos receber uma comissão, sem custo extra para você.',
    ja: 'これらのリンクから購入されると当サイトに手数料が入ることがありますが、価格は変わりません。',
    ko: '이 링크로 구매하시면 수수료를 받을 수 있지만, 가격은 그대로예요.',
  }],
  ["Kiwi's unique combination search finds the cheapest fares across airlines.", {
    de: 'Kiwi kombiniert Flüge verschiedener Airlines und findet so oft den günstigsten Preis.',
    es: 'Kiwi combina vuelos de distintas aerolíneas para encontrar las tarifas más baratas.',
    fr: 'Kiwi combine des vols de plusieurs compagnies pour trouver les tarifs les moins chers.',
    it: 'Kiwi combina voli di compagnie diverse per trovare le tariffe più basse.',
    pt: 'A Kiwi combina voos de companhias diferentes para achar as tarifas mais baratas.',
    ja: 'Kiwiは複数の航空会社の便を組み合わせて、最安の運賃を探せます。',
    ko: 'Kiwi는 여러 항공사 노선을 조합해 가장 저렴한 항공권을 찾아줘요.',
  }],
  ['Instant eSIM mobile data in 160+ countries — activate before you fly.', {
    de: 'eSIM-Daten sofort in über 160 Ländern, schon vor dem Abflug aktivieren.',
    es: 'Datos móviles con eSIM al instante en más de 160 países: actívala antes de volar.',
    fr: 'Données mobiles par eSIM dans plus de 160 pays, à activer avant le départ.',
    it: 'Dati mobili via eSIM in oltre 160 paesi, da attivare prima di partire.',
    pt: 'Internet móvel por eSIM em mais de 160 países, ative antes de embarcar.',
    ja: '160以上の国で使えるeSIMデータ通信。出発前に設定しておけます。',
    ko: '160개국 이상에서 바로 쓰는 eSIM 데이터, 출발 전에 개통하세요.',
  }],
  ['Get a travel eSIM →', {
    de: 'Reise-eSIM holen →', es: 'Conseguir eSIM de viaje →', fr: 'Obtenir une eSIM voyage →', it: 'Prendi una eSIM da viaggio →',
    pt: 'Garantir eSIM de viagem →', ja: '旅行用eSIMを見る →', ko: '여행용 eSIM 보기 →',
  }],
  ['Secure luggage storage near airports and train stations in 500+ cities.', {
    de: 'Sichere Gepäckaufbewahrung an Flughäfen und Bahnhöfen in über 500 Städten.',
    es: 'Consigna segura cerca de aeropuertos y estaciones en más de 500 ciudades.',
    fr: 'Consigne à bagages sécurisée près des aéroports et des gares dans plus de 500 villes.',
    it: 'Deposito bagagli sicuro vicino ad aeroporti e stazioni in oltre 500 città.',
    pt: 'Guarda-volumes seguro perto de aeroportos e estações em mais de 500 cidades.',
    ja: '500以上の都市で、空港や駅の近くに荷物を安心して預けられます。',
    ko: '500개 이상 도시의 공항·기차역 근처에 짐을 안전하게 맡길 수 있어요.',
  }],
  ['Store luggage near the airport →', {
    de: 'Gepäck am Flughafen aufbewahren →', es: 'Guardar equipaje cerca del aeropuerto →', fr: 'Laisser ses bagages près de l’aéroport →',
    it: 'Lascia i bagagli vicino all’aeroporto →', pt: 'Guardar bagagem perto do aeroporto →', ja: '空港近くで荷物を預ける →', ko: '공항 근처 짐 보관 →',
  }],
  ['Store extra bags safely near the airport or check baggage rules →', {
    de: 'Zusätzliches Gepäck sicher am Flughafen lagern oder Gepäckregeln prüfen →',
    es: 'Guarda el equipaje extra cerca del aeropuerto o revisa las normas de equipaje →',
    fr: 'Laissez vos bagages en trop près de l’aéroport ou vérifiez les règles bagages →',
    it: 'Lascia i bagagli in più vicino all’aeroporto o controlla le regole bagagli →',
    pt: 'Guarde a bagagem extra perto do aeroporto ou confira as regras de bagagem →',
    ja: '余分な荷物を空港近くに預けるか、手荷物ルールを確認 →',
    ko: '남는 짐은 공항 근처에 맡기거나 수하물 규정을 확인하세요 →',
  }],
  ['Compare live flight fares or grab a travel eSIM before takeoff →', {
    de: 'Aktuelle Flugpreise vergleichen oder vor dem Start eine Reise-eSIM holen →',
    es: 'Compara precios de vuelos en tiempo real o consigue una eSIM antes de despegar →',
    fr: 'Comparez les prix des vols en direct ou prenez une eSIM avant le décollage →',
    it: 'Confronta i prezzi dei voli in tempo reale o prendi una eSIM prima del decollo →',
    pt: 'Compare passagens em tempo real ou garanta um eSIM antes de decolar →',
    ja: '最新の航空券価格を比べるか、出発前に旅行用eSIMを用意しましょう →',
    ko: '실시간 항공권 가격을 비교하거나 출발 전에 여행용 eSIM을 준비하세요 →',
  }],
  ['Compare travel medical and trip insurance plans from leading insurers.', {
    de: 'Auslandskranken- und Reiseversicherungen großer Anbieter vergleichen.',
    es: 'Compara seguros de viaje y de asistencia médica de las principales aseguradoras.',
    fr: 'Comparez les assurances voyage et frais médicaux des grands assureurs.',
    it: 'Confronta le assicurazioni viaggio e sanitarie delle principali compagnie.',
    pt: 'Compare seguros viagem e planos de assistência médica das principais seguradoras.',
    ja: '大手保険会社の海外旅行保険・医療保険を比較できます。',
    ko: '주요 보험사의 여행자 보험과 해외 의료 보험을 비교해 보세요.',
  }],
  ['Quote and buy in about 5 minutes.', {
    de: 'Angebot und Abschluss in etwa 5 Minuten.', es: 'Cotiza y contrata en unos 5 minutos.', fr: 'Devis et souscription en 5 minutes environ.',
    it: 'Preventivo e acquisto in circa 5 minuti.', pt: 'Cotação e contratação em cerca de 5 minutos.', ja: '見積もりから申し込みまで約5分です。', ko: '견적부터 가입까지 약 5분이면 끝나요.',
  }],
  ['Compare travel medical and trip insurance plans from leading insurers. Quote and buy in about 5 minutes.', {
    de: 'Auslandskranken- und Reiseversicherungen großer Anbieter vergleichen. Angebot und Abschluss in etwa 5 Minuten.',
    es: 'Compara seguros de viaje y de asistencia médica de las principales aseguradoras. Cotiza y contrata en unos 5 minutos.',
    fr: 'Comparez les assurances voyage et frais médicaux des grands assureurs. Devis et souscription en 5 minutes environ.',
    it: 'Confronta le assicurazioni viaggio e sanitarie delle principali compagnie. Preventivo e acquisto in circa 5 minuti.',
    pt: 'Compare seguros viagem e planos de assistência médica das principais seguradoras. Cotação e contratação em cerca de 5 minutos.',
    ja: '大手保険会社の海外旅行保険・医療保険を比較できます。見積もりから申し込みまで約5分です。',
    ko: '주요 보험사의 여행자 보험과 해외 의료 보험을 비교해 보세요. 견적부터 가입까지 약 5분이면 끝나요.',
  }],
  ['Allowed in carry-on.', {
    de: 'Im Handgepäck erlaubt.', es: 'Permitido en el equipaje de mano.', fr: 'Autorisé en bagage cabine.', it: 'Ammesso nel bagaglio a mano.',
    pt: 'Permitido na bagagem de mão.', ja: '機内持ち込みできます。', ko: '기내 반입 가능해요.',
  }],
  ['Restricted in cabin.', {
    de: 'In der Kabine nur eingeschränkt erlaubt.', es: 'Restringido en cabina.', fr: 'Limité en cabine.', it: 'Con limiti in cabina.',
    pt: 'Com restrições na cabine.', ja: '機内持ち込みには制限があります。', ko: '기내 반입이 제한돼요.',
  }],
  ['Lithium batteries must remain in carry-on.', {
    de: 'Lithiumbatterien gehören ins Handgepäck.', es: 'Las baterías de litio deben ir en el equipaje de mano.', fr: 'Les batteries lithium restent en bagage cabine.',
    it: 'Le batterie al litio vanno nel bagaglio a mano.', pt: 'Baterias de lítio devem ficar na bagagem de mão.', ja: 'リチウム電池は機内持ち込みにしてください。', ko: '리튬 배터리는 반드시 기내에 가지고 타야 해요.',
  }],
  ['Follows standard TSA cabin baggage rules.', {
    de: 'Es gelten die üblichen TSA-Regeln fürs Handgepäck.', es: 'Se aplican las normas habituales de la TSA para el equipaje de mano.',
    fr: 'Les règles TSA habituelles pour la cabine s’appliquent.', it: 'Valgono le normali regole TSA per il bagaglio a mano.',
    pt: 'Valem as regras normais da TSA para bagagem de mão.', ja: 'TSAの通常の機内持ち込みルールに従います。', ko: 'TSA 기본 기내 수하물 규정을 따릅니다.',
  }],
  ['Follows standard TSA 3-1-1 liquids rule and FAA hazardous material packaging rules.', {
    de: 'Es gelten die TSA-Flüssigkeitsregel 3-1-1 und die FAA-Vorgaben für Gefahrgut.',
    es: 'Se aplican la regla 3-1-1 de líquidos de la TSA y las normas de la FAA sobre mercancías peligrosas.',
    fr: 'La règle TSA des liquides 3-1-1 et les règles FAA sur les matières dangereuses s’appliquent.',
    it: 'Valgono la regola TSA 3-1-1 sui liquidi e le norme FAA sulle merci pericolose.',
    pt: 'Valem a regra 3-1-1 de líquidos da TSA e as normas da FAA para artigos perigosos.',
    ja: 'TSAの液体ルール（3-1-1）とFAAの危険物の梱包ルールに従います。',
    ko: 'TSA 액체 규정(3-1-1)과 FAA 위험물 포장 규정을 따릅니다.',
  }],
  ['Declare cash over $10k and agricultural imports.', {
    de: 'Bargeld ab 10.000 US-Dollar und Agrarprodukte bei der Einreise anmelden.',
    es: 'Declara el efectivo desde 10.000 dólares y los productos agrícolas.',
    fr: 'Déclarez l’argent liquide à partir de 10 000 dollars et les produits agricoles.',
    it: 'Dichiara i contanti da 10.000 dollari in su e i prodotti agricoli.',
    pt: 'Declare dinheiro a partir de US$ 10 mil e produtos agrícolas.',
    ja: '1万米ドル相当以上の現金と農産物は申告が必要です。',
    ko: '1만 달러 이상의 현금과 농산물은 신고해야 해요.',
  }],
  ['22 x 14 x 9 in (no published weight limit)', {
    de: '56 × 36 × 23 cm (kein veröffentlichtes Gewichtslimit)', es: '56 × 36 × 23 cm (sin límite de peso publicado)',
    fr: '56 × 36 × 23 cm (aucune limite de poids publiée)', it: '56 × 36 × 23 cm (nessun limite di peso dichiarato)',
    pt: '56 × 36 × 23 cm (sem limite de peso divulgado)', ja: '56×36×23cm（重量制限の公表なし）', ko: '56×36×23cm (공개된 무게 제한 없음)',
  }],
  ['Traveling with Baby Formula', {
    de: 'Mit Babynahrung fliegen', es: 'Viajar con leche de fórmula', fr: 'Voyager avec du lait infantile', it: 'Viaggiare con il latte in polvere',
    pt: 'Viajar com fórmula infantil', ja: '粉ミルクを持って飛行機に乗るとき', ko: '분유 들고 비행기 타기',
  }],
  ['Flying with Medication', {
    de: 'Mit Medikamenten fliegen', es: 'Volar con medicamentos', fr: 'Prendre l’avion avec des médicaments', it: 'Volare con i farmaci',
    pt: 'Voar com remédios', ja: '薬を持って飛行機に乗るとき', ko: '약 들고 비행기 타기',
  }],
  ['TSA 3-1-1 Liquids Rule Explained', {
    de: 'Die TSA-Flüssigkeitsregel 3-1-1 erklärt', es: 'La regla 3-1-1 de líquidos de la TSA, explicada', fr: 'La règle TSA 3-1-1 des liquides expliquée',
    it: 'La regola TSA 3-1-1 sui liquidi spiegata', pt: 'A regra 3-1-1 de líquidos da TSA explicada', ja: 'TSAの液体ルール「3-1-1」とは', ko: 'TSA 액체 규정 3-1-1 정리',
  }],
  ['The Complete TSA 3-1-1 Liquids Rule', {
    de: 'Die TSA-Flüssigkeitsregel 3-1-1 im Detail', es: 'La regla 3-1-1 de líquidos de la TSA al completo', fr: 'La règle TSA 3-1-1 des liquides en détail',
    it: 'La regola TSA 3-1-1 sui liquidi nel dettaglio', pt: 'A regra 3-1-1 de líquidos da TSA completa', ja: 'TSAの液体ルール「3-1-1」完全ガイド', ko: 'TSA 액체 규정 3-1-1 총정리',
  }],
  ['Lithium Battery Safety Rules', {
    de: 'Sicherheitsregeln für Lithiumbatterien', es: 'Normas de seguridad para baterías de litio', fr: 'Règles de sécurité des batteries lithium',
    it: 'Regole di sicurezza per le batterie al litio', pt: 'Regras de segurança para baterias de lítio', ja: 'リチウム電池の安全ルール', ko: '리튬 배터리 안전 규정',
  }],
  ['Flying With Electronics & Batteries', {
    de: 'Mit Elektronik und Akkus fliegen', es: 'Volar con electrónica y baterías', fr: 'Voyager avec appareils électroniques et batteries',
    it: 'Volare con elettronica e batterie', pt: 'Voar com eletrônicos e baterias', ja: '電子機器・バッテリーを持って飛行機に乗るとき', ko: '전자기기·배터리 들고 비행기 타기',
  }],
  ['TSA Prohibited Items Explained', {
    de: 'Was die TSA verbietet', es: 'Artículos prohibidos por la TSA', fr: 'Les objets interdits par la TSA', it: 'Gli oggetti vietati dalla TSA',
    pt: 'Itens proibidos pela TSA', ja: 'TSAの持ち込み禁止品まとめ', ko: 'TSA 반입 금지 품목 정리',
  }],
  ['International Baggage Rules 2026', {
    de: 'Internationale Gepäckregeln 2026', es: 'Normas internacionales de equipaje 2026', fr: 'Règles bagages internationales 2026',
    it: 'Regole bagaglio internazionali 2026', pt: 'Regras internacionais de bagagem 2026', ja: '国際線の手荷物ルール（2026年）', ko: '2026 국제선 수하물 규정',
  }],
  ['TSA medical screening guidance', {
    de: 'TSA-Hinweise zur Kontrolle medizinischer Artikel', es: 'Indicaciones de la TSA para artículos médicos', fr: 'Consignes TSA pour les articles médicaux',
    it: 'Indicazioni TSA per gli articoli medici', pt: 'Orientações da TSA para itens médicos', ja: 'TSAの医療用品の検査ガイド', ko: 'TSA 의료용품 검색 안내',
  }],
  ['Ultralight Compression Packing Cubes Set for Carry-On Bags', {
    de: 'Ultraleichte Kompressions-Packwürfel fürs Handgepäck', es: 'Set de organizadores de compresión ultraligeros para equipaje de mano',
    fr: 'Cubes de rangement compressifs ultralégers pour bagage cabine', it: 'Set di packing cube a compressione ultraleggeri per il bagaglio a mano',
    pt: 'Kit de organizadores de compressão ultraleves para mala de mão', ja: '機内持ち込み用の超軽量圧縮パッキングキューブ', ko: '기내용 초경량 압축 파우치 세트',
  }],
  ['Compresses clothing and travel gear by up to 60%, maximizing luggage capacity and organizing your bag.', {
    de: 'Drückt Kleidung um bis zu 60 % zusammen, schafft Platz und Ordnung im Koffer.',
    es: 'Comprime la ropa hasta un 60 %, gana espacio y mantiene la maleta ordenada.',
    fr: 'Compresse les vêtements jusqu’à 60 %, pour gagner de la place et garder la valise rangée.',
    it: 'Comprime i vestiti fino al 60%: più spazio e valigia in ordine.',
    pt: 'Comprime as roupas em até 60%, liberando espaço e organizando a mala.',
    ja: '衣類を最大60%圧縮でき、スーツケースの中もすっきり整理できます。',
    ko: '옷을 최대 60%까지 압축해 공간을 늘리고 가방을 깔끔하게 정리해요.',
  }],
  ['Compact, travel-ready options designed to save space and pack easily into your cabin bag or checked suitcase.', {
    de: 'Kompakte Reiseversionen, die wenig Platz brauchen und in Handgepäck oder Koffer passen.',
    es: 'Opciones compactas que ocupan poco y caben fácilmente en la maleta de mano o la facturada.',
    fr: 'Des modèles compacts qui prennent peu de place en cabine comme en soute.',
    it: 'Versioni compatte che occupano poco spazio nel bagaglio a mano o in valigia.',
    pt: 'Opções compactas que ocupam pouco espaço na mala de mão ou na despachada.',
    ja: '機内持ち込みバッグにもスーツケースにも収まる、省スペースな旅行向けタイプです。',
    ko: '기내 가방이나 위탁 캐리어에 쏙 들어가는 컴팩트한 여행용 제품이에요.',
  }],
  ["Find a carry-on sized for your airline's limits (check the listed dimensions before you buy).", {
    de: 'Einen Kabinenkoffer passend zu Ihrer Airline finden (vor dem Kauf die Maße prüfen).',
    es: 'Encuentra una maleta de cabina que cumpla las medidas de tu aerolínea (revisa las dimensiones antes de comprar).',
    fr: 'Trouvez une valise cabine aux dimensions de votre compagnie (vérifiez les mesures avant d’acheter).',
    it: 'Trova un trolley adatto ai limiti della tua compagnia (controlla le misure prima di comprare).',
    pt: 'Encontre uma mala de mão no tamanho da sua companhia (confira as medidas antes de comprar).',
    ja: '利用する航空会社のサイズに合う機内持ち込みバッグを探せます（購入前に寸法を確認しましょう）。',
    ko: '이용 항공사 규정에 맞는 기내용 캐리어를 찾아보세요 (구매 전 치수를 꼭 확인하세요).',
  }],
  ['Check your cabin and checked bag weight before heading to the airport.', {
    de: 'Hand- und Aufgabegepäck schon vor der Fahrt zum Flughafen wiegen.',
    es: 'Pesa el equipaje de mano y el facturado antes de salir hacia el aeropuerto.',
    fr: 'Pesez bagage cabine et valise avant de partir pour l’aéroport.',
    it: 'Pesa bagaglio a mano e valigia prima di andare in aeroporto.',
    pt: 'Pese a mala de mão e a despachada antes de ir ao aeroporto.',
    ja: '空港へ向かう前に、機内持ち込みと預け荷物の重さを確認しましょう。',
    ko: '공항 가기 전에 기내·위탁 수하물 무게를 미리 재 보세요.',
  }],
];

const norm = (s: string) => s.replace(/\s+/g, ' ').trim();

export const UI_NATIVE: Partial<Record<Lang, Map<string, string>>> = {};
for (const [en, t] of ROWS) {
  for (const [lang, v] of Object.entries(t) as [Lang, string][]) {
    (UI_NATIVE[lang] ??= new Map()).set(norm(en), v);
  }
}

if (NEW_TRANSLATIONS_LIVE) {
for (const [lang, rows] of Object.entries(UI_NATIVE_MORE) as [Lang, Record<string, string>][]) {
  const m = (UI_NATIVE[lang] ??= new Map());
  for (const [en, v] of Object.entries(rows)) if (!m.has(norm(en))) m.set(norm(en), v);
}
for (const [en, row] of Object.entries(UI_NATIVE_PAGES)) {
  PAGE_LANGS.forEach((lang, i) => {
    const m = (UI_NATIVE[lang] ??= new Map());
    if (!m.has(norm(en))) m.set(norm(en), row[i]);
  });
}
// The first airline note is two known sentences in one text node.
for (const m of Object.values(UI_NATIVE)) {
  const a = 'Follows standard TSA cabin baggage rules.', b = 'Lithium batteries must remain in carry-on.';
  if (m.has(a) && m.has(b)) m.set(`${a} ${b}`, `${m.get(a)} ${m.get(b)}`);
}
}

const decode = (s: string) => s.replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Swap whole text nodes that match a known English line. Text inside
 * <script>, <style> and <textarea> is left alone, and so are attributes.
 */
export function nativizeHtml(html: string, lang: Lang): string {
  const dict = UI_NATIVE[lang];
  if (!dict) return html;
  const parts = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<textarea[\s\S]*?<\/textarea>)/i);
  for (let i = 0; i < parts.length; i += 2) {
    parts[i] = parts[i].replace(/>([^<]+)</g, (m, text: string) => {
      const key = norm(decode(text));
      if (!key) return m;
      const v = dict.get(key) ?? (NEW_TRANSLATIONS_LIVE ? UI_NATIVE_PATTERNS.find(([re]) => re.test(key))?.[1][PAGE_LANGS.indexOf(lang as (typeof PAGE_LANGS)[number])] : undefined);
      if (!v) return m;
      const lead = text.match(/^\s*/)![0];
      const trail = text.match(/\s*$/)![0];
      return `>${lead}${escape(v)}${trail}<`;
    });
  }
  return parts.join('');
}
