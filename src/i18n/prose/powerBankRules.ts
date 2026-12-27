/**
 * Power bank rules for the three power bank pages (power-bank, portable-charger, battery-pack),
 * written separately in each language with the rule that matters to readers there.
 *
 * Checked 27 Dec 2026:
 *  - ICAO, since 27 Mar 2026: two per passenger, cabin only, no recharging on board.
 *  - IATA, from 1 Jan 2027: none above 100 Wh, even with the airline's approval.
 *  - Lufthansa Group, since 15 Jan 2026: no use, no charging, not in the overhead bin.
 *  - Air France: no recharging, no powering devices, not in the overhead bin.
 *  - ANAC (Brazil), 2026: two per person, no recharging, powering devices discouraged.
 *  - MLIT (Japan), since 24 Apr 2026, and MOLIT (Korea), since 20 Apr 2026: two, no charging or use.
 */
import type { Lang } from '../config';
import type { ItemProse } from './index';

type Rules = Required<Pick<ItemProse, 'carryOnReason' | 'checkedReason' | 'carryOnConditions' | 'checkedConditions' | 'whatIsThis' | 'exceptions' | 'international' | 'alternatives' | 'screening' | 'regulatory' | 'packingGuide' | 'airlineDifferences'>> & {
  /** Answers to the five general questions, in the order used in lib/i18nContentGenerator.ts. */
  answers: string[];
};

export const POWER_BANKS = ['power-bank', 'portable-charger', 'battery-pack'];

