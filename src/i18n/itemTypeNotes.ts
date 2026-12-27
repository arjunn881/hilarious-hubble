/**
 * Customs, exception, alternative and airline text for item pages, written per
 * type of item and per language, so a page about cheese and one about drones
 * don't share the same general paragraph.
 *
 * Customs facts match src/data/comboRules.ts and src/data/foodEntryRules.ts
 * (official sources checked on 2026-12-27). Change them in all three places.
 */
import type { Lang } from "./config";
import { getLocalSteps } from "./itemAdviceLocal";
import { classifyItem } from "../data/comboRules";

type T = Record<Lang, string>;
interface ItemLike { slug?: string; name: string; category: string; carryOn: { status: string }; checkedBag: { status: string } }

const CUSTOMS: Record<string, T> = {
  pouch: {
    en: "Singapore, Australia and France don't let travellers bring nicotine pouches in, even though airport security allows them.",
    de: "Singapur, Australien und Frankreich verbieten Reisenden die Einfuhr von Nikotinbeuteln, auch wenn die Flughafenkontrolle sie durchlässt.",
    es: "Singapur, Australia y Francia no permiten que los viajeros entren con bolsas de nicotina, aunque el control del aeropuerto las deje pasar.",
    fr: "Singapour, l'Australie et la France interdisent aux voyageurs d'apporter des sachets de nicotine, même si le contrôle de l'aéroport les laisse passer.",
    it: "Singapore, Australia e Francia vietano ai viaggiatori di portare bustine di nicotina, anche se i controlli in aeroporto le lasciano passare.",
    pt: "Singapura, Austrália e França não deixam o viajante entrar com sachês de nicotina, mesmo que o controle do aeroporto permita.",
    ja: "シンガポール、オーストラリア、フランスでは、空港の保安検査を通過できても、旅行者によるニコチンパウチの持ち込みは禁止されています。",
    ko: "싱가포르, 호주, 프랑스는 공항 보안검색을 통과하더라도 여행자의 니코틴 파우치 반입을 금지합니다.",
  },
  vape: {
    en: "Singapore bans vapes completely. Australia lets a traveller bring 2 vapes, 20 pods and 200 ml of liquid. Japan treats nicotine liquid as a medicine and allows about a month's supply, up to 120 ml.",
    de: "Singapur verbietet E-Zigaretten vollständig. Australien erlaubt pro Person 2 Geräte, 20 Pods und 200 ml Liquid. Japan behandelt nikotinhaltiges Liquid als Arzneimittel und erlaubt etwa einen Monatsbedarf, höchstens 120 ml.",
    es: "Singapur prohíbe por completo los vapeadores. Australia permite 2 dispositivos, 20 cápsulas y 200 ml de líquido por viajero. Japón trata el líquido con nicotina como medicamento y admite más o menos un mes de uso, hasta 120 ml.",
    fr: "Singapour interdit totalement les cigarettes électroniques. L'Australie autorise 2 appareils, 20 cartouches et 200 ml de liquide par voyageur. Le Japon considère le liquide nicotiné comme un médicament et admet environ un mois d'usage, soit 120 ml maximum.",
    it: "Singapore vieta del tutto le sigarette elettroniche. L'Australia ammette 2 dispositivi, 20 cartucce e 200 ml di liquido a persona. Il Giappone considera il liquido con nicotina un medicinale e ne ammette circa un mese di uso, fino a 120 ml.",
    pt: "Singapura proíbe totalmente os vapes. A Austrália permite 2 aparelhos, 20 cartuchos e 200 ml de líquido por viajante. O Japão trata o líquido com nicotina como medicamento e aceita cerca de um mês de uso, até 120 ml.",
    ja: "シンガポールではVAPEが全面的に禁止されています。オーストラリアは1人につき本体2台、カートリッジ20個、リキッド200mlまでです。日本ではニコチン入りリキッドは医薬品扱いで、約1か月分（120mlまで）が目安です。",
    ko: "싱가포르는 전자담배를 전면 금지합니다. 호주는 1인당 기기 2개, 카트리지 20개, 액상 200ml까지 허용합니다. 일본은 니코틴 액상을 의약품으로 취급하며 약 한 달분, 최대 120ml까지 허용합니다.",
  },
  tobacco: {
    en: "The duty-free limit is 200 cigarettes in the US, Canada, the UK, the EU and Japan, but only 25 cigarettes plus one open packet in Australia. Singapore has no duty-free allowance at all.",
    de: "In den USA, Kanada, Großbritannien, der EU und Japan sind 200 Zigaretten zollfrei, in Australien nur 25 Zigaretten und eine angebrochene Packung. Singapur hat gar keine Freimenge.",
    es: "El límite sin impuestos es de 200 cigarrillos en EE. UU., Canadá, Reino Unido, la UE y Japón, pero solo de 25 cigarrillos y un paquete abierto en Australia. Singapur no tiene ninguna franquicia.",
    fr: "La franchise est de 200 cigarettes aux États-Unis, au Canada, au Royaume-Uni, dans l'UE et au Japon, mais de 25 cigarettes plus un paquet entamé en Australie. Singapour n'accorde aucune franchise.",
    it: "La franchigia è di 200 sigarette negli Stati Uniti, in Canada, nel Regno Unito, nell'UE e in Giappone, ma solo di 25 sigarette più un pacchetto aperto in Australia. Singapore non prevede alcuna franchigia.",
    pt: "O limite sem imposto é de 200 cigarros nos EUA, Canadá, Reino Unido, UE e Japão, mas só de 25 cigarros e um maço aberto na Austrália. Singapura não tem nenhuma isenção.",
    ja: "免税範囲は、米国・カナダ・英国・EU・日本では紙巻たばこ200本ですが、オーストラリアは25本と開封済み1箱だけです。シンガポールには免税枠がありません。",
    ko: "면세 한도는 미국, 캐나다, 영국, EU, 일본에서 담배 200개비이지만 호주는 25개비와 개봉한 한 갑뿐입니다. 싱가포르는 면세 한도가 없습니다.",
  },
  alcohol: {
    en: "Duty-free limits differ: 1 litre in the US, 2.25 litres in Australia, 3 bottles in Japan, and 1 litre of spirits plus 4 litres of wine when you enter the EU.",
    de: "Die Freimengen unterscheiden sich: 1 Liter in den USA, 2,25 Liter in Australien, 3 Flaschen in Japan sowie 1 Liter Spirituosen plus 4 Liter Wein bei der Einreise in die EU.",
    es: "Los límites sin impuestos varían: 1 litro en EE. UU., 2,25 litros en Australia, 3 botellas en Japón, y 1 litro de licor más 4 litros de vino al entrar en la UE.",
    fr: "Les franchises varient : 1 litre aux États-Unis, 2,25 litres en Australie, 3 bouteilles au Japon, et 1 litre de spiritueux plus 4 litres de vin à l'entrée dans l'UE.",
    it: "Le franchigie cambiano: 1 litro negli Stati Uniti, 2,25 litri in Australia, 3 bottiglie in Giappone, e 1 litro di superalcolici più 4 litri di vino entrando nell'UE.",
    pt: "Os limites sem imposto variam: 1 litro nos EUA, 2,25 litros na Austrália, 3 garrafas no Japão, e 1 litro de destilado mais 4 litros de vinho ao entrar na UE.",
    ja: "免税範囲は国によって異なります。米国は1リットル、オーストラリアは2.25リットル、日本は3本、EUに入る場合は蒸留酒1リットルとワイン4リットルまでです。",
    ko: "면세 한도는 나라마다 다릅니다. 미국 1리터, 호주 2.25리터, 일본 3병이며, EU 입국 시에는 증류주 1리터와 와인 4리터까지입니다.",
  },
  meat: {
    en: "Meat is the food most often taken at the border. The EU and the UK ban most of it from other countries, Japan wants a government inspection certificate even for jerky, and Australia allows very little.",
    de: "Fleisch wird an der Grenze am häufigsten eingezogen. Die EU und Großbritannien verbieten das meiste aus anderen Ländern, Japan verlangt selbst für Trockenfleisch ein amtliches Zeugnis und Australien lässt nur sehr wenig zu.",
    es: "La carne es el alimento que más se retira en la frontera. La UE y el Reino Unido prohíben casi toda la que viene de otros países, Japón exige un certificado oficial incluso para la cecina y Australia admite muy poca.",
    fr: "La viande est l'aliment le plus souvent saisi à la frontière. L'UE et le Royaume-Uni interdisent presque toute viande venue d'ailleurs, le Japon exige un certificat officiel même pour la viande séchée et l'Australie en admet très peu.",
    it: "La carne è l'alimento sequestrato più spesso alla frontiera. L'UE e il Regno Unito vietano quasi tutta quella che arriva da altri Paesi, il Giappone chiede un certificato ufficiale anche per la carne secca e l'Australia ne ammette pochissima.",
    pt: "A carne é o alimento mais retido na fronteira. A UE e o Reino Unido proíbem quase toda a que vem de outros países, o Japão exige certificado oficial até para carne seca e a Austrália aceita muito pouca.",
    ja: "肉類は国境で最も没収されやすい食品です。EUと英国は他国からの肉をほとんど禁止し、日本はジャーキーでも輸出国政府の検査証明書を求め、オーストラリアもごく一部しか認めません。",
    ko: "육류는 국경에서 가장 자주 압수되는 식품입니다. EU와 영국은 다른 나라에서 온 육류를 대부분 금지하고, 일본은 육포에도 정부 검역증명서를 요구하며, 호주는 극히 일부만 허용합니다.",
  },
  dairy: {
    en: "You can't bring dairy into the UK, or into the EU from outside it. The US accepts solid cheese without meat, Canada accepts pasteurised cheese, and Australia accepts packaged dairy only from countries free of foot-and-mouth disease.",
    de: "Milchprodukte dürfen weder nach Großbritannien noch von außerhalb in die EU mitgebracht werden. Die USA erlauben festen Käse ohne Fleisch, Kanada pasteurisierten Käse und Australien verpackte Milchprodukte nur aus Ländern ohne Maul- und Klauenseuche.",
    es: "No se pueden llevar lácteos al Reino Unido, ni a la UE desde fuera de ella. EE. UU. admite queso sólido sin carne, Canadá queso pasteurizado, y Australia lácteos envasados solo de países libres de fiebre aftosa.",
    fr: "Les produits laitiers sont interdits à l'entrée du Royaume-Uni, et de l'UE quand on vient de l'extérieur. Les États-Unis acceptent le fromage solide sans viande, le Canada le fromage pasteurisé, et l'Australie les produits emballés venant de pays sans fièvre aphteuse.",
    it: "I latticini non si possono portare nel Regno Unito, né nell'UE da fuori. Gli Stati Uniti accettano formaggio solido senza carne, il Canada formaggio pastorizzato e l'Australia latticini confezionati solo da Paesi senza afta epizootica.",
    pt: "Laticínios não podem entrar no Reino Unido, nem na UE vindos de fora dela. Os EUA aceitam queijo sólido sem carne, o Canadá queijo pasteurizado, e a Austrália laticínios embalados só de países livres de febre aftosa.",
    ja: "乳製品は英国には持ち込めず、EU圏外からEUへも持ち込めません。米国は肉を含まない固形チーズ、カナダは殺菌乳のチーズ、オーストラリアは口蹄疫のない国で作られた市販品だけを認めています。",
    ko: "유제품은 영국에 가져갈 수 없고, EU 밖에서 EU로도 반입할 수 없습니다. 미국은 고기가 없는 단단한 치즈, 캐나다는 살균 치즈, 호주는 구제역이 없는 나라에서 만든 포장 유제품만 허용합니다.",
  },
  produce: {
    en: "The US turns away almost all fresh fruit and vegetables, even a piece from the plane, and Australia tells travellers to declare or bin them. The EU asks for a plant health certificate except for bananas, pineapples, coconuts, dates and durians.",
    de: "Die USA weisen fast alles frische Obst und Gemüse ab, selbst das Stück aus dem Flugzeug, und in Australien muss man es angeben oder entsorgen. Die EU verlangt ein Pflanzengesundheitszeugnis, außer für Bananen, Ananas, Kokosnüsse, Datteln und Durian.",
    es: "EE. UU. rechaza casi toda la fruta y verdura fresca, incluso la que dan en el avión, y en Australia hay que declararla o tirarla. La UE pide un certificado fitosanitario, salvo para plátanos, piñas, cocos, dátiles y durián.",
    fr: "Les États-Unis refusent presque tous les fruits et légumes frais, même ceux servis à bord, et en Australie il faut les déclarer ou les jeter. L'UE demande un certificat phytosanitaire, sauf pour les bananes, ananas, noix de coco, dattes et durians.",
    it: "Gli Stati Uniti respingono quasi tutta la frutta e verdura fresca, anche quella servita in aereo, e in Australia va dichiarata o buttata. L'UE chiede un certificato fitosanitario, tranne che per banane, ananas, noci di cocco, datteri e durian.",
    pt: "Os EUA barram quase toda fruta e verdura fresca, até a servida no avião, e na Austrália é preciso declarar ou jogar fora. A UE pede certificado fitossanitário, exceto para banana, abacaxi, coco, tâmara e durião.",
    ja: "米国は機内で配られた果物も含め、生の果物と野菜をほぼすべて禁止しています。オーストラリアでは申告するか廃棄します。EUはバナナ、パイナップル、ココナッツ、デーツ、ドリアン以外に植物検疫証明書を求めます。",
    ko: "미국은 기내에서 받은 과일을 포함해 신선한 과일과 채소를 거의 모두 금지합니다. 호주에서는 신고하거나 버려야 합니다. EU는 바나나, 파인애플, 코코넛, 대추야자, 두리안을 제외하고 식물검역증명서를 요구합니다.",
  },
  petFood: {
    en: "Pet food often contains meat, so border rules are strict. Australia needs an import permit, and the EU accepts only up to 2 kg of food your pet needs for health reasons, with the pet travelling with you.",
    de: "Tierfutter enthält oft Fleisch, deshalb sind die Einfuhrregeln streng. Australien verlangt eine Einfuhrgenehmigung, und die EU erlaubt nur bis zu 2 kg medizinisch nötiges Futter, wenn das Tier mitreist.",
    es: "La comida para mascotas suele llevar carne y las normas de entrada son estrictas. Australia exige un permiso de importación, y la UE solo admite hasta 2 kg de alimento necesario por salud si la mascota viaja contigo.",
    fr: "Les aliments pour animaux contiennent souvent de la viande, d'où des règles strictes. L'Australie exige un permis d'importation et l'UE n'admet que 2 kg d'aliments nécessaires pour raison de santé, si l'animal voyage avec vous.",
    it: "Il cibo per animali contiene spesso carne, quindi le regole d'ingresso sono severe. L'Australia richiede un permesso d'importazione e l'UE ammette solo fino a 2 kg di alimenti necessari per motivi di salute, se l'animale viaggia con te.",
    pt: "Ração costuma ter carne, por isso as regras de entrada são rígidas. A Austrália exige licença de importação, e a UE só aceita até 2 kg de alimento necessário por motivo de saúde, com o animal viajando junto.",
    ja: "ペットフードは肉を含むことが多く、入国時の規則が厳しい品目です。オーストラリアは輸入許可が必要で、EUはペットが同行し健康上必要な場合に限り2kgまで認めています。",
    ko: "반려동물 사료에는 고기가 든 경우가 많아 반입 규정이 엄격합니다. 호주는 수입 허가가 필요하고, EU는 반려동물이 함께 여행하며 건강상 필요한 경우에만 2kg까지 허용합니다.",
  },
  food: {
    en: "Shop-bought food without meat or dairy is usually accepted. Canada sets a limit of 20 kg per person, Singapore 5 kg of processed food, and Australia wants every food item declared, even sweets.",
    de: "Gekaufte Lebensmittel ohne Fleisch und Milch sind meist erlaubt. In Kanada gilt eine Grenze von 20 kg pro Person, in Singapur 5 kg verarbeitete Lebensmittel, und in Australien muss jedes Lebensmittel angegeben werden, sogar Süßigkeiten.",
    es: "La comida comprada sin carne ni lácteos suele admitirse. Canadá pone un límite de 20 kg por persona, Singapur de 5 kg de comida procesada, y Australia exige declarar cualquier alimento, incluso los dulces.",
    fr: "Les aliments du commerce sans viande ni lait passent en général. Le Canada fixe la limite à 20 kg par personne, Singapour à 5 kg d'aliments transformés, et l'Australie demande de tout déclarer, même les bonbons.",
    it: "Il cibo confezionato senza carne né latticini di solito è ammesso. Il Canada fissa un limite di 20 kg a persona, Singapore 5 kg di alimenti lavorati, e l'Australia vuole che si dichiari ogni alimento, anche i dolci.",
    pt: "Comida comprada pronta, sem carne nem laticínio, costuma ser aceita. O Canadá limita a 20 kg por pessoa, Singapura a 5 kg de alimentos processados, e a Austrália exige declarar todo alimento, até doces.",
    ja: "肉や乳製品を含まない市販食品は、たいてい持ち込めます。カナダは1人20kgまで、シンガポールは加工食品5kgまで、オーストラリアはお菓子も含めてすべての食品の申告が必要です。",
    ko: "고기나 유제품이 없는 시판 식품은 대부분 반입할 수 있습니다. 캐나다는 1인당 20kg, 싱가포르는 가공식품 5kg까지이며, 호주는 과자를 포함한 모든 식품을 신고해야 합니다.",
  },
  babyMilk: {
    en: "The EU and the UK each allow up to 2 kg of powdered baby milk or baby food that doesn't need a fridge. Australia allows up to 10 kg of packaged formula when you travel with the baby. Declare it.",
    de: "Die EU und Großbritannien erlauben jeweils bis zu 2 kg Milchpulver oder Babynahrung, die nicht gekühlt werden muss. Australien erlaubt bis zu 10 kg verpackte Säuglingsnahrung, wenn das Baby mitreist. Geben Sie sie an.",
    es: "La UE y el Reino Unido permiten hasta 2 kg de leche en polvo o comida para bebé que no necesite frío. Australia admite hasta 10 kg de fórmula envasada si viajas con el bebé. Declárala.",
    fr: "L'UE et le Royaume-Uni autorisent chacun jusqu'à 2 kg de lait en poudre ou d'aliments pour bébé ne nécessitant pas de réfrigération. L'Australie admet jusqu'à 10 kg de lait infantile emballé si le bébé voyage avec vous. Déclarez-les.",
    it: "L'UE e il Regno Unito ammettono fino a 2 kg di latte in polvere o alimenti per neonati che non richiedono il frigorifero. L'Australia ammette fino a 10 kg di latte confezionato se viaggi con il bambino. Dichiaralo.",
    pt: "A UE e o Reino Unido permitem até 2 kg de leite em pó ou papinha que não precise de geladeira. A Austrália aceita até 10 kg de fórmula embalada se o bebê viajar com você. Declare.",
    ja: "EUと英国は、冷蔵不要の粉ミルクやベビーフードをそれぞれ2kgまで認めています。オーストラリアは赤ちゃんが同行する場合、市販の粉ミルクを10kgまで認めています。到着時に申告してください。",
    ko: "EU와 영국은 냉장이 필요 없는 분유와 이유식을 각각 2kg까지 허용합니다. 호주는 아기와 함께 여행하면 포장 분유를 10kg까지 허용합니다. 도착 시 신고하세요.",
  },
  medicine: {
    en: "Most countries accept about three months of your own medicine in its original packaging. Japan allows one month of prescription medicine without a permit and bans pseudoephedrine, and Singapore wants approval first for controlled medicines.",
    de: "Die meisten Länder akzeptieren etwa einen Dreimonatsbedarf eigener Medikamente in der Originalverpackung. Japan erlaubt ohne Genehmigung nur einen Monat verschreibungspflichtige Mittel und verbietet Pseudoephedrin, Singapur verlangt für kontrollierte Mittel vorab eine Genehmigung.",
    es: "La mayoría de los países admite unos tres meses de tu propia medicación en su envase original. Japón permite un mes de medicinas con receta sin permiso y prohíbe la pseudoefedrina, y Singapur exige aprobación previa para las controladas.",
    fr: "La plupart des pays acceptent environ trois mois de traitement personnel dans l'emballage d'origine. Le Japon admet un mois de médicaments sur ordonnance sans permis et interdit la pseudoéphédrine, et Singapour exige un accord préalable pour les substances contrôlées.",
    it: "Quasi tutti i Paesi accettano circa tre mesi di medicinali personali nella confezione originale. Il Giappone ammette un mese di farmaci con ricetta senza permesso e vieta la pseudoefedrina, e Singapore chiede un'approvazione preventiva per quelli controllati.",
    pt: "A maioria dos países aceita cerca de três meses do seu próprio remédio na embalagem original. O Japão permite um mês de remédio com receita sem autorização e proíbe pseudoefedrina, e Singapura exige aprovação prévia para os controlados.",
    ja: "多くの国では、元の包装に入った本人用の薬を約3か月分まで持ち込めます。日本は処方薬1か月分までが許可不要で、プソイドエフェドリンの一部製品は禁止です。シンガポールでは規制薬に事前承認が必要です。",
    ko: "대부분의 나라는 원래 포장에 든 본인용 약을 약 3개월분까지 허용합니다. 일본은 처방약 한 달분까지 허가 없이 허용하고 슈도에페드린을 금지하며, 싱가포르는 규제 약물에 사전 승인을 요구합니다.",
  },
  cbd: {
    en: "CBD that is legal at home can be a crime abroad. Singapore bans it, Canada doesn't let any cannabis product cross its border, and Japan accepts only THC-free products.",
    de: "Was zu Hause legal ist, kann im Ausland strafbar sein. Singapur verbietet CBD, Kanada lässt keine Cannabisprodukte über die Grenze, und Japan akzeptiert nur THC-freie Produkte.",
    es: "El CBD legal en tu país puede ser delito en otro. Singapur lo prohíbe, Canadá no deja cruzar la frontera con ningún producto de cannabis y Japón solo admite productos sin THC.",
    fr: "Un CBD légal chez vous peut être un délit ailleurs. Singapour l'interdit, le Canada ne laisse aucun produit du cannabis passer sa frontière et le Japon n'accepte que les produits sans THC.",
    it: "Il CBD legale a casa può essere un reato all'estero. Singapore lo vieta, il Canada non fa passare alla frontiera alcun prodotto della cannabis e il Giappone accetta solo prodotti senza THC.",
    pt: "O CBD legal no seu país pode ser crime em outro. Singapura proíbe, o Canadá não deixa nenhum produto de cannabis cruzar a fronteira e o Japão só aceita produtos sem THC.",
    ja: "自国で合法なCBDでも、国外では犯罪になることがあります。シンガポールは禁止、カナダは大麻製品の国境通過を一切認めず、日本はTHCを含まない製品だけを認めています。",
    ko: "자국에서 합법인 CBD도 해외에서는 범죄가 될 수 있습니다. 싱가포르는 금지하고, 캐나다는 모든 대마 제품의 국경 통과를 막으며, 일본은 THC가 없는 제품만 허용합니다.",
  },
  knife: {
    en: "Packing it is one thing, carrying it after you land is another. Japan restricts folding blades over 5.5 cm, the UK allows only non-locking folding blades under 3 inches, and Germany bans one-handed knives and fixed blades over 12 cm in public.",
    de: "Das Einpacken ist das eine, das Tragen nach der Landung das andere. Japan beschränkt Klappmesser ab 5,5 cm Klinge, Großbritannien erlaubt nur nicht feststellbare Klappmesser unter 7,6 cm, und in Deutschland sind Einhandmesser und feste Klingen über 12 cm in der Öffentlichkeit verboten.",
    es: "Una cosa es llevarlo en la maleta y otra portarlo al llegar. Japón restringe las navajas de más de 5,5 cm, el Reino Unido solo admite navajas sin bloqueo de menos de 7,6 cm, y Alemania prohíbe en público las de apertura con una mano y las hojas fijas de más de 12 cm.",
    fr: "Le mettre en soute est une chose, le porter sur place en est une autre. Le Japon limite les lames pliantes à 5,5 cm, le Royaume-Uni n'admet que les couteaux pliants sans cran de moins de 7,6 cm, et l'Allemagne interdit en public les couteaux à ouverture d'une main et les lames fixes de plus de 12 cm.",
    it: "Metterlo in valigia è una cosa, portarlo con sé all'arrivo un'altra. Il Giappone limita le lame pieghevoli oltre 5,5 cm, il Regno Unito ammette solo coltelli pieghevoli senza blocco sotto i 7,6 cm e la Germania vieta in pubblico quelli apribili con una mano e le lame fisse oltre 12 cm.",
    pt: "Despachar é uma coisa, andar com ele no destino é outra. O Japão restringe lâminas dobráveis acima de 5,5 cm, o Reino Unido só aceita canivetes sem trava com menos de 7,6 cm, e a Alemanha proíbe em público os de abrir com uma mão e lâminas fixas acima de 12 cm.",
    ja: "預け荷物に入れられても、到着後に持ち歩けるとは限りません。日本は刃渡り5.5cmを超える折りたたみ刃物を制限し、英国はロックのない約7.6cm未満のものだけを認め、ドイツは片手で開くナイフと12cm超の固定刃の携帯を禁じています。",
    ko: "짐에 넣는 것과 도착 후 휴대하는 것은 다릅니다. 일본은 날 길이 5.5cm를 넘는 접이식 칼을 제한하고, 영국은 잠금장치가 없는 7.6cm 미만만 허용하며, 독일은 한 손으로 여는 칼과 12cm가 넘는 고정식 칼의 공공장소 휴대를 금지합니다.",
  },
  pepperSpray: {
    en: "The UK, Canada, Australia and Singapore treat pepper spray as a weapon, so bringing it in without a licence or permit is an offence. Leave it at home unless you fly within the US.",
    de: "Großbritannien, Kanada, Australien und Singapur stufen Pfefferspray als Waffe ein, die Einfuhr ohne Genehmigung ist strafbar. Lassen Sie es zu Hause, wenn Sie nicht innerhalb der USA fliegen.",
    es: "El Reino Unido, Canadá, Australia y Singapur consideran arma el espray de pimienta, y entrar con él sin permiso es delito. Déjalo en casa salvo que vueles dentro de EE. UU.",
    fr: "Le Royaume-Uni, le Canada, l'Australie et Singapour considèrent le spray au poivre comme une arme : l'apporter sans permis est une infraction. Laissez-le chez vous, sauf pour un vol intérieur aux États-Unis.",
    it: "Regno Unito, Canada, Australia e Singapore considerano lo spray al peperoncino un'arma, e portarlo senza permesso è reato. Lascialo a casa, a meno che tu non voli all'interno degli Stati Uniti.",
    pt: "Reino Unido, Canadá, Austrália e Singapura tratam o spray de pimenta como arma, e entrar com ele sem licença é infração. Deixe em casa, a não ser que voe dentro dos EUA.",
    ja: "英国、カナダ、オーストラリア、シンガポールでは催涙スプレーは武器とみなされ、許可なく持ち込むと違法です。米国内線以外では持って行かないでください。",
    ko: "영국, 캐나다, 호주, 싱가포르는 호신용 스프레이를 무기로 취급하며 허가 없이 반입하면 위법입니다. 미국 국내선이 아니라면 집에 두고 가세요.",
  },
  drone: {
    en: "Bringing a drone is easy, flying it is regulated. Register from 100 g in Japan and above 250 g in the US and Singapore. In the EU, any drone with a camera needs a registered operator, and visitors to Canada need a special certificate from 250 g.",
    de: "Die Mitnahme ist einfach, das Fliegen geregelt. In Japan gilt die Registrierung ab 100 g, in den USA und Singapur über 250 g. In der EU braucht jede Drohne mit Kamera einen registrierten Betreiber, und Besucher in Kanada benötigen ab 250 g eine Sondergenehmigung.",
    es: "Llevar un dron es fácil, volarlo está regulado. Hay que registrarlo desde 100 g en Japón y por encima de 250 g en EE. UU. y Singapur. En la UE todo dron con cámara necesita un operador registrado, y los visitantes en Canadá un certificado especial desde 250 g.",
    fr: "Emporter un drone est simple, le faire voler est réglementé. L'enregistrement s'impose dès 100 g au Japon et au-delà de 250 g aux États-Unis et à Singapour. Dans l'UE, tout drone avec caméra exige un exploitant enregistré, et les visiteurs au Canada ont besoin d'un certificat spécial dès 250 g.",
    it: "Portare un drone è facile, farlo volare è regolato. Va registrato da 100 g in Giappone e oltre 250 g negli Stati Uniti e a Singapore. Nell'UE ogni drone con fotocamera richiede un operatore registrato, e chi visita il Canada ha bisogno di un certificato speciale da 250 g.",
    pt: "Levar um drone é fácil, voar é regulado. É preciso registrar a partir de 100 g no Japão e acima de 250 g nos EUA e em Singapura. Na UE, todo drone com câmera exige operador registrado, e visitantes no Canadá precisam de certificado especial a partir de 250 g.",
    ja: "ドローンは持ち込めても、飛行には規制があります。日本は100g以上、米国とシンガポールは250g超で登録が必要です。EUではカメラ付きなら運航者登録が、カナダでは250g以上を飛ばす旅行者に特別な証明書が必要です。",
    ko: "드론은 가져가기는 쉽지만 비행은 규제를 받습니다. 일본은 100g 이상, 미국과 싱가포르는 250g 초과부터 등록해야 합니다. EU는 카메라가 있으면 운영자 등록이, 캐나다는 250g 이상을 날리는 방문객에게 특별 인증서가 필요합니다.",
  },
  battery: {
    en: "Customs rarely asks about batteries, but airlines everywhere do. The 100 Wh limit and the ban on spare batteries in checked bags apply on international flights too, and airlines may limit how many you carry.",
    de: "Der Zoll fragt selten nach Akkus, die Airlines dagegen überall. Die Grenze von 100 Wh und das Verbot loser Akkus im Aufgabegepäck gelten auch international, und Airlines können die Stückzahl begrenzen.",
    es: "La aduana casi nunca pregunta por las baterías, pero las aerolíneas sí. El límite de 100 Wh y la prohibición de llevar baterías sueltas en bodega rigen también en vuelos internacionales, y cada aerolínea puede limitar la cantidad.",
    fr: "La douane s'intéresse rarement aux batteries, les compagnies toujours. La limite de 100 Wh et l'interdiction des batteries de rechange en soute valent aussi à l'international, et une compagnie peut limiter leur nombre.",
    it: "La dogana chiede di rado delle batterie, le compagnie sempre. Il limite di 100 Wh e il divieto di batterie sfuse in stiva valgono anche sui voli internazionali, e ogni compagnia può limitarne il numero.",
    pt: "A alfândega raramente pergunta sobre baterias, mas as companhias aéreas sim. O limite de 100 Wh e a proibição de baterias soltas no porão valem também em voos internacionais, e cada empresa pode limitar a quantidade.",
    ja: "電池は税関で問題になることは少なく、確認するのは航空会社です。100Whの上限と予備電池の預け入れ禁止は国際線でも同じで、個数を制限する航空会社もあります。",
    ko: "배터리는 세관보다 항공사가 확인합니다. 100Wh 한도와 여분 배터리의 위탁 금지는 국제선에도 똑같이 적용되며, 항공사가 개수를 제한할 수도 있습니다.",
  },
  electronics: {
    en: "For your own use, electronics pass customs without duty. Check the plug and voltage instead: Japan runs on 100 V, the US and Canada on 120 V, and the UK, the EU, Singapore and Australia on 230 V.",
    de: "Elektronik für den eigenen Gebrauch ist zollfrei. Achten Sie lieber auf Stecker und Spannung: 100 V in Japan, 120 V in den USA und Kanada, 230 V in Großbritannien, der EU, Singapur und Australien.",
    es: "Los aparatos de uso personal pasan la aduana sin pagar. Fíjate más bien en el enchufe y el voltaje: 100 V en Japón, 120 V en EE. UU. y Canadá, y 230 V en Reino Unido, la UE, Singapur y Australia.",
    fr: "Vos appareils personnels passent la douane sans droits. Vérifiez plutôt la prise et la tension : 100 V au Japon, 120 V aux États-Unis et au Canada, 230 V au Royaume-Uni, dans l'UE, à Singapour et en Australie.",
    it: "I dispositivi per uso personale passano la dogana senza dazi. Controlla piuttosto presa e tensione: 100 V in Giappone, 120 V negli Stati Uniti e in Canada, 230 V nel Regno Unito, nell'UE, a Singapore e in Australia.",
    pt: "Eletrônicos de uso pessoal passam pela alfândega sem imposto. Confira a tomada e a voltagem: 100 V no Japão, 120 V nos EUA e Canadá, e 230 V no Reino Unido, na UE, em Singapura e na Austrália.",
    ja: "自分で使う電子機器に関税はかかりません。確認したいのはプラグと電圧です。日本は100V、米国とカナダは120V、英国・EU・シンガポール・オーストラリアは230Vです。",
    ko: "본인이 쓰는 전자기기에는 관세가 붙지 않습니다. 대신 플러그와 전압을 확인하세요. 일본은 100V, 미국과 캐나다는 120V, 영국, EU, 싱가포르, 호주는 230V입니다.",
  },
  liquid: {
    en: "The 100 ml limit applies at most airports worldwide, including your flight home. Heathrow, Gatwick and a few others now accept containers of up to 2 litres, but a connecting airport may still take them.",
    de: "Die 100-ml-Grenze gilt an den meisten Flughäfen weltweit, auch auf dem Rückflug. Heathrow, Gatwick und einige andere erlauben inzwischen Behälter bis 2 Liter, am Umsteigeflughafen können sie aber noch eingezogen werden.",
    es: "El límite de 100 ml rige en la mayoría de los aeropuertos del mundo, también en el vuelo de vuelta. Heathrow, Gatwick y algunos más ya admiten envases de hasta 2 litros, pero en una escala te los pueden retirar.",
    fr: "La limite de 100 ml s'applique dans la plupart des aéroports du monde, y compris au retour. Heathrow, Gatwick et quelques autres acceptent désormais des contenants de 2 litres, mais ils peuvent être refusés lors d'une correspondance.",
    it: "Il limite di 100 ml vale nella maggior parte degli aeroporti del mondo, anche al ritorno. Heathrow, Gatwick e pochi altri ora ammettono contenitori fino a 2 litri, ma in uno scalo possono ancora essere ritirati.",
    pt: "O limite de 100 ml vale na maioria dos aeroportos do mundo, inclusive na volta. Heathrow, Gatwick e alguns outros já aceitam frascos de até 2 litros, mas em uma conexão eles ainda podem ser retidos.",
    ja: "100mlの制限は、帰りの便も含め世界のほとんどの空港で適用されます。ヒースローやガトウィックなど一部の空港は2リットルまでの容器を認めていますが、乗り継ぎ空港で没収されることがあります。",
    ko: "100ml 제한은 귀국편을 포함해 전 세계 대부분의 공항에 적용됩니다. 히스로, 개트윅 등 일부 공항은 2리터 용기까지 허용하지만, 환승 공항에서 압수될 수 있습니다.",
  },
  plant: {
    en: "Plants, seeds and natural finds can carry pests, so most countries want a plant health certificate. Australia asks travellers not to bring any, and soil is refused in Japan and the US.",
    de: "Pflanzen, Samen und Naturfunde können Schädlinge einschleppen, daher verlangen die meisten Länder ein Pflanzengesundheitszeugnis. Australien bittet, gar nichts mitzubringen, und Erde wird in Japan und den USA abgewiesen.",
    es: "Las plantas, semillas y recuerdos naturales pueden llevar plagas, por eso casi todos los países piden un certificado fitosanitario. Australia pide no llevar ninguno, y Japón y EE. UU. rechazan la tierra.",
    fr: "Plantes, graines et souvenirs naturels peuvent transporter des parasites : la plupart des pays exigent un certificat phytosanitaire. L'Australie demande de ne rien apporter, et la terre est refusée au Japon et aux États-Unis.",
    it: "Piante, semi e reperti naturali possono portare parassiti, perciò quasi tutti i Paesi chiedono un certificato fitosanitario. L'Australia chiede di non portarne affatto, e la terra è vietata in Giappone e negli Stati Uniti.",
    pt: "Plantas, sementes e lembranças da natureza podem levar pragas, por isso quase todos os países pedem certificado fitossanitário. A Austrália pede que não se leve nada, e terra é recusada no Japão e nos EUA.",
    ja: "植物、種子、自然の採集物は害虫を運ぶおそれがあるため、多くの国が植物検疫証明書を求めます。オーストラリアは持ち込まないよう呼びかけており、日本と米国では土の持ち込みは認められません。",
    ko: "식물, 씨앗, 자연 채집물은 해충을 옮길 수 있어 대부분의 나라가 식물검역증명서를 요구합니다. 호주는 아예 가져오지 말라고 안내하며, 일본과 미국은 흙 반입을 금지합니다.",
  },
  firearm: {
    en: "Every country on our list needs paperwork before you land with firearms or ammunition: an ATF permit in the US, a declaration form in Canada, and a police permit in the UK, Japan and Singapore.",
    de: "Für Schusswaffen und Munition brauchen Sie überall vor der Ankunft Papiere: eine ATF-Genehmigung in den USA, ein Erklärungsformular in Kanada und eine behördliche Erlaubnis in Großbritannien, Japan und Singapur.",
    es: "Para entrar con armas de fuego o munición hacen falta trámites previos en todos los países: permiso de la ATF en EE. UU., formulario de declaración en Canadá y permiso oficial en Reino Unido, Japón y Singapur.",
    fr: "Pour arriver avec des armes à feu ou des munitions, il faut partout des papiers préalables : permis de l'ATF aux États-Unis, déclaration au Canada, autorisation officielle au Royaume-Uni, au Japon et à Singapour.",
    it: "Per arrivare con armi da fuoco o munizioni servono ovunque documenti preventivi: permesso ATF negli Stati Uniti, modulo di dichiarazione in Canada e autorizzazione ufficiale nel Regno Unito, in Giappone e a Singapore.",
    pt: "Para chegar com armas de fogo ou munição é preciso documentação prévia em todos os países: permissão da ATF nos EUA, formulário de declaração no Canadá e licença oficial no Reino Unido, Japão e Singapura.",
    ja: "銃器や弾薬は、どの国でも到着前の手続きが必要です。米国はATFの許可、カナダは申告書、英国・日本・シンガポールは当局の許可が必要です。",
    ko: "총기와 탄약은 어느 나라든 도착 전에 서류가 필요합니다. 미국은 ATF 허가, 캐나다는 신고서, 영국, 일본, 싱가포르는 당국의 허가가 있어야 합니다.",
  },
  cash: {
    en: "There is no limit on how much you carry, only a duty to report it: more than US$10,000 in the US, €10,000 in the EU, £10,000 in the UK, ¥1,000,000 in Japan and S$20,000 in Singapore.",
    de: "Es gibt keine Höchstgrenze, nur eine Meldepflicht: über 10.000 US-Dollar in den USA, ab 10.000 Euro in der EU, ab 10.000 Pfund in Großbritannien, über 1.000.000 Yen in Japan und über 20.000 Singapur-Dollar in Singapur.",
    es: "No hay un máximo, solo la obligación de declararlo: más de 10.000 dólares en EE. UU., 10.000 euros en la UE, 10.000 libras en Reino Unido, 1.000.000 de yenes en Japón y 20.000 dólares de Singapur en Singapur.",
    fr: "Aucun plafond, seulement une obligation de déclarer : plus de 10 000 dollars aux États-Unis, 10 000 euros dans l'UE, 10 000 livres au Royaume-Uni, 1 000 000 de yens au Japon et 20 000 dollars de Singapour à Singapour.",
    it: "Non c'è un tetto, solo l'obbligo di dichiarare: oltre 10.000 dollari negli Stati Uniti, 10.000 euro nell'UE, 10.000 sterline nel Regno Unito, 1.000.000 di yen in Giappone e 20.000 dollari di Singapore a Singapore.",
    pt: "Não há valor máximo, só a obrigação de declarar: mais de 10.000 dólares nos EUA, 10.000 euros na UE, 10.000 libras no Reino Unido, 1.000.000 de ienes no Japão e 20.000 dólares de Singapura em Singapura.",
    ja: "持ち込める金額に上限はなく、申告義務があるだけです。基準は米国が1万ドル超、EUが1万ユーロ以上、英国が1万ポンド以上、日本が100万円超、シンガポールが2万シンガポールドル超です。",
    ko: "금액 상한은 없고 신고 의무만 있습니다. 기준은 미국 1만 달러 초과, EU 1만 유로 이상, 영국 1만 파운드 이상, 일본 100만 엔 초과, 싱가포르 2만 싱가포르달러 초과입니다.",
  },
  goods: {
    en: "Things you already own and use on the trip are not taxed. New purchases count toward a duty-free limit: €430 by air into the EU, £390 in Great Britain, AUD 900 in Australia, ¥200,000 in Japan and S$500 in Singapore.",
    de: "Eigene Sachen für die Reise werden nicht verzollt. Neu Gekauftes zählt zur Freigrenze: 430 Euro bei Flugreisen in die EU, 390 Pfund in Großbritannien, 900 australische Dollar in Australien, 200.000 Yen in Japan und 500 Singapur-Dollar in Singapur.",
    es: "Lo que ya es tuyo y usas en el viaje no paga impuestos. Lo recién comprado cuenta para la franquicia: 430 euros por avión en la UE, 390 libras en Gran Bretaña, 900 dólares australianos en Australia, 200.000 yenes en Japón y 500 dólares de Singapur en Singapur.",
    fr: "Vos affaires personnelles ne sont pas taxées. Les achats neufs comptent dans la franchise : 430 euros par avion vers l'UE, 390 livres en Grande-Bretagne, 900 dollars australiens en Australie, 200 000 yens au Japon et 500 dollars de Singapour à Singapour.",
    it: "Gli oggetti personali usati in viaggio non pagano dazi. Gli acquisti nuovi contano nella franchigia: 430 euro in aereo verso l'UE, 390 sterline in Gran Bretagna, 900 dollari australiani in Australia, 200.000 yen in Giappone e 500 dollari di Singapore a Singapore.",
    pt: "O que já é seu e você usa na viagem não paga imposto. Compras novas contam na cota: 430 euros de avião para a UE, 390 libras na Grã-Bretanha, 900 dólares australianos na Austrália, 200.000 ienes no Japão e 500 dólares de Singapura em Singapura.",
    ja: "旅行中に使う自分の持ち物に税金はかかりません。新しく買った物は免税枠に含まれます。空路でEUに入る場合は430ユーロ、英国（グレートブリテン）は390ポンド、オーストラリアは900豪ドル、日本は20万円、シンガポールは500シンガポールドルです。",
    ko: "여행 중 쓰는 본인 물건에는 세금이 붙지 않습니다. 새로 산 물건은 면세 한도에 포함됩니다. 항공편 EU 입국 시 430유로, 영국 본토 390파운드, 호주 900호주달러, 일본 20만 엔, 싱가포르 500싱가포르달러입니다.",
  },
};

