/**
 * Native-language FAQPage and HowTo structured-data content for hub & tool
 * pages (`airlines`, `countries`, `checklist`, `faq`, `packing-list/*`) across
 * all 7 non-English locales (`es`, `ja`, `fr`, `de`, `pt`, `ko`, `it`).
 */
import type { NonEnLang } from './config';

export interface SimpleFaq {
  q: string;
  a: string;
}

export interface SimpleHowTo {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
}

// ── 1. Airlines hub (/airlines/) ─────────────────────────────────────────────
const AIRLINES_HUB_FAQS: Record<NonEnLang, SimpleFaq[]> = {
  es: [
    {
      q: '¿Cómo funciona la regla 3-1-1 de líquidos en Air France y Singapore Airlines?',
      a: 'Tanto Air France como Singapore Airlines siguen la norma internacional de 100 ml por envase: todos los líquidos, geles y aerosoles en cabina deben caber en una única bolsa transparente con cierre de 1 litro.',
    },
    {
      q: '¿Se pueden llevar fideos instantáneos en vuelos de Singapore Airlines?',
      a: 'Sí, los fideos instantáneos secos en vaso están permitidos en el equipaje de mano. En vuelos de larga distancia, la tripulación puede facilitar agua caliente cuando la señal de cinturones está apagada.',
    },
    {
      q: '¿Cuáles son las normas para baterías externas (power bank) en Air France, Delta y United?',
      a: 'Las baterías portátiles de litio deben viajar siempre en el equipaje de mano y están prohibidas en bodega. El límite estándar es de hasta 100 Wh por unidad (hasta 160 Wh con aprobación previa, solo hasta el 31 de diciembre de 2026; después, la IATA ya no lo admite).',
    },
    {
      q: '¿Emirates entrega auriculares gratuitos a bordo?',
      a: 'Sí, Emirates ofrece auriculares gratuitos en clase Económica y auriculares con cancelación de ruido en clases Business y Primera para su sistema de entretenimiento.',
    },
    {
      q: '¿Cuántos cigarrillos se pueden llevar en vuelos de Lufthansa hacia Alemania o la UE?',
      a: 'Al llegar desde fuera de la Unión Europea, los viajeros mayores de 17 años disponen de una franquicia libre de impuestos de 200 cigarrillos (o 50 puros / 250 g de tabaco).',
    },
    {
      q: '¿Se puede llevar cepillo de dientes eléctrico en British Airways y Air Canada?',
      a: 'Sí, los cepillos eléctricos recargables y las maquinillas de afeitar eléctricas están permitidos tanto en cabina como en equipaje facturado.',
    },
    {
      q: '¿Permite American Airlines llevar altavoces Bluetooth?',
      a: 'Sí, los altavoces Bluetooth portátiles están permitidos en el equipaje de mano. Al contener baterías de ion-litio, se recomienda transportarlos siempre en cabina.',
    },
    {
      q: '¿Se puede llevar un mechero en vuelos de Ryanair?',
      a: 'Sí, la normativa europea permite un único encendedor estándar desechable o de gas por pasajero, siempre transportado en el bolsillo del viajero y nunca dentro de la maleta facturada.',
    },
  ],
  ja: [
    {
      q: 'エールフランスやシンガポール航空での液体物（100mlルール）はどうなっていますか？',
      a: '国際航空基準に従い、機内に持ち込む液体・ジェル・エアゾール類はすべて1容器100ml以下とし、容量1リットル以下の透明な再封可能ジップ袋1枚にまとめる必要があります。',
    },
    {
      q: 'シンガポール航空の機内にカップ麺を持ち込めますか？',
      a: 'はい、乾燥状態のカップ麺は機内持ち込み手荷物として許可されています。長距離路線ではシートベルト着用サイン消灯時に客室乗務員へお湯を依頼できる場合があります。',
    },
    {
      q: 'エールフランス、デルタ航空、ユナイテッド航空のモバイルバッテリー規定は？',
      a: 'モバイルバッテリー等のリチウムイオン電池は預け荷物（受託手荷物）禁止で、必ず機内持ち込みにする必要があります。標準上限は100Wh以下（100〜160Whは航空会社承認が必要。モバイルバッテリーは2027年1月1日からIATAの規則で100Wh以下のみ）です。',
    },
    {
      q: 'エミレーツ航空では機内用イヤホンが無料配布されますか？',
      a: 'はい、エコノミークラスを含む全座席に無料の機内エンターテインメント用ヘッドホンが用意されており、上位クラスではノイズキャンセリング型が提供されます。',
    },
    {
      q: 'ルフトハンザ航空でドイツ・EUへ入国する際のたばこ免税範囲は？',
      a: 'EU圏外からドイツへ到着する17歳以上の旅客は、紙巻たばこ200本（または葉巻50本、刻みたばこ250g）まで免税で持ち込めます。',
    },
    {
      q: 'ブリティッシュ・エアウェイズやエア・カナダで電動歯ブラシは持ち込めますか？',
      a: 'はい、充電式電動歯ブラシや電気シェーバーは機内持ち込み・受託手荷物の両方で持ち込み可能です。',
    },
    {
      q: 'アメリカン航空の機内にBluetoothスピーカーを持ち込めますか？',
      a: 'はい、持ち運び可能なBluetoothスピーカーは機内持ち込み手荷物として許可されています。リチウム電池を内蔵しているため機内持込が推奨されます。',
    },
    {
      q: 'ライアンエアーでライターを機内に持ち込むルールは？',
      a: '使い捨てガスライターは1人1個のみ機内持込可能ですが、バッグの中ではなく必ず身につけて（ポケット等に入れて）搭乗する必要があります。預け入れは禁止です。',
    },
  ],
  fr: [
    {
      q: 'Comment s’applique la règle des 100 ml sur Air France et Singapore Airlines ?',
      a: 'Les deux compagnies appliquent la norme internationale : tous les liquides, aérosols et gels en cabine doivent être contenus dans des flacons de 100 ml maximum regroupés dans un sac plastique transparent refermable d’un litre.',
    },
    {
      q: 'Peut-on emporter des nouilles instantanées sur Singapore Airlines ?',
      a: 'Oui, les nouilles instantanées sèches sont autorisées en bagage cabine. Sur les vols long-courriers, le personnel navigant peut fournir de l’eau chaude hors turbulences.',
    },
    {
      q: 'Quelles sont les règles pour les batteries externes (power bank) sur Air France, Delta et United ?',
      a: 'Les batteries externes au lithium sont strictement interdites en soute et doivent voyager en bagage cabine uniquement, dans la limite standard de 100 Wh par batterie.',
    },
    {
      q: 'Emirates fournit-elle des écouteurs gratuitement à bord ?',
      a: 'Oui, Emirates fournit gratuitement un casque à tous les passagers en classe Économique et des casques à réduction de bruit dans les cabines supérieures.',
    },
    {
      q: 'Quelle est la franchise de cigarettes sur Lufthansa vers l’Allemagne ou l’UE ?',
      a: 'À l’arrivée dans l’UE depuis un pays tiers, les passagers âgés d’au moins 17 ans bénéficient d’une franchise de 200 cigarettes (ou 50 cigares / 250 g de tabac).',
    },
    {
      q: 'Peut-on emporter une brosse à dents électrique sur British Airways et Air Canada ?',
      a: 'Oui, les brosses à dents électriques rechargeables et rasoirs électriques sont autorisés en bagage cabine comme en bagage enregistré.',
    },
    {
      q: 'Peut-on prendre une enceinte Bluetooth à bord avec American Airlines ?',
      a: 'Oui, les enceintes Bluetooth portables sont autorisées en cabine ; en raison de leur batterie au lithium, il est fortement conseillé de les garder en bagage à main.',
    },
    {
      q: 'Peut-on voyager avec un briquet sur Ryanair ?',
      a: 'Oui, un petit briquet jetable standard par passager est autorisé, à condition de le porter sur soi (dans une poche) et jamais dans un bagage en soute.',
    },
  ],
  de: [
    {
      q: 'Wie gilt die 100-ml-Flüssigkeitsregel bei Air France und Singapore Airlines?',
      a: 'Beide Airlines befolgen die internationale Sicherheitsregel: Flüssigkeiten, Gele und Sprays im Handgepäck dürfen maximal 100 ml pro Gefäß enthalten und müssen in einen einzigen 1-Liter-Beutel passen.',
    },
    {
      q: 'Darf man Instant-Nudeln bei Singapore Airlines mitnehmen?',
      a: 'Ja, trockene Becher-Nudeln sind im Handgepäck erlaubt. Auf Langstreckenflügen stellt die Crew bei ruhigem Flug oft heißes Wasser bereit.',
    },
    {
      q: 'Welche Powerbank-Regeln gelten bei Air France, Delta und United?',
      a: 'Powerbanks und lose Lithium-Akkus gehören zwingend ins Handgepäck und sind im Aufgabegepäck streng verboten. Die Standardgrenze liegt bei 100 Wh pro Gerät.',
    },
    {
      q: 'Gibt es bei Emirates kostenlose Kopfhörer an Bord?',
      a: 'Ja, Emirates stellt in allen Klassen kostenlose Kopfhörer für das Bordunterhaltungsprogramm bereit (in höheren Klassen mit Geräuschunterdrückung).',
    },
    {
      q: 'Wie hoch ist die Zigaretten-Freigrenze bei Lufthansa?',
      a: 'Bei der Einreise in die EU aus Nicht-EU-Ländern dürfen Reisende ab 17 Jahren 200 Zigaretten (oder 50 Zigarren bzw. 250 g Tabak) zollfrei einführen.',
    },
    {
      q: 'Darf eine elektrische Zahnbürste bei British Airways und Air Canada mitfliegen?',
      a: 'Ja, wiederaufladbare elektrische Zahnbürsten und Elektrorasierer sind sowohl im Handgepäck als auch im aufgegebenen Koffer erlaubt.',
    },
    {
      q: 'Sind Bluetooth-Lautsprecher bei American Airlines erlaubt?',
      a: 'Ja, tragbare Bluetooth-Lautsprecher sind im Handgepäck gestattet und sollten wegen des integrierten Lithium-Akkus möglichst in der Kabine transportiert werden.',
    },
    {
      q: 'Darf man ein Feuerzeug bei Ryanair mitnehmen?',
      a: 'Ja, ein kleines Standard-Gasfeuerzeug pro Passagier ist erlaubt, muss aber direkt am Körper getragen werden und darf weder ins Aufgabe- noch lose ins Handgepäck.',
    },
  ],
  pt: [
    {
      q: 'Como funciona a regra de 100 ml para líquidos na Air France e Singapore Airlines?',
      a: 'As duas companhias seguem a regra internacional de frascos de até 100 ml na bagagem de mão, acondicionados em uma única embalagem plástica transparente de até 1 litro.',
    },
    {
      q: 'Pode levar macarrão instantâneo na bagagem de mão em voos da Singapore Airlines?',
      a: 'Sim, potes de macarrão instantâneo secos são permitidos na cabine e a tripulação costuma fornecer água quente em voos de longa distância fora de turbulência.',
    },
    {
      q: 'Qual a regra para carregador portátil (power bank) na Air France, Delta e United?',
      a: 'Baterias portáteis de lítio (até 100 Wh no padrão) devem ir exclusivamente na bagagem de mão, sendo estritamente proibidas na mala despachada.',
    },
    {
      q: 'A Emirates fornece fones de ouvido gratuitos durante o voo?',
      a: 'Sim, a Emirates oferece fones gratuitos para todos os passageiros na classe Econômica e modelos com cancelamento de ruído nas classes executiva e primeira.',
    },
    {
      q: 'Qual a cota de cigarros permitida em voos da Lufthansa para a Alemanha/UE?',
      a: 'Viajantes com 17 anos ou mais entrando na União Europeia vindos de fora do bloco podem levar até 200 cigarros (ou 50 charutos / 250 g de tabaco) isentos de impostos.',
    },
    {
      q: 'Pode levar escova de dentes elétrica na British Airways e Air Canada?',
      a: 'Sim, escovas de dente elétricas recarregáveis e barbeadores elétricos são permitidos tanto na bagagem de mão quanto na mala despachada.',
    },
    {
      q: 'Pode embarcar com caixa de som Bluetooth na American Airlines?',
      a: 'Sim, caixas de som Bluetooth portáteis são permitidas na cabine e recomendadas na bagagem de mão por possuírem bateria de íons de lítio.',
    },
    {
      q: 'Pode levar isqueiro em voos da Ryanair?',
      a: 'Sim, a segurança aeroportuária europeia libera um isqueiro comum por passageiro apenas junto ao corpo (no bolso), sendo proibido na mala despachada.',
    },
  ],
  ko: [
    {
      q: '에어프랑스와 싱가포르항공의 기내 액체류(100ml) 규정은 어떻게 되나요?',
      a: '두 항공사 모두 국제 항공 보안 규정에 따라 기내 휴대 수하물 내 모든 액체·젤·에어로졸을 100ml 이하 개별 용기에 담아 1리터 투명 지퍼백 1개에 넣어야 합니다.',
    },
    {
      q: '싱가포르항공 기내에 컵라면을 반입할 수 있나요?',
      a: '네, 건조 상태의 컵라면은 기내 반입이 가능합니다. 장거리 노선에서는 좌석벨트 표시등이 꺼진 순항 중 승무원에게 온수를 요청할 수 있습니다.',
    },
    {
      q: '에어프랑스, 델타항공, 유나이티드항공의 보조배터리 규정은 무엇인가요?',
      a: '보조배터리(파워뱅크)와 리튬 여분 배터리는 위탁수하물(부치는 짐) 반입이 엄격히 금지되며 반드시 기내 수하물로만 반입해야 합니다(표준 100Wh 이하).',
    },
    {
      q: '에미레이트항공 기내에서는 무료 헤드폰이 제공되나요?',
      a: '네, 이코노미 클래스를 포함한 전 좌석 승객에게 기내 엔터테인먼트용 무료 이어폰·헤드폰이 제공됩니다.',
    },
    {
      q: '루프트한자 항공편으로 독일/EU 입국 시 담배 면세 허용량은?',
      a: '만 17세 이상 승객이 비EU 국가에서 출발할 경우 궐련 담배 200개비(또는 시가 50개비 / 잎담배 250g)까지 면세 반입이 가능합니다.',
    },
    {
      q: '영국항공(BA)과 에어캐나다에 전동칫솔을 가져갈 수 있나요?',
      a: '네, 충전식 전동칫솔과 전기면도기는 기내 휴대 수하물 및 위탁수하물 모두 반입할 수 있습니다.',
    },
    {
      q: '아메리칸항공에 블루투스 스피커를 가지고 탈 수 있나요?',
      a: '네, 휴대용 블루투스 스피커는 기내 수하물 반입이 가능하며 리튬 배터리가 내장되어 있어 기내 휴대가 권장됩니다.',
    },
    {
      q: '라이언에어 항공편에 라이터를 반입할 수 있나요?',
      a: '네, 소형 일회용 가스 라이터는 승객당 1개에 한해 가방 속이 아닌 반드시 몸(주머니)에 소지하고 탑승할 수 있습니다. 위탁은 금지됩니다.',
    },
  ],
  it: [
    {
      q: 'Come funziona la regola dei liquidi da 100 ml su Air France e Singapore Airlines?',
      a: 'Entrambe applicano lo standard internazionale: liquidi, gel e aerosol in cabina devono stare in contenitori da massimo 100 ml ciascuno, dentro una busta trasparente richiudibile da 1 litro.',
    },
    {
      q: 'Si possono portare noodles istantanei in volo con Singapore Airlines?',
      a: 'Sì, gli spuntini secchi come i noodles istantanei in tazza sono ammessi in cabina e sulle tratte lunghe l’equipaggio fornisce acqua calda su richiesta.',
    },
    {
      q: 'Quali sono le regole per i power bank su Air France, Delta e United?',
      a: 'Power bank e batterie al litio di ricambio sono vietati in stiva e vanno portati esclusivamente nel bagaglio a mano (limite standard 100 Wh per unità).',
    },
    {
      q: 'Emirates fornisce cuffie gratuite a bordo?',
      a: 'Sì, Emirates mette a disposizione cuffie gratuite in Economy e cuffie con cancellazione attiva del rumore nelle cabine superiori.',
    },
    {
      q: 'Quante sigarette si possono portare in Germania/UE con Lufthansa?',
      a: 'Arrivando nell’UE da paesi extra-UE, i viaggiatori dai 17 anni in su possono introdurre in franchigia fino a 200 sigarette (oppure 50 sigari o 250 g di tabacco).',
    },
    {
      q: 'Si può portare lo spazzolino elettrico su British Airways e Air Canada?',
      a: 'Sì, spazzolini elettrici ricaricabili e rasoi elettrici sono consentiti sia nel bagaglio a mano sia nella valigia da stiva.',
    },
    {
      q: 'Si può portare una cassa Bluetooth su American Airlines?',
      a: 'Sì, gli altoparlanti Bluetooth portatili sono ammessi nel bagaglio a mano ed è consigliato tenerli in cabina per via della batteria al litio integrata.',
    },
    {
      q: 'Si può portare un accendino sui voli Ryanair?',
      a: 'Sì, è consentito un solo piccolo accendino usa e getta per passeggero purché tenuto addosso (in tasca), mai nel bagaglio da stiva.',
    },
  ],
};