export const powerBankRules: Record<Exclude<Lang, 'en'>, Rules> = {
  de: {
    carryOnReason: 'Bis zu zwei Powerbanks pro Person, jede mit höchstens 100 Wh. Modelle von 100 bis 160 Wh dürfen nur bis Ende 2026 mit Genehmigung der Airline mit, ab dem 1. Januar 2027 schließen die IATA-Regeln sie aus.',
    checkedReason: 'Im Koffer verboten, auch leer oder ausgeschaltet. Fängt ein Akku im Frachtraum Feuer, kommt niemand rechtzeitig heran.',
    carryOnConditions: ['Höchstens zwei Stück pro Person, je bis 100 Wh', 'An Bord nicht aufladen', 'Anschlüsse vor Kurzschluss schützen, zum Beispiel in einer Hülle'],
    checkedConditions: ['Vor der Gepäckaufgabe herausnehmen', 'Auch herausnehmen, wenn das Handgepäck am Gate eingesammelt wird'],
    whatIsThis: 'Eine Powerbank darf im Flugzeug nur ins Handgepäck, nie in den Koffer. Erlaubt sind zwei Stück pro Person mit je höchstens 100 Wh, das sind rund 27.000 mAh. An Bord dürfen Sie sie nicht aufladen.',
    exceptions: 'Für mehr als zwei Powerbanks oder für Modelle über 100 Wh gibt es ab dem 1. Januar 2027 nach den IATA-Regeln keine Ausnahme mehr, auch nicht mit Genehmigung der Airline. Steht nur mAh auf dem Gehäuse, rechnen Sie: mAh × 3,7 ÷ 1000 = Wh.',
    international: 'Zwei Powerbanks pro Person sind seit März 2026 weltweit die Obergrenze der ICAO. Japan und Südkorea verbieten zusätzlich, sie an Bord zu benutzen oder ins Gepäckfach zu legen. In China muss das Zeichen 3C auf dem Gehäuse stehen, wenn Sie innerhalb des Landes fliegen.',
    alternatives: 'Laden Sie Handy und Tablet vor dem Abflug voll. Viele Flugzeuge haben USB-Anschlüsse am Sitz, ein Kabel genügt dann. Ein Modell mit 10.000 oder 20.000 mAh bleibt sicher unter der Grenze.',
    screening: 'Die Powerbank darf meist in der Tasche bleiben. Legen Sie sie trotzdem griffbereit nach oben, denn das Personal will manchmal die Wattstunden ablesen. Ist der Aufdruck abgerieben, kann sie Ihnen abgenommen werden.',
    regulatory: 'Powerbanks zählen als Ersatzakkus und fallen unter die Gefahrgutregeln von ICAO und IATA. In Deutschland ist das Luftfahrt-Bundesamt zuständig. Die Ausgabe 2027 der IATA-Regeln streicht die frühere Genehmigung für 100 bis 160 Wh.',
    packingGuide: ['Wattstunden auf dem Gehäuse suchen. Über 100 Wh bleibt die Powerbank zu Hause.', 'Höchstens zwei pro Person einpacken.', 'Jede in eine eigene Hülle stecken oder die Anschlüsse abkleben.', 'In die Tasche unter dem Vordersitz legen, nicht ins Gepäckfach.', 'Wird sie heiß, dick oder riecht sie, sofort die Crew rufen.'],
    airlineDifferences: 'Bei Lufthansa, Swiss, Austrian und Eurowings dürfen Sie Powerbanks seit dem 15. Januar 2026 an Bord weder benutzen noch laden, und das Gepäckfach ist tabu. Andere Airlines erlauben das Laden des Handys noch. Sehen Sie kurz vor dem Flug auf der Seite Ihrer Airline nach.',
    answers: [
      'Ja, aber nur in der Kabine. Erlaubt sind zwei Stück pro Person mit je höchstens 100 Wh.',
      'Ja, dort gehört sie hin. Legen Sie sie an den Platz und nicht ins Gepäckfach, das verlangen viele Airlines inzwischen.',
      'Nein, auch nicht leer oder ausgeschaltet. Nehmen Sie sie auch heraus, wenn Ihr Handgepäck am Gate in den Frachtraum kommt.',
      'Sie läuft in der Tasche durch das Röntgengerät. Das Personal kann nach den Wattstunden sehen, der Aufdruck muss deshalb lesbar sein.',
      'Die Grundregel ist weltweit gleich: zwei Stück, nur in der Kabine, an Bord nicht aufladen. Ob Sie damit das Handy laden dürfen, entscheidet die Airline. Bei der Lufthansa Group ist es verboten.',
    ],
  },
  es: {
    carryOnReason: 'Hasta dos por persona y de 100 Wh como máximo cada una. Las de 100 a 160 Wh solo se admiten con permiso de la aerolínea hasta el 31 de diciembre de 2026; a partir del 1 de enero de 2027, las normas de la IATA las dejan fuera.',
    checkedReason: 'Prohibida en la maleta facturada, aunque esté descargada. Si una batería arde en la bodega, nadie puede apagarla a tiempo.',
    carryOnConditions: ['Dos por persona como máximo, de hasta 100 Wh cada una', 'No se puede recargar a bordo', 'Con los contactos protegidos, por ejemplo dentro de una funda'],
    checkedConditions: ['Sácala antes de facturar la maleta', 'Sácala también si te recogen el equipaje de mano en la puerta de embarque'],
    whatIsThis: 'La batería externa viaja contigo en cabina y nunca en la maleta facturada. Puedes llevar dos por persona, de hasta 100 Wh cada una, que son unos 27.000 mAh. Durante el vuelo no se puede recargar.',
    exceptions: 'Desde el 1 de enero de 2027, las normas de la IATA no admiten ninguna batería externa de más de 100 Wh, ni siquiera con permiso, y la aerolínea tampoco puede autorizar más de dos. Si en la carcasa solo aparecen los mAh, haz la cuenta: mAh × 3,7 ÷ 1000 = Wh.',
    international: 'El límite de dos por persona es de la OACI y vale en todo el mundo desde marzo de 2026. En Japón y Corea del Sur, además, no se pueden usar a bordo ni guardar en el compartimento superior. En los vuelos dentro de China hace falta que lleven el sello 3C.',
    alternatives: 'Sal de casa con el móvil y la tableta cargados. Muchos aviones tienen toma USB en el asiento, así que a veces basta con el cable. Una batería de 10.000 o 20.000 mAh queda lejos del límite.',
    screening: 'Normalmente puede quedarse en la bolsa. Llévala a mano, porque a veces el agente quiere leer los vatios hora. Si la etiqueta está borrada, te la pueden retirar.',
    regulatory: 'Una batería externa cuenta como batería de repuesto y sigue las normas de mercancías peligrosas de la OACI y la IATA. En España las supervisa AESA. La edición de 2027 de la IATA elimina el permiso que antes cubría de 100 a 160 Wh.',
    packingGuide: ['Busca los Wh en la carcasa. Si pasa de 100 Wh, se queda en casa.', 'Mete dos por persona como máximo.', 'Guarda cada una en su funda o tapa los conectores con cinta.', 'Ponla en la bolsa que va bajo el asiento, no en el compartimento superior.', 'Si se calienta, se hincha o huele raro, avisa enseguida a la tripulación.'],
    airlineDifferences: 'Todas aplican el máximo de dos y prohíben recargarlas a bordo. Lo que cambia es si puedes usarlas para cargar el móvil: en el grupo Lufthansa y en Air France no se permite. Mira la página de tu aerolínea unos días antes de volar.',
    answers: [
      'Sí, pero solo en cabina. Se admiten dos por persona, de hasta 100 Wh cada una.',
      'Sí, es donde debe ir. Tenla cerca y no en el compartimento superior, como ya piden muchas aerolíneas.',
      'No, ni siquiera descargada. Sácala también si en la puerta de embarque te mandan el equipaje de mano a la bodega.',
      'Pasa por el escáner dentro de la bolsa. El agente puede querer leer los vatios hora, así que la etiqueta tiene que verse bien.',
      'Lo básico es igual en todas partes: dos por persona, solo en cabina y sin recargarlas a bordo. Cargar el móvil con ella depende de la aerolínea.',
    ],
  },
  fr: {
    carryOnReason: 'Deux par personne au maximum, de 100 Wh chacune au plus. Celles de 100 à 160 Wh passent avec l’accord de la compagnie jusqu’au 31 décembre 2026 ; à partir du 1er janvier 2027, les règles IATA les excluent.',
    checkedReason: 'Interdite en soute, même déchargée. Si une batterie prend feu en soute, personne ne peut intervenir à temps.',
    carryOnConditions: ['Deux par personne au maximum, 100 Wh chacune au plus', 'Interdiction de la recharger à bord', 'Contacts protégés, par exemple dans un étui'],
    checkedConditions: ['À retirer avant d’enregistrer la valise', 'À retirer aussi si votre bagage cabine part en soute à la porte d’embarquement'],
    whatIsThis: 'Une batterie externe voyage avec vous en cabine, jamais en soute. Vous pouvez en prendre deux par personne, de 100 Wh maximum chacune, soit environ 27 000 mAh. Il est interdit de la recharger pendant le vol.',
    exceptions: 'À partir du 1er janvier 2027, les règles IATA n’acceptent plus aucune batterie externe de plus de 100 Wh, même avec un accord, et la compagnie ne peut pas en autoriser plus de deux. Si seul le nombre de mAh est indiqué, calculez : mAh × 3,7 ÷ 1000 = Wh.',
    international: 'La limite de deux par personne vient de l’OACI et s’applique dans le monde entier depuis mars 2026. Au Japon et en Corée du Sud, il est aussi interdit de s’en servir à bord ou de la ranger dans le coffre. Sur les vols intérieurs en Chine, elle doit porter le marquage 3C.',
    alternatives: 'Partez avec un téléphone et une tablette bien chargés. Beaucoup d’avions ont une prise USB au siège, un câble peut donc suffire. Un modèle de 10 000 ou 20 000 mAh reste largement sous la limite.',
    screening: 'Elle peut en général rester dans le sac. Gardez-la à portée de main, car l’agent veut parfois lire les wattheures. Si l’inscription est effacée, elle peut être refusée.',
    regulatory: 'Une batterie externe est considérée comme une batterie de rechange et relève des règles de l’OACI et de l’IATA sur les marchandises dangereuses, suivies en France par la DGAC. L’édition 2027 de l’IATA supprime l’accord qui couvrait les modèles de 100 à 160 Wh.',
    packingGuide: ['Cherchez les Wh sur le boîtier. Au-delà de 100 Wh, elle reste à la maison.', 'N’en prenez pas plus de deux par personne.', 'Rangez chacune dans un étui ou couvrez les prises avec du ruban adhésif.', 'Gardez-la dans le sac sous le siège, pas dans le coffre à bagages.', 'Si elle chauffe, gonfle ou dégage une odeur, prévenez tout de suite l’équipage.'],
    airlineDifferences: 'Air France interdit de recharger la batterie externe, de s’en servir pour alimenter un appareil et de la ranger dans le coffre. Le groupe Lufthansa applique les mêmes interdictions. D’autres compagnies laissent encore charger un téléphone : vérifiez leur site quelques jours avant le départ.',
    answers: [
      'Oui, mais uniquement en cabine. Vous avez droit à deux batteries par personne, de 100 Wh maximum chacune.',
      'Oui, c’est là qu’elle doit être. Gardez-la près de vous et non dans le coffre à bagages, comme le demandent de plus en plus de compagnies.',
      'Non, même déchargée. Sortez-la aussi si votre bagage cabine est envoyé en soute à la porte d’embarquement.',
      'Elle passe aux rayons X dans le sac. L’agent peut vouloir lire les wattheures, l’inscription doit donc être lisible.',
      'La base est la même partout : deux par personne, en cabine seulement, sans recharge à bord. Pouvoir charger son téléphone avec dépend de la compagnie. Air France l’interdit.',
    ],
  },
  it: {
    carryOnReason: 'Al massimo due a persona, ognuno fino a 100 Wh. Quelli tra 100 e 160 Wh sono ammessi con il consenso della compagnia fino al 31 dicembre 2026; dal 1º gennaio 2027 le regole IATA li escludono.',
    checkedReason: 'Vietato in stiva, anche scarico. Se una batteria prende fuoco lì sotto, nessuno può intervenire in tempo.',
    carryOnConditions: ['Al massimo due a persona, ognuno fino a 100 Wh', 'Vietato ricaricarlo a bordo', 'Contatti protetti, per esempio in una custodia'],
    checkedConditions: ['Toglilo prima di consegnare la valigia', 'Toglilo anche se al gate ti imbarcano il bagaglio a mano'],
    whatIsThis: 'Il power bank viaggia con te in cabina, mai in stiva. Puoi portarne due a persona, ognuno fino a 100 Wh, cioè circa 27.000 mAh. Durante il volo non si può ricaricare.',
    exceptions: 'Dal 1º gennaio 2027 le regole IATA non accettano più power bank oltre i 100 Wh, nemmeno con un’autorizzazione, e la compagnia non può concederne più di due. Se sulla custodia trovi solo i mAh, fai il conto: mAh × 3,7 ÷ 1000 = Wh.',
    international: 'Il limite di due a persona è dell’ICAO e vale in tutto il mondo da marzo 2026. In Giappone e Corea del Sud è vietato anche usarli a bordo o metterli nella cappelliera. Sui voli interni in Cina serve il marchio 3C.',
    alternatives: 'Parti con telefono e tablet già carichi. Molti aerei hanno una presa USB al posto, quindi a volte basta il cavo. Un modello da 10.000 o 20.000 mAh resta ben sotto il limite.',
    screening: 'Di solito può restare in borsa. Tienilo a portata di mano, perché a volte l’addetto vuole leggere i wattora. Se la scritta è cancellata, possono trattenerlo.',
    regulatory: 'Il power bank è considerato una batteria di riserva e segue le regole ICAO e IATA sulle merci pericolose, su cui in Italia vigila l’ENAC. L’edizione 2027 della IATA elimina l’autorizzazione che copriva i modelli da 100 a 160 Wh.',
    packingGuide: ['Cerca i Wh sulla custodia. Se supera i 100 Wh, resta a casa.', 'Portane al massimo due a persona.', 'Metti ognuno in una custodia o copri le prese con del nastro.', 'Tienilo nella borsa sotto il sedile, non nella cappelliera.', 'Se scalda, si gonfia o ha un odore strano, chiama subito l’equipaggio.'],
    airlineDifferences: 'ITA Airways ne ammette due a persona, da tenere in vista e mai nella cappelliera. Il gruppo Lufthansa vieta anche di usarli per caricare il telefono. Altre compagnie lo permettono ancora: guarda il loro sito qualche giorno prima di partire.',
    answers: [
      'Sì, ma solo in cabina. Se ne possono portare due a persona, ognuno fino a 100 Wh.',
      'Sì, è lì che deve stare. Tienilo vicino a te e non nella cappelliera, come chiedono ormai molte compagnie.',
      'No, nemmeno scarico. Toglilo anche se al gate il bagaglio a mano finisce in stiva.',
      'Passa ai raggi X dentro la borsa. L’addetto può voler leggere i wattora, quindi la scritta deve essere leggibile.',
      'La base è uguale ovunque: due a persona, solo in cabina, senza ricaricarli a bordo. Se puoi usarli per il telefono lo decide la compagnia. Con il gruppo Lufthansa è vietato.',
    ],
  },
  pt: {
    carryOnReason: 'Até dois por pessoa, com no máximo 100 Wh cada. Modelos de 100 a 160 Wh são aceitos com aprovação da companhia até 31 de dezembro de 2026; a partir de 1º de janeiro de 2027, as regras da IATA não os permitem mais.',
    checkedReason: 'Proibido na mala despachada, mesmo descarregado. Se uma bateria pegar fogo no porão, ninguém consegue agir a tempo.',
    carryOnConditions: ['No máximo dois por pessoa, de até 100 Wh cada', 'Não pode ser recarregado a bordo', 'Contatos protegidos, por exemplo em um estojo'],
    checkedConditions: ['Tire antes de despachar a mala', 'Tire também se a bagagem de mão for recolhida no portão'],
    whatIsThis: 'O power bank, ou carregador portátil, vai com você na cabine, nunca na mala despachada. São até dois por pessoa, de no máximo 100 Wh cada, cerca de 27.000 mAh. Durante o voo é proibido recarregá-lo.',
    exceptions: 'A partir de 1º de janeiro de 2027, as regras da IATA não aceitam power bank acima de 100 Wh, nem com aprovação, e a companhia não pode liberar mais de dois. Se só os mAh aparecem no aparelho, faça a conta: mAh × 3,7 ÷ 1000 = Wh.',
    international: 'O limite de dois por pessoa é da OACI e vale no mundo todo desde março de 2026. No Japão e na Coreia do Sul também é proibido usar a bordo ou guardar no bagageiro. Em voos dentro da China, o aparelho precisa ter o selo 3C.',
    alternatives: 'Saia de casa com o celular e o tablet carregados. Muitos aviões têm entrada USB na poltrona, e aí basta o cabo. Um modelo de 10.000 ou 20.000 mAh fica bem abaixo do limite.',
    screening: 'Em geral pode ficar na bolsa. Deixe fácil de pegar, porque às vezes o agente quer ler os watt-hora. Se a etiqueta estiver apagada, ele pode ser retido.',
    regulatory: 'No Brasil, a ANAC permite dois por pessoa, proíbe recarregá-los a bordo e desaconselha usá-los para carregar outros aparelhos. A regra segue a OACI. A edição de 2027 da IATA acaba com a aprovação que cobria modelos de 100 a 160 Wh.',
    packingGuide: ['Procure os Wh no aparelho. Se passar de 100 Wh, ele fica em casa.', 'Leve no máximo dois por pessoa.', 'Guarde cada um em um estojo ou cubra as entradas com fita.', 'Deixe na bolsa embaixo da poltrona, não no bagageiro.', 'Se esquentar, estufar ou cheirar mal, chame a tripulação na hora.'],
    airlineDifferences: 'Todas seguem o máximo de dois e proíbem recarregar a bordo. O que muda é poder usar o power bank para carregar o celular: no grupo Lufthansa e na Air France, não pode. Confira o site da sua companhia alguns dias antes do voo.',
    answers: [
      'Sim, mas só na cabine. São até dois por pessoa, de no máximo 100 Wh cada.',
      'Sim, é ali que ele deve ir. Deixe perto de você e não no bagageiro, como muitas companhias já exigem.',
      'Não, nem descarregado. Tire também se a bagagem de mão for mandada para o porão no portão de embarque.',
      'Ele passa no raio X dentro da bolsa. O agente pode querer ler os watt-hora, então a etiqueta precisa estar legível.',
      'O básico é igual em todo lugar: dois por pessoa, só na cabine e sem recarregar a bordo. Usar para carregar o celular depende da companhia, e a ANAC desaconselha.',
    ],
  },
  ja: {
    carryOnReason: '1人2個まで、1個100Wh以下なら持ち込めます。100Whを超え160Wh以下のものは、2026年末までは航空会社の承認があれば可能ですが、2027年1月1日からはIATAの規則で認められません。',
    checkedReason: '預けることはできません。電池が空でも同じです。貨物室で発火すると、消火が間に合わないためです。',
    carryOnConditions: ['1人2個まで、1個100Wh以下', '機内では充電も使用もしない（日本の基準）', '端子はケースに入れるなどしてショートを防ぐ'],
    checkedConditions: ['スーツケースを預ける前に取り出す', '搭乗口で手荷物を預けることになったときも取り出す'],
    whatIsThis: 'モバイルバッテリーは機内持ち込みだけが認められ、預けることはできません。1人2個まで、1個100Wh以下（約27,000mAh）が上限です。日本発の便では、機内で充電することも、ほかの機器の充電に使うことも禁止されています。',
    exceptions: '2027年1月1日からは、IATAの規則により、航空会社の承認があっても100Whを超えるモバイルバッテリーは持ち込めません。3個目を認める例外もありません。mAhしか書かれていない場合は「mAh × 3.7 ÷ 1000 = Wh」で計算できます。',
    international: '1人2個までという上限はICAOの基準で、2026年3月から世界共通です。韓国でも機内での使用と充電が禁止されています。中国の国内線では、本体に3C認証のマークが必要です。',
    alternatives: '出発前にスマートフォンやタブレットを満充電にしておきましょう。座席にUSBポートがある機材なら、ケーブルだけで足ります。10,000mAhや20,000mAhの製品なら上限に余裕があります。',
    screening: '通常はかばんに入れたままで検査を受けられます。容量の表示を確認されることがあるので、すぐ取り出せる場所に入れておきましょう。表示が読めないと、持ち込めないことがあります。',
    regulatory: 'モバイルバッテリーは予備電池として扱われ、ICAOとIATAの危険物規則の対象です。日本では国土交通省が2026年4月24日から、1人2個まで、機内での充電と使用の禁止、収納棚に入れないことを定めています。',
    packingGuide: ['本体に書かれたWhを確認します。100Whを超えるものは家に置いていきます。', '持って行くのは1人2個までにします。', '1個ずつケースに入れるか、端子をテープで覆います。', '収納棚ではなく、座席の下に置くかばんに入れます。', '熱くなる、膨らむ、においがするといった異常があれば、すぐ乗務員に知らせます。'],
    airlineDifferences: 'JALは2027年1月1日の搭乗分から、上限を100Wh以下に改めます。海外の航空会社では、スマートフォンの充電に使えるかどうかが会社によって違い、ルフトハンザグループとエールフランスでは禁止です。搭乗前に各社のサイトで確認しましょう。',
    answers: [
      '機内持ち込みに限り可能です。1人2個まで、1個100Wh以下が上限です。',
      'はい、手荷物に入れてください。収納棚には入れず、手元か座席の下に置きます。',
      'いいえ、電池が空でも預けられません。搭乗口で手荷物を預けることになったときも、必ず取り出してください。',
      '通常はかばんに入れたままで構いません。容量の表示を確認されることがあるので、文字が読める状態にしておきましょう。',
      '1人2個まで、預け入れ禁止、機内で本体を充電しないという基本は同じです。ほかの機器の充電に使えるかは、国や航空会社によって違います。日本発の便では禁止です。',
    ],
  },
  ko: {
    carryOnReason: '1인당 2개까지, 하나에 100Wh 이하면 가져갈 수 있습니다. 100Wh를 넘고 160Wh 이하인 제품은 2026년 말까지만 항공사 승인으로 가능하고, 2027년 1월 1일부터는 IATA 규정에 따라 가져갈 수 없습니다.',
    checkedReason: '방전된 상태라도 부칠 수 없습니다. 화물칸에서 불이 나면 제때 끌 수 없기 때문입니다.',
    carryOnConditions: ['1인당 2개까지, 하나에 100Wh 이하', '기내에서 충전하거나 사용하지 않기 (한국 기준)', '단자는 파우치에 넣는 등 합선되지 않게 보호하기'],
    checkedConditions: ['가방을 부치기 전에 꺼내기', '탑승구에서 기내 가방을 맡기게 될 때도 꺼내기'],
    whatIsThis: '보조배터리는 기내에만 가져갈 수 있고 위탁 수하물로는 부칠 수 없습니다. 1인당 2개까지, 하나에 100Wh(약 27,000mAh) 이하여야 합니다. 한국 출발편에서는 기내에서 보조배터리를 충전하는 것도, 다른 기기를 충전하는 것도 금지됩니다.',
    exceptions: '2027년 1월 1일부터는 IATA 규정에 따라 항공사 승인이 있어도 100Wh를 넘는 보조배터리는 가져갈 수 없고, 3개째를 허용하는 예외도 없습니다. mAh만 적혀 있다면 mAh × 3.7 ÷ 1000 = Wh로 계산하세요.',
    international: '1인당 2개 제한은 ICAO 기준으로 2026년 3월부터 전 세계에 적용됩니다. 일본도 기내 사용과 충전을 금지하고 선반에 넣지 못하게 합니다. 중국 국내선을 탄다면 제품에 3C 인증 표시가 있어야 합니다.',
    alternatives: '출발 전에 휴대폰과 태블릿을 가득 충전해 두세요. 좌석에 USB 포트가 있는 비행기라면 케이블만 있어도 됩니다. 10,000mAh나 20,000mAh 제품은 한도보다 여유가 있습니다.',
    screening: '대부분 가방에 넣은 채 검색을 받습니다. 용량 표시를 확인할 때가 있으니 꺼내기 쉬운 곳에 두세요. 표시가 지워져 읽을 수 없으면 반입이 거절될 수 있습니다.',
    regulatory: '보조배터리는 여분 배터리로 분류되어 ICAO와 IATA의 위험물 규정을 따릅니다. 국토교통부는 2026년 4월 20일부터 1인당 2개로 제한하고 기내 충전과 사용을 금지했습니다.',
    packingGuide: ['제품에 적힌 Wh를 확인합니다. 100Wh를 넘으면 집에 두고 갑니다.', '1인당 2개까지만 챙깁니다.', '하나씩 파우치에 넣거나 단자를 테이프로 가립니다.', '선반이 아니라 좌석 아래에 두는 가방에 넣습니다.', '뜨거워지거나 부풀거나 냄새가 나면 바로 승무원에게 알립니다.'],
    airlineDifferences: '대한항공, 아시아나항공, 진에어, 에어부산, 에어서울은 2026년 1월 26일부터 기내 사용과 충전을 금지했습니다. 외국 항공사는 휴대폰 충전을 허용하는지가 서로 다르며, 루프트한자 그룹과 에어프랑스는 금지합니다. 탑승 전에 항공사 홈페이지를 확인하세요.',
    answers: [
      '네, 기내에만 가져갈 수 있습니다. 1인당 2개까지, 하나에 100Wh 이하여야 합니다.',
      '네, 기내 가방에 넣어야 합니다. 선반에 올리지 말고 몸 가까이나 좌석 아래에 두세요.',
      '아니요, 방전된 것도 안 됩니다. 탑승구에서 기내 가방을 맡기게 될 때도 꼭 꺼내세요.',
      '보조배터리는 용량 표시를 확인할 수 있으니 글자가 잘 보여야 합니다. 대부분은 가방에 넣은 채 X-ray 검색을 받습니다.',
      '1인당 2개, 위탁 금지, 기내에서 보조배터리 충전 금지는 어디서나 같습니다. 다른 기기를 충전해도 되는지는 나라와 항공사마다 다르며, 한국 출발편에서는 금지됩니다.',
    ],
  },
};

/** The page fields for one power bank page; titles, descriptions and existing FAQs are not touched. */
export function powerBankProse(slug: string, lang: Lang): ItemProse | undefined {
  if (lang === 'en' || !POWER_BANKS.includes(slug)) return undefined;
  const { answers: _answers, ...fields } = powerBankRules[lang];
  return fields;
}