/** Medical aids: no liquids and no medicine supply to declare. */
const AIDS = ["wheelchair", "crutches", "hearing-aids", "cpap-machine", "heating-pad", "face-mask", "pill-organizer", "thermometer", "insulin-pump", "portable-oxygen-concentrator"];
/** Items the general types would describe wrongly; they keep the general paragraph. */
const NO_CUSTOMS_TYPE = ["marijuana", "bear-spray", "eggs", "creatine"];
const MEAT = ["raw-meat", "beef-jerky", "sandwich", "pizza", "canned-food"];

function customsType(item: ItemLike): string | undefined {
  const slug = item.slug ?? "";
  const f = classifyItem(slug, item.category);
  if (NO_CUSTOMS_TYPE.includes(slug)) return undefined;
  if (AIDS.includes(slug)) return "goods";
  if (slug === "duty-free-alcohol") return "alcohol";
  if (slug === "bug-spray") return "liquid";
  if (slug === "nicotine-pouches") return "pouch";
  if (slug === "cat-food" || slug === "dog-food") return "petFood";
  if (MEAT.includes(slug)) return "meat";
  if (slug === "cheese" || slug === "ice-cream") return "dairy";
  for (const t of ["vape", "tobacco", "alcohol", "produce", "babyMilk", "cbd", "knife", "pepperSpray", "drone", "firearm", "cash"] as const) if (f.has(t)) return t;
  if (f.has("livePlant") || f.has("natureSouvenir")) return "plant";
  if (f.has("powerBank") || f.has("spareBattery")) return "battery";
  if (f.has("food")) return "food";
  if (f.has("medicine")) return "medicine";
  if (f.has("batteryDevice") || f.has("heatingAppliance")) return "electronics";
  if (f.has("liquid") || f.has("aerosol")) return "liquid";
  if (["documents", "pets", "remains", "dryIce", "fireworks"].some((t) => f.has(t as never))) return undefined;
  return "goods";
}

