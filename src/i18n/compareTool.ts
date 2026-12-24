/**
 * Native copy for the item comparison tool (`/compare/`), all 8 locales.
 * Verdicts are never written here: the page reads them from the item database,
 * so the table can't drift from the item pages.
 */
import type { Lang } from './config';

export const COMPARE_PAIRS = [
  { id: 'razor', a: 'disposable-razor', b: 'safety-razor' },
  { id: 'battery', a: 'laptop', b: 'power-bank' },
  { id: 'shampoo', a: 'shampoo', b: 'shampoo-bar' },
  { id: 'cells', a: 'aa-batteries', b: 'lithium-batteries' },
  { id: 'nails', a: 'nail-clippers', b: 'swiss-army-knife' },
  { id: 'cutting', a: 'scissors', b: 'utility-knife' },
  { id: 'food', a: 'sandwich', b: 'peanut-butter' },
  { id: 'sticks', a: 'umbrella', b: 'hiking-poles' },
] as const;

type PairId = (typeof COMPARE_PAIRS)[number]['id'];

export interface CompareDict {
  quick: string;
  pairsTitle: string;
  pairsIntro: string;
  colItems: string;
  why: Record<PairId, string>;
  faqTitle: string;
  faqs: { q: string; a: string }[];
}

export const COMPARE_TOOL: Record<Lang, CompareDict> = {
  en: {
    quick: 'Two items that look alike can have opposite rules. A disposable razor is fine in a carry-on, but a safety razor only without its blade. A laptop can go in either bag, a power bank only in the cabin. Pick two items below to see both rules side by side.',
    pairsTitle: 'Items travelers often mix up',
    pairsIntro: 'The verdicts come from the same database as our item pages, based on TSA and FAA rules.',
    colItems: 'Items',
    why: {
      razor: 'The blade of a disposable razor is fixed in a cartridge. A safety razor blade comes loose, so the handle may fly in the cabin but the blade must be checked.',
      battery: 'A laptop battery is installed in a device. A power bank counts as a spare lithium battery, and spares are banned from the cargo hold because of fire risk.',
      shampoo: 'Liquid shampoo falls under the 3.4 oz (100 ml) limit in a carry-on. A solid bar is not a liquid, so it has no size limit.',
      cells: 'Ordinary alkaline AA cells can go in either bag. Spare lithium batteries can overheat, so they stay in the cabin with the terminals protected.',
      nails: 'Nail clippers are allowed even with a small file. A Swiss Army knife has a knife blade, and TSA bans knives of any length from the cabin.',
      cutting: 'Scissors may go in a carry-on if the blades are under 4 inches from the pivot. A box cutter is banned from the cabin at any size.',
      food: 'A sandwich is solid food, even with peanut butter inside. A jar of peanut butter is spreadable, so TSA treats it as a gel with the 3.4 oz (100 ml) limit.',
      sticks: 'Umbrellas are allowed in the cabin. Hiking poles are allowed there only with blunt tips; poles with sharp tips must be checked.',
    },
    faqTitle: 'Questions about comparing items',
    faqs: [
      { q: 'What does “Restricted” mean in the comparison?', a: 'The item is allowed, but only under a condition, such as a 3.4 oz (100 ml) limit, a maximum blade length or a removed blade. The condition is shown on the comparison card and on the item page.' },
      { q: 'Do these rules apply outside the United States?', a: 'The verdicts follow TSA and FAA rules for US flights. Other countries can differ. The EU, for example, allows blades up to 6 cm in the cabin, while TSA bans knives of any length. Check the rules of the airport you depart from, including for your return flight.' },
      { q: 'Can an allowed item still be refused at security?', a: 'Yes. The TSA officer at the checkpoint makes the final decision and can refuse any item. Your airline can also be stricter about size, weight and batteries.' },
    ],
  },
  de: {
    quick: 'Zwei ähnliche Dinge können ganz unterschiedlichen Regeln unterliegen. Ein Einwegrasierer darf ins Handgepäck, ein Rasierhobel nur ohne Klinge. Ein Laptop darf in beide Gepäckstücke, eine Powerbank nur in die Kabine. Wähle unten zwei Gegenstände und sieh beide Regeln nebeneinander.',
    pairsTitle: 'Gegenstände, die oft verwechselt werden',
    pairsIntro: 'Die Angaben stammen aus derselben Datenbank wie unsere Artikelseiten und beruhen auf den Regeln von TSA und FAA.',
    colItems: 'Gegenstände',
    why: {
      razor: 'Beim Einwegrasierer sitzt die Klinge fest im Kopf. Beim Rasierhobel lässt sie sich herausnehmen: Der Griff darf in die Kabine, die Klinge muss in den Koffer.',
      battery: 'Der Laptop-Akku ist im Gerät verbaut. Eine Powerbank gilt als loser Lithium-Akku, und der ist im Frachtraum wegen der Brandgefahr verboten.',
      shampoo: 'Flüssiges Shampoo fällt im Handgepäck unter die 100-ml-Grenze. Festes Shampoo ist keine Flüssigkeit und darf jede Größe haben.',
      cells: 'Normale Alkali-Batterien dürfen in beide Gepäckstücke. Lose Lithium-Akkus können überhitzen und gehören mit geschützten Kontakten in die Kabine.',
      nails: 'Nagelknipser sind erlaubt, auch mit kleiner Feile. Ein Schweizer Taschenmesser hat eine Messerklinge, und die TSA verbietet Messer jeder Länge in der Kabine.',
      cutting: 'Scheren sind im Handgepäck erlaubt, wenn die Klingen ab dem Drehpunkt kürzer als 4 Zoll (10 cm) sind. Ein Cuttermesser ist in der Kabine immer verboten.',
      food: 'Ein belegtes Brot ist feste Nahrung, auch mit Erdnussbutter. Ein Glas Erdnussbutter ist streichfähig und gilt für die TSA als Gel mit 100-ml-Grenze.',
      sticks: 'Regenschirme sind in der Kabine erlaubt. Wanderstöcke dürfen nur mit stumpfer Spitze mit, solche mit scharfer Spitze gehören in den Koffer.',
    },
    faqTitle: 'Fragen zum Vergleich',
    faqs: [
      { q: 'Was bedeutet „Eingeschränkt“ im Vergleich?', a: 'Der Gegenstand ist erlaubt, aber nur unter einer Bedingung, zum Beispiel höchstens 100 ml, eine maximale Klingenlänge oder ohne Klinge. Die Bedingung steht im Vergleich und auf der Artikelseite.' },
      { q: 'Gelten die Regeln auch bei Abflug in Deutschland oder der EU?', a: 'Die Angaben folgen den Regeln von TSA und FAA für Flüge in den USA. In der EU gilt manches anders: Klingen bis 6 cm sind dort im Handgepäck grundsätzlich erlaubt, bei der TSA dagegen gar keine Messer. Entscheidend ist der Flughafen, an dem du abfliegst, auch auf dem Rückflug.' },
      { q: 'Kann ein erlaubter Gegenstand trotzdem abgelehnt werden?', a: 'Ja. Das Personal an der Kontrolle entscheidet und kann jeden Gegenstand ablehnen. Auch deine Airline kann bei Größe, Gewicht und Akkus strenger sein.' },
    ],
  },
  es: {
    quick: 'Dos artículos parecidos pueden tener normas opuestas. Una maquinilla desechable puede ir en cabina, pero una maquinilla clásica solo sin la cuchilla. Un portátil va en cualquier equipaje, una batería externa solo en cabina. Elige dos artículos y verás ambas normas en paralelo.',
    pairsTitle: 'Artículos que se suelen confundir',
    pairsIntro: 'Los datos salen de la misma base que nuestras fichas de artículos y siguen las normas de la TSA y la FAA.',
    colItems: 'Artículos',
    why: {
      razor: 'La hoja de la maquinilla desechable está fija en el cabezal. La de la maquinilla clásica se saca, así que el mango puede ir en cabina y la cuchilla va facturada.',
      battery: 'La batería del portátil está instalada en el aparato. Una batería externa cuenta como batería de litio suelta, prohibida en bodega por riesgo de incendio.',
      shampoo: 'El champú líquido tiene el límite de 100 ml en cabina. El champú sólido no es un líquido y no tiene límite de tamaño.',
      cells: 'Las pilas AA alcalinas pueden ir en cualquier equipaje. Las baterías de litio sueltas pueden sobrecalentarse y van en cabina con los contactos protegidos.',
      nails: 'Los cortaúñas están permitidos, incluso con lima. Una navaja suiza tiene hoja de cuchillo, y la TSA prohíbe en cabina los cuchillos de cualquier longitud.',
      cutting: 'Las tijeras pueden ir en cabina si las hojas miden menos de 4 pulgadas (10 cm) desde el eje. El cúter está prohibido en cabina sea cual sea su tamaño.',
      food: 'Un bocadillo es comida sólida, aunque lleve crema de cacahuete. Un bote de crema de cacahuete se unta, y la TSA lo trata como gel con el límite de 100 ml.',
      sticks: 'Los paraguas están permitidos en cabina. Los bastones de senderismo solo con punta roma; con punta afilada van facturados.',
    },
    faqTitle: 'Preguntas sobre la comparación',
    faqs: [
      { q: '¿Qué significa «Restringido» en la comparación?', a: 'Que el artículo está permitido, pero con una condición: un máximo de 100 ml, una longitud de hoja o quitar la cuchilla, por ejemplo. La condición aparece en la comparación y en la ficha del artículo.' },
      { q: '¿Sirven estas normas fuera de Estados Unidos?', a: 'Los datos siguen las normas de la TSA y la FAA para vuelos en EE. UU. En otros países pueden cambiar. En la UE, por ejemplo, se admiten hojas de hasta 6 cm en cabina, mientras que la TSA no deja pasar ningún cuchillo. Mira las reglas del aeropuerto de salida, también para la vuelta.' },
      { q: '¿Pueden rechazarme un artículo permitido?', a: 'Sí. El personal del control tiene la última palabra y puede rechazar cualquier artículo. Tu aerolínea también puede ser más estricta con el tamaño, el peso y las baterías.' },
    ],
  },
  fr: {
    quick: 'Deux objets proches peuvent suivre des règles opposées. Un rasoir jetable passe en cabine, un rasoir de sûreté seulement sans sa lame. Un ordinateur portable va dans les deux bagages, une batterie externe uniquement en cabine. Choisissez deux objets pour voir leurs règles côte à côte.',
    pairsTitle: 'Les objets que l’on confond souvent',
    pairsIntro: 'Les verdicts viennent de la même base que nos fiches et suivent les règles de la TSA et de la FAA.',
    colItems: 'Objets',
    why: {
      razor: 'La lame d’un rasoir jetable est fixée dans la tête. Celle d’un rasoir de sûreté se retire : le manche peut voyager en cabine, la lame va en soute.',
      battery: 'La batterie d’un ordinateur est installée dans l’appareil. Une batterie externe compte comme une batterie au lithium de rechange, interdite en soute à cause du risque d’incendie.',
      shampoo: 'Le shampoing liquide est limité à 100 ml en cabine. Le shampoing solide n’est pas un liquide, sa taille est donc libre.',
      cells: 'Les piles AA alcalines vont dans les deux bagages. Les batteries au lithium de rechange peuvent surchauffer : elles restent en cabine, contacts protégés.',
      nails: 'Le coupe-ongles est autorisé, même avec une petite lime. Un couteau suisse a une lame de couteau, et la TSA interdit tous les couteaux en cabine.',
      cutting: 'Les ciseaux passent en cabine si les lames mesurent moins de 4 pouces (10 cm) depuis l’axe. Le cutter y est interdit, quelle que soit sa taille.',
      food: 'Un sandwich est un aliment solide, même au beurre de cacahuète. Un pot de beurre de cacahuète se tartine : la TSA le traite comme un gel limité à 100 ml.',
      sticks: 'Les parapluies sont autorisés en cabine. Les bâtons de randonnée ne le sont qu’avec un bout émoussé ; les pointes acérées vont en soute.',
    },
    faqTitle: 'Questions sur la comparaison',
    faqs: [
      { q: 'Que veut dire « Sous conditions » dans la comparaison ?', a: 'L’objet est autorisé, mais avec une condition : 100 ml maximum, une longueur de lame à ne pas dépasser ou une lame à retirer, par exemple. La condition figure dans la comparaison et sur la fiche de l’objet.' },
      { q: 'Ces règles valent-elles au départ de la France ou de l’UE ?', a: 'Les verdicts suivent les règles de la TSA et de la FAA pour les vols aux États-Unis. Ailleurs, certaines règles changent : dans l’UE, une lame de 6 cm maximum est en principe admise en cabine, alors que la TSA refuse tous les couteaux. Vérifiez les règles de l’aéroport de départ, y compris pour le retour.' },
      { q: 'Un objet autorisé peut-il quand même être refusé ?', a: 'Oui. L’agent du contrôle a le dernier mot et peut refuser n’importe quel objet. Votre compagnie peut aussi être plus stricte sur la taille, le poids et les batteries.' },
    ],
  },
  it: {
    quick: 'Due oggetti simili possono avere regole opposte. Un rasoio usa e getta va bene in cabina, un rasoio di sicurezza solo senza lametta. Un portatile può andare in entrambi i bagagli, un power bank solo in cabina. Scegli due oggetti e confronta le regole fianco a fianco.',
    pairsTitle: 'Gli oggetti che si confondono più spesso',
    pairsIntro: 'I dati arrivano dallo stesso archivio delle nostre schede e seguono le regole di TSA e FAA.',
    colItems: 'Oggetti',
    why: {
      razor: 'La lama del rasoio usa e getta è fissa nella testina. Quella del rasoio di sicurezza si toglie: il manico può stare in cabina, la lametta va in stiva.',
      battery: 'La batteria del portatile è montata nel dispositivo. Un power bank conta come batteria al litio di ricambio, vietata in stiva per il rischio di incendio.',
      shampoo: 'Lo shampoo liquido in cabina ha il limite di 100 ml. Quello solido non è un liquido, quindi non ha limiti di formato.',
      cells: 'Le normali pile AA alcaline vanno in entrambi i bagagli. Le batterie al litio di ricambio possono surriscaldarsi: restano in cabina con i contatti protetti.',
      nails: 'Il tagliaunghie è ammesso, anche con la limetta. Un coltellino svizzero ha una lama da coltello, e la TSA vieta in cabina i coltelli di qualsiasi lunghezza.',
      cutting: 'Le forbici sono ammesse in cabina se le lame misurano meno di 4 pollici (10 cm) dal perno. Il taglierino in cabina è vietato di qualsiasi misura.',
      food: 'Un panino è cibo solido, anche con il burro di arachidi. Un vasetto di burro di arachidi si spalma, e per la TSA è un gel con il limite di 100 ml.',
      sticks: 'Gli ombrelli sono ammessi in cabina. I bastoncini da trekking solo con la punta smussata; con la punta affilata vanno in stiva.',
    },
    faqTitle: 'Domande sul confronto',
    faqs: [
      { q: 'Cosa significa “Con limiti” nel confronto?', a: 'L’oggetto è ammesso, ma a una condizione: per esempio 100 ml al massimo, una lunghezza massima della lama o la lametta tolta. La condizione è indicata nel confronto e nella scheda dell’oggetto.' },
      { q: 'Queste regole valgono anche se parto dall’Italia o dall’UE?', a: 'I dati seguono le regole TSA e FAA per i voli negli Stati Uniti. Altrove qualcosa cambia: nell’UE, per esempio, in cabina sono di norma ammesse lame fino a 6 cm, mentre la TSA vieta tutti i coltelli. Controlla le regole dell’aeroporto di partenza, anche per il ritorno.' },
      { q: 'Possono rifiutarmi un oggetto consentito?', a: 'Sì. L’addetto ai controlli ha l’ultima parola e può rifiutare qualsiasi oggetto. Anche la compagnia può essere più severa su misure, peso e batterie.' },
    ],
  },
  pt: {
    quick: 'Dois itens parecidos podem ter regras opostas. Um aparelho de barbear descartável pode ir na mala de mão, mas o de lâmina removível só sem a lâmina. Um notebook vai em qualquer bagagem, um power bank só na cabine. Escolha dois itens e veja as regras lado a lado.',
    pairsTitle: 'Itens que muita gente confunde',
    pairsIntro: 'Os dados vêm do mesmo catálogo das nossas páginas de itens e seguem as regras da TSA e da FAA.',
    colItems: 'Itens',
    why: {
      razor: 'A lâmina do aparelho descartável é fixa na cabeça. A do aparelho clássico sai, então o cabo pode ir na cabine e a lâmina precisa ser despachada.',
      battery: 'A bateria do notebook está instalada no aparelho. O power bank conta como bateria de lítio avulsa, proibida no porão pelo risco de incêndio.',
      shampoo: 'O xampu líquido tem limite de 100 ml na mala de mão. O xampu em barra não é líquido, então não tem limite de tamanho.',
      cells: 'Pilhas AA alcalinas comuns vão em qualquer bagagem. Baterias de lítio avulsas podem superaquecer e ficam na cabine, com os contatos protegidos.',
      nails: 'Cortador de unha é permitido, mesmo com lixa. O canivete suíço tem lâmina de faca, e a TSA proíbe facas de qualquer tamanho na cabine.',
      cutting: 'Tesouras podem ir na mala de mão se as lâminas tiverem menos de 4 polegadas (10 cm) a partir do eixo. Estilete é proibido na cabine em qualquer tamanho.',
      food: 'Um sanduíche é comida sólida, mesmo com pasta de amendoim. Um pote de pasta de amendoim é pastoso, e a TSA trata como gel, com limite de 100 ml.',
      sticks: 'Guarda-chuvas são permitidos na cabine. Bastões de caminhada só com ponta sem corte; os de ponta afiada precisam ser despachados.',
    },
    faqTitle: 'Dúvidas sobre a comparação',
    faqs: [
      { q: 'O que significa “Restrito” na comparação?', a: 'O item é permitido, mas com uma condição, como no máximo 100 ml, um comprimento máximo de lâmina ou a lâmina retirada. A condição aparece na comparação e na página do item.' },
      { q: 'Essas regras valem para voos fora dos Estados Unidos?', a: 'Os dados seguem as regras da TSA e da FAA para voos nos EUA. Em outros países pode ser diferente. Na União Europeia, por exemplo, lâminas de até 6 cm são em geral aceitas na cabine, enquanto a TSA proíbe qualquer faca. Confira as regras do aeroporto de partida, inclusive na volta.' },
      { q: 'Um item permitido pode ser barrado mesmo assim?', a: 'Pode. O agente da inspeção dá a palavra final e pode recusar qualquer item. A companhia aérea também pode ser mais rígida com tamanho, peso e baterias.' },
    ],
  },
  ja: {
    quick: '似たものでもルールが正反対のことがあります。使い捨てカミソリは機内に持ち込めますが、両刃カミソリは替刃を外した本体だけです。ノートパソコンはどちらの荷物にも入れられ、モバイルバッテリーは機内のみ。2つ選ぶと、両方のルールを並べて確認できます。',
    pairsTitle: '間違えやすい品目の組み合わせ',
    pairsIntro: '判定は当サイトの品目ページと同じデータベースから表示しています。TSAとFAAのルールに基づきます。',
    colItems: '品目',
    why: {
      razor: '使い捨てカミソリの刃はヘッドに固定されています。両刃カミソリは刃が外れるため、本体は機内に持ち込めますが、替刃は預け荷物に入れます。',
      battery: 'ノートパソコンの電池は機器に内蔵されています。モバイルバッテリーは予備のリチウム電池とみなされ、発火のおそれから預け入れが禁止されています。',
      shampoo: '液体シャンプーは機内持ち込みで100mlまで。固形シャンプーは液体ではないので、大きさの制限はありません。',
      cells: '一般的なアルカリ単3電池はどちらの荷物にも入れられます。予備のリチウム電池は過熱のおそれがあるため、端子を保護して機内へ。',
      nails: '爪切りは小さなやすり付きでも持ち込めます。アーミーナイフにはナイフの刃があり、TSAは長さに関係なく機内へのナイフの持ち込みを禁止しています。',
      cutting: 'はさみは、支点から刃先までが4インチ（約10cm）未満なら機内に持ち込めます。カッターナイフは大きさに関係なく機内持ち込み禁止です。',
      food: 'サンドイッチはピーナッツバター入りでも固形の食べ物です。瓶のピーナッツバターは塗れる状態なので、TSAではジェル扱いとなり100mlまでです。',
      sticks: '傘は機内に持ち込めます。トレッキングポールは先端が丸いものだけ機内可で、とがったものは預け荷物に入れます。',
    },
    faqTitle: '比較についてよくある質問',
    faqs: [
      { q: '比較に出てくる「条件付き」とはどういう意味ですか？', a: '持ち込めますが、条件があるという意味です。たとえば100mlまで、刃の長さの上限、刃を外すことなどです。条件は比較カードと品目ページに表示されます。' },
      { q: '日本など米国以外の空港でも同じルールですか？', a: '判定は米国のフライトに適用されるTSAとFAAのルールに基づいています。国によって異なり、たとえばEUでは原則6cmまでの刃を機内に持ち込めますが、TSAはナイフを一切認めていません。帰国便も含め、出発する空港のルールを確認してください。' },
      { q: '「持ち込み可」でも検査場で断られることはありますか？', a: 'あります。最終判断は保安検査の係員が行い、どの品目でも断られる可能性があります。サイズ、重さ、電池については、航空会社のルールのほうが厳しいこともあります。' },
    ],
  },
  ko: {
    quick: '비슷해 보여도 규정은 정반대일 수 있습니다. 일회용 면도기는 기내에 들고 탈 수 있지만, 안전면도기는 날을 뺀 손잡이만 가능합니다. 노트북은 어느 수하물이든 되지만 보조배터리는 기내만 됩니다. 두 물품을 고르면 규정을 나란히 볼 수 있습니다.',
    pairsTitle: '자주 헷갈리는 물품',
    pairsIntro: '판정은 물품 페이지와 같은 데이터베이스에서 가져오며 TSA와 FAA 규정을 따릅니다.',
    colItems: '물품',
    why: {
      razor: '일회용 면도기의 날은 헤드에 고정되어 있습니다. 안전면도기는 날이 분리되므로 손잡이는 기내에 가능하지만 날은 위탁해야 합니다.',
      battery: '노트북 배터리는 기기에 장착되어 있습니다. 보조배터리는 여분의 리튬 배터리로 분류되어 화재 위험 때문에 위탁이 금지됩니다.',
      shampoo: '액체 샴푸는 기내에서 100ml까지만 됩니다. 고체 샴푸는 액체가 아니어서 크기 제한이 없습니다.',
      cells: '일반 AA 알카라인 건전지는 어느 수하물에나 넣을 수 있습니다. 여분의 리튬 배터리는 과열될 수 있어 단자를 보호해 기내로 가져갑니다.',
      nails: '손톱깎이는 작은 줄이 달려 있어도 됩니다. 스위스 아미 나이프에는 칼날이 있고, TSA는 길이와 상관없이 칼의 기내 반입을 금지합니다.',
      cutting: '가위는 축에서 잰 날 길이가 4인치(약 10cm) 미만이면 기내에 가능합니다. 커터칼은 크기와 관계없이 기내 반입이 금지됩니다.',
      food: '샌드위치는 땅콩버터가 들어 있어도 고체 음식입니다. 병에 든 땅콩버터는 발라 먹는 형태라 TSA가 젤로 보고 100ml 제한을 적용합니다.',
      sticks: '우산은 기내에 가능합니다. 등산 스틱은 끝이 뭉툭한 것만 기내에 되고, 끝이 뾰족하면 위탁해야 합니다.',
    },
    faqTitle: '비교 관련 자주 묻는 질문',
    faqs: [
      { q: '비교 결과의 “조건부 허용”은 무슨 뜻인가요?', a: '허용되지만 조건이 있다는 뜻입니다. 예를 들어 100ml 이하, 날 길이 제한, 날 분리 등입니다. 조건은 비교 카드와 물품 페이지에 나옵니다.' },
      { q: '한국 등 미국 밖에서 출발할 때도 같은가요?', a: '판정은 미국 항공편에 적용되는 TSA와 FAA 규정을 따릅니다. 나라마다 다를 수 있습니다. 예를 들어 EU는 원칙적으로 6cm 이하의 날을 기내에 허용하지만 TSA는 모든 칼을 금지합니다. 돌아오는 편까지 출발 공항의 규정을 확인하세요.' },
      { q: '허용 물품도 검색대에서 거부될 수 있나요?', a: '네. 최종 판단은 보안검색 요원이 하며 어떤 물품이든 거부될 수 있습니다. 크기, 무게, 배터리는 항공사 규정이 더 엄격할 수도 있습니다.' },
    ],
  },
};