export function getAirlineHubFaqs(
  lang: string,
  enFallback: SimpleFaq[],
): SimpleFaq[] {
  if (lang === 'en') return enFallback;
  return AIRLINES_HUB_FAQS[lang as NonEnLang] ?? enFallback;
}

// ── 2. Countries customs hub (/countries/) ───────────────────────────────────
const COUNTRIES_HUB_FAQS: Record<NonEnLang, SimpleFaq[]> = {
  es: [
    {
      q: '¿Se puede llevar melatonina en un vuelo hacia el Reino Unido?',
      a: 'Sí. Aunque en el Reino Unido se venda con receta en farmacias, UK Border Force y MHRA permiten a viajeros extranjeros llevar melatonina para uso personal hasta por 3 meses en su envase original.',
    },
    {
      q: '¿Se permiten bolsas de nicotina (ZYN) o snus en Singapur / Changi?',
      a: 'No. Las bolsas de nicotina, el snus y los cigarrillos electrónicos están estrictamente prohibidos en Singapur; su posesión o ingreso en el aeropuerto Changi conlleva multas severas.',
    },
    {
      q: '¿Puedo llevar fideos instantáneos y frutos secos a Australia?',
      a: 'Sí, siempre que declares TODO alimento en la tarjeta de pasajero al llegar. Frutos secos tostados comerciales y fideos vegetarianos suelen aprobar bioseguridad, pero los extractos de carne pueden confiscarse.',
    },
    {
      q: '¿Puedo llevar un autoinyector EpiPen a Japón?',
      a: 'Sí. La aduana japonesa permite 1 EpiPen personal para emergencias alérgicas sin certificado previo Yakkan Shoumei, siempre acompañado de receta médica.',
    },
    {
      q: '¿Es legal la melatonina al viajar a Francia?',
      a: 'Sí. La melatonina (hasta 1,9 mg por dosis) es de venta libre en farmacias francesas y los viajeros pueden llevar suministro personal de hasta 3 meses.',
    },
    {
      q: '¿Se puede llevar aceite de cocina de Malasia a Singapur?',
      a: 'Sí. Bajo las normas de la Singapore Food Agency (SFA), se permite entrar desde Malasia con hasta 5 kg o 5 litros de aceite de cocina para consumo personal.',
    },
  ],
  ja: [
    {
      q: 'イギリス（ロンドン）への渡航時にメラトニンを持ち込めますか？',
      a: 'はい。英国国内では処方箋薬扱いですが、入国する旅行者が個人使用目的（最大約3ヶ月分）のメラトニンを元のラベル付き容器で携帯することは合法と認められています。',
    },
    {
      q: 'シンガポール（チャンギ空港）にニコチンパウチ（ZYN）や電子たばこを持ち込めますか？',
      a: 'いいえ、厳禁です。シンガポールでは電子たばこ・VAPE・無煙ニコチンパウチの所持・輸入が法律で禁止されており、チャンギ空港での摘発時に高額な罰金が科されます。',
    },
    {
      q: 'オーストラリアにカップ麺やナッツ類を持ち込めますか？',
      a: '市販のロースト済みナッツや海鮮・野菜ベースの乾麺は通過可能な場合がありますが、すべての食品を必ず入国カードで事前申告してください。動物性エキス入り食品は没収対象です。',
    },
    {
      q: '日本にエピペン（EpiPen）を持ち込む際の手続きは？',
      a: 'はい、緊急アレルギー治療用の自己注射薬（エピペン）1本であれば、輸入確認証（旧・薬監証明）なしで日本国内へ携帯持ち込みできます。医師の処方箋コピーの携行を推奨します。',
    },
    {
      q: 'フランス旅行時にメラトニンを持ち込むことはできますか？',
      a: 'はい。フランスでは1錠あたり1.9mg以下のメラトニンが薬局でも市販されており、旅行者も最大3ヶ月分程度の個人用サプリメントを持ち込めます。',
    },
    {
      q: 'マレーシアからシンガポールへ食用油を持ち込めますか？',
      a: 'はい、シンガポール食品庁（SFA）の基準により個人消費目的に限り最大5kg／5リットルまで輸入許可証なしで持ち込み可能です。',
    },
  ],
  fr: [
    {
      q: 'Peut-on emporter de la mélatonine en avion au Royaume-Uni ?',
      a: 'Oui. Bien que soumise à ordonnance dans les pharmacies britanniques, la douane britannique autorise les voyageurs à transporter jusqu’à 3 mois de consommation personnelle dans l’emballage d’origine.',
    },
    {
      q: 'Les sachets de nicotine (ZYN) et cigarettes électroniques sont-ils autorisés à Singapour ?',
      a: 'Non. Les sachets de nicotine, le snus et les vapoteuses sont strictement illégaux à Singapour (aéroport Changi inclus) et passibles de lourdes amendes.',
    },
    {
      q: 'Peut-on rapporter des nouilles instantanées et des noix en Australie ?',
      a: 'Oui à condition de DÉCLARER tout produit alimentaire à la douane australienne. Les noix grillées commerciales passent généralement, tandis que les soupes contenant de la viande peuvent être saisies.',
    },
    {
      q: 'Peut-on entrer au Japon avec un stylo auto-injecteur EpiPen ?',
      a: 'Oui, la douane japonaise autorise 1 EpiPen personnel d’urgence sans certificat Yakkan Shoumei préalable ; gardez l’ordonnance médicale à portée de main.',
    },
    {
      q: 'La mélatonine est-elle légale en France ?',
      a: 'Oui, la mélatonine jusqu’à 1,9 mg par prise est vendue sans ordonnance en pharmacie en France et tolérée jusqu’à 3 mois d’usage personnel à la frontière.',
    },
    {
      q: 'Peut-on transporter de l’huile de cuisine de Malaisie vers Singapour ?',
      a: 'Oui, la Singapore Food Agency autorise jusqu’à 5 kg ou 5 litres d’huile alimentaire pour usage personnel sans permis d’importation.',
    },
  ],
  de: [
    {
      q: 'Darf man Melatonin im Flugzeug nach Großbritannien mitnehmen?',
      a: 'Ja. Obwohl Melatonin in britischen Apotheken verschreibungspflichtig ist, erlauben britische Grenzbehörden Reisenden die Mitnahme eines persönlichen Bedarfs von bis zu 3 Monaten.',
    },
    {
      q: 'Sind Nikotinbeutel (ZYN) oder Snus in Singapur erlaubt?',
      a: 'Nein. Nikotinbeutel, Snus und E-Zigaretten sind in Singapur streng verboten und ziehen bei der Kontrolle am Flughafen Changi hohe Geldstrafen nach sich.',
    },
    {
      q: 'Darf man Instant-Nudeln und Nüsse nach Australien einführen?',
      a: 'Alle Lebensmittel müssen bei der Ankunft in Australien zwingend auf der Einreisekarte deklariert werden. Geröstete Nüsse passieren meist problemlos, Fleischbrühen werden oft beschlagnahmt.',
    },
    {
      q: 'Darf man einen EpiPen nach Japan mitnehmen?',
      a: 'Ja, ein persönlicher EpiPen-Autoinjektor zur Notfallbehandlung von Allergien darf ohne vorherige japanische Sonder-Importgenehmigung (Yakkan Shoumei) eingeführt werden.',
    },
    {
      q: 'Ist die Einfuhr von Melatonin nach Frankreich legal?',
      a: 'Ja, Melatonin bis 1,9 mg je Dosis ist in Frankreich frei verkäuflich; Reisende dürfen einen persönlichen Vorrat für bis zu 3 Monate einführen.',
    },
    {
      q: 'Darf man Speiseöl aus Malaysia nach Singapur mitbringen?',
      a: 'Ja, gemäß den Vorgaben der Singapore Food Agency sind bis zu 5 kg bzw. 5 Liter Speiseöl für den Eigenbedarf genehmigungsfrei zulässig.',
    },
  ],
  pt: [
    {
      q: 'Pode levar melatonina em viagem para o Reino Unido?',
      a: 'Sim. Mesmo exigindo receita nas farmácias locais britânicas, visitantes internacionais podem entrar com suprimento pessoal de até 3 meses na embalagem original.',
    },
    {
      q: 'Pode levar sachês de nicotina (ZYN) ou vape para Singapura?',
      a: 'Não. Sachês de nicotina, snus e cigarros eletrônicos são estritamente proibidos em Singapura, com multas pesadas logo no aeroporto de Changi.',
    },
    {
      q: 'Pode entrar com macarrão instantâneo e castanhas na Austrália?',
      a: 'Sim, desde que você DECLARE todos os alimentos no cartão de entrada australiano. Castanhas industrializadas torradas costumam passar, mas temperos com carne podem ser retidos.',
    },
    {
      q: 'É permitido levar EpiPen ao Japão?',
      a: 'Sim, um autoinjetor EpiPen pessoal para emergências alérgicas pode entrar no Japão sem autorização prévia Yakkan Shoumei, levando a receita médica.',
    },
    {
      q: 'Melatonina é permitida na alfândega da França?',
      a: 'Sim, suplementos com até 1,9 mg por dose são vendidos livremente na França e viajantes podem portar uso pessoal de até 3 meses.',
    },
    {
      q: 'Posso levar óleo de cozinha da Malásia para Singapura?',
      a: 'Sim, a agência sanitária SFA autoriza viajantes entrando pela Malásia a levar até 5 kg ou 5 litros para consumo próprio sem licença prévia.',
    },
  ],
  ko: [
    {
      q: '영국(런던) 입국 시 멜라토닌을 휴대 반입할 수 있나요?',
      a: '네. 영국 약국에서는 처방 의약품으로 분류되지만, 외국인 여행객이 자가 복용 목적(최대 3개월분)의 멜라토닌을 원래 포장 그대로 반입하는 것은 합법입니다.',
    },
    {
      q: '싱가포르 창이공항으로 니코틴 파우치(ZYN)나 전자담배 반입이 가능한가요?',
      a: '아니요, 절대 금지입니다. 싱가포르 법률상 전자담배와 무연 니코틴 파우치(ZYN·스누스) 반입·소지 시 고액의 벌금이 부과됩니다.',
    },
    {
      q: '호주 입국 시 컵라면과 견과류를 가져갈 수 있나요?',
      a: '모든 음식물은 호주 입국 신고서에 반드시 자진 신고해야 합니다. 밀봉·로스팅된 시판 견과류나 채소·해물 라면은 통과될 수 있으나 육류 성분이 포함되면 압수될 수 있습니다.',
    },
    {
      q: '일본에 에피펜(EpiPen) 자가주사기를 가지고 갈 수 있나요?',
      a: '네, 알레르기 응급 치료용 개인 에피펜 1개는 사전 수입확인증(얏칸쇼메이) 없이 일본 세관을 통과할 수 있으며 영문 처방전 소지를 권장합니다.',
    },
    {
      q: '프랑스 입국 시 멜라토닌 보충제는 합법인가요?',
      a: '네, 프랑스 약국에서도 저용량 멜라토닌이 일반 판매되며 여행객은 최대 3개월 개인 복용분을 반입할 수 있습니다.',
    },
    {
      q: '말레이시아에서 싱가포르로 식용유를 가져갈 수 있나요?',
      a: '네, 싱가포르 식품청(SFA) 규정에 따라 개인 소비 목적에 한해 1인당 최대 5kg 또는 5리터까지 별도 허가 없이 반입할 수 있습니다.',
    },
  ],
  it: [
    {
      q: 'Si può portare la melatonina in viaggio nel Regno Unito?',
      a: 'Sì. Sebbene nel Regno Unito sia venduta con ricetta medica in farmacia, la dogana britannica consente ai visitatori di portare fino a 3 mesi di scorta personale nella confezione originale.',
    },
    {
      q: 'I sacchetti di nicotina (ZYN) e le sigarette elettroniche sono ammessi a Singapore?',
      a: 'No. Bustine di nicotina, snus e sigarette elettroniche sono severamente vietati dalla legge di Singapore con pesanti sanzioni già all’aeroporto Changi.',
    },
    {
      q: 'Si possono portare noodles istantanei e frutta secca in Australia?',
      a: 'Tutti gli alimenti vanno dichiarati obbligatoriamente sul modulo d’ingresso australiano. Frutta secca tostata commerciale passa di norma i controlli, mentre brodi di carne possono essere sequestrati.',
    },
    {
      q: 'Si può entrare in Giappone con una penna EpiPen?',
      a: 'Sì, 1 autoiniettore EpiPen personale per emergenze allergiche è ammesso senza certificato Yakkan Shoumei preventivo; porta con te la ricetta medica.',
    },
    {
      q: 'La melatonina è legale in Francia?',
      a: 'Sì, integratori fino a 1,9 mg per dose sono di libera vendita in Francia ed è ammessa la scorta personale fino a 3 mesi alla frontiera.',
    },
    {
      q: 'Posso portare olio da cucina dalla Malesia a Singapore?',
      a: 'Sì, la Singapore Food Agency consente ai viaggiatori provenienti dalla Malesia di introdurre fino a 5 kg o 5 litri per consumo personale.',
    },
  ],
};

export function getCountryHubFaqs(
  lang: string,
  enFallback: SimpleFaq[],
): SimpleFaq[] {
  if (lang === 'en') return enFallback;
  return COUNTRIES_HUB_FAQS[lang as NonEnLang] ?? enFallback;
}