/** What customs in our eight countries does with this type of item. */
export function getCustomsNote(item: ItemLike, name: string, lang: Lang): string | undefined {
  const type = customsType(item);
  if (!type) return undefined;
  const lead: T = {
    en: `${name}: TSA rules decide what goes on the plane, and customs in the country you land in decides what comes in.`,
    de: `${name}: Bei der Ankunft entscheidet der Zoll des Ziellandes, nicht die TSA.`,
    es: `${name}: al aterrizar decide la aduana del país de destino, no la TSA.`,
    fr: `${name} : à l'arrivée, c'est la douane du pays de destination qui décide, pas la TSA.`,
    it: `${name}: all'arrivo decide la dogana del Paese di destinazione, non la TSA.`,
    pt: `${name}: na chegada, quem decide é a alfândega do país de destino, não a TSA.`,
    ja: `到着後の${name}の扱いを決めるのは、TSAではなく渡航先の税関です。`,
    ko: `도착 후 ${name}에 대한 판단은 TSA가 아니라 도착 국가의 세관이 합니다.`,
  };
  const body = CUSTOMS[type][lang];
  return lang === "ja" ? lead.ja + body : `${lead[lang]} ${body}`;
}

type Group = "care" | "liquid" | "battery" | "banned" | "restricted" | "other";
export function group(item: ItemLike): Group {
  const f = classifyItem(item.slug ?? "", item.category);
  if (item.carryOn.status === "NOT_ALLOWED") return "banned";
  if (AIDS.includes(item.slug ?? "") || item.slug === "creatine" || item.slug === "marijuana") return item.carryOn.status === "RESTRICTED" ? "restricted" : "other";
  if (item.slug === "bug-spray") return "liquid";
  if (f.has("medicine") || f.has("babyMilk") || f.has("medicalDevice")) return "care";
  const cell = ["aa-batteries", "aaa-batteries", "coin-cell-batteries"].includes(item.slug ?? "");
  if (!cell && (f.has("powerBank") || f.has("spareBattery") || f.has("batteryDevice"))) return "battery";
  if (f.has("liquid") || f.has("aerosol")) return "liquid";
  return item.carryOn.status === "RESTRICTED" ? "restricted" : "other";
}