// ── 3. Checklist tool (/checklist/) ──────────────────────────────────────────
const CHECKLIST_HUB_FAQS: Record<NonEnLang, SimpleFaq[]> = {
  es: [
    {
      q: '¿Cómo verifica el Asistente de Equipaje si un objeto cumple las normas TSA?',
      a: 'Consulta nuestra base de más de 210 artículos clasificados según normas oficiales de la TSA, FAA e IATA para indicar si cada objeto está permitido, restringido o prohibido en cabina y bodega.',
    },
    {
      q: '¿Se guardan mis listas de equipaje en servidores externos o son privadas?',
      a: 'Todas las listas se guardan al 100 % en el almacenamiento local de tu navegador y en la URL compartida; nunca enviamos datos personales a servidores externos.',
    },
    {
      q: '¿Cómo se aplica la regla de líquidos 3-1-1 al preparar la lista?',
      a: 'Los líquidos, geles y aerosoles en equipaje de mano deben ir en envases de hasta 100 ml (3,4 oz) dentro de una única bolsa transparente de 1 litro. El asistente marca automáticamente estos límites.',
    },
    {
      q: '¿Dónde deben embalarse las baterías portátiles (power banks)?',
      a: 'Todos los power banks y baterías de litio sueltas deben ir exclusivamente en el equipaje de mano; está prohibido facturarlos en bodega por seguridad aérea.',
    },
  ],
  ja: [
    {
      q: 'パッキング・アシスタントはどのようにTSA・航空安全規則を判定していますか？',
      a: 'TSA・FAA・IATA基準に基づく210種類以上の品目データベースと照合し、機内持ち込みと預け入れそれぞれの「可」「条件付き」「禁止」ステータスを即時に提示します。',
    },
    {
      q: '作成した持ち物リストは外部サーバーに保存されますか？',
      a: 'いいえ、リスト内容は100%お使いのブラウザ内（localStorage）と共有用URLのみに保持され、個人データが外部サーバーへ送信されることはありません。',
    },
    {
      q: '国際線パッキング時の100ml液体物（3-1-1）ルールの注意点は？',
      a: '機内持ち込みの液体・ジェル・クリーム・スプレー類は1容器100ml以下で、1リットルの透明ジップ袋1枚にまとめる必要があります。ツール上でも該当品に注意バッジを表示します。',
    },
    {
      q: 'モバイルバッテリーと予備リチウム電池はどちらの荷物に入れますか？',
      a: 'すべてのモバイルバッテリー・予備リチウム電池は発火防止規則により機内持ち込み専用です。スーツケース（受託手荷物）への預け入れは禁止されています。',
    },
  ],
  fr: [
    {
      q: 'Comment l’assistant vérifie-t-il la conformité bagages TSA et compagnies ?',
      a: 'L’outil interroge plus de 210 articles classés selon les directives TSA, FAA et IATA afin d’afficher immédiatement le statut autorisé, restreint ou interdit en cabine et en soute.',
    },
    {
      q: 'Mes listes de voyage sont-elles stockées sur un serveur externe ?',
      a: 'Non, vos listes sont enregistrées à 100 % localement dans votre navigateur et via lien de partage sans envoi de données personnelles sur serveur.',
    },
    {
      q: 'Comment fonctionne la règle des liquides 3-1-1 dans votre liste ?',
      a: 'Tout liquide, gel ou aérosol emporté en cabine doit tenir dans des flacons de 100 ml maximum réunis dans un seul sac plastique transparent d’un litre.',
    },
    {
      q: 'Où placer les batteries externes et piles au lithium ?',
      a: 'Les batteries externes (power banks) et batteries de rechange doivent voyager impérativement en bagage cabine et sont formellement interdites en soute.',
    },
  ],
  de: [
    {
      q: 'Wie prüft der Packassistent die Sicherheitsvorgaben für mein Gepäck?',
      a: 'Die Checkliste greift auf über 210 klassifizierte Reiseartikel nach TSA-, FAA- und IATA-Regeln zu und zeigt für jeden Artikel den exakten Status für Handgepäck und Koffer.',
    },
    {
      q: 'Werden meine Packlisten auf externen Servern gespeichert?',
      a: 'Nein, alle Eingaben bleiben zu 100 % privat im lokalen Speicher Ihres Browsers oder im teilbaren URL-Parameter und verlassen Ihr Gerät nicht.',
    },
    {
      q: 'Wie berücksichtigt die Liste die 100-ml-Flüssigkeitsregel?',
      a: 'Flüssigkeiten, Gele und Sprays im Handgepäck dürfen pro Behälter maximal 100 ml fassen und müssen gemeinsam in einen durchsichtigen 1-Liter-Beutel passen.',
    },
    {
      q: 'Wo müssen Powerbanks und Ersatzakkus verpackt werden?',
      a: 'Powerbanks und lose Lithium-Akkus gehören aus Brandschutzgründen ausschließlich ins Handgepäck und sind im aufgegebenen Koffer streng verboten.',
    },
  ],
  pt: [
    {
      q: 'Como o Assistente de Mala verifica a conformidade com as regras da TSA?',
      a: 'O sistema consulta nossa base com mais de 210 itens mapeados conforme normas da TSA, FAA e IATA, exibindo na hora o status permitido, restrito ou proibido na cabine e no porão.',
    },
    {
      q: 'Minhas listas de bagagem ficam salvas em servidores externos?',
      a: 'Não. Suas listas são armazenadas 100% no armazenamento local do seu navegador e na URL de compartilhamento, garantindo privacidade total.',
    },
    {
      q: 'Como aplicar a regra 3-1-1 de líquidos ao montar a checklist?',
      a: 'Líquidos, géis, cremes e aerossóis na bagagem de mão devem estar em frascos de até 100 ml (3,4 oz) dentro de um saco plástico transparente de 1 litro.',
    },
    {
      q: 'Onde devem viajar power banks e baterias de lítio extras?',
      a: 'Carregadores portáteis (power banks) e baterias de lítio sobressalentes são permitidos somente na bagagem de mão e estritamente proibidos na mala despachada.',
    },
  ],
  ko: [
    {
      q: '스마트 패킹 도우미는 어떻게 항공 수하물 규정을 확인하나요?',
      a: 'TSA, FAA 및 IATA 규정을 반영한 210여 개 품목 데이터베이스를 조회하여 기내 반입 및 위탁수하물 허용·제한·금지 여부를 실시간으로 안내합니다.',
    },
    {
      q: '작성한 준비물 목록은 외부 서버에 저장되나요?',
      a: '아니요, 모든 체크리스트 데이터는 100% 사용자 브라우저 내부(localStorage)와 공유 URL에만 저장되므로 개인정보가 외부로 전송되지 않습니다.',
    },
    {
      q: '기내 액체류 100ml(3-1-1) 규정은 리스트에서 어떻게 확인하나요?',
      a: '기내 휴대 수하물에 넣는 모든 액체, 젤, 크림, 스프레이는 100ml 이하 용기에 담아 1리터 투명 지퍼백 1개에 넣어야 하며 목록에 주의 배지가 자동 표시됩니다.',
    },
    {
      q: '보조배터리(파워뱅크)와 여분 배터리는 어디에 넣어야 하나요?',
      a: '휴대용 보조배터리와 분리형 리튬 배터리는 화재 안전 규정에 따라 반드시 기내 휴대 수하물로 들고 타야 하며 위탁수하물 반입은 금지됩니다.',
    },
  ],
  it: [
    {
      q: 'Come verifica l’Assistente Bagaglio la conformità alle norme aeree?',
      a: 'Consulta oltre 210 articoli mappati secondo le direttive TSA, FAA e IATA indicando subito cosa è consentito, limitato o vietato in cabina e in stiva.',
    },
    {
      q: 'Le mie liste bagaglio vengono salvate su server esterni?',
      a: 'No, tutte le liste restano al 100% nella memoria locale del tuo browser e nei parametri del link condivisibile, senza invio a server remoti.',
    },
    {
      q: 'Come funziona la regola dei liquidi 100 ml mentre preparo la lista?',
      a: 'Ogni liquido, gel o aerosol nel bagaglio a mano deve stare in contenitori fino a 100 ml riuniti in una singola busta trasparente richiudibile da 1 litro.',
    },
    {
      q: 'Dove vanno messi power bank e batterie al litio di ricambio?',
      a: 'Caricatori portatili e batterie al litio sfuse devono viaggiare esclusivamente nel bagaglio a mano e sono severamente vietati in stiva.',
    },
  ],
};

const CHECKLIST_HOWTO: Record<NonEnLang, SimpleHowTo> = {
  es: {
    name: 'Cómo crear y verificar tu lista de equipaje TSA paso a paso',
    description: 'Genera, comprueba, comparte e imprime tu checklist de viaje conforme a las normas de equipaje en segundos.',
    steps: [
      { name: 'Elige una plantilla rápida', text: 'Carga en un clic listas predefinidas de escapada de fin de semana, vuelo internacional, playa o negocios.' },
      { name: 'Busca y añade artículos reales', text: 'Agrega cualquiera de los 210 artículos de la base TSA o escribe objetos personalizados.' },
      { name: 'Revisa etiquetas de cabina y bodega', text: 'Verifica los avisos de Solo en cabina, Límite 100 ml o Solo facturado.' },
      { name: 'Marca artículos y exporta en PDF', text: 'Controla tu progreso automático y guarda o imprime la lista sin salir del navegador.' },
    ],
  },
  ja: {
    name: '飛行機パッキングチェックリストの作成・確認手順',
    description: 'TSA・航空会社ルールに対応した持ち物チェックリストを数秒で作成・保存・印刷できます。',
    steps: [
      { name: '旅行テンプレートを選択', text: '週末旅行・国際線・ビーチ・出張などのプリセットをワンクリックで読み込みます。' },
      { name: '品目を検索して追加', text: '210種類以上の品目データベースから持っていく荷物をリストに加えます。' },
      { name: '機内・預け入れ区分を確認', text: '各アイテムに表示される「機内のみ」「100ml制限」「預け入れ推奨」のバッジを確認します。' },
      { name: 'チェック完了・印刷／共有', text: '梱包の進捗を管理し、共有リンク作成やPDF印刷ができます。' },
    ],
  },
  fr: {
    name: 'Comment préparer et vérifier votre liste de bagages TSA',
    description: 'Créez, vérifiez, partagez et imprimez votre checklist avion conforme aux règles de sûreté en quelques secondes.',
    steps: [
      { name: 'Choisir un modèle prédéfini', text: 'Chargez d’un clic une liste week-end, vol international, plage ou voyage d’affaires.' },
      { name: 'Rechercher et ajouter vos objets', text: 'Sélectionnez parmi plus de 210 articles vérifiés ou ajoutez vos effets personnels.' },
      { name: 'Contrôler les badges cabine/soute', text: 'Vérifiez instantanément les limites liquides 100 ml et restrictions de batteries.' },
      { name: 'Cocher et imprimer en PDF', text: 'Suivez votre progression et générez une version imprimable propre.' },
    ],
  },
  de: {
    name: 'So erstellen und prüfen Sie Ihre Flug-Packliste in Sekunden',
    description: 'Erstellen, prüfen, teilen und drucken Sie Ihre sichere Gepäck-Checkliste für Handgepäck und Aufgabegepäck.',
    steps: [
      { name: 'Reise-Vorlage auswählen', text: 'Laden Sie mit einem Klick Vorlagen für Kurztrips, Fernreisen, Strandurlaub oder Geschäftsreisen.' },
      { name: 'Reiseartikel suchen und ergänzen', text: 'Fügen Sie geprüfte Gegenstände aus der Datenbank oder eigene Positionen hinzu.' },
      { name: 'Kabinen- und Koffer-Status prüfen', text: 'Beachten Sie Hinweise zu Powerbanks (nur Handgepäck) und 100-ml-Flüssigkeiten.' },
      { name: 'Abhaken, teilen oder drucken', text: 'Speichern Sie automatisch im Browser und drucken Sie die Liste als PDF aus.' },
    ],
  },
  pt: {
    name: 'Como montar e validar sua lista de bagagem passo a passo',
    description: 'Crie, confira regras aéreas, compartilhe e imprima seu checklist de viagem em segundos.',
    steps: [
      { name: 'Escolher um modelo pronto', text: 'Carregue com um toque listas para fim de semana, voo internacional, praia ou trabalho.' },
      { name: 'Adicionar itens do catálogo', text: 'Busque entre mais de 210 itens verificados ou insira itens próprios.' },
      { name: 'Conferir selos de cabine e porão', text: 'Veja na hora o que exige mala de mão, limite de 100 ml ou despacho obrigatório.' },
      { name: 'Marcar itens e imprimir em PDF', text: 'Acompanhe o progresso salvo automaticamente e exporte ou compartilhe o link.' },
    ],
  },
  ko: {
    name: '비행기 짐 싸기 체크리스트 작성 및 규정 확인 방법',
    description: '몇 초 만에 항공 안전 규정에 맞는 여행 준비물 체크리스트를 만들고 공유·인쇄하세요.',
    steps: [
      { name: '원클릭 템플릿 선택', text: '주말 여행, 해외여행, 해변 휴가, 출장 등 맞춤 프리셋을 불러옵니다.' },
      { name: '물품 검색 및 추가', text: 'TSA 규정과 대조한 210개 이상의 품목을 검색해 내 목록에 담습니다.' },
      { name: '기내·위탁 배지 확인', text: '기내 전용, 100ml 액체 제한, 위탁 필수 여부를 한눈에 점검합니다.' },
      { name: '진행률 체크 및 PDF 인쇄', text: '브라우저 자동 저장 기능으로 준비 상태를 추적하고 인쇄용 PDF로 저장합니다.' },
    ],
  },
  it: {
    name: 'Come creare e verificare la tua checklist bagaglio aereo',
    description: 'Genera, controlla, condividi e stampa in pochi secondi una lista viaggio conforme alle regole aeroportuali.',
    steps: [
      { name: 'Scegli un modello rapido', text: 'Carica con un clic le liste preimpostate per weekend, voli internazionali, mare o lavoro.' },
      { name: 'Aggiungi gli articoli reali', text: 'Cerca tra oltre 210 articoli verificati o aggiungi oggetti personalizzati.' },
      { name: 'Controlla cabine, liquidi e batterie', text: 'Verifica subito i limiti da 100 ml e gli oggetti ammessi solo in cabina o in stiva.' },
      { name: 'Spunta e stampa in PDF', text: 'Monitora i progressi in locale e stampa o condividi la tua lista.' },
    ],
  },
};

export function getChecklistHubFaqs(
  lang: string,
  enFallback: SimpleFaq[],
): SimpleFaq[] {
  if (lang === 'en') return enFallback;
  return CHECKLIST_HUB_FAQS[lang as NonEnLang] ?? enFallback;
}

export function getChecklistHowTo(
  lang: string,
  enFallback: SimpleHowTo,
): SimpleHowTo {
  if (lang === 'en') return enFallback;
  return CHECKLIST_HOWTO[lang as NonEnLang] ?? enFallback;
}