const EXCEPTIONS: Record<Group, T> = {
  care: {
    en: "{n}: medically necessary liquids, baby formula and breast milk may exceed 3.4 oz (100 ml). Tell the officer before screening starts and keep them apart from your other liquids.",
    de: "{n}: Medizinisch nötige Flüssigkeiten, Säuglingsnahrung und Muttermilch dürfen mehr als 100 ml haben. Melden Sie sie vor der Kontrolle an und packen Sie sie getrennt von anderen Flüssigkeiten.",
    es: "{n}: los líquidos médicos necesarios, la leche de fórmula y la leche materna pueden superar los 100 ml. Avisa antes del control y llévalos separados de los demás líquidos.",
    fr: "{n} : les liquides médicaux nécessaires, le lait infantile et le lait maternel peuvent dépasser 100 ml. Prévenez l'agent avant le contrôle et gardez-les séparés des autres liquides.",
    it: "{n}: i liquidi medici necessari, il latte in polvere e il latte materno possono superare i 100 ml. Avvisa prima del controllo e tienili separati dagli altri liquidi.",
    pt: "{n}: líquidos médicos necessários, fórmula infantil e leite materno podem passar de 100 ml. Avise antes da inspeção e leve-os separados dos outros líquidos.",
    ja: "{n}：医療上必要な液体、粉ミルク、母乳は100mlを超えても持ち込めます。検査の前に係員へ申し出て、ほかの液体と分けておきましょう。",
    ko: "{n}: 의료상 필요한 액체, 분유, 모유는 100ml를 넘어도 됩니다. 검색 전에 직원에게 알리고 다른 액체와 따로 보관하세요.",
  },
  liquid: {
    en: "{n}: the main way past the 3.4 oz (100 ml) limit is a duty-free purchase sealed in a tamper-evident bag with its receipt. A half-empty larger bottle doesn't count as small.",
    de: "{n}: Mehr als 100 ml gehen vor allem als Duty-free-Einkauf im versiegelten Beutel mit Kassenbon durch. Eine halb leere größere Flasche zählt nicht als klein.",
    es: "{n}: la principal forma de pasar más de 100 ml es una compra duty-free en bolsa sellada con su recibo. Un frasco grande medio vacío no cuenta como pequeño.",
    fr: "{n} : pour dépasser 100 ml, la principale solution est un achat duty-free en sac scellé avec son reçu. Un grand flacon à moitié vide ne compte pas comme un petit.",
    it: "{n}: il modo principale per superare i 100 ml è un acquisto duty-free in busta sigillata con lo scontrino. Un flacone grande mezzo vuoto non conta come piccolo.",
    pt: "{n}: a principal forma de passar de 100 ml é uma compra no duty-free em sacola lacrada com o recibo. Um frasco grande pela metade não conta como pequeno.",
    ja: "{n}：100mlを超えて持ち込める主な方法は、レシート付きで密封された免税品です。大きな容器は、中身が半分でも小容量とは扱われません。",
    ko: "{n}: 100ml를 넘겨 가져가는 주된 방법은 영수증과 함께 밀봉된 면세품입니다. 큰 용기는 반만 차 있어도 소용량으로 인정되지 않습니다.",
  },
  battery: {
    en: "{n}: a battery between 100 and 160 Wh can fly only if the airline approves it first. Nothing above 160 Wh is allowed for passengers. The rating is printed on the battery or its label.",
    de: "{n}: Ein Akku zwischen 100 und 160 Wh darf nur mit vorheriger Zustimmung der Airline mit. Über 160 Wh ist für Reisende nichts erlaubt. Der Wert steht auf dem Akku oder Etikett.",
    es: "{n}: una batería de entre 100 y 160 Wh solo vuela con permiso previo de la aerolínea. Por encima de 160 Wh no se admite ninguna. El valor figura en la batería o en su etiqueta.",
    fr: "{n} : une batterie de 100 à 160 Wh ne voyage qu'avec l'accord préalable de la compagnie. Au-delà de 160 Wh, rien n'est admis. La valeur figure sur la batterie ou son étiquette.",
    it: "{n}: una batteria tra 100 e 160 Wh vola solo con il consenso preventivo della compagnia. Oltre 160 Wh non è ammessa. Il valore è scritto sulla batteria o sull'etichetta.",
    pt: "{n}: bateria entre 100 e 160 Wh só voa com aprovação prévia da companhia. Acima de 160 Wh nenhuma é aceita. O valor está impresso na bateria ou na etiqueta.",
    ja: "{n}：100Wh超160Wh以下の電池は、航空会社の事前承認がある場合だけ持ち込めます。160Whを超えるものは認められません。容量は電池本体かラベルに書かれています。",
    ko: "{n}: 100~160Wh 배터리는 항공사의 사전 승인이 있어야 합니다. 160Wh를 넘으면 허용되지 않습니다. 용량은 배터리나 라벨에 적혀 있습니다.",
  },
  banned: {
    en: "{n}: there is no exception for ordinary passengers in the cabin, whatever the size or reason. The checked-bag rule above shows whether it can travel at all.",
    de: "{n}: In der Kabine gibt es für normale Reisende keine Ausnahme, egal wie groß oder wofür. Ob die Mitnahme überhaupt geht, zeigt die Regel zum Aufgabegepäck oben.",
    es: "{n}: en cabina no hay excepción para el pasajero normal, sea cual sea el tamaño o el motivo. La regla de equipaje facturado de arriba indica si puede viajar.",
    fr: "{n} : en cabine, aucune exception pour un passager ordinaire, quels que soient la taille ou le motif. La règle de soute ci-dessus indique si le transport est possible.",
    it: "{n}: in cabina non ci sono eccezioni per i passeggeri comuni, qualunque sia la dimensione o il motivo. La regola sul bagaglio da stiva qui sopra dice se può viaggiare.",
    pt: "{n}: na cabine não há exceção para o passageiro comum, seja qual for o tamanho ou motivo. A regra de bagagem despachada acima mostra se pode viajar.",
    ja: "{n}：大きさや理由にかかわらず、一般の乗客に機内持ち込みの例外はありません。預けられるかどうかは、上の預け荷物の規則で確認してください。",
    ko: "{n}: 크기나 이유와 관계없이 일반 승객에게 기내 반입 예외는 없습니다. 부칠 수 있는지는 위의 위탁 수하물 규정을 확인하세요.",
  },
  restricted: {
    en: "{n}: what counts is whether yours meets the carry-on conditions listed on this page. If it doesn't, put it in your checked bag before you reach security.",
    de: "{n}: Entscheidend ist, ob Ihr Exemplar die Handgepäck-Bedingungen auf dieser Seite erfüllt. Wenn nicht, gehört es vor der Kontrolle ins Aufgabegepäck.",
    es: "{n}: lo que cuenta es si el tuyo cumple las condiciones de cabina de esta página. Si no, mételo en la maleta facturada antes del control.",
    fr: "{n} : ce qui compte, c'est que le vôtre respecte les conditions cabine de cette page. Sinon, mettez-le en soute avant le contrôle.",
    it: "{n}: conta se il tuo rispetta le condizioni per la cabina elencate in questa pagina. Se no, mettilo nel bagaglio da stiva prima dei controlli.",
    pt: "{n}: o que conta é se o seu atende às condições de cabine desta página. Se não, despache antes de chegar ao controle.",
    ja: "{n}：このページにある機内持ち込みの条件を満たすかどうかで決まります。満たさない場合は、保安検査の前に預け荷物に入れてください。",
    ko: "{n}: 이 페이지의 기내 반입 조건을 충족하는지가 기준입니다. 충족하지 않으면 보안검색 전에 위탁 수하물에 넣으세요.",
  },
  other: {
    en: "{n}: no special exemption is needed, because it is allowed in the cabin. An officer can still open the bag if the scanner image isn't clear, and has the final say.",
    de: "{n}: Eine Ausnahme ist nicht nötig, denn in der Kabine ist es erlaubt. Ist das Scannerbild unklar, darf das Personal die Tasche öffnen und hat das letzte Wort.",
    es: "{n}: no hace falta ninguna excepción, porque se permite en cabina. Si la imagen del escáner no es clara, el agente puede abrir la bolsa y tiene la última palabra.",
    fr: "{n} : aucune dérogation n'est nécessaire, puisque la cabine est autorisée. Si l'image du scanner n'est pas nette, l'agent peut ouvrir le sac et a le dernier mot.",
    it: "{n}: non serve alcuna deroga, perché in cabina è ammesso. Se l'immagine dello scanner non è chiara, l'addetto può aprire la borsa e ha l'ultima parola.",
    pt: "{n}: não é preciso exceção, porque a cabine é permitida. Se a imagem do raio-X não estiver clara, o agente pode abrir a bolsa e tem a palavra final.",
    ja: "{n}：機内に持ち込めるため、特別な例外は必要ありません。画像がはっきりしないときは係員がかばんを開けることがあり、最終判断も係員が行います。",
    ko: "{n}: 기내 반입이 허용되므로 별도의 예외가 필요 없습니다. 화면이 선명하지 않으면 직원이 가방을 열어 볼 수 있으며 최종 판단도 직원이 합니다.",
  },
};

const ALTERNATIVES: Record<Group, T> = {
  care: {
    en: "{n}: if not everything fits in your cabin bag, carry what you need for the flight plus a day or two, and pack the rest. A pharmacy at your destination may not accept a foreign prescription.",
    de: "{n}: Passt nicht alles ins Handgepäck, nehmen Sie den Bedarf für den Flug und ein bis zwei Tage mit und geben den Rest auf. Apotheken am Reiseziel akzeptieren fremde Rezepte nicht immer.",
    es: "{n}: si no cabe todo en tu bolsa de cabina, lleva lo necesario para el vuelo y uno o dos días más, y factura el resto. Una farmacia en destino puede no aceptar una receta extranjera.",
    fr: "{n} : si tout ne tient pas en cabine, gardez de quoi couvrir le vol et un ou deux jours, et mettez le reste en soute. Une pharmacie sur place peut refuser une ordonnance étrangère.",
    it: "{n}: se non entra tutto nel bagaglio a mano, porta il necessario per il volo e uno o due giorni, e imbarca il resto. Una farmacia a destinazione può non accettare una ricetta estera.",
    pt: "{n}: se não couber tudo na bagagem de mão, leve o necessário para o voo e mais um ou dois dias e despache o resto. Uma farmácia no destino pode não aceitar receita estrangeira.",
    ja: "{n}が手荷物に入りきらない場合は、機内で使う分と1〜2日分を手元に残し、残りを預けましょう。現地の薬局では外国の処方箋が使えないことがあります。",
    ko: "{n}이(가) 기내 가방에 다 들어가지 않으면 비행 중 쓸 분량과 하루이틀 치만 챙기고 나머지는 부치세요. 현지 약국은 외국 처방전을 받지 않을 수 있습니다.",
  },
  liquid: {
    en: "{n}: instead of the full size, take a travel size or a solid version, which isn't counted as a liquid. You can also buy it after security or at your destination.",
    de: "{n}: Statt der vollen Größe nehmen Sie eine Reisegröße oder eine feste Variante, die nicht als Flüssigkeit zählt. Kaufen geht auch nach der Kontrolle oder am Ziel.",
    es: "{n}: en lugar del tamaño grande, lleva un formato de viaje o una versión sólida, que no cuenta como líquido. También puedes comprarlo tras el control o en destino.",
    fr: "{n} : au lieu du grand format, prenez un format voyage ou une version solide, qui ne compte pas comme liquide. L'achat après le contrôle ou sur place est aussi possible.",
    it: "{n}: al posto del formato grande, porta un formato da viaggio o una versione solida, che non conta come liquido. Puoi anche comprare dopo i controlli o a destinazione.",
    pt: "{n}: em vez do tamanho grande, leve um tamanho de viagem ou uma versão sólida, que não conta como líquido. Também dá para comprar depois do controle ou no destino.",
    ja: "大きな{n}の代わりに、旅行用サイズか、液体扱いにならない固形タイプを選びましょう。保安検査後や現地で買う方法もあります。",
    ko: "큰 용량의 {n} 대신 여행용 소용량이나 액체로 취급되지 않는 고체형을 고르세요. 보안검색 후나 현지에서 살 수도 있습니다.",
  },
  battery: {
    en: "{n}: if the battery is over the limit, travel with a smaller one marked under 100 Wh, or rent or borrow at your destination.",
    de: "{n}: Liegt der Akku über der Grenze, nehmen Sie einen kleineren mit weniger als 100 Wh oder leihen Sie am Reiseziel.",
    es: "{n}: si la batería supera el límite, viaja con una más pequeña de menos de 100 Wh, o alquila o pide prestado en destino.",
    fr: "{n} : si la batterie dépasse la limite, voyagez avec un modèle de moins de 100 Wh, ou louez sur place.",
    it: "{n}: se la batteria supera il limite, viaggia con una più piccola sotto i 100 Wh, oppure noleggia a destinazione.",
    pt: "{n}: se a bateria passar do limite, viaje com uma menor, abaixo de 100 Wh, ou alugue no destino.",
    ja: "{n}の電池が上限を超える場合は、100Wh未満の小さいものに替えるか、現地で借りましょう。",
    ko: "{n}의 배터리가 한도를 넘으면 100Wh 미만 제품으로 바꾸거나 현지에서 빌리세요.",
  },
  banned: {
    en: "{n}: if checked bags are ruled out too, buy, rent or borrow at your destination, or send it ahead with a carrier that accepts it.",
    de: "{n}: Ist auch das Aufgabegepäck ausgeschlossen, kaufen oder leihen Sie am Reiseziel oder schicken es mit einem Versanddienst voraus, der es annimmt.",
    es: "{n}: si tampoco se puede facturar, compra o alquila en destino, o envíalo antes con una empresa que lo acepte.",
    fr: "{n} : si la soute est aussi exclue, achetez ou louez sur place, ou expédiez à l'avance avec un transporteur qui l'accepte.",
    it: "{n}: se anche la stiva è esclusa, compra o noleggia a destinazione, oppure spedisci prima con un corriere che lo accetti.",
    pt: "{n}: se despachar também não for permitido, compre ou alugue no destino, ou envie antes por uma transportadora que aceite.",
    ja: "{n}を預けることもできない場合は、現地で購入するか借りる、または受け付けている配送会社で先に送る方法があります。",
    ko: "{n}을(를) 부칠 수도 없다면 현지에서 사거나 빌리거나, 받아 주는 배송업체로 미리 보내세요.",
  },
  restricted: {
    en: "{n}: if yours doesn't meet the cabin conditions, a smaller or travel version often does. Otherwise check it, or pick one up at your destination.",
    de: "{n}: Sind die Kabinenregeln nicht erfüllt, passt oft eine kleinere oder Reiseversion. Sonst geben Sie es auf oder besorgen es am Reiseziel.",
    es: "{n}: si no se cumplen las condiciones de cabina, a menudo sirve una versión pequeña o de viaje. Si no, factura el tuyo o compra en destino.",
    fr: "{n} : si les conditions cabine ne sont pas remplies, une version plus petite ou de voyage convient souvent. Sinon, mettez-le en soute ou achetez sur place.",
    it: "{n}: se le condizioni per la cabina non sono rispettate, spesso va bene una versione più piccola o da viaggio. Altrimenti usa il bagaglio da stiva o compra a destinazione.",
    pt: "{n}: se as condições de cabine não forem atendidas, uma versão menor ou de viagem costuma atender. Senão, despache ou compre no destino.",
    ja: "{n}が機内の条件に合わない場合でも、小型や旅行用なら合うことがよくあります。それ以外は預けるか、現地で用意しましょう。",
    ko: "{n}이(가) 기내 조건에 맞지 않으면 더 작은 제품이나 여행용이 맞는 경우가 많습니다. 아니면 부치거나 현지에서 구하세요.",
  },
  other: {
    en: "{n}: you don't need a substitute, because the cabin is allowed. If space is tight, take a lighter or smaller one, or leave it out if your hotel or host can provide it.",
    de: "{n}: Einen Ersatz brauchen Sie nicht, denn die Mitnahme ist erlaubt. Bei wenig Platz hilft eine leichtere oder kleinere Ausführung, oder Sie fragen in der Unterkunft nach.",
    es: "{n}: no necesitas sustituto, porque se permite en cabina. Si falta espacio, lleva una versión más ligera o pequeña, o pregunta en tu alojamiento.",
    fr: "{n} : pas besoin de solution de remplacement, puisque le transport est autorisé. Si la place manque, choisissez plus léger ou plus petit, ou demandez à votre hébergement.",
    it: "{n}: non serve un sostituto, perché in cabina è ammesso. Se lo spazio è poco, scegli una versione più leggera o piccola, o chiedi al tuo alloggio.",
    pt: "{n}: você não precisa de substituto, já que a cabine é permitida. Se faltar espaço, escolha uma versão mais leve ou menor, ou pergunte na hospedagem.",
    ja: "{n}は持ち込めるので、代わりの品は必要ありません。荷物を減らしたいときは軽いものや小さいものを選ぶか、宿泊先で借りられるか確認しましょう。",
    ko: "{n}은(는) 가져갈 수 있으므로 대체품이 필요 없습니다. 공간이 부족하면 더 가볍거나 작은 것을 고르거나 숙소에서 빌릴 수 있는지 확인하세요.",
  },
};