// ── 4. General FAQ page schema + native top summary (/faq/) ──────────────────
const CORE_GENERAL_FAQS: Record<NonEnLang, SimpleFaq[]> = {
  es: [
    {
      q: '¿Se puede llevar comida en el equipaje de mano por el control de seguridad?',
      a: 'Sí, los alimentos sólidos (bocadillos, fruta entera, frutos secos, patatas fritas o barritas) están permitidos tanto en cabina como en equipaje facturado. Alimentos líquidos, en gel o cremosos como miel, yogur o crema de cacahuete deben ir en envases de hasta 100 ml en cabina.',
    },
    {
      q: '¿Qué es la regla 3-1-1 de líquidos en los aeropuertos?',
      a: 'La regla 3-1-1 limita cada envase de líquido, aerosol, gel, crema o pasta en el equipaje de mano a 100 ml (3,4 oz) como máximo, agrupados en una sola bolsa transparente con cierre de 1 litro por pasajero.',
    },
    {
      q: '¿Se pueden llevar baterías externas (power banks) en el avión?',
      a: 'Sí, únicamente en el equipaje de mano o junto al asiento. Las baterías de ion-litio y cargadores portátiles están prohibidos en las maletas facturadas en bodega (límite estándar de 100 Wh por unidad).',
    },
    {
      q: '¿Qué cuchillas o maquinillas de afeitar se permiten en el equipaje de mano?',
      a: 'Las maquinillas desechables de cartucho sellado y las afeitadoras eléctricas pueden ir en cabina. En cambio, las hojas sueltas de doble filo, navajas de barbero y cúteres están prohibidos en cabina y deben ir en bodega.',
    },
    {
      q: '¿Se pueden llevar cigarrillos electrónicos y vapers a bordo?',
      a: 'Deben viajar siempre en el equipaje de mano o en el bolsillo; nunca en bodega por riesgo de incendio de batería. Está totalmente prohibido usarlos o cargarlos a bordo, y algunos países como Tailandia o Singapur prohíben su entrada.',
    },
    {
      q: '¿Los medicamentos líquidos y la fórmula para bebés tienen el límite de 100 ml?',
      a: 'No. Los medicamentos líquidos recetados, gotas oftálmicas médicas, leche materna y fórmula infantil en cantidades razonables están exentos del límite de 100 ml tras declararlos en el control de seguridad.',
    },
  ],
  ja: [
    {
      q: '飛行機内に食べ物を持ち込むことはできますか？',
      a: 'おにぎり・パン・お菓子・果物などの固形食品は機内持ち込み・預け入れのどちらも制限なく許可されています。ただし、はちみつ・ジャム・ヨーグルト・スープなど液体・ペースト状食品は国際線の機内持ち込みで100ml以下の制限を受けます。',
    },
    {
      q: '空港の液体物100ml（3-1-1）ルールとは何ですか？',
      a: '国際線などの機内持ち込み手荷物において、すべての液体・ジェル・エアゾール類を100ml（3.4オンス）以下の容器に入れ、1人1枚・容量1リットル以下の透明ジップ付きプラスチック袋にまとめる規則です。',
    },
    {
      q: 'モバイルバッテリー（パワーバンク）は預け荷物と機内どちらですか？',
      a: 'モバイルバッテリーおよび予備リチウム電池は発火防止のため預け荷物（受託手荷物）には一切入れられません。必ず機内持ち込み手荷物または手元に携帯してください（通常100Wh以下）。',
    },
    {
      q: 'カミソリ・シェーバーは機内に持ち込めますか？',
      a: 'T字カミソリ（安全替刃一体型）や電気シェーバーは機内持ち込み可能です。ただし、一枚刃のカミソリ替刃単体や折りたたみ式理容カミソリ・カッターナイフは保安検査で禁止されており、預け荷物に入れる必要があります。',
    },
    {
      q: '電子たばこ・VAPEの飛行機持ち込みルールは？',
      a: 'リチウム電池を内蔵しているため、必ず機内持ち込み手荷物またはポケットに入れて搭乗し、機内での使用・充電は厳禁です。またタイやシンガポール等では持ち込み自体が違法となる場合があります。',
    },
    {
      q: '処方薬や赤ちゃんの粉ミルク・液体ミルクに100ml制限はありますか？',
      a: 'いいえ。医療上必要な処方液剤、点眼薬、搾母乳や乳児用液体ミルクなどは必要量に限り100ml制限の対象外となり、保安検査員へ事前申告することで機内に持ち込めます。',
    },
  ],
  fr: [
    {
      q: 'Peut-on emporter de la nourriture au contrôle de sûreté et en cabine ?',
      a: 'Oui, les aliments solides (sandwichs, fruits entiers, biscuits, chips) sont autorisés en cabine et en soute. Les aliments liquides ou tartinables comme le miel, le yaourt ou les confitures restent limités à 100 ml par contenant en bagage à main.',
    },
    {
      q: 'En quoi consiste la règle des liquides 3-1-1 (100 ml) ?',
      a: 'Chaque flacon de liquide, gel, crème ou aérosol transporté en bagage cabine ne doit pas dépasser 100 ml (3,4 oz) et tous les flacons doivent tenir dans un unique sac plastique transparent refermable d’un litre par passager.',
    },
    {
      q: 'Où doit-on ranger une batterie externe (power bank) en avion ?',
      a: 'Les batteries externes et piles au lithium de secours doivent impérativement voyager en bagage cabine ou sous le siège ; elles sont strictement interdites en soute jusqu’à 100 Wh standard.',
    },
    {
      q: 'Quels rasoirs sont autorisés dans le bagage cabine ?',
      a: 'Les rasoirs jetables à tête scellée et rasoirs électriques sont acceptés en cabine. En revanche, les lames de rasoir amovibles et coupe-choux doivent voyager exclusivement en bagage enregistré.',
    },
    {
      q: 'Peut-on prendre une cigarette électronique ou vapoteuse en avion ?',
      a: 'Oui, uniquement en cabine ou sur soi (jamais en soute), sans l’utiliser ni la recharger à bord. Attention aux interdictions nationales strictes comme à Singapour ou en Thaïlande.',
    },
    {
      q: 'Les médicaments liquides et le lait pour bébé sont-ils limités à 100 ml ?',
      a: 'Non : les médicaments liquides sur ordonnance, collyres médicaux et préparations pour nourrissons bénéficient d’une dérogation en cabine à condition d’être déclarés au poste d’inspection.',
    },
  ],
  de: [
    {
      q: 'Darf man Essen mit durch die Sicherheitskontrolle ins Flugzeug nehmen?',
      a: 'Ja, feste Lebensmittel wie Brote, Obst, Nüsse oder Chips sind im Handgepäck und Koffer erlaubt. Streichfähige oder flüssige Speisen wie Honig, Joghurt oder Marmelade unterliegen im Handgepäck dem 100-ml-Limit.',
    },
    {
      q: 'Was besagt die 3-1-1-Flüssigkeitsregel im Handgepäck?',
      a: 'Alle Flüssigkeiten, Gele, Pasten und Sprays im Handgepäck dürfen pro Flakon maximal 100 ml enthalten und müssen zusammen in einen transparenten 1-Liter-Zip-Beutel passen.',
    },
    {
      q: 'Müssen Powerbanks ins Handgepäck oder in den Koffer?',
      a: 'Powerbanks und lose Lithium-Akkus gehören aus Brandschutzgründen ausschließlich ins Handgepäck (Standardlimit 100 Wh) und dürfen niemals in den aufgegebenen Koffer.',
    },
    {
      q: 'Welche Rasierer sind im Handgepäck erlaubt?',
      a: 'Einwegrasierer mit fest verbauten Systemklingen und Elektrorasierer dürfen ins Handgepäck. Lose Sicherheitsrasierklingen und klassische Rasiermesser gehören zwingend in den Aufgabegepäckkoffer.',
    },
    {
      q: 'Darf man E-Zigaretten und Vapes im Flugzeug mitnehmen?',
      a: 'Ja, ausschließlich im Handgepäck oder am Körper (nicht im Aufgabegepäck). Aufladen und Konsum an Bord sind verboten; in Ländern wie Singapur oder Thailand herrscht zudem Einfuhrverbot.',
    },
    {
      q: 'Gelten die 100 ml auch für flüssige Medikamente und Babynahrung?',
      a: 'Nein. Notwendige flüssige Arzneien sowie Babymilch und Babybrei sind von der 100-ml-Grenze befreit, müssen an der Kontrolle jedoch separat vorgelegt werden.',
    },
  ],
  pt: [
    {
      q: 'Pode levar comida na bagagem de mão e passar pela inspeção aeroportuária?',
      a: 'Sim, alimentos sólidos (sanduíches, frutas, salgadinhos e biscoitos) são liberados tanto na bagagem de mão quanto na despachada. Alimentos líquidos, cremosos ou pastosos como mel e iogurte seguem o limite de 100 ml na cabine internacional.',
    },
    {
      q: 'Como funciona a regra 3-1-1 dos líquidos em voos internacionais?',
      a: 'Todo líquido, gel, creme ou aerossol transportado na cabine deve estar em embalagens individuais de até 100 ml (3,4 oz), reunidas em um único saco plástico transparente com fecho de até 1 litro.',
    },
    {
      q: 'Power bank vai na bagagem de mão ou na mala despachada?',
      a: 'Carregadores portáteis (power banks) e baterias de lítio avulsas devem ir obrigatoriamente na bagagem de mão (limite padrão de 100 Wh), sendo proibidos na mala despachada.',
    },
    {
      q: 'Quais aparelhos e lâminas de barbear são permitidos na mala de mão?',
      a: 'Aparelhos descartáveis com lâmina fixa em cartucho plástico e barbeadores elétricos passam na cabine. Lâminas soltas de dois gumes e navalhas profissionais exigem despacho obrigatório.',
    },
    {
      q: 'Pode levar cigarro eletrônico (vape) no avião?',
      a: 'Pelas normas aeronáuticas, vapes devem viajar apenas na bagagem de mão ou bolso (nunca despachados), com uso e recarga proibidos a bordo. Atenção: Brasil proíbe importação comercial e países como Singapura e Tailândia banem a entrada.',
    },
    {
      q: 'Remédios líquidos e fórmulas infantis respeitam o limite de 100 ml?',
      a: 'Não: medicamentos líquidos essenciais, colírios e leite ou fórmula para bebês em quantidades necessárias à viagem são isentos do teto de 100 ml mediante declaração no raio-X.',
    },
  ],
  ko: [
    {
      q: '비행기 기내 수하물에 음식을 가지고 탈 수 있나요?',
      a: '네, 샌드위치·과자·빵·신선한 과일 등 고체 음식은 기내 및 위탁수하물 모두 반입할 수 있습니다. 다만 꿀, 요거트, 잼, 소스 같은 액체·젤류 식품은 국제선 기내 반입 시 100ml 이하 용기 규정이 적용됩니다.',
    },
    {
      q: '공항 액체류 100ml(3-1-1) 규정이란 무엇인가요?',
      a: '국제선 기내에 반입하는 모든 액체·스프레이·젤·크림류는 개당 100ml(3.4온스) 이하 용기에 담아 1리터 이하 투명 지퍼백 1개에 넣어 검색대를 통과해야 합니다.',
    },
    {
      q: '보조배터리(파워뱅크)는 위탁수하물로 부칠 수 있나요?',
      a: '아니요, 리튬이온 보조배터리와 여분 배터리는 화재 위험 때문에 위탁수하물 반입이 엄격히 금지됩니다. 표준 100Wh 이하 제품에 한해 반드시 기내 휴대 수하물로 소지하세요.',
    },
    {
      q: '면도기와 면도날은 기내 반입이 되나요?',
      a: '일회용 카트리지 면도기와 전기면도기는 기내 반입이 가능합니다. 반면 분리된 양날 면도날과 일자형 면도칼은 보안 위험 물품이므로 반드시 위탁수하물로 부쳐야 합니다.',
    },
    {
      q: '전자담배·액상형 베이프의 항공 반입 규정은?',
      a: '전자담배는 배터리 안전 규정상 반드시 기내 휴대(또는 주머니 소지)만 가능하며 위탁은 금지됩니다. 기내 흡연·충전은 불법이며 태국·싱가포르 등은 반입 자체를 금지합니다.',
    },
    {
      q: '처방 액상약이나 아기 분유·모유도 100ml 제한을 받나요?',
      a: '아니요, 처방 액체약, 안약, 유아용 분유 및 모유는 여행 중 필요한 적정 수량에 한해 100ml 제한에서 면제되므로 보안검색 시 별도로 신고하면 반입할 수 있습니다.',
    },
  ],
  it: [
    {
      q: 'Si può portare cibo attraverso i controlli di sicurezza in aereo?',
      a: 'Sì, i cibi solidi (panini, frutta intera, snack, patatine, barrette) sono consentiti sia in cabina sia in stiva. Alimenti liquidi o spalmabili come miele, yogurt o marmellate devono restare in vasetti da massimo 100 ml nel bagaglio a mano.',
    },
    {
      q: 'Cos’è la regola dei liquidi 3-1-1 (100 ml) in aeroporto?',
      a: 'Tutti i liquidi, gel, creme e aerosol portati nel bagaglio a mano devono stare in contenitori singoli da massimo 100 ml inseriti in una sola bustina trasparente richiudibile da 1 litro per passeggero.',
    },
    {
      q: 'I power bank vanno nel bagaglio a mano o in stiva?',
      a: 'Esclusivamente nel bagaglio a mano. Caricatori portatili e batterie al litio sfuse sono vietati in stiva per motivi antincendio (limite standard 100 Wh per unità).',
    },
    {
      q: 'Quali rasoi sono ammessi nel bagaglio a mano?',
      a: 'I rasoi usa e getta con testina fissa e i rasoi elettrici passano i controlli in cabina. Al contrario, lamette sciolte a doppio taglio e rasoi a mano libera devono viaggiare in stiva.',
    },
    {
      q: 'Si possono portare sigarette elettroniche a bordo?',
      a: 'Vanno tenute obbligatoriamente nel bagaglio a mano o addosso (mai in stiva), con divieto assoluto di uso o ricarica in volo. Attenzione ai divieti di ingresso in paesi come Singapore e Thailandia.',
    },
    {
      q: 'Farmaci liquidi e latte per neonati rispettano il limite dei 100 ml?',
      a: 'No: medicinali liquidi prescritti, colliri e latte artificiale o materno per il viaggio sono esenti dal tetto di 100 ml se dichiarati separatamente al controllo ai raggi X.',
    },
  ],
};

export function getLocalizedGeneralFaqs(
  lang: string,
  enFallback: SimpleFaq[],
): SimpleFaq[] {
  if (lang === 'en') return enFallback;
  return CORE_GENERAL_FAQS[lang as NonEnLang] ?? enFallback;
}

// ── 5. Packing-list templates (/packing-list/<slug>/) ────────────────────────
export interface LocalizedPackingData {
  tagline: string;
  quickAnswer: string;
  howToDesc: string;
  steps: Array<{ title: string; desc: string }>;
  faqs: SimpleFaq[];
}

const PACKING_TEMPLATES_LOCALE: Record<
  NonEnLang,
  Record<string, LocalizedPackingData>