const fill = (s: string, name: string, lang: Lang) => s.replaceAll("{n}", lang === "en" && !s.startsWith("{n}") ? name.toLowerCase() : name);

/** Checked 2026-12-27 against IATA's list of significant changes for 2027. */
const POWER_BANK_EXCEPTION = "{n}: from January 1, 2027, IATA airline rules no longer allow power banks over 100 Wh, even with the airline's approval. Until then, 100 to 160 Wh needs approval. The limit is two per person, and airlines can't allow more. The rating is printed on the power bank or its label.";
export const getExceptionNote = (item: ItemLike, name: string, lang: Lang) => fill(lang === "en" && ["power-bank", "portable-charger", "battery-pack"].includes(item.slug ?? "") ? POWER_BANK_EXCEPTION : EXCEPTIONS[group(item)][lang], name, lang);
export const getAlternativeNote = (item: ItemLike, name: string, lang: Lang) => {
  const f = classifyItem(item.slug ?? "", item.category);
  const g = group(item);
  // A solid version only makes sense for toiletries and cosmetics.
  const toiletry = ["shampoo", "sunscreen", "baby-lotion", "hand-sanitizer", "aerosol-insect-repellent"].includes(item.slug ?? "") || !["Liquids", "Food", "Flammables"].includes(item.category);
  const key = g === "liquid" && (!toiletry || f.has("vape")) ? "restricted" : g;
  return fill(ALTERNATIVES[key][lang], name, lang);
};

type PackType = "electronics" | "care" | "food" | "liquid" | "gear" | "small";
const GEAR = ["guitar", "violin", "car-seat", "stroller", "collapsible-stroller", "wheelchair", "crutches", "tent", "sleeping-bag", "smart-luggage", "backpack", "suit", "wedding-dress", "christmas-gifts", "tripod", "e-bike-battery"];
/** Packing steps for non-English pages; English has its own in lib/contentGenerator.ts. */
const PACKING: Record<PackType, Record<Exclude<Lang, "en">, string[]>> = {
  electronics: {
    de: ["Schalten Sie das Gerät ganz aus, nicht nur in den Ruhezustand, und sichern Sie den Einschalter.", "Kleben Sie die Kontakte loser Akkus ab oder stecken Sie jeden in eine eigene Hülle.", "Packen Sie Geräte, die größer als ein Smartphone sind, nach oben, weil sie oft einzeln durchs Röntgengerät müssen."],
    es: ["Apaga el aparato del todo, no lo dejes en reposo, y protege el botón de encendido.", "Cubre los contactos de las baterías sueltas o guarda cada una en su propia funda.", "Pon arriba lo que sea más grande que un móvil, porque a menudo pasa solo por el escáner."],
    fr: ["Éteignez complètement l'appareil, sans le laisser en veille, et protégez le bouton de marche.", "Couvrez les contacts des batteries de rechange ou rangez chacune dans son étui.", "Placez en haut du sac ce qui est plus grand qu'un smartphone, souvent contrôlé à part."],
    it: ["Spegni del tutto il dispositivo, senza lasciarlo in standby, e proteggi il tasto di accensione.", "Copri i contatti delle batterie di riserva o metti ognuna nella propria custodia.", "Tieni in cima ciò che è più grande di uno smartphone, perché spesso passa da solo ai raggi X."],
    pt: ["Desligue o aparelho por completo, sem deixar em repouso, e proteja o botão de ligar.", "Cubra os contatos das baterias avulsas ou guarde cada uma em seu próprio estojo.", "Deixe por cima o que for maior que um celular, porque costuma passar sozinho no raio-X."],
    ja: ["スリープではなく電源を完全に切り、スイッチが勝手に入らないようにします。", "予備電池は端子をテープで覆うか、1個ずつケースに入れます。", "スマートフォンより大きい機器は単独で検査されることが多いので、かばんの上のほうに入れます。"],
    ko: ["절전 상태가 아니라 전원을 완전히 끄고 전원 버튼이 눌리지 않게 합니다.", "여분 배터리는 단자를 테이프로 가리거나 하나씩 따로 케이스에 넣습니다.", "스마트폰보다 큰 기기는 따로 검사하는 경우가 많으니 가방 위쪽에 넣습니다."],
  },
  care: {
    de: ["Lassen Sie Medikamente in der Originalpackung mit Ihrem Namen und nehmen Sie eine Kopie des Rezepts mit.", "Packen Sie Reserve für einige Tage ins Handgepäck, falls ein Koffer verspätet ankommt.", "Was gekühlt werden muss, gehört in eine kleine Kühltasche, die Sie bei der Kontrolle anmelden."],
    es: ["Deja los medicamentos en su envase original con tu nombre y lleva una copia de la receta.", "Guarda en cabina una reserva para varios días por si la maleta se retrasa.", "Lo que necesite frío va en una bolsa isotérmica pequeña, que debes declarar en el control."],
    fr: ["Laissez les médicaments dans l'emballage d'origine à votre nom et prenez une copie de l'ordonnance.", "Gardez en cabine quelques jours d'avance, au cas où une valise arriverait en retard.", "Ce qui doit rester au frais va dans une petite pochette isotherme, à signaler au contrôle."],
    it: ["Lascia i medicinali nella confezione originale con il tuo nome e porta una copia della ricetta.", "Tieni in cabina una scorta per qualche giorno, nel caso la valigia arrivi in ritardo.", "Ciò che va tenuto al fresco sta in una piccola borsa termica, da segnalare ai controlli."],
    pt: ["Deixe os remédios na embalagem original com seu nome e leve uma cópia da receita.", "Guarde na cabine uma reserva para alguns dias, caso a mala atrase.", "O que precisa de frio vai em uma bolsa térmica pequena, que deve ser declarada no controle."],
    ja: ["薬は本人の名前が入った元の包装のままにし、処方箋の写しも持って行きます。", "預け荷物の遅れに備えて、数日分の予備を手荷物に入れます。", "冷やす必要があるものは小さな保冷バッグに入れ、検査のときに申し出ます。"],
    ko: ["약은 본인 이름이 적힌 원래 포장에 두고 처방전 사본을 챙깁니다.", "짐이 늦게 도착할 때를 대비해 며칠 치 여유분을 기내 가방에 넣습니다.", "냉장이 필요한 것은 작은 보냉 가방에 넣고 검색할 때 알립니다."],
  },
  food: {
    de: ["Lassen Sie gekaufte Lebensmittel verschlossen und mit Etikett, damit der Zoll Inhalt und Herkunft sieht.", "Packen Sie Essen in einen durchsichtigen Beutel nach oben, denn dichte Lebensmittel führen oft zur Nachkontrolle.", "Essen Sie Frisches vor der Landung auf oder geben Sie es bei der Einreise an."],
    es: ["Deja la comida comprada cerrada y con etiqueta para que la aduana vea qué es y de dónde viene.", "Ponla arriba en una bolsa transparente, porque los alimentos densos suelen provocar una revisión.", "Cómete lo fresco antes de aterrizar o decláralo al llegar."],
    fr: ["Laissez les aliments du commerce fermés et étiquetés, pour que la douane voie le contenu et l'origine.", "Mettez-les en haut dans un sac transparent, car les aliments denses entraînent souvent une fouille.", "Mangez les produits frais avant l'atterrissage ou déclarez-les à l'arrivée."],
    it: ["Lascia il cibo confezionato chiuso e con l'etichetta, così la dogana vede contenuto e origine.", "Mettilo in alto in un sacchetto trasparente, perché gli alimenti densi portano spesso a un controllo.", "Mangia i prodotti freschi prima di atterrare o dichiarali all'arrivo."],
    pt: ["Deixe a comida comprada fechada e com rótulo, para a alfândega ver o conteúdo e a origem.", "Coloque por cima em um saco transparente, porque alimentos densos costumam gerar revista.", "Coma o que for fresco antes de pousar ou declare na chegada."],
    ja: ["市販の食品は未開封のまま、内容と原産国がわかるラベルを付けておきます。", "密度の高い食品は再検査になりやすいので、透明な袋に入れてかばんの上に置きます。", "生ものは着陸前に食べ切るか、到着時に申告します。"],
    ko: ["시판 식품은 뜯지 않고 내용물과 원산지가 보이는 라벨을 붙여 둡니다.", "밀도가 높은 식품은 재검색이 잦으니 투명한 봉투에 담아 가방 위쪽에 넣습니다.", "신선식품은 착륙 전에 먹거나 도착해서 신고합니다."],
  },
  liquid: {
    de: ["Füllen Sie höchstens 100 ml ab und achten Sie auf die aufgedruckte Größe des Behälters.", "Legen Sie ein Stück Folie unter den Deckel, denn der Druck in der Kabine lässt Flaschen auslaufen.", "Alle Flüssigkeiten kommen zusammen in einen durchsichtigen, verschließbaren Beutel."],
    es: ["Usa un envase de 100 ml como máximo y fíjate en la capacidad impresa.", "Pon un trozo de film bajo el tapón, porque la presión de cabina hace que los frascos goteen.", "Junta todos los líquidos en una sola bolsa transparente con cierre."],
    fr: ["Prenez un flacon de 100 ml maximum et vérifiez la contenance imprimée.", "Glissez un morceau de film sous le bouchon, car la pression en cabine fait fuir les flacons.", "Réunissez tous vos liquides dans un seul sac transparent refermable."],
    it: ["Usa un flacone da 100 ml al massimo e controlla la capacità stampata.", "Metti un pezzo di pellicola sotto il tappo, perché la pressione in cabina fa perdere i flaconi.", "Raccogli tutti i liquidi in un'unica busta trasparente richiudibile."],
    pt: ["Use um frasco de no máximo 100 ml e confira a capacidade impressa.", "Coloque um pedaço de plástico filme sob a tampa, porque a pressão da cabine faz os frascos vazarem.", "Junte todos os líquidos em um único saco transparente com fecho."],
    ja: ["容器は100ml以下のものを使い、印字された容量を確認します。", "機内の気圧で漏れやすいので、ふたの下にラップを挟みます。", "液体はすべて、口の閉まる透明な袋1枚にまとめます。"],
    ko: ["100ml 이하 용기를 쓰고 표시된 용량을 확인합니다.", "기내 기압 때문에 샐 수 있으니 뚜껑 밑에 랩을 끼웁니다.", "모든 액체를 지퍼가 달린 투명 봉투 하나에 모읍니다."],
  },
  gear: {
    de: ["Messen Sie alles im gepackten Zustand mit Griffen und Rädern, denn die Airline misst genauso.", "Rufen Sie die Airline an, wenn es nicht ins Gepäckfach passt, denn Sperrgepäck muss oft angemeldet werden.", "Polstern Sie Ecken und bewegliche Teile und machen Sie vor der Abgabe ein Foto."],
    es: ["Mide todo ya empaquetado, con asas y ruedas, porque la aerolínea lo mide así.", "Llama a la aerolínea si no cabe en el compartimento, porque el equipaje especial suele reservarse.", "Protege las esquinas y las piezas móviles, y haz una foto antes de entregarlo."],
    fr: ["Mesurez l'ensemble emballé, poignées et roues comprises, comme le fait la compagnie.", "Appelez la compagnie si cela ne tient pas dans le coffre, car un bagage spécial se réserve souvent.", "Protégez les angles et les pièces mobiles, et prenez une photo avant de le confier."],
    it: ["Misura tutto già imballato, con maniglie e ruote, perché la compagnia fa così.", "Chiama la compagnia se non entra nella cappelliera: il bagaglio speciale spesso va prenotato.", "Proteggi angoli e parti mobili e scatta una foto prima della consegna."],
    pt: ["Meça tudo já embalado, com alças e rodas, porque é assim que a companhia mede.", "Ligue para a companhia se não couber no bagageiro, porque bagagem especial costuma exigir reserva.", "Proteja cantos e peças móveis e tire uma foto antes de entregar."],
    ja: ["航空会社の測り方に合わせ、持ち手や車輪も含めて梱包後のサイズを測ります。", "収納棚に入らない場合は、特別手荷物の予約が必要なことが多いので航空会社に連絡します。", "角や動く部分を保護し、預ける前に写真を撮っておきます。"],
    ko: ["항공사와 같은 방식으로 손잡이와 바퀴를 포함해 포장한 상태의 크기를 잽니다.", "선반에 들어가지 않으면 특수 수하물 예약이 필요한 경우가 많으니 항공사에 연락합니다.", "모서리와 움직이는 부분을 감싸고 맡기기 전에 사진을 찍어 둡니다."],
  },
  small: {
    de: ["Sammeln Sie Kleinteile in einem Beutel, damit auf dem Röntgenbild nichts durcheinanderliegt.", "Wertvolles und Unersetzliches bleibt bei Ihnen und kommt nicht in den Koffer.", "Prüfen Sie Taschen und Seitenfächer auf vergessene Messer, Feuerzeuge oder Flüssigkeiten."],
    es: ["Junta las piezas pequeñas en una bolsita para que la imagen del escáner sea clara.", "Lo valioso o insustituible va contigo, no en la maleta facturada.", "Revisa bolsillos y compartimentos por si quedó una navaja, un mechero o un líquido."],
    fr: ["Regroupez les petites pièces dans une pochette pour que l'image du scanner reste nette.", "Gardez avec vous ce qui a de la valeur ou ne se remplace pas, jamais en soute.", "Vérifiez les poches et compartiments : couteau, briquet ou liquide oublié."],
    it: ["Raccogli i pezzi piccoli in una bustina, così l'immagine ai raggi X resta chiara.", "Ciò che è prezioso o insostituibile resta con te, non in stiva.", "Controlla tasche e scomparti: un coltellino, un accendino o un liquido dimenticato."],
    pt: ["Junte as peças pequenas em um saquinho para a imagem do raio-X ficar clara.", "O que é valioso ou insubstituível fica com você, não na mala despachada.", "Confira bolsos e divisórias: canivete, isqueiro ou líquido esquecido."],
    ja: ["小物は1つのポーチにまとめ、X線画像で見分けやすくします。", "貴重品や替えのきかない物は、預けずに手元に置きます。", "ポケットや仕切りに、ナイフ、ライター、液体の入れ忘れがないか確認します。"],
    ko: ["작은 물건은 파우치 하나에 모아 X-ray 화면에서 잘 보이게 합니다.", "귀중품이나 대체할 수 없는 물건은 부치지 말고 직접 휴대합니다.", "주머니와 칸막이에 칼, 라이터, 액체가 남아 있지 않은지 확인합니다."],
  },
};

/** Keeps the first general step, which names the item, and adds steps that fit this type of item. */
export function getPackingSteps(item: ItemLike, general: string[], lang: Lang): string[] {
  if (lang === "en" || item.carryOn.status === "NOT_ALLOWED") return general;
  const slug = item.slug ?? "";
  const local = getLocalSteps(slug, lang);
  if (local) return local;
  const f = classifyItem(slug, item.category);
  const g = group(item);
  const type: PackType = GEAR.includes(slug) || f.has("sports") ? "gear"
    : f.has("medicine") && !AIDS.includes(slug) && !f.has("liquid") ? "care"
    : g === "care" && !AIDS.includes(slug) ? "care"
    : g === "liquid" ? "liquid"
    : f.has("food") ? "food"
    : f.has("batteryDevice") || f.has("powerBank") || f.has("spareBattery") || f.has("vape") ? "electronics"
    : "small";
  return [general[0], ...PACKING[type][lang]];
}