> = {
  es: {
    'weekend-trip': {
      tagline: 'Guía ultraligera solo con equipaje de mano para 2–3 días',
      quickAnswer: 'Para una escapada de 2 a 3 días, empaca 3 camisetas, 1 pantalón extra, líquidos de viaje (≤100 ml en bolsa de 1 litro), cargador y power bank (<100 Wh) dentro de una maleta de cabina de 55×35×23 cm para evitar cargos de facturación.',
      howToDesc: 'Lista paso a paso para viajes cortos de fin de semana sin facturar equipaje.',
      steps: [
        { title: 'Elige mochila o trolley de cabina', desc: 'Usa equipaje compatible con el medidor estándar de cabina (55×35×23 cm).' },
        { title: 'Agrupa los líquidos en 100 ml', desc: 'Coloca pasta dental, gel y perfume de hasta 100 ml en una bolsa transparente de 1 litro.' },
        { title: 'Guarda electrónica y baterías en cabina', desc: 'Mantén portátil y power bank accesibles para el control de seguridad.' },
        { title: 'Comprime la ropa y verifica documentos', desc: 'Enrolla prendas en cubos organizadores y guarda pasaporte y medicinas a mano.' },
      ],
      faqs: [
        { q: '¿Puedo llevar bolsa de fin de semana y artículo personal gratis?', a: 'La mayoría de aerolíneas tradicionales permiten 1 maleta de mano en compartimento superior y 1 mochila pequeña bajo el asiento; en tarifas económicas básicas de bajo coste conviene confirmar las medidas exactas.' },
        { q: '¿Qué artículos de aseo están exentos del límite de 100 ml?', a: 'Artículos sólidos como jabón en barra, desodorante en barra sólido y champú sólido no cuentan como líquidos y viajan sin límite de tamaño en cabina.' },
        { q: '¿Dónde debo guardar el ordenador portátil y el cargador portátil?', a: 'Tanto portátiles como power banks deben viajar en tu equipaje de mano o artículo personal para pasar el escáner y cumplir las normas de seguridad con litio.' },
      ],
    },
    'business-trip': {
      tagline: 'Lista ejecutiva para viajes corporativos y protección tecnológica',
      quickAnswer: 'En viajes de trabajo lleva traje en funda portatrajes o trolley de cabina, portátil accesible, power bank (<100 Wh) en mano, adaptador universal y artículos de higiene de hasta 100 ml.',
      howToDesc: 'Checklist profesional optimizada para reuniones ejecutivas y traslados rápidos.',
      steps: [
        { title: 'Prepara portatrajes sin arrugas', desc: 'Protege chaquetas y camisas en fundas ligeras.' },
        { title: 'Ordena portátil y cargadores', desc: 'Reúne cables, puntero de presentación y power bank en una funda de acceso rápido.' },
        { title: 'Revisa colonia y líquidos de aseo', desc: 'Limita colonias y lociones a frascos de 100 ml si viajas solo con equipaje de mano.' },
        { title: 'Verifica documentación y enchufes', desc: 'Comprueba adaptadores de destino, pasaporte y credenciales corporativas.' },
      ],
      faqs: [
        { q: '¿Puedo llevar funda portatrajes como equipaje de mano en viajes de negocios?', a: 'Sí, la mayoría de aerolíneas aceptan una funda portatrajes plegable estándar como tu pieza principal de equipaje de mano si cumple las medidas totales de cabina.' },
        { q: '¿Puedo facturar el portátil de empresa o las baterías?', a: 'Las baterías portátiles de litio están prohibidas en bodega y los portátiles deben llevarse siempre en cabina para evitar daños, robos y riesgos térmicos.' },
        { q: '¿Qué normas aplican a colonias y lociones en maleta ejecutiva?', a: 'Todo perfume, aftershave o gel de peinado en cabina está limitado a envases de 100 ml dentro de la bolsa transparente de 1 litro.' },
      ],
    },
    'international-trip': {
      tagline: 'Guía maestra para vuelos internacionales, aduanas y largas distancias',
      quickAnswer: 'Para vuelos internacionales prepara pasaporte con 6+ meses de vigencia, visado/ETA, medicamentos con receta en envase original, power banks (<100 Wh) en cabina, adaptador universal y líquidos ≤100 ml.',
      howToDesc: 'Lista completa verificada contra controles aduaneros y normas aéreas internacionales.',
      steps: [
        { title: 'Comprueba pasaporte, visados y divisas', desc: 'Asegura más de 6 meses de validez y declara efectivo superior a 10.000 USD si aplica.' },
        { title: 'Prepara medicamentos en cabina', desc: 'Conserva recetas y etiquetas originales dentro del equipaje de mano.' },
        { title: 'Separa electrónica y AirTags', desc: 'Baterías en cabina; rastreadores CR2032 permitidos en maleta facturada.' },
        { title: 'Evita alimentos restringidos en aduanas', desc: 'Consume fruta fresca y snacks cárnicos antes de pasar control fronterizo.' },
      ],
      faqs: [
        { q: '¿Qué vigencia mínima de pasaporte piden los vuelos internacionales?', a: 'Numerosos países exigen al menos 6 meses de vigencia restante desde la fecha de llegada o salida prevista.' },
        { q: '¿Puedo llevar medicamentos recetados en vuelos internacionales?', a: 'Sí, en envases originales etiquetados con receta médica, siempre en equipaje de mano y declarando fórmulas líquidas superiores a 100 ml.' },
        { q: '¿Se permite fruta o snacks de carne al llegar a otro país?', a: 'Aunque superen la seguridad al salir, aduanas de EE. UU., Australia, Japón o la UE confiscan fruta fresca y productos cárnicos no declarados.' },
      ],
    },
    'beach-vacation': {
      tagline: 'Equipaje para vacaciones de playa: protector solar, snorkel y batería',
      quickAnswer: 'Empaca protectores solares en loción o spray mayores a 100 ml en la maleta facturada, lleva barras sólidas o botes ≤100 ml en cabina, equipo de snorkel y gafas en funda.',
      howToDesc: 'Prepara tus vacaciones de playa cumpliendo las normas de aerosoles y líquidos.',
      steps: [
        { title: 'Separa protectores solares en spray y loción', desc: 'Solo envases ≤100 ml pasan en cabina; botes familiares de 200 ml van a bodega.' },
        { title: 'Protege electrónica de arena y agua', desc: 'Guarda móviles y baterías externas (<100 Wh) en bolsas estancas en cabina.' },
        { title: 'Empaca equipo ligero de snorkel', desc: 'Gafas y tubo caben en cabina; aletas largas convienen en maleta facturada.' },
      ],
      faqs: [
        { q: '¿Se permiten botes grandes de protector solar en spray en el equipaje de mano?', a: 'No: los protectores solares en spray o crema mayores de 100 ml (3,4 oz) deben facturarse en bodega; solo envases pequeños o barras sólidas pasan en cabina.' },
        { q: '¿Puedo llevar gafas y tubo de snorkel en la maleta de mano?', a: 'Sí, las máscaras de buceo y tubos de snorkel están permitidos sin problemas en equipaje de mano y bodega.' },
        { q: '¿Dónde debe ir el altavoz Bluetooth para la playa?', a: 'Al contener batería de litio recargable, es recomendable llevarlo en cabina dentro del equipaje de mano.' },
      ],
    },
    'camping-trip': {
      tagline: 'Guía de equipaje de camping: piquetas, hornillos y prohibiciones de gas',
      quickAnswer: 'En viajes de acampada, facturar siempre piquetas metálicas, varillas y navajas; hornillos solo vacíos y sin rastro de combustible; bombonas de gas propano/butano estrictamente PROHIBIDAS en todo avión.',
      howToDesc: 'Evita confiscaciones de material de montaña en el aeropuerto cumpliendo las normas FAA/TSA.',
      steps: [
        { title: 'Factura piquetas, bastones y multiusos', desc: 'Cualquier punta metálica o filo está prohibido en el equipaje de mano.' },
        { title: 'Descarta cartuchos de gas presurizado', desc: 'Nunca empaques bombonas de propano o butano; cómpralas siempre en destino.' },
        { title: 'Limpia hornillos sin olor a combustible', desc: 'Un hornillo usado con restos o vapores de combustible será retenido en bodega.' },
      ],
      faqs: [
        { q: '¿Se pueden llevar piquetas de tienda de campaña en equipaje de mano?', a: 'No. Las piquetas metálicas y bastones de senderismo se consideran objetos punzantes y deben facturarse obligatoriamente en bodega.' },
        { q: '¿Está permitido embarcar cartuchos de gas para hornillo?', a: 'No. Las bombonas de propano, butano o gas de camping están prohibidas en todo vuelo comercial tanto en cabina como en bodega.' },
        { q: '¿Dónde deben ir las linternas frontales recargables?', a: 'Las baterías de litio sueltas deben ir en el equipaje de mano con protección frente a encendido accidental.' },
      ],
    },
    'family-vacation': {
      tagline: 'Checklist familiar: leche infantil, carritos y medicamentos de viaje',
      quickAnswer: 'Fórmula infantil, leche materna y potitos están EXENTOS del límite de 100 ml en cabina al declararlos; casi todas las aerolíneas facturan gratis 1 carrito plegable y 1 silla de coche.',
      howToDesc: 'Organiza vuelos en familia con bebés y niños pequeños sin imprevistos en el filtro.',
      steps: [
        { title: 'Separa líquidos y alimentos de bebé', desc: 'Coloca fórmula, leche materna y geles fríos en bolsa accesible para revisión en seguridad.' },
        { title: 'Verifica silla de coche y carrito gratis', desc: 'Comprueba la entrega gratuita en mostrador o puerta de embarque.' },
        { title: 'Lleva snacks sólidos y botiquín infantil', desc: 'Incluye galletas, antitérmicos y auriculares infantiles en el equipaje de mano.' },
      ],
      faqs: [
        { q: '¿La leche materna y la fórmula infantil superan el límite de 100 ml en cabina?', a: 'Sí: la fórmula, leche materna, potitos y bolsas de hielo para mantenerlos fríos están exentos del límite de 100 ml si se declaran al control.' },
        { q: '¿Cobran las aerolíneas por facturar carrito o silla infantil?', a: 'No, la mayoría de compañías aéreas permiten transportar gratuitamente 1 carrito plegable y 1 silla infantil por niño.' },
        { q: '¿Se pueden llevar toallitas húmedas y medicamentos pediátricos en cabina?', a: 'Sí, las toallitas no tienen restricción y los jarabes infantiles necesarios pasan declarados junto al equipaje médico.' },
      ],
    },
  },
  ja: {
    'weekend-trip': {
      tagline: '2〜3日向け・機内持ち込み完結パッキングガイド',
      quickAnswer: '2〜3日の週末旅行なら、トップス3着・ボトム1着・100ml以下の旅行用アメニティ（1L透明袋）、モバイルバッテリー（100Wh未満・機内のみ）を標準機内サイズに収めることで預け入れ手数料を節約できます。',
      howToDesc: '機内持ち込み手荷物だけで完結する週末旅行のパッキング手順です。',
      steps: [
        { title: '機内持込サイズのバッグを選ぶ', desc: '航空会社規定（目安55×35×23cm）に収まる機内バッグを用意します。' },
        { title: '液体物を100ml以下に分ける', desc: '国際線の場合は100ml以下容器を1リットル透明ジップ袋にまとめます。' },
        { title: 'PC・モバイルバッテリーを上部へ', desc: '保安検査で出しやすい位置に電子機器とバッテリーを収納します。' },
        { title: '衣類圧縮と貴重品確認', desc: 'パスポート・常備薬を手荷物ポケットに入れて完了です。' },
      ],
      faqs: [
        { q: '週末旅行で機内持ち込みバッグと身の回り品2個を無料で持ち込めますか？', a: '大手航空会社の標準運賃では頭上収納用バッグ1個と座席下バッグ1個が無料です。LCC（ライアンエアー等）では座席下小型バッグのみ無料の場合があるため事前の規程確認をおすすめします。' },
        { q: '100mlルール対象外の固形アメニティは何ですか？', a: '固形石鹸、スティック型デオドラント、固形シャンプーバーなどは液体扱いにならず容量制限なしで持ち込めます。' },
        { q: 'ノートPCとモバイルバッテリーはどこに入れますか？', a: 'どちらも機内持ち込み手荷物に入れます。特にモバイルバッテリーは預け入れが法律で禁止されています。' },
      ],
    },
    'business-trip': {
      tagline: '出張・ビジネス向けスーツ保護＆IT機器チェックリスト',
      quickAnswer: '出張ではシワ対策のスーツケース／ガーメントバッグ、ノートPC、機内持込専用モバイルバッテリー、変換プラグ、100ml以下の身だしなみ用品を優先して準備しましょう。',
      howToDesc: '会議や移動をスムーズにするビジネス出張向けの手荷物準備ガイドです。',
      steps: [
        { title: 'スーツ・シャツを保護する', desc: 'ガーメントカバーや折りたたみボードでシワを防ぎます。' },
        { title: 'PC・充電ケーブルを一箇所にまとめる', desc: '保安検査で取り出しやすいポーチにまとめます。' },
        { title: '液体グルーミング品を100ml以下に', desc: '香水や整髪料は機内持ち込みなら100ml以下に調整します。' },
        { title: '変換プラグ・渡航書類を最終確認', desc: 'パスポート・法人カード・電源アダプターを手荷物ポケットに入れます。' },
      ],
      faqs: [
        { q: '出張でガーメントバッグを機内持ち込みにできますか？', a: 'はい、多くの航空会社で規定サイズ内に折りたためるガーメントバッグは機内持ち込み手荷物1個として認められています。' },
        { q: '会社のノートPCを預け入れスーツケースに入れてもいいですか？', a: '衝撃による破損や盗難リスクに加えリチウム電池保護のため、必ず機内持ち込み手荷物で携帯してください。' },
        { q: 'ビジネス出張での香水やシェービングフォームの基準は？', a: '機内持ち込みでは100ml（3.4oz）以下の容器に限り1L透明袋に入れて携行可能です。' },
      ],
    },
    'international-trip': {
      tagline: '国際線・長距離フライト向け 税関＆手荷物マスターガイド',
      quickAnswer: '海外旅行では残存有効期間6ヶ月以上のパスポート、処方薬（英語説明書推奨）、機内持ち込み専用のモバイルバッテリー、変換プラグ、100ml以下の液体物を確実に確認しましょう。',
      howToDesc: '海外入国時の検疫・税関規制と航空機保安基準を網羅した国際線チェックリストです。',
      steps: [
        { title: 'パスポート残存有効期間・ビザ確認', desc: '多くの渡航先で6ヶ月以上の残存期間と事前電子渡航認証が必要です。' },
        { title: '常備薬・処方薬を機内バッグへ', desc: '元箱のまま持ち込み、100ml超の医療液体は検査員へ申告します。' },
        { title: '電子機器と紛失防止タグを整理', desc: '予備電池は機内のみ、CR2032型AirTagは預け荷物でも利用可能です。' },
        { title: '検疫禁止食品を持ち込まない', desc: '生鮮果物や肉類は入国前までに機内で消費または廃棄してください。' },
      ],
      faqs: [
        { q: '国際線で必要なパスポートの残存有効期間はどのくらいですか？', a: '多くの国では帰国予定日または入国日から6ヶ月以上の残存期間を要件としています。' },
        { q: '処方薬を国際線の機内に持ち込む際の注意点は？', a: '必ず機内手荷物に入れ、処方ラベル付き元容器と英文の薬剤証明書・処方箋コピーを携帯すると税関検査がスムーズです。' },
        { q: '機内に残った果物や肉製品のお菓子をそのまま入国できますか？', a: '米国・日本・豪州などでは動物・植物検疫により生鮮果物や肉加工品の持ち込みが厳禁であり、無申告の場合は高額な罰則対象となります。' },
      ],
    },
    'beach-vacation': {
      tagline: 'ビーチ・リゾート旅行向け 日焼け止め＆マリン用品リスト',
      quickAnswer: 'ビーチ旅行では大容量（100ml超）の日焼け止めスプレーやローションを預け入れ荷物に入れ、機内には100ml以下またはスティック型日焼け止め・防水ケース・バッテリーを持ち込みます。',
      howToDesc: 'スプレー規制や水際での電子機器保護を押さえたリゾートパッキング手順です。',
      steps: [
        { title: '日焼け止め容量を確認する', desc: '100ml超のスプレー・乳液は預け荷物に、100ml以下またはスティックは機内へ。' },
        { title: 'スマホ・バッテリーを防水対策', desc: 'モバイルバッテリーは必ず機内持ち込み手荷物に入れます。' },
        { title: 'シュノーケル用品を梱包', desc: 'マスクやシュノーケルは機内可、長いフィンは預け荷物へ。' },
      ],
      faqs: [
        { q: '大きいサイズの日焼け止めスプレーを機内に持ち込めますか？', a: 'いいえ。100ml（3.4oz）を超える液体・スプレー式日焼け止めは機内持ち込み不可のため、必ず預け入れ荷物（受託手荷物）に入れてください。' },
        { q: 'シュノーケルマスクやフィンは飛行機に持ち込めますか？', a: 'マスクとシュノーケルは機内・預けともに可能ですが、長いフィンは機内サイズ上限を超えるため預け入れが安心です。' },
        { q: 'ビーチ用Bluetoothスピーカーは預け荷物に入れられますか？', a: 'リチウムイオン電池を内蔵しているため、航空会社の安全指針に従い機内持ち込みをおすすめします。' },
      ],
    },
    'camping-trip': {
      tagline: 'キャンプ・アウトドア飛行機旅行向け ペグ・燃料規制ガイド',
      quickAnswer: '空路キャンプでは金属ペグ・トレッキングポール・ナイフを必ず預け荷物にし、ストーブ類は燃料と臭いを完全除去した上で預けます。キャンプ用ガス缶は機内・預けとも全面禁止です。',
      howToDesc: '登山・キャンプ用品の空港保安検査での没収を防ぐ準備チェックリストです。',
      steps: [
        { title: 'ペグ・ポール・ナイフは預け荷物へ', desc: '先端が尖った金属製アウトドア用品は機内持ち込み禁止です。' },
        { title: 'ガス缶・着火剤は絶対に入れない', desc: 'プロパン／ブタンガス缶や高圧燃料ボンベは全面禁止のため現地購入します。' },
        { title: 'バーナーの燃料残渣を完全に洗浄', desc: '燃料臭が残るストーブは保安検査で没収対象となります。' },
      ],
      faqs: [
        { q: 'テントの金属ペグや登山ストックは機内持ち込みできますか？', a: 'いいえ、先端が尖り凶器となり得るため、金属・硬質ペグやトレッキングポールは機内持ち込み禁止（預け入れ専用）です。' },
        { q: 'キャンプ用CB缶・OD缶（ガスボンベ）を飛行機で運べますか？', a: 'いいえ。引火性高圧ガスに該当するため、未使用・使用済みを問わず機内・預け荷物ともに全面禁止です。' },
        { q: '充電式LEDランタンやヘッドライトはどう運びますか？', a: 'リチウムイオン電池内蔵品や予備電池は電源をオフ・保護した状態で機内手荷物に入れるのが安全です。' },
      ],
    },
    'family-vacation': {
      tagline: '子連れ・家族旅行向け 液体ミルク・ベビーカー＆機内対策',
      quickAnswer: '粉ミルク・液体ミルク・母乳・離乳食は100ml制限の対象外として必要量を機内に持ち込めます。多くの航空会社では折りたたみ式ベビーカー1台とチャイルドシート1台を無料で預けられます。',
      howToDesc: '乳幼児連れの家族旅行を保安検査から搭乗まで安心に進めるパッキングガイドです。',
      steps: [
        { title: '乳児用ミルク・離乳食を別袋へ', desc: '100ml超でも持ち込めるため、保安検査で提示しやすいようまとめます。' },
        { title: 'ベビーカー・シートの無料預け手続き', desc: 'カウンターまたは搭乗口での預け入れ可否を確認します。' },
        { title: '機内用おやつと小児用常備薬を用意', desc: '乾燥対策や耳抜き用のお菓子を座席下バッグに入れます。' },
      ],
      faqs: [
        { q: '赤ちゃん用の液体ミルクや搾母乳は100ml制限の対象外ですか？', a: 'はい、旅行に必要な適正量であれば100ml制限は適用されません。保安検査場でスタッフへ事前に申告し検査を受けてください。' },
        { q: 'ベビーカーやチャイルドシートの預け入れに追加料金はかかりますか？', a: 'ほとんどの大手航空会社で幼児・小児連れ乗客のベビーカー1台・チャイルドシート1台は無料受託対象となっています。' },
        { q: '子供用のおしりふきや酔い止め・解熱剤は機内持ち込みできますか？', a: 'おしりふきは制限なく持ち込み可能で、小児用シロップ薬等も医療品免除の対象として機内持ち込みできます。' },
      ],
    },
  },
  fr: {
    'weekend-trip': {
      tagline: 'Guide ultra-léger 2–3 jours en bagage cabine uniquement',
      quickAnswer: 'Pour un week-end de 2 à 3 jours, emportez 3 hauts, 1 pantalon de rechange, vos liquides en flacons de 100 ml max dans un sac d’1 L, chargeurs et batterie externe (<100 Wh) dans une seule valise cabine.',
      howToDesc: 'Préparez un bagage cabine compact conforme aux contrôles de sûreté sans frais de soute.',
      steps: [
        { title: 'Choisir un format cabine conforme', desc: 'Vérifiez les dimensions (55×35×23 cm) adaptées aux coffres à bagages.' },
        { title: 'Regrouper les liquides 3-1-1', desc: 'Placez dentifrice, gel et flacons ≤100 ml dans un sac plastique d’un litre.' },
        { title: 'Garder électronique et batterie en cabine', desc: 'Placez ordinateur et power bank accessibles au filtre.' },
        { title: 'Rouler les vêtements et sécuriser les papiers', desc: 'Utilisez des cubes de rangement et conservez carte d’identité et médicaments à portée.' },
      ],
      faqs: [
        { q: 'Puis-je prendre un sac week-end et un accessoire personnel gratuitement ?', a: 'La majorité des compagnies classiques incluent un bagage cabine et un petit sac sous le siège ; sur les tarifs low-cost, seul le petit sac sous le siège est inclus sans option.' },
        { q: 'Quels produits de toilette échappent à la règle des 100 ml ?', a: 'Les produits solides (savon, stick déodorant solide, shampoing solide) sont admis sans limitation de volume.' },
        { q: 'Où ranger ordinateur portable et batterie de secours ?', a: 'Tous deux voyagent obligatoirement en bagage cabine ou sous le siège ; les batteries externes sont interdites en soute.' },
      ],
    },
    'business-trip': {
      tagline: 'Liste exécutive pour voyages professionnels et équipements IT',
      quickAnswer: 'Pour un déplacement pro, prévoyez une housse à costume cabine, ordinateur accessible, batterie externe (<100 Wh), adaptateur universel et produits de toilette ≤100 ml.',
      howToDesc: 'Liste optimisée pour enchaîner vols rapides, contrôles de sûreté et rendez-vous.',
      steps: [
        { title: 'Protéger costumes et chemises', desc: 'Utilisez une housse respirante adaptée aux coffres cabine.' },
        { title: 'Centraliser le matériel informatique', desc: 'Regroupez chargeurs, câbles et power bank dans une trousse dédiée.' },
        { title: 'Respecter les 100 ml pour parfum et rasage', desc: 'Ne dépassez pas 100 ml par flacon si vous voyagez sans bagage en soute.' },
        { title: 'Vérifier passeport et prises de destination', desc: 'Emportez adaptateur universel et documents professionnels en poche sécurisée.' },
      ],
      faqs: [
        { q: 'Peut-on emporter une housse à costume comme bagage cabine ?', a: 'Oui, une housse pliable respectant les dimensions cabine est généralement acceptée comme bagage à main principal.' },
        { q: 'Puis-je mettre l’ordinateur portable de bureau en soute ?', a: 'Il est vivement recommandé de garder tout ordinateur en cabine et strictement interdit d’enregistrer les batteries externes en soute.' },
        { q: 'Quelle limite pour le parfum ou l’après-rasage en cabine ?', a: 'Chaque flacon doit rester inférieur ou égal à 100 ml et tenir dans la pochette transparente d’un litre.' },
      ],
    },
    'international-trip': {
      tagline: 'Guide complet pour vols internationaux, douanes et long-courriers',
      quickAnswer: 'Avant un vol international, vérifiez la validité du passeport (+6 mois), les médicaments avec ordonnance en cabine, vos batteries externes (<100 Wh), l’adaptateur universel et les déclarations douanières.',
      howToDesc: 'Check-list complète des formalités douanières et règles aériennes internationales.',
      steps: [
        { title: 'Contrôler passeport, visa et devises', desc: 'Vérifiez les 6 mois de validité et déclarez les montants dépassant 10 000 € / $.' },
        { title: 'Conserver médicaments et ordonnances en cabine', desc: 'Gardez les boîtes d’origine avec étiquette nominative.' },
        { title: 'Séparer batteries et traceurs', desc: 'Batteries au lithium en cabine ; traceurs CR2032 autorisés en soute.' },
        { title: 'Éviter fruits frais et viandes à la douane', desc: 'Consommez vos en-cas frais avant le passage frontalier.' },
      ],
      faqs: [
        { q: 'Quelle durée de validité du passeport est requise à l’international ?', a: 'La plupart des pays exigent au moins 6 mois de validité après la date d’entrée ou de retour prévue.' },
        { q: 'Comment voyager avec des médicaments sur ordonnance à l’étranger ?', a: 'Transportez-les dans leur emballage pharmaceutique d’origine avec l’ordonnance en bagage cabine.' },
        { q: 'Puis-je garder des fruits ou viandes séchées à l’arrivée internationale ?', a: 'De nombreux pays (États-Unis, Australie, Japon) saisissent les fruits frais et produits animaux à la frontière.' },
      ],
    },
    'beach-vacation': {
      tagline: 'Liste vacances plage : crème solaire, masque de plongée et appareils',
      quickAnswer: 'Placez les grands flacons ou sprays de crème solaire (>100 ml) en soute, gardez formats ≤100 ml ou sticks solides en cabine, avec masque de plongée et batteries portables.',
      howToDesc: 'Préparez votre séjour balnéaire sans confiscation d’aérosols solaires au contrôle.',
      steps: [
        { title: 'Trier crèmes et sprays solaires', desc: 'Au-delà de 100 ml, placez vos protections solaires en bagage enregistré.' },
        { title: 'Protéger téléphones et power banks', desc: 'Les batteries externes voyagent exclusivement en cabine.' },
        { title: 'Emballer masque, tuba et palmes', desc: 'Les palmes longues s’enregistrent souvent en soute.' },
      ],
      faqs: [
        { q: 'Les sprays solaires grand format sont-ils autorisés en bagage cabine ?', a: 'Non, tout aérosol ou lait solaire de plus de 100 ml doit impérativement aller en bagage en soute.' },
        { q: 'Peut-on prendre masque et tuba en bagage à main ?', a: 'Oui, ils sont acceptés sans restriction en cabine comme en soute.' },
        { q: 'Où placer une enceinte Bluetooth de plage ?', a: 'En bagage cabine plutôt qu’en soute en raison de sa batterie rechargeable au lithium.' },
      ],
    },
    'camping-trip': {
      tagline: 'Liste camping en avion : sardines, réchauds et gaz interdit',
      quickAnswer: 'En voyage camping, enregistrez toujours sardines métalliques, bâtons et couteaux en soute ; videz et nettoyez parfaitement tout réchaud ; les cartouches de gaz propane/butane sont strictement INTERDITES.',
      howToDesc: 'Checklist de conformité aérienne pour matériel de randonnée et bivouac.',
      steps: [
        { title: 'Mettre sardines, arceaux et couteaux en soute', desc: 'Tout objet pointu ou tranchant est interdit en cabine.' },
        { title: 'Exclure toute bouteille de gaz', desc: 'Achetez cartouches de propane ou butane uniquement à destination.' },
        { title: 'Nettoyer complètement les réchauds', desc: 'Aucune odeur ou trace de carburant ne doit subsister.' },
      ],
      faqs: [
        { q: 'Les piquets de tente sont-ils acceptés en cabine ?', a: 'Non, ils sont classés comme objets contondants ou pointus et doivent voyager uniquement en soute.' },
        { q: 'Peut-on transporter des cartouches de gaz pour réchaud en soute ?', a: 'Non, le gaz inflammable comprimé est formellement banni en cabine et en soute.' },
        { q: 'Où ranger lampes frontales et batteries externes de randonnée ?', a: 'Toutes les batteries externes au lithium doivent rester en bagage cabine.' },
      ],
    },
    'family-vacation': {
      tagline: 'Check-list famille : lait infantile, poussette et médicaments',
      quickAnswer: 'Lait maternel, préparations pour nourrissons et petits pots bénéficient d’une exemption aux 100 ml s’ils sont déclarés au contrôle ; 1 poussette et 1 siège auto voyagent gratuitement chez presque toutes les compagnies.',
      howToDesc: 'Organisez sereinement le bagage cabine familial avec enfants et bébés.',
      steps: [
        { title: 'Isoler lait et repas bébé', desc: 'Présentez-les séparément aux agents pour profiter de l’exemption liquides.' },
        { title: 'Vérifier gratuité poussette et siège auto', desc: 'Déposez-les au comptoir ou au pied de l’avion selon la compagnie.' },
        { title: 'Prévoir en-cas solides et trousse pédiatrique', desc: 'Gardez goûters et médicaments essentiels à portée sous le siège.' },
      ],
      faqs: [
        { q: 'Le lait infantile et le lait maternel dépassent-ils les 100 ml en cabine ?', a: 'Oui, ils sont exemptés de la limite des 100 ml pour les quantités raisonnables du trajet après déclaration au contrôle.' },
        { q: 'Les compagnies facturent-elles la poussette ou le siège auto ?', a: 'Non, la quasi-totalité des compagnies transportent 1 poussette pliable et 1 siège auto gratuitement.' },
        { q: 'Les lingettes bébé et sirops médicaux passent-ils en cabine ?', a: 'Oui, sans limite pour les lingettes et par exemption médicale pour les médicaments liquides déclarés.' },
      ],
    },
  },
  de: {
    'weekend-trip': {
      tagline: 'Ultraleichter 2–3-Tage-Ratgeber nur fürs Handgepäck',
      quickAnswer: 'Für einen 2- bis 3-tägigen Kurztrip reichen 3 Oberteile, 1 Ersatzhose, Flüssigkeiten (≤100 ml im 1-L-Beutel), Ladegerät und Powerbank (<100 Wh) in einer Handgepäcktasche ohne Aufgabegepäck-Gebühren.',
      howToDesc: 'Kompakte Handgepäck-Checkliste für Wochenendreisen ohne Kofferaufgabe.',
      steps: [
        { title: 'Passendes Handgepäckmaß wählen', desc: 'Achten Sie auf Standardmaße (ca. 55×35×23 cm) bzw. Airline-Sizer.' },
        { title: 'Flüssigkeiten nach 100-ml-Regel bündeln', desc: 'Zahnpasta, Gel und Duschgel je max. 100 ml in einen transparenten 1-L-Beutel packen.' },
        { title: 'Elektronik & Powerbank griffbereit verstauen', desc: 'Laptop und Powerbank oben im Rucksack platzieren.' },
        { title: 'Kleidung rollen & Ausweise prüfen', desc: 'Reisepass, Karten und Medikamente sicher im Frontfach mitführen.' },
      ],
      faqs: [
        { q: 'Darf ich eine Wochenendtasche plus persönlichen Gegenstand kostenlos mitnehmen?', a: 'Klassische Airlines erlauben ein Handgepäck und eine kleine Tasche unter dem Sitz; bei Low-Cost-Tarifen wie Ryanair Basic ist oft nur die Unter-Sitz-Tasche gratis.' },
        { q: 'Welche Kosmetikartikel zählen nicht als Flüssigkeit?', a: 'Feste Seife, Deosticks und feste Shampoo-Bars unterliegen keiner 100-ml-Begrenzung.' },
        { q: 'Wohin gehören Laptop und Powerbank beim Kurztrip?', a: 'Beides gehört ins Handgepäck; lose Powerbanks sind im Aufgabegepäck streng verboten.' },
      ],
    },
    'business-trip': {
      tagline: 'Business-Packliste für Anzüge, Laptop & Sicherheitstechnik',
      quickAnswer: 'Für Geschäftsreisen empfiehlt sich ein Kleidersack/Trolley fürs Handgepäck, griffbereiter Laptop, Powerbank (<100 Wh), Weltreiseadapter und Pflegeprodukte bis 100 ml.',
      howToDesc: 'Effiziente Checkliste für geschäftliche Kurz- und Langstreckenflüge.',
      steps: [
        { title: 'Anzug faltenfrei verpacken', desc: 'Nutzen Sie leichte Kleidersäcke für Sakko und Hemden.' },
        { title: 'IT-Zubehör griffbereit organisieren', desc: 'Laptop, Präsentationsklicker und Powerbank in ein gepolstertes Technikfach geben.' },
        { title: 'Pflegeprodukte auf 100 ml prüfen', desc: 'Parfüm und Rasiergel nur bis 100 ml je Flakon im Handgepäck mitnehmen.' },
        { title: 'Ausweise und Reiseadapter prüfen', desc: 'Steckeradapter, Firmenkarte und Pass bereitlegen.' },
      ],
      faqs: [
        { q: 'Darf ein Kleidersack auf Geschäftsreisen ins Handgepäck?', a: 'Ja, faltbare Anzugtaschen gelten bei den meisten Airlines als reguläres Handgepäckstück innerhalb der zulässigen Maße.' },
        { q: 'Sollte der Dienst-Laptop ins Aufgabegepäck?', a: 'Nein, Laptops und vor allem Powerbanks gehören wegen Diebstahl-, Bruch- und Akkusicherheitsrisiken ins Handgepäck.' },
        { q: 'Wie viel Parfüm oder Rasierwasser darf mit an Bord?', a: 'Pro Flakon maximal 100 ml innerhalb eines durchsichtigen 1-Liter-Zip-Beutels.' },
      ],
    },
    'international-trip': {
      tagline: 'Master-Checkliste für Langstreckenflüge & internationale Zollregeln',
      quickAnswer: 'Prüfen Sie vor Fernreisen 6+ Monate Reisepassgültigkeit, Rezepte zu Medikamenten in Originalverpackung, Powerbanks (<100 Wh) im Handgepäck, Steckeradapter und zollfreie Lebensmitteleinfuhr.',
      howToDesc: 'Vollständige Checkliste für Zollbestimmungen und weltweite Flugsicherheitsstandards.',
      steps: [
        { title: 'Reisepass, Visum & Barmittel prüfen', desc: 'Mindestens 6 Monate Passgültigkeit einplanen und Bargeld über 10.000 €/USD anmelden.' },
        { title: 'Medikamente sicher mitnehmen', desc: 'Rezepte und Originalpackungen immer ins Handgepäck legen.' },
        { title: 'Elektronik & Tracker richtig packen', desc: 'Powerbanks in die Kabine; AirTags (CR2032) sind auch im Koffer erlaubt.' },
        { title: 'Keine frischen Agrarprodukte mitnehmen', desc: 'Frisches Obst und Fleischsnacks vor der Zollkontrolle verzehren oder entsorgen.' },
      ],
      faqs: [
        { q: 'Wie lange muss der Reisepass bei internationalen Flügen gültig sein?', a: 'Viele Zielländer verlangen eine Mindestgültigkeit von 6 Monaten über das Einreise- oder Ausreisedatum hinaus.' },
        { q: 'Wie packe ich verschreibungspflichtige Medikamente ins Ausland?', a: 'Im Handgepäck in Originalverpackung zusammen mit einer ärztlichen Bescheinigung; flüssige Arzneien >100 ml am Checkpoint anmelden.' },
        { q: 'Darf man frisches Obst oder Fleischsnacks durch den ausländischen Zoll bringen?', a: 'Nein, viele Länder (USA, Australien, Japan, EU) verbieten oder beschlagnahmen nicht deklarierte Frischwaren am Flughafen.' },
      ],
    },
    'beach-vacation': {
      tagline: 'Strandurlaub-Packliste: Sonnencreme, Schnorchel & Technik',
      quickAnswer: 'Große Sonnencreme- oder Sprayflaschen (>100 ml) in den Koffer packen; Reisegrößen ≤100 ml oder Sonnensticks plus Powerbank (<100 Wh) und Schnorchelmaske ins Handgepäck legen.',
      howToDesc: 'Packtipps für Badeurlaub ohne Beschlagnahme von Sonnensprays.',
      steps: [
        { title: 'Sonnenschutz nach Größe sortieren', desc: 'Sprays und Lotionen über 100 ml gehören ins Aufgabegepäck.' },
        { title: 'Handy und Akkus vor Sand schützen', desc: 'Powerbanks müssen zwingend ins Handgepäck.' },
        { title: 'Schnorchelausrüstung sicher verstauen', desc: 'Brille und Schnorchel passen ins Handgepäck; lange Flossen in den Koffer.' },
      ],
      faqs: [
        { q: 'Dürfen große Sonnensprays im Handgepäck mitgenommen werden?', a: 'Nein, Sonnensprays und Lotionen über 100 ml müssen ins aufgegebene Gepäck; im Handgepäck gelten maximal 100 ml je Gefäß.' },
        { q: 'Darf man Taucherbrille und Schnorchel im Handgepäck transportieren?', a: 'Ja, Schnorchelmasken sind im Handgepäck und Koffer erlaubt; lange Flossen überschreiten meist das Handgepäckmaß.' },
        { q: 'Wo gehört der Bluetooth-Lautsprecher für den Strand hin?', a: 'Aufgrund des integrierten Lithium-Ionen-Akkus sollte ein Bluetooth-Lautsprecher vorzugsweise ins Handgepäck.' },
      ],
    },
    'camping-trip': {
      tagline: 'Camping-Flugreise: Heringe, Kocher & Gasverbot beachten',
      quickAnswer: 'Metall-Heringe, Wanderstöcke und Taschenmesser immer im Koffer aufgeben; Campingkocher absolut sauber und geruchsfrei verpacken; Propan-/Butangaskartuschen sind im Flugzeug komplett VERBOTEN.',
      howToDesc: 'So kommen Zelt, Isomatte und Outdoor-Ausrüstung ohne Beschlagnahme ans Ziel.',
      steps: [
        { title: 'Heringe, Stöcke & Messer aufgeben', desc: 'Spitze und scharfe Ausrüstung ist im Handgepäck verboten.' },
        { title: 'Keine Gaskartuschen mitnehmen', desc: 'Brennstoffkartuschen erst vor Ort im Outdoorladen kaufen.' },
        { title: 'Benzinkocher gründlich reinigen', desc: 'Selbst kleinste Reste oder Gerüche von Kraftstoff führen zur Einziehung.' },
      ],
      faqs: [
        { q: 'Dürfen Zeltheringe ins Handgepäck?', a: 'Nein. Zeltheringe und spitze Trekkingstöcke gelten als gefährliche Gegenstände und müssen ins aufgegebene Gepäck.' },
        { q: 'Darf man Campinggaskartuschen im Flugzeug mitnehmen?', a: 'Nein. Entzündliche Druckgasbehälter (Propan/Butan) sind weltweit in Kabine und Frachtraum strikt verboten.' },
        { q: 'Wo werden Stirnlampen mit Akku und Powerbanks verpackt?', a: 'Lose Akkus und Powerbanks müssen stets geschützt im Handgepäck reisen.' },
      ],
    },
    'family-vacation': {
      tagline: 'Familienreise-Checkliste: Babynahrung, Kinderwagen & Medizin',
      quickAnswer: 'Babymilch, Muttermilch und Gläschen sind bei Anmeldung von der 100-ml-Regel ausgenommen; fast alle Airlines befördern 1 faltbaren Kinderwagen und 1 Kindersitz kostenlos.',
      howToDesc: 'Stressfreier Familienflug mit Babys und Kindern durch optimale Handgepäck-Aufteilung.',
      steps: [
        { title: 'Babymilch und Brei gesondert bereithalten', desc: 'Für die zügige Kontrolle separat vorlegen (über 100 ml erlaubt).' },
        { title: 'Kostenfreien Kinderwagen-Check nutzen', desc: 'Am Schalter oder direkt am Gate abgeben.' },
        { title: 'Kindersnacks & Reiseapotheke in die Kabine', desc: 'Feste Snacks und Kinderfiebersaft leicht zugänglich halten.' },
      ],
      faqs: [
        { q: 'Gilt das 100-ml-Limit für Babymilch und Muttermilch?', a: 'Nein, Säuglingsnahrung, Muttermilch und Kühlakkus dürfen im benötigten Umfang mit ins Handgepäck, wenn sie bei der Kontrolle gemeldet werden.' },
        { q: 'Kosten Kinderwagen oder Autositz im Flugzeug extra?', a: 'Fast alle großen Fluggesellschaften befördern pro Kind einen Kinderwagen und einen Kindersitz kostenlos.' },
        { q: 'Sind Feuchttücher und Kindermedizin im Handgepäck erlaubt?', a: 'Ja, Feuchttücher sind uneingeschränkt erlaubt und medizinisch notwendige Kindersäfte passieren per Ausnahmeregelung.' },
      ],
    },
  },
  pt: {
    'weekend-trip': {
      tagline: 'Guia ultraleve para 2–3 dias só com bagagem de mão',
      quickAnswer: 'Para uma viagem curta de 2 a 3 dias, leve 3 camisetas, 1 calça extra, líquidos de higiene (≤100 ml em saco de 1 litro), carregador e power bank (<100 Wh) em uma única mala de cabine para economizar despacho.',
      howToDesc: 'Checklist compacta para viajar no fim de semana apenas com bagagem de mão.',
      steps: [
        { title: 'Escolha mochila ou mala no gabarito', desc: 'Prefira mala padrão de 55×35×23 cm compatível com o bagageiro.' },
        { title: 'Separe líquidos no padrão 3-1-1', desc: 'Frascos de até 100 ml em um saco plástico transparente de 1 litro.' },
        { title: 'Deixe eletrônicos e power bank acessíveis', desc: 'Guarde notebook e carregador portátil no compartimento superior.' },
        { title: 'Enrole roupas e confira documentos', desc: 'Use cubos organizadores e deixe passaporte e remédios no bolso frontal.' },
      ],
      faqs: [
        { q: 'Posso levar uma mala de fim de semana e um item pessoal grátis no avião?', a: 'Na maioria das companhias aéreas tradicionais sim, exceto em tarifas ultraeconômicas que restringem apenas a mochila sob o assento.' },
        { q: 'Quais itens de higiene fogem da regra de 100 ml na cabine?', a: 'Produtos sólidos como sabonete em barra, desodorante stick sólido e xampu em barra não têm limite de volume.' },
        { q: 'Onde devo colocar notebook e power bank em viagens curtas?', a: 'Ambos devem ir na bagagem de mão ou item pessoal; baterias portáteis de lítio são proibidas na mala despachada.' },
      ],
    },
    'business-trip': {
      tagline: 'Checklist executiva para viagens corporativas e eletrônicos',
      quickAnswer: 'Para viagem a trabalho, prepare porta-ternos ou mala de cabine, notebook fácil de tirar no raio-X, power bank (<100 Wh) na cabine, adaptador universal e itens pessoais até 100 ml.',
      howToDesc: 'Lista prática para reuniões, voos rápidos e preservação do traje social.',
      steps: [
        { title: 'Proteja ternos e camisas', desc: 'Use capa leve ou organizador anti-amassado dentro da mala de mão.' },
        { title: 'Organize notebook e acessórios', desc: 'Reúna carregadores, cabos e power bank em uma única nécessaire técnica.' },
        { title: 'Confira limites de perfume e pós-barba', desc: 'Embalagens até 100 ml se não for despachar mala.' },
        { title: 'Valide documentos e adaptadores', desc: 'Leve passaporte, cartão corporativo e adaptador internacional na mochila.' },
      ],
      faqs: [
        { q: 'Pode embarcar com capa porta-terno como bagagem de mão?', a: 'Sim, quase todas as companhias aceitam porta-ternos dobráveis que respeitem os limites dimensionais da cabine.' },
        { q: 'Posso despachar notebook corporativo ou bateria portátil?', a: 'Power banks são proibidos no porão e notebooks devem viajar sempre na cabine para evitar furtos e danos por impacto.' },
        { q: 'Qual o limite de perfumes e loções em mala de executivo?', a: 'Em voos internacionais ou controle TSA, frascos líquidos na cabine têm limite de 100 ml dentro de bolsa transparente de 1 litro.' },
      ],
    },
    'international-trip': {
      tagline: 'Lista completa para voos internacionais e controles alfandegários',
      quickAnswer: 'Em viagens internacionais, confirme passaporte com 6+ meses de validade, receitas médicas originais junto aos remédios na cabine, power banks (<100 Wh) na mão, adaptador universal e regras alfandegárias locais.',
      howToDesc: 'Guia verificada contra restrições de alfândega e segurança aeroportuária mundial.',
      steps: [
        { title: 'Checar passaporte, visto e dinheiro', desc: 'Garanta 6+ meses de validade e declare valores acima do limite legal se aplicável.' },
        { title: 'Separar receitas e medicamentos na cabine', desc: 'Mantenha tudo nas caixas originais com prescrição.' },
        { title: 'Posicionar eletrônicos e rastreadores', desc: 'Power banks na cabine; AirTags com pilha CR2032 liberados na mala despachada.' },
        { title: 'Evitar alimentos frescos na fronteira', desc: 'Consuma frutas frescas e carnes antes de passar pela alfândega.' },
      ],
      faqs: [
        { q: 'Qual validade mínima do passaporte é exigida em voos internacionais?', a: 'Grande parte dos países exige passaporte válido por pelo menos 6 meses após a data prevista de chegada ou retorno.' },
        { q: 'Como embarcar com remédios controlados no exterior?', a: 'Sempre na bagagem de mão, nas embalagens originais identificadas e acompanhados da receita médica.' },
        { q: 'Pode passar na alfândega internacional com frutas ou lanches com carne?', a: 'Não: controles sanitários nos EUA, Austrália, Japão e Europa confiscam frutas frescas e produtos cárneos não declarados.' },
      ],
    },
    'beach-vacation': {
      tagline: 'Mala de praia: protetor solar, snorkel e cuidados com baterias',
      quickAnswer: 'Despache frascos grandes de protetor solar em loção ou aerossol (>100 ml); na cabine leve até 100 ml ou protetor em bastão sólido, power bank (<100 Wh) e máscara de mergulho.',
      howToDesc: 'Organize roupas leves e protetores solares sem perdas no controle de raio-X.',
      steps: [
        { title: 'Divida protetores por volume', desc: 'Embalagens acima de 100 ml vão obrigatoriamente na mala despachada.' },
        { title: 'Proteja eletrônicos contra areia e água', desc: 'Power banks devem viajar na bagagem de mão.' },
        { title: 'Acomode kit de snorkel', desc: 'Máscaras passam na cabine; nadadeiras longas vão melhor na despachada.' },
      ],
      faqs: [
        { q: 'Pode levar protetor solar grande em spray na bagagem de mão?', a: 'Em voos internacionais ou regras 3-1-1, protetores em spray ou creme maiores que 100 ml devem ser despachados.' },
        { q: 'Máscara de snorkel e óculos de mergulho podem ir na cabine?', a: 'Sim, são totalmente liberados na bagagem de mão; apenas nadadeiras muito compridas costumam ir despachadas.' },
        { q: 'Onde colocar caixa de som Bluetooth na viagem à praia?', a: 'Como possui bateria recarregável de lítio, o ideal e mais seguro é levá-la na bagagem de mão.' },
      ],
    },
    'camping-trip': {
      tagline: 'Viagem de acampamento de avião: estacas, fogareiros e proibição de gás',
      quickAnswer: 'Para acampar de avião, despache estacas metálicas, bastões e canivetes; leve fogareiro limpo sem odor de combustível; botijões ou cartuchos de gás propano/butano são estritamente PROIBIDOS no avião.',
      howToDesc: 'Checklist essencial para evitar apreensão de equipamentos outdoor no aeroporto.',
      steps: [
        { title: 'Despache estacas, bastões e canivetes', desc: 'Itens metálicos pontiagudos ou cortantes são proibidos na cabine.' },
        { title: 'Nunca embarque cartuchos de gás', desc: 'Compre refis de propano/butano diretamente na cidade de destino.' },
        { title: 'Lave e seque bem o fogareiro', desc: 'Qualquer cheiro ou resíduo inflamável leva ao confisco mesmo no porão.' },
      ],
      faqs: [
        { q: 'Pode levar estacas de barraca na bagagem de mão?', a: 'Não. Estacas metálicas e bastões de trekking pontiagudos devem viajar obrigatoriamente na bagagem despachada.' },
        { q: 'É permitido despachar cartucho de gás de camping na mala?', a: 'Não. Gases comprimidos inflamáveis são proibidos tanto na cabine quanto no porão de aeronaves comerciais.' },
        { q: 'Onde vão lanternas recarregáveis e baterias extras?', a: 'Baterias de lítio avulsas e lanternas recarregáveis devem ser acondicionadas com segurança na bagagem de mão.' },
      ],
    },
    'family-vacation': {
      tagline: 'Checklist em família: fórmula infantil, carrinho e remédios',
      quickAnswer: 'Fórmula para bebês, leite materno e papinhas têm ISENÇÃO do limite de 100 ml na cabine quando declarados; quase todas as cias aéreas despacham gratuitamente 1 carrinho dobrável e 1 cadeirinha.',
      howToDesc: 'Guia para viajar de avião com bebês e crianças pequenas sem contratempos.',
      steps: [
        { title: 'Separe leite, água e papinhas infantis', desc: 'Apresente separadamente no raio-X para usufruir da isenção líquida.' },
        { title: 'Aproveite despacho gratuito do carrinho', desc: 'Confirme entrega no check-in ou na porta de embarque.' },
        { title: 'Leve lanches sólidos e kit médico infantil', desc: 'Guarde antitérmicos, termômetro e distrativos no item pessoal.' },
      ],
      faqs: [
        { q: 'Leite materno e fórmula infantil têm limite de 100 ml na cabine?', a: 'Não: quantidades necessárias ao voo são isentas do limite de 100 ml quando apresentadas à inspeção de segurança.' },
        { q: 'As companhias cobram pelo transporte de carrinho de bebê ou cadeirinha?', a: 'Não, a grande maioria das empresas aéreas permite embarque gratuito de 1 carrinho dobrável e 1 bebê-conforto/cadeirinha por criança.' },
        { q: 'Lenços umedecidos e remédios líquidos infantis podem ir na mão?', a: 'Sim, lenços umedecidos não sofrem restrição e xaropes pediátricos passam mediante declaração médica no controle.' },
      ],
    },
  },
  ko: {
    'weekend-trip': {
      tagline: '2~3일 단기 여행용 기내 수하물 단독 초경량 가이드',
      quickAnswer: '2~3일 주말 여행은 상의 3벌, 여벌 바지 1벌, 100ml 이하 휴대용 세면도구(1L 지퍼백), 충전기 및 보조배터리(100Wh 미만·기내 전용)를 표준 기내 캐리어에 담아 위탁 수하물 요금을 아낄 수 있습니다.',
      howToDesc: '위탁 없이 기내 가방 하나로 떠나는 주말 여행 짐 싸기 순서입니다.',
      steps: [
        { title: '기내 규격 가방 선택', desc: '항공사 선반 표준(55×35×23cm)에 맞는 가방을 준비하세요.' },
        { title: '액체류 100ml(3-1-1) 분리', desc: '치약·로션 등은 100ml 이하 용기에 담아 1리터 투명 지퍼백에 넣습니다.' },
        { title: '전자기기와 보조배터리 상단 수납', desc: '노트북과 파워뱅크는 검색대에서 꺼내기 쉽게 넣으세요.' },
        { title: '의류 압축 및 서류 확인', desc: '여권·신분증·필수 약품을 앞주머니에 챙기면 완료됩니다.' },
      ],
      faqs: [
        { q: '주말 여행 시 기내 캐리어와 개인 가방 2개를 무료로 들고 탈 수 있나요?', a: '일반 항공사 대부분은 기내 캐리어 1개와 좌석 밑 소형 가방 1개를 무료 허용하지만, 일부 초저가 운임은 좌석 밑 가방 1개만 무료입니다.' },
        { q: '100ml 액체류 제한을 받지 않는 세면도구는?', a: '고체 비누, 스틱형 데오도란트, 고체 샴푸바 등은 액체가 아니므로 용량 제한 없이 기내에 넣을 수 있습니다.' },
        { q: '노트북과 보조배터리는 어느 가방에 넣어야 하나요?', a: '모두 기내 휴대 수하물에 넣어야 하며 특히 보조배터리는 위탁수하물 반입이 엄격히 금지됩니다.' },
      ],
    },
    'business-trip': {
      tagline: '출장·비즈니스 여행 정장 보호 및 IT 장비 체크리스트',
      quickAnswer: '출장 시에는 구김 방지 의류 커버 또는 기내 캐리어, 노트북, 기내 전용 보조배터리(100Wh 미만), 멀티 어댑터, 100ml 이하 남성·여성 그루밍 용품을 우선 준비하세요.',
      howToDesc: '신속한 공항 이동과 미팅 준비를 위한 비즈니스 출장 패킹 가이드입니다.',
      steps: [
        { title: '정장 및 셔츠 구김 방지 수납', desc: '가벼운 수트 커버나 패킹 보드를 활용하세요.' },
        { title: '노트북 및 충전 장비 정리', desc: '케이블·프레젠터·보조배터리를 전용 파우치에 모아둡니다.' },
        { title: '향수·헤어젤 100ml 기준 준수', desc: '기내 휴대만 할 경우 100ml 이하 용기만 반입 가능합니다.' },
        { title: '여권과 출장지 멀티플러그 확인', desc: '도착지 전압·플러그 규격과 법인카드를 재점검하세요.' },
      ],
      faqs: [
        { q: '비즈니스 출장 때 수트 가먼트백을 기내 수하물로 가져갈 수 있나요?', a: '네, 접었을 때 기내 선반 허용 규격 이내라면 일반 기내 수하물 1개로 인정되는 항공사가 대부분입니다.' },
        { q: '회사 노트북을 위탁수하물로 부쳐도 되나요?', a: '파손·도난 및 리튬 배터리 안전을 위해 노트북과 보조배터리는 반드시 기내 휴대 수하물로 소지하세요.' },
        { q: '향수·애프터셰이브 기내 반입 기준은 어떻게 되나요?', a: '개별 용기 100ml 이하 제품만 1리터 투명 지퍼백 안에 넣어 기내로 가져갈 수 있습니다.' },
      ],
    },
    'international-trip': {
      tagline: '장거리 해외여행·국제선 입국 세관 완벽 대비 체크리스트',
      quickAnswer: '해외여행 전 여권 잔여 유효기간(6개월 이상), 영문 처방전 포함 원래 약포장, 기내 전용 보조배터리, 해외 멀티 어댑터 및 100ml 액체류 규정을 반드시 점검하세요.',
      howToDesc: '해외 세관 반입 제한과 국제 항공 보안 기준을 반영한 국제선 패킹 리스트입니다.',
      steps: [
        { title: '여권 유효기간·비자·현금 확인', desc: '6개월 이상 잔여기간 및 고액 현금 신고 기준을 확인하세요.' },
        { title: '처방약은 원래 용기 그대로 기내 휴대', desc: '처방전 사본과 함께 휴대 수하물에 보관합니다.' },
        { title: '전자기기와 에어태그 분리 수납', desc: '보조배터리는 기내 전용, 코인셀 기반 AirTag는 위탁 캐리어에도 허용됩니다.' },
        { title: '입국 금지 식품 주의', desc: '신선 과일과 육가공 간식은 도착국 세관 통과 전 기내에서 소비하세요.' },
      ],
      faqs: [
        { q: '해외여행 시 여권 유효기간이 얼마나 남아 있어야 하나요?', a: '대부분의 국가는 입국일 또는 출국 예정일 기준 최소 6개월 이상의 여권 잔여 유효기간을 요구합니다.' },
        { q: '해외 비행에 처방약을 가지고 갈 때 주의할 점은?', a: '분실 방지를 위해 원래 조제 라벨이 붙은 용기 그대로 기내 가방에 넣고 영문 처방전을 동봉하는 것이 안전합니다.' },
        { q: '외국 공항 입국 시 과일이나 육포를 반입할 수 있나요?', a: '미국, 호주, 일본 등 다수 국가는 검역상 생과일·육류 반입을 엄격히 금지하므로 세관 전 반드시 폐기 또는 자진 신고하세요.' },
      ],
    },
    'beach-vacation': {
      tagline: '해변 휴양지 여행: 선크림, 스노클링, 전자기기 방수 대비',
      quickAnswer: '대용량 선크림 스프레이 및 로션(100ml 초과)은 위탁수하물에 넣고, 기내에는 100ml 이하 또는 스틱형 선크림, 보조배터리(기내 전용), 스노클링 마스크를 챙기세요.',
      howToDesc: '휴양지 공항 보안검색 압수를 피하는 여름 해변 여행 패킹 가이드입니다.',
      steps: [
        { title: '선크림 용량 구분', desc: '100ml 초과 스프레이와 로션은 반드시 부치는 짐(위탁)에 넣습니다.' },
        { title: '모래·물기로부터 전자기기 보호', desc: '보조배터리는 방수 파우치에 담아 기내로 가져갑니다.' },
        { title: '스노클링·물놀이 용품 정리', desc: '물안경과 스노클은 기내 반입 가능하며 긴 오리발은 위탁이 편리합니다.' },
      ],
      faqs: [
        { q: '대용량 스프레이 선크림을 기내 수하물에 넣을 수 있나요?', a: '아니요, 100ml를 초과하는 스프레이 및 액상 자외선 차단제는 반드시 위탁수하물로 부쳐야 합니다.' },
        { q: '스노클링 마스크와 오리발을 비행기에 가져갈 수 있나요?', a: '마스크와 숨대롱은 기내 반입이 가능하며 부피가 큰 오리발은 위탁수하물로 부치는 것이 좋습니다.' },
        { q: '해변용 블루투스 스피커는 위탁과 기내 중 어디에 넣나요?', a: '리튬이온 배터리가 내장되어 있으므로 가급적 기내 휴대 수하물에 넣어 탑승하는 것이 안전합니다.' },
      ],
    },
    'camping-trip': {
      tagline: '캠핑·등산 항공 여행: 팩, 버너, 부탄가스 반입 금지 안내',
      quickAnswer: '비행기 캠핑 시 금속 텐트 팩, 등산 스틱, 나이프는 반드시 위탁수하물로 보내고, 캠핑 버너는 연료 잔여물과 냄새를 완벽히 세척해야 합니다. 부탄·프로판 가스캔은 기내·위탁 모두 절대 금지입니다.',
      howToDesc: '공항 보안 검색에서 캠핑 장비 압수를 예방하는 필수 체크리스트입니다.',
      steps: [
        { title: '텐트 팩·등산 스틱·칼은 위탁 수하물로', desc: '끝이 뾰족하거나 날카로운 캠핑 장비는 기내 반입이 불가합니다.' },
        { title: '부탄·이소가스 캔 절대 제외', desc: '압축 인화성 가스는 항공 운송 전면 금지이므로 현지에서 구매하세요.' },
        { title: '휴대용 버너 연료 완전 제거', desc: '연료 냄새가 남아 있으면 위탁 수하물에서도 반입 거절될 수 있습니다.' },
      ],
      faqs: [
        { q: '텐트 팩(말뚝)을 기내 가방에 넣어도 되나요?', a: '아니요, 금속이나 단단한 텐트 팩과 등산 스틱은 위해 물품으로 분류되므로 반드시 위탁수하물로 부쳐야 합니다.' },
        { q: '캠핑용 부탄가스·이소가스를 캐리어에 부칠 수 있나요?', a: '아니요. 가연성 고압가스 캔은 새 제품이든 빈 통이든 기내와 위탁수하물 모두 엄격히 금지됩니다.' },
        { q: '충전식 캠핑 랜턴과 헤드랜턴 배터리는 어떻게 챙기나요?', a: '분리형 리튬 배터리와 보조배터리는 단자 보호 후 기내 수하물로 휴대해야 합니다.' },
      ],
    },
    'family-vacation': {
      tagline: '유아·가족 여행 체크리스트: 분유, 유모차, 어린이 상비약',
      quickAnswer: '유아용 분유·모유·이유식은 보안검색대 사전 신고 시 100ml 액체 제한이 면제됩니다. 대부분 항공사는 접이식 유모차 1대와 카시트 1대를 무료로 위탁해 줍니다.',
      howToDesc: '아기와 함께하는 가족 항공 여행을 편안하게 돕는 패킹 가이드입니다.',
      steps: [
        { title: '분유·모유·보냉 젤팩 별도 분리', desc: '100ml 초과도 가능하므로 보안 검색 시 꺼내서 안내하세요.' },
        { title: '유모차·카시트 무료 위탁 확인', desc: '체크인 카운터 또는 탑승구 앞 게이트 체크를 이용할 수 있습니다.' },
        { title: '아이용 고체 간식 및 상비약 준비', desc: '어린이 해열제·물티슈·기내용 장난감을 좌석 밑 가방에 챙깁니다.' },
      ],
      faqs: [
        { q: '아기 분유와 모유는 100ml 제한 없이 기내에 반입할 수 있나요?', a: '네, 유아용 분유·모유·이유식은 비행 중 필요한 수량에 한해 100ml 제한이 면제되며 검색대 직원에게 미리 알리면 통과할 수 있습니다.' },
        { q: '유모차나 유아용 카시트 위탁 시 추가 요금이 발생하나요?', a: '거의 모든 주요 항공사가 영유아 동반 시 접이식 유모차 1대와 카시트 1대를 무료 수하물로 허용합니다.' },
        { q: '아기 물티슈와 어린이 시럽약도 기내 반입이 되나요?', a: '네, 물티슈는 제한 없이 휴대 가능하고 어린이 액상 시럽약은 의료용 면제 절차로 반입할 수 있습니다.' },
      ],
    },
  },
  it: {
    'weekend-trip': {
      tagline: 'Guida ultraleggera per 2–3 giorni con il solo bagaglio a mano',
      quickAnswer: 'Per un weekend di 2–3 giorni bastano 3 maglie, 1 paio di pantaloni di ricambio, liquidi da viaggio (≤100 ml in busta da 1 litro), caricabatterie e power bank (<100 Wh) in un unico bagaglio da cabina per risparmiare sui costi di stiva.',
      howToDesc: 'Checklist essenziale per partire leggeri nel fine settimana senza imbarcare valigie.',
      steps: [
        { title: 'Scegli zaino o trolley da cabina', desc: 'Rispetta le misure standard (55×35×23 cm) o del tuo vettore.' },
        { title: 'Raggruppa i liquidi sotto i 100 ml', desc: 'Inserisci dentifricio, gel e profumi ≤100 ml nella bustina trasparente da 1 L.' },
        { title: 'Tieni laptop e power bank accessibili', desc: 'Posiziona dispositivi e batterie portatili nella parte superiore dello zaino.' },
        { title: 'Arrotola i vestiti e verifica i documenti', desc: 'Tieni passaporto, carte e farmaci a portata di mano.' },
      ],
      faqs: [
        { q: 'Posso portare un bagaglio da weekend più un accessorio personale gratis?', a: 'Le compagnie tradizionali includono trolley e zainetto; sulle tariffe base low-cost come Ryanair è gratuito soltanto lo zainetto sotto il sedile.' },
        { q: 'Quali prodotti da bagno non rientrano nel limite dei 100 ml?', a: 'Saponi solidi, deodoranti solidi in stick e shampoo solidi non sono considerati liquidi e passano senza limiti.' },
        { q: 'Dove mettere laptop e power bank per un weekend fuori?', a: 'Sempre nel bagaglio a mano: i power bank al litio sono rigorosamente vietati in stiva.' },
      ],
    },
    'business-trip': {
      tagline: 'Checklist executive per trasferte di lavoro e sicurezza dispositivi',
      quickAnswer: 'Per un viaggio d’affari porta portabiti o trolley da cabina, laptop facile da estrarre ai raggi X, power bank (<100 Wh) in cabina, adattatore universale e articoli da toeletta ≤100 ml.',
      howToDesc: 'Lista professionale pensata per voli rapidi, meeting e protezione dell’abbigliamento.',
      steps: [
        { title: 'Proteggi abiti e camicie', desc: 'Usa un portabiti morbido da cappelliera per evitare pieghe.' },
        { title: 'Organizza dispositivi elettronici e cavi', desc: 'Raggruppa laptop, puntatore e power bank in un comparto dedicato.' },
        { title: 'Controlla profumi e dopobarba da 100 ml', desc: 'In cabina i flaconi devono rispettare i 100 ml massimi.' },
        { title: 'Verifica documenti e prese internazionali', desc: 'Tieni passaporto, carte aziendali e adattatore a portata di mano.' },
      ],
      faqs: [
        { q: 'Posso portare un portabiti come bagaglio a mano nei viaggi di lavoro?', a: 'Sì, un portabiti pieghevole conforme alle dimensioni di cabina viene accettato quasi ovunque come bagaglio principale.' },
        { q: 'È sicuro mettere il laptop aziendale in stiva?', a: 'No: per evitare furti, urti e rischi legati alle batterie al litio, porta sempre il laptop con te in cabina.' },
        { q: 'Quali regole valgono per profumi e dopobarba in trasferta?', a: 'In cabina sono ammessi solo contenitori fino a 100 ml dentro l’apposita busta da 1 litro.' },
      ],
    },
    'international-trip': {
      tagline: 'Guida completa per voli intercontinentali e controlli doganali',
      quickAnswer: 'Prima di volare all’estero verifica almeno 6 mesi di validità del passaporto, farmaci prescritti nelle scatole originali in cabina, power bank (<100 Wh) nel bagaglio a mano, adattatore universale e norme doganali su cibi.',
      howToDesc: 'Lista verificata per controlli di frontiera, visti e norme internazionali di volo.',
      steps: [
        { title: 'Controlla passaporto, visti e contanti', desc: 'Verifica 6+ mesi di validità residua e dichiara importi superiori a 10.000 €/$.' },
        { title: 'Tieni i farmaci in cabina con ricetta', desc: 'Usa le confezioni originali etichettate per agevolare la dogana.' },
        { title: 'Separa batterie e localizzatori', desc: 'Power bank in cabina; AirTag CR2032 approvati anche nei bagagli in stiva.' },
        { title: 'Evita frutta fresca e carni all’arrivo', desc: 'Consuma o getta gli alimenti freschi prima di passare i controlli doganali.' },
      ],
      faqs: [
        { q: 'Che validità residua deve avere il passaporto nei voli internazionali?', a: 'Molti paesi extraeuropei richiedono almeno 6 mesi di validità oltre la data di ingresso o rientro prevista.' },
        { q: 'Come trasportare farmaci con ricetta su voli a lungo raggio?', a: 'Nel bagaglio a mano dentro le confezioni originali insieme alla prescrizione medica.' },
        { q: 'Si può portare frutta o snack a base di carne attraverso la dogana estera?', a: 'No, paesi come USA, Australia e Giappone sequestrano frutta fresca e prodotti animali non consentiti all’ingresso.' },
      ],
    },
    'beach-vacation': {
      tagline: 'Valigia per il mare: protezione solare, snorkeling e batterie',
      quickAnswer: 'Metti flaconi o spray di crema solare oltre 100 ml nel bagaglio da stiva; porta in cabina formati ≤100 ml o stick solidi, power bank (<100 Wh) e maschera da snorkeling.',
      howToDesc: 'Prepara i bagagli per le vacanze estive evitando sequestri di creme solari ai controlli.',
      steps: [
        { title: 'Separa le creme solari per formato', desc: 'Sopra i 100 ml vanno obbligatoriamente imbarcate in stiva.' },
        { title: 'Proteggi smartphone e batterie dalla sabbia', desc: 'Tieni sempre i power bank nel bagaglio a mano.' },
        { title: 'Sistema l’attrezzatura da snorkeling', desc: 'Maschera e boccaglio entrano in cabina; pinne lunghe meglio in stiva.' },
      ],
      faqs: [
        { q: 'Gli spray solari grandi possono andare nel bagaglio a mano?', a: 'No, creme e spray oltre i 100 ml vengono ritirati ai controlli e vanno messi nel bagaglio in stiva.' },
        { q: 'Posso portare maschera e boccaglio in cabina?', a: 'Sì, sono ammessi senza restrizioni; solo le pinne molto lunghe richiedono spesso la stiva.' },
        { q: 'Dove va messa la cassa Bluetooth portatile per la spiaggia?', a: 'Avendo una batteria al litio ricaricabile, è preferibile trasportarla nel bagaglio a mano.' },
      ],
    },
    'camping-trip': {
      tagline: 'Viaggi in campeggio in aereo: picchetti, fornelli e divieto gas',
      quickAnswer: 'Per viaggiare in aereo con attrezzatura da campeggio, imbarca in stiva picchetti metallici, bastoncini e coltellini; svuota e pulisci perfettamente i fornelli; bombolette di gas propano/butano sono VIETATE ovunque.',
      howToDesc: 'Checklist di sicurezza aerea per attrezzatura da trekking e tenda.',
      steps: [
        { title: 'Imbarca picchetti, bastoncini e coltelli', desc: 'Ogni oggetto appuntito o tagliente è vietato in cabina.' },
        { title: 'Escludi qualsiasi bomboletta di gas', desc: 'Acquista le cartucce di combustibile soltanto una volta giunto a destinazione.' },
        { title: 'Pulisci i fornelli da ogni odore residuo', desc: 'Tracce o vapori di carburante portano al ritiro anche in stiva.' },
      ],
      faqs: [
        { q: 'Si possono portare i picchetti della tenda nel bagaglio a mano?', a: 'No. Picchetti metallici e bastoni da trekking con punta vanno messi obbligatoriamente nel bagaglio da stiva.' },
        { q: 'Le cartucce di gas da campeggio sono ammesse in stiva?', a: 'No. I gas infiammabili compressi sono rigorosamente vietati su tutti i voli civili sia in cabina sia in stiva.' },
        { q: 'Dove vanno sistemate torce ricaricabili e power bank?', a: 'Tutte le batterie al litio sfuse devono viaggiare protette nel bagaglio a mano.' },
      ],
    },
    'family-vacation': {
      tagline: 'Lista per famiglie: latte in polvere, passeggino e farmaci bimbi',
      quickAnswer: 'Latte per neonati, latte materno e omogeneizzati sono ESENTI dal limite dei 100 ml in cabina se dichiarati ai controlli; quasi tutte le compagnie imbarcano gratis 1 passeggino pieghevole e 1 seggiolino auto.',
      howToDesc: 'Organizza i bagagli familiari con neonati e bambini senza stress ai varchi.',
      steps: [
        { title: 'Separa latte e pappe per i controlli', desc: 'Dichiarali separatamente ai varchi per fruire dell’esenzione liquidi.' },
        { title: 'Imbarca gratis passeggino e seggiolino', desc: 'Consegnali al banco check-in oppure direttamente al gate.' },
        { title: 'Porta snack solidi e sciroppi pediatrici', desc: 'Tieni salviettine, giochi e medicinali essenziali sotto il sedile.' },
      ],
      faqs: [
        { q: 'Latte artificiale e latte materno superano i 100 ml in cabina?', a: 'Sì, le quantità necessarie al viaggio sono esenti dal tetto di 100 ml previa dichiarazione agli addetti ai controlli.' },
        { q: 'Le compagnie aeree fanno pagare per imbarcare passeggino o seggiolino?', a: 'No, nella quasi totalità dei vettori 1 passeggino pieghevole e 1 seggiolino per bambino viaggiano gratis.' },
        { q: 'Salviettine umidificate e sciroppi per bambini passano in cabina?', a: 'Sì, le salviettine non hanno limiti e i farmaci liquidi necessari passano dichiarandoli come necessità medica.' },
      ],
    },
  },
};

export function getPackingListLocalized(
  slug: string,
  lang: string,
  enFallback: LocalizedPackingData,
): LocalizedPackingData {
  if (lang === 'en') return enFallback;
  return PACKING_TEMPLATES_LOCALE[lang as NonEnLang]?.[slug] ?? enFallback;
}
