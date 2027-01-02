/**
 * Packing tip and checkpoint text by type of item, in all 8 languages.
 * The status-based tip told people to put dogs, tents and strollers in a clear pouch, and the
 * category template sent pets through the X-ray. Items with no entry keep the old text.
 * Each entry is [tip, screening]; `STEPS` replaces the packing steps where those did not fit.
 */
import type { Lang } from "./config";
import { NEW_TRANSLATIONS_LIVE } from "./newTranslations";
import { getAdviceKind } from "../data/itemAdvice";

type Pair = [tip: string, screening: string];
type Local = Record<Lang, Pair>;

const TEXT: Record<string, Local> = {
  empty: {
    en: ["Empty it before security and fill it on the other side.", "Empty containers of any size go through the X-ray in your bag. Only the liquid inside is limited, to 3.4 oz (100 ml)."],
    es: ["Vacíalo antes del control y llénalo al otro lado.", "Los recipientes vacíos pasan por el escáner dentro de la bolsa, sea cual sea su tamaño. El límite de 100 ml solo se aplica al líquido que haya dentro."],
    de: ["Vor der Kontrolle leeren und danach wieder auffüllen.", "Leere Behälter gehen in jeder Größe in der Tasche durch das Röntgengerät. Die Grenze von 100 ml gilt nur für Flüssigkeit, die noch darin ist."],
    fr: ["Videz-le avant le contrôle et remplissez-le ensuite.", "Un récipient vide passe aux rayons X dans votre sac, quelle que soit sa taille. La limite de 100 ml ne concerne que le liquide qu’il contient."],
    it: ["Svuotalo prima dei controlli e riempilo dopo.", "I contenitori vuoti passano ai raggi X nella borsa, di qualsiasi misura siano. Il limite di 100 ml vale solo per il liquido che c’è dentro."],
    pt: ["Esvazie antes da inspeção e encha do outro lado.", "Recipientes vazios de qualquer tamanho passam pelo raio X dentro da bolsa. O limite de 100 ml vale só para o líquido que estiver dentro."],
    ja: ["保安検査の前に中身を空にし、通過後に入れてください。", "空の容器は大きさに関係なく、かばんに入れたままX線検査を受けられます。100mlの制限は、中に残っている液体に対するものです。"],
    ko: ["보안 검색 전에 비우고, 통과한 뒤에 채우세요.", "빈 용기는 크기와 상관없이 가방에 넣은 채 X-ray 검색을 받습니다. 100ml 제한은 안에 남아 있는 액체에만 적용됩니다."],
  },
  frozen: {
    en: ["Keep it frozen solid until you reach the officer.", "Solidly frozen items can pass. If they are slushy or there is water in the container, the 3.4 oz (100 ml) liquids limit applies, except when they keep medicine or baby milk cold."],
    es: ["Que llegue al control completamente congelado.", "Lo que está totalmente congelado puede pasar en EE. UU. Si está medio derretido o hay agua en el recipiente, se aplica el límite de 100 ml, salvo que enfríe medicamentos o leche de bebé."],
    de: ["Bis zur Kontrolle vollständig gefroren halten.", "In den USA darf vollständig Gefrorenes mit. Ist es angetaut oder steht Wasser im Behälter, gilt die Grenze von 100 ml, außer es kühlt Medikamente oder Babymilch."],
    fr: ["Gardez-le entièrement congelé jusqu’au contrôle.", "Aux États-Unis, ce qui est entièrement congelé peut passer. S’il y a de l’eau ou si c’est à moitié fondu, la limite de 100 ml s’applique, sauf pour garder au froid des médicaments ou du lait infantile."],
    it: ["Fallo arrivare ai controlli completamente congelato.", "Negli Stati Uniti ciò che è completamente congelato può passare. Se è mezzo sciolto o c’è acqua nel contenitore, vale il limite di 100 ml, a meno che serva a tenere freddi medicinali o latte per neonati."],
    pt: ["Mantenha totalmente congelado até a inspeção.", "Nos EUA, o que está totalmente congelado pode passar. Se estiver derretendo ou houver água no recipiente, vale o limite de 100 ml, exceto para manter frios remédios ou leite de bebê."],
    ja: ["検査場に着くまで、完全に凍った状態を保ってください。", "米国では、完全に凍っていれば通過できます。溶けかけていたり、容器に水がたまっていたりすると100mlの制限を受けます。薬や乳児用ミルクを冷やすためのものは例外です。"],
    ko: ["검색대에 도착할 때까지 완전히 얼려 두세요.", "미국에서는 완전히 언 상태면 통과할 수 있습니다. 녹기 시작했거나 용기에 물이 고여 있으면 100ml 제한을 받습니다. 약이나 아기 우유를 차게 유지하는 용도는 예외입니다."],
  },
  powder: {
    en: ["Bring under 12 oz (350 ml) in the cabin, with the label on.", "In the US, powders of 12 oz (350 ml) or more go in their own bin and may be tested. If officers can't clear them, they can't fly in the cabin."],
    es: ["Lleva menos de 350 ml en cabina y deja la etiqueta puesta.", "En EE. UU., los polvos de 350 ml o más van en una bandeja aparte y pueden analizarse. Si los agentes no logran identificarlos, no pueden ir en cabina."],
    de: ["In der Kabine weniger als 350 ml mitnehmen und das Etikett dranlassen.", "In den USA kommen Pulver ab 350 ml in eine eigene Wanne und werden eventuell getestet. Lassen sie sich nicht klären, dürfen sie nicht in die Kabine."],
    fr: ["Prenez moins de 350 ml en cabine et laissez l’étiquette.", "Aux États-Unis, les poudres de 350 ml ou plus passent dans un bac à part et peuvent être testées. Si le doute demeure, elles ne vont pas en cabine."],
    it: ["In cabina porta meno di 350 ml e lascia l’etichetta.", "Negli Stati Uniti le polveri da 350 ml in su vanno in una vaschetta a parte e possono essere analizzate. Se resta un dubbio, non possono viaggiare in cabina."],
    pt: ["Leve menos de 350 ml na cabine e mantenha o rótulo.", "Nos EUA, pós de 350 ml ou mais vão em uma bandeja separada e podem ser testados. Se não forem liberados, não podem ir na cabine."],
    ja: ["機内には350ml未満だけを、ラベルを付けたまま持ち込みましょう。", "米国では、350ml以上の粉末は別のトレイに出し、検査を受けることがあります。確認できない場合は機内に持ち込めません。"],
    ko: ["기내에는 350ml 미만만 라벨이 붙은 채로 가져가세요.", "미국에서는 350ml 이상의 가루를 별도 바구니에 담아야 하며 성분 검사를 받을 수 있습니다. 확인되지 않으면 기내에 가져갈 수 없습니다."],
  },
  solid: {
    en: ["Leave it out of your liquids bag; solids don't count.", "Solid items can stay in your bag at security. The 3.4 oz (100 ml) limit is only for liquids, gels, creams and sprays."],
    es: ["No lo metas en la bolsa de líquidos: lo sólido no cuenta.", "Los artículos sólidos pueden quedarse en la bolsa durante el control. El límite de 100 ml es solo para líquidos, geles, cremas y aerosoles."],
    de: ["Gehört nicht in den Flüssigkeitsbeutel, denn Festes zählt nicht.", "Feste Artikel können bei der Kontrolle in der Tasche bleiben. Die Grenze von 100 ml gilt nur für Flüssigkeiten, Gels, Cremes und Sprays."],
    fr: ["Inutile de le mettre dans le sachet des liquides : les solides ne comptent pas.", "Les articles solides peuvent rester dans votre sac au contrôle. La limite de 100 ml ne vise que les liquides, gels, crèmes et aérosols."],
    it: ["Non serve metterlo nella busta dei liquidi: i solidi non contano.", "Gli articoli solidi possono restare nella borsa ai controlli. Il limite di 100 ml riguarda solo liquidi, gel, creme e spray."],
    pt: ["Não precisa ir no saco de líquidos: sólidos não contam.", "Itens sólidos podem ficar na bolsa durante a inspeção. O limite de 100 ml é só para líquidos, géis, cremes e sprays."],
    ja: ["固形のものは液体用の袋に入れる必要がありません。", "固形のものは、検査のときもかばんに入れたままで大丈夫です。100mlの制限は、液体、ジェル、クリーム、スプレーが対象です。"],
    ko: ["고체는 액체류가 아니므로 액체용 봉투에 넣지 않아도 됩니다.", "고체 제품은 검색할 때 가방에 그대로 두어도 됩니다. 100ml 제한은 액체, 젤, 크림, 스프레이에만 적용됩니다."],
  },
  smallSharp: {
    en: ["Cover the points and keep the kit together in one pouch.", "Small grooming and sewing tools usually pass, but officers may look closely at anything pointed. Rules on blades are stricter at some airports."],
    es: ["Cubre las puntas y guarda todo junto en un estuche.", "Los utensilios pequeños de aseo y costura suelen pasar, pero los agentes pueden mirar de cerca lo que tenga punta. Algunos aeropuertos son más estrictos con las hojas."],
    de: ["Spitzen abdecken und alles zusammen in ein Etui packen.", "Kleine Pflege- und Nähutensilien kommen meist durch, spitze Teile werden aber oft genauer angesehen. Bei Klingen sind manche Flughäfen strenger."],
    fr: ["Protégez les pointes et rangez le tout dans une trousse.", "Les petits outils de toilette et de couture passent en général, mais les agents peuvent examiner ce qui est pointu. Certains aéroports sont plus stricts sur les lames."],
    it: ["Copri le punte e tieni tutto insieme in un astuccio.", "I piccoli strumenti per l’igiene e il cucito di solito passano, ma gli addetti possono controllare ciò che è appuntito. Alcuni aeroporti sono più severi sulle lame."],
    pt: ["Cubra as pontas e guarde tudo junto em um estojo.", "Utensílios pequenos de higiene e costura costumam passar, mas os agentes podem olhar de perto o que for pontudo. Alguns aeroportos são mais rígidos com lâminas."],
    ja: ["先端にカバーを付け、ひとつのポーチにまとめましょう。", "小さな身だしなみ用品や裁縫道具は通常通過できますが、先のとがったものは詳しく確認されることがあります。刃物の基準が厳しい空港もあります。"],
    ko: ["뾰족한 부분을 덮고 한 파우치에 모아 두세요.", "작은 미용 도구나 바느질 도구는 보통 통과하지만, 뾰족한 물건은 자세히 볼 수 있습니다. 일부 공항은 날에 대한 기준이 더 엄격합니다."],
  },
  worn: {
    en: ["Put anything you take off inside your bag, not loose in the tray.", "Metal can set off the scanner. If it does, you may be asked to take the piece off or have a quick pat-down."],
    es: ["Guarda dentro de la bolsa lo que te quites, no suelto en la bandeja.", "El metal puede activar el escáner. Si ocurre, quizá te pidan quitarte la pieza o te hagan un registro rápido."],
    de: ["Was Sie ablegen, gehört in die Tasche und nicht lose in die Wanne.", "Metall kann den Scanner auslösen. Dann müssen Sie das Teil eventuell ablegen oder werden kurz abgetastet."],
    fr: ["Rangez dans votre sac ce que vous retirez, pas en vrac dans le bac.", "Le métal peut faire sonner le portique. On peut alors vous demander de retirer l’objet ou effectuer une palpation rapide."],
    it: ["Metti nella borsa ciò che ti togli, non sciolto nella vaschetta.", "Il metallo può far suonare lo scanner. In quel caso possono chiederti di toglierlo o fare un rapido controllo manuale."],
    pt: ["Guarde dentro da bolsa o que tirar, não solto na bandeja.", "Metal pode acionar o detector. Se isso acontecer, podem pedir que você tire a peça ou fazer uma revista rápida."],
    ja: ["外したものはトレイに直接置かず、かばんの中に入れましょう。", "金属は検査機に反応することがあります。その場合は、外すよう求められたり、簡単な触手検査を受けたりします。"],
    ko: ["벗은 물건은 바구니에 그냥 두지 말고 가방 안에 넣으세요.", "금속은 검색기에 감지될 수 있습니다. 그러면 벗어 달라고 하거나 간단한 촉수 검색을 할 수 있습니다."],
  },
  largeDevice: {
    en: ["Pack it near the top so it's quick to take out.", "In standard lanes, electronics larger than a phone go in their own bin. In lanes with CT scanners they can often stay in the bag."],
    es: ["Ponlo arriba para sacarlo rápido.", "En los controles habituales, los aparatos más grandes que un móvil van en una bandeja aparte. Donde hay escáneres CT, a menudo pueden quedarse en la bolsa."],
    de: ["Griffbereit nach oben packen.", "An üblichen Kontrollen kommen Geräte, die größer als ein Handy sind, in eine eigene Wanne. Bei CT-Scannern können sie oft in der Tasche bleiben."],
    fr: ["Placez-le en haut du sac pour le sortir rapidement.", "Aux contrôles classiques, les appareils plus grands qu’un téléphone vont dans un bac à part. Avec les scanners CT, ils peuvent souvent rester dans le sac."],
    it: ["Mettilo in cima alla borsa per tirarlo fuori in fretta.", "Ai controlli tradizionali, i dispositivi più grandi di un telefono vanno in una vaschetta a parte. Con gli scanner CT spesso possono restare nella borsa."],
    pt: ["Deixe por cima para tirar rápido.", "Nas inspeções comuns, aparelhos maiores que um celular vão em bandeja separada. Onde há scanner CT, muitas vezes podem ficar na bolsa."],
    ja: ["すぐ取り出せるよう、かばんの上のほうに入れましょう。", "通常の検査場では、スマートフォンより大きい電子機器を別のトレイに出します。CT検査機のあるレーンでは、入れたままでよいことが多くなっています。"],
    ko: ["바로 꺼낼 수 있게 가방 위쪽에 넣으세요.", "일반 검색대에서는 휴대폰보다 큰 전자기기를 따로 바구니에 담습니다. CT 검색대에서는 가방에 둔 채 통과할 때가 많습니다."],
  },
  smallDevice: {
    en: ["Keep it in your cabin bag, switched off, where you can reach it.", "Small electronics can normally stay in your bag. Spare lithium batteries have to be in the cabin, never in a checked bag."],
    es: ["Llévalo apagado en el equipaje de mano y al alcance.", "Los aparatos pequeños normalmente pueden quedarse en la bolsa. Las baterías de litio de repuesto van en cabina, nunca en la maleta facturada."],
    de: ["Ausgeschaltet und griffbereit ins Handgepäck.", "Kleine Geräte können meist in der Tasche bleiben. Lithium-Ersatzakkus gehören in die Kabine und nie in den aufgegebenen Koffer."],
    fr: ["Gardez-le éteint dans le bagage cabine, à portée de main.", "Les petits appareils peuvent en général rester dans le sac. Les batteries au lithium de rechange vont en cabine, jamais en soute."],
    it: ["Tienilo spento nel bagaglio a mano, a portata di mano.", "I piccoli dispositivi di solito possono restare nella borsa. Le batterie al litio di riserva vanno in cabina, mai in stiva."],
    pt: ["Leve desligado na bagagem de mão, ao seu alcance.", "Aparelhos pequenos normalmente podem ficar na bolsa. Baterias de lítio avulsas vão na cabine, nunca na mala despachada."],
    ja: ["電源を切り、手の届く機内持ち込み荷物に入れましょう。", "小型の電子機器は、通常かばんに入れたままで大丈夫です。予備のリチウム電池は機内持ち込みに限られ、預けることはできません。"],
    ko: ["전원을 끄고 손이 닿는 기내 수하물에 넣으세요.", "작은 전자기기는 보통 가방에 두어도 됩니다. 여분의 리튬 배터리는 기내로만 가져갈 수 있고 부칠 수 없습니다."],
  },
  noBattery: {
    en: ["Coil the cable and check the voltage for your destination.", "It can stay in your bag. Tangled cables are hard to read on the X-ray, so a tidy bag is less likely to be searched."],
    es: ["Enrolla el cable y comprueba el voltaje del destino.", "Puede quedarse en la bolsa. Los cables enredados se ven mal en el escáner, así que una bolsa ordenada evita registros."],
    de: ["Kabel aufrollen und die Netzspannung am Reiseziel prüfen.", "Es kann in der Tasche bleiben. Kabelsalat ist auf dem Röntgenbild schwer zu erkennen, deshalb wird eine ordentliche Tasche seltener geöffnet."],
    fr: ["Enroulez le câble et vérifiez la tension électrique à destination.", "Il peut rester dans votre sac. Des câbles emmêlés se lisent mal aux rayons X : un sac bien rangé est moins souvent fouillé."],
    it: ["Avvolgi il cavo e controlla la tensione del Paese di arrivo.", "Può restare nella borsa. I cavi aggrovigliati si leggono male ai raggi X, quindi una borsa ordinata viene aperta meno spesso."],
    pt: ["Enrole o cabo e confira a voltagem do destino.", "Pode ficar na bolsa. Cabos embolados são difíceis de ver no raio X, então uma bolsa arrumada é menos revistada."],
    ja: ["コードをまとめ、行き先の電圧を確認しましょう。", "かばんに入れたままで大丈夫です。絡まったコードはX線で見分けにくいので、整理しておくと開けて調べられにくくなります。"],
    ko: ["선을 감아 정리하고 도착지 전압을 확인하세요.", "가방에 그대로 두어도 됩니다. 엉킨 선은 X-ray에서 알아보기 어려우니 정리해 두면 가방을 열 일이 줄어듭니다."],
  },
  dryCells: {
    en: ["Keep loose batteries in their packaging or a case.", "They can stay in your bag. Alkaline and NiMH batteries can go in either bag, but spare lithium batteries only in the cabin."],
    es: ["Guarda las pilas sueltas en su envase o en un estuche.", "Pueden quedarse en la bolsa. Las alcalinas y las NiMH van en cualquiera de los dos equipajes, pero las de litio de repuesto, solo en cabina."],
    de: ["Lose Batterien in der Verpackung oder einer Box lassen.", "Sie können in der Tasche bleiben. Alkaline- und NiMH-Batterien dürfen in beide Gepäckarten, Lithium-Ersatzbatterien nur in die Kabine."],
    fr: ["Laissez les piles dans leur emballage ou dans un étui.", "Elles peuvent rester dans votre sac. Les piles alcalines et NiMH vont en cabine ou en soute, celles au lithium de rechange seulement en cabine."],
    it: ["Tieni le pile sciolte nella confezione o in un astuccio.", "Possono restare nella borsa. Le alcaline e le NiMH vanno in entrambi i bagagli, quelle al litio di riserva solo in cabina."],
    pt: ["Guarde pilhas soltas na embalagem ou em um estojo.", "Podem ficar na bolsa. Pilhas alcalinas e NiMH vão em qualquer bagagem, mas as de lítio avulsas, só na cabine."],
    ja: ["ばらの電池は、パッケージかケースに入れましょう。", "かばんに入れたままで大丈夫です。アルカリ電池とニッケル水素電池はどちらの荷物でも運べますが、予備のリチウム電池は機内持ち込みだけです。"],
    ko: ["낱개 배터리는 포장이나 케이스에 넣어 두세요.", "가방에 그대로 두어도 됩니다. 알카라인과 니켈수소 배터리는 어느 쪽에나 넣을 수 있지만, 여분의 리튬 배터리는 기내로만 가져갈 수 있습니다."],
  },
  spareBattery: {
    en: ["Cover the contacts and carry each one in its own pouch.", "Keep them in your cabin bag; they can't go in a checked bag. An officer may want to read the watt-hours on the label."],
    es: ["Cubre los contactos y lleva cada una en su funda.", "Van en el equipaje de mano y nunca en el facturado. Un agente puede querer leer los vatios hora (Wh) en la etiqueta."],
    de: ["Kontakte abkleben und jeden Akku einzeln in eine Hülle stecken.", "Sie gehören ins Handgepäck und dürfen nicht aufgegeben werden. Manchmal wird die Angabe der Wattstunden (Wh) auf dem Etikett geprüft."],
    fr: ["Protégez les contacts et rangez chacune dans son étui.", "Elles restent dans le bagage cabine et sont interdites en soute. Un agent peut vouloir lire les wattheures (Wh) sur l’étiquette."],
    it: ["Copri i contatti e tieni ognuna nella sua custodia.", "Vanno nel bagaglio a mano e mai in stiva. Un addetto può voler leggere i wattora (Wh) sull’etichetta."],
    pt: ["Cubra os contatos e leve cada uma em seu estojo.", "Vão na bagagem de mão e nunca na despachada. O agente pode querer ler os watt-hora (Wh) no rótulo."],
    ja: ["端子を覆い、1個ずつケースに入れましょう。", "機内持ち込み荷物に入れます。預けることはできません。ラベルのワット時（Wh）を確認されることがあります。"],
    ko: ["단자를 가리고 하나씩 따로 케이스에 넣으세요.", "기내 수하물에 넣어야 하며 부칠 수 없습니다. 라벨의 와트시(Wh)를 확인할 수 있습니다."],
  },
  powerBank: {
    en: ["Take no more than two per person and keep them under the seat in front, not in the overhead bin.", "Keep them in your cabin bag; they can't go in a checked bag. An officer may want to read the watt-hours on the label."],
    es: ["Lleva dos como máximo y déjalas bajo el asiento, no en el compartimento superior.", "Van en el equipaje de mano y nunca en el facturado. Un agente puede querer leer los vatios hora (Wh) en la etiqueta."],
    de: ["Höchstens zwei mitnehmen und unter dem Vordersitz verstauen, nicht im Gepäckfach.", "Sie gehören ins Handgepäck, nie in den Koffer. Manchmal wird die Angabe der Wattstunden (Wh) auf dem Etikett geprüft."],
    fr: ["Deux au maximum, à garder sous le siège et non dans le coffre à bagages.", "Elles restent en cabine, jamais en soute. Un agent peut vouloir lire les wattheures (Wh) sur l’étiquette."],
    it: ["Portane al massimo due e tienili sotto il sedile, non nella cappelliera.", "Vanno nel bagaglio a mano e mai in stiva. Un addetto può voler leggere i wattora (Wh) sull’etichetta."],
    pt: ["Leve no máximo dois e deixe embaixo da poltrona, não no bagageiro.", "Vão na bagagem de mão, nunca na despachada. O agente pode querer ler os watt-hora (Wh) na etiqueta."],
    ja: ["1人2個までにし、収納棚ではなく座席の下に置きましょう。", "手荷物に入れます。預けることはできません。ラベルのワット時（Wh）を確認されることがあります。"],
    ko: ["1인당 2개까지만 챙기고, 선반이 아니라 좌석 아래에 두세요.", "기내 가방에 넣어야 하며 부칠 수 없습니다. 라벨의 와트시(Wh)를 확인할 때가 있습니다."],
  },
  solidFood: {
    en: ["Keep it in its packaging and declare it when you land abroad.", "Solid food can go through the X-ray in your bag, but officers may ask you to take it out. Sauces and spreads follow the 3.4 oz (100 ml) limit."],
    es: ["Déjalo en su envase y decláralo al llegar a otro país.", "La comida sólida pasa por el escáner dentro de la bolsa, aunque pueden pedirte que la saques. Las salsas y cremas para untar siguen el límite de 100 ml."],
    de: ["In der Verpackung lassen und bei der Einreise anmelden.", "Feste Lebensmittel gehen in der Tasche durch das Röntgengerät, müssen aber manchmal ausgepackt werden. Für Soßen und Aufstriche gilt die Grenze von 100 ml."],
    fr: ["Laissez-le dans son emballage et déclarez-le à l’arrivée à l’étranger.", "Les aliments solides passent aux rayons X dans le sac, mais on peut vous demander de les sortir. Les sauces et pâtes à tartiner suivent la limite de 100 ml."],
    it: ["Lascialo nella confezione e dichiaralo all’arrivo all’estero.", "Il cibo solido passa ai raggi X nella borsa, ma possono chiederti di tirarlo fuori. Salse e creme spalmabili seguono il limite di 100 ml."],
    pt: ["Deixe na embalagem e declare ao chegar a outro país.", "Comida sólida passa pelo raio X dentro da bolsa, mas podem pedir que você a tire. Molhos e cremes seguem o limite de 100 ml."],
    ja: ["包装のまま持ち、海外に着いたら申告しましょう。", "固形の食べ物はかばんに入れたままX線検査を受けられますが、出すよう求められることもあります。ソースやペーストは100mlの制限を受けます。"],
    ko: ["포장된 상태로 두고, 해외에 도착하면 신고하세요.", "고체 음식은 가방에 넣은 채 X-ray 검색을 받지만 꺼내 달라고 할 수 있습니다. 소스와 스프레드는 100ml 제한을 받습니다."],
  },
  liquid: {
    en: ["Take a container of 3.4 oz (100 ml) or less and check the rest.", "It counts as a liquid: up to 3.4 oz (100 ml) per container, all in one clear quart-size bag. What counts is the size printed on the container."],
    es: ["Lleva un envase de 100 ml como máximo y factura el resto.", "Cuenta como líquido: hasta 100 ml por envase, todo en una bolsa transparente. Lo que vale es la capacidad impresa, no lo que quede dentro."],
    de: ["Höchstens 100 ml mitnehmen und den Rest aufgeben.", "Es zählt als Flüssigkeit: höchstens 100 ml pro Behälter, alles in einem durchsichtigen Beutel. Entscheidend ist die aufgedruckte Größe, nicht der Rest darin."],
    fr: ["Prenez un flacon de 100 ml maximum et mettez le reste en soute.", "C’est considéré comme un liquide : 100 ml maximum par contenant, le tout dans un sachet transparent. C’est la contenance imprimée qui compte, pas ce qu’il reste."],
    it: ["Porta un contenitore da massimo 100 ml e metti il resto in stiva.", "Conta come liquido: massimo 100 ml per contenitore, tutto in una busta trasparente. Vale la capacità stampata, non quanto ne resta."],
    pt: ["Leve um frasco de até 100 ml e despache o resto.", "Conta como líquido: até 100 ml por frasco, tudo em um saco transparente. O que vale é a capacidade impressa, não o que sobrou."],
    ja: ["機内には100ml以下の容器だけにし、残りは預けましょう。", "液体として扱われます。国際線では1容器100ml以下とし、すべてを透明な袋にまとめます。残量ではなく、容器に書かれた容量で判断されます。"],
    ko: ["기내에는 100ml 이하 용기만 가져가고 나머지는 부치세요.", "액체류로 취급됩니다. 국제선은 용기당 100ml 이하이며 모두 투명 봉투 하나에 담습니다. 남은 양이 아니라 용기에 적힌 용량이 기준입니다."],
  },
  babyMilk: {
    en: ["Tell the officer about it before screening starts.", "Milk and food for a baby can go over 3.4 oz (100 ml) in reasonable amounts. Take it out of your bag and declare it, because it's checked separately."],
    es: ["Avisa al agente antes de empezar el control.", "La leche y la comida para bebé pueden superar los 100 ml en cantidades razonables. Sácalas de la bolsa y decláralas, porque se revisan aparte."],
    de: ["Vor der Kontrolle dem Personal Bescheid sagen.", "Milch und Nahrung fürs Baby dürfen in angemessener Menge über 100 ml liegen. Nehmen Sie sie heraus und melden Sie sie, denn sie wird getrennt geprüft."],
    fr: ["Prévenez l’agent avant le début du contrôle.", "Le lait et les aliments pour bébé peuvent dépasser 100 ml en quantité raisonnable. Sortez-les du sac et signalez-les : ils sont contrôlés à part."],
    it: ["Avvisa l’addetto prima che inizi il controllo.", "Il latte e gli alimenti per neonati possono superare i 100 ml in quantità ragionevole. Tirali fuori dalla borsa e dichiarali, perché vengono controllati a parte."],
    pt: ["Avise o agente antes da inspeção.", "Leite e comida de bebê podem passar de 100 ml em quantidade razoável. Tire da bolsa e declare, porque são verificados à parte."],
    ja: ["検査が始まる前に係員に伝えましょう。", "乳児用のミルクや食べ物は、必要な量であれば100mlを超えて持ち込めます。別に検査するので、かばんから出して申告してください。"],
    ko: ["검색이 시작되기 전에 직원에게 알리세요.", "아기용 우유와 음식은 적당한 양이라면 100ml를 넘어도 됩니다. 따로 검사하므로 가방에서 꺼내 신고하세요."],
  },
  liquidMedicine: {
    en: ["Keep it in your cabin bag and declare anything over 3.4 oz (100 ml).", "Medicine you need can go over 3.4 oz (100 ml) in reasonable amounts. Tell the officer before screening; it's checked separately."],
    es: ["Llévalo en cabina y declara lo que pase de 100 ml.", "Los medicamentos que necesites pueden superar los 100 ml en cantidades razonables. Avisa antes del control, porque se revisan aparte. Algunos países piden receta."],
    de: ["Ins Handgepäck nehmen und alles über 100 ml anmelden.", "Benötigte Medikamente dürfen in angemessener Menge über 100 ml liegen. Sagen Sie vor der Kontrolle Bescheid. Manche Länder verlangen ein Rezept oder Attest."],
    fr: ["Gardez-le en cabine et signalez tout ce qui dépasse 100 ml.", "Les médicaments nécessaires peuvent dépasser 100 ml en quantité raisonnable. Prévenez avant le contrôle. Certains pays demandent une ordonnance."],
    it: ["Tienilo in cabina e dichiara ciò che supera i 100 ml.", "I medicinali necessari possono superare i 100 ml in quantità ragionevole. Avvisa prima del controllo. Alcuni Paesi chiedono la ricetta."],
    pt: ["Leve na cabine e declare o que passar de 100 ml.", "Remédios necessários podem passar de 100 ml em quantidade razoável. Avise antes da inspeção. Alguns países pedem receita."],
    ja: ["機内持ち込みにし、100mlを超えるものは申告しましょう。", "必要な薬は、適切な量であれば100mlを超えて持ち込めます。検査の前に係員に伝えてください。処方箋の提示を求める国もあります。"],
    ko: ["기내에 두고 100ml가 넘으면 신고하세요.", "필요한 약은 적당한 양이라면 100ml를 넘어도 됩니다. 검색 전에 직원에게 알리세요. 처방전을 요구하는 나라도 있습니다."],
  },
  medicine: {
    en: ["Keep it in your cabin bag, with the label on.", "Pills and other solid medicine can stay in your bag. Tell the officer about needles, pumps and liquids over 3.4 oz (100 ml)."],
    es: ["Llévalo en cabina y con la etiqueta.", "Las pastillas y otros medicamentos sólidos pueden quedarse en la bolsa. Avisa al agente si llevas agujas, bombas o líquidos de más de 100 ml."],
    de: ["Mit Etikett ins Handgepäck packen.", "Tabletten und andere feste Medikamente können in der Tasche bleiben. Melden Sie Nadeln, Pumpen und Flüssigkeiten über 100 ml."],
    fr: ["Gardez-le en cabine, avec son étiquette.", "Les comprimés et autres médicaments solides peuvent rester dans le sac. Signalez les aiguilles, les pompes et les liquides de plus de 100 ml."],
    it: ["Tienilo in cabina, con l’etichetta.", "Pastiglie e altri medicinali solidi possono restare nella borsa. Segnala aghi, microinfusori e liquidi oltre i 100 ml."],
    pt: ["Leve na cabine, com o rótulo.", "Comprimidos e outros remédios sólidos podem ficar na bolsa. Avise o agente sobre agulhas, bombas e líquidos acima de 100 ml."],
    ja: ["ラベルを付けたまま、機内持ち込み荷物に入れましょう。", "錠剤などの固形の薬は、かばんに入れたままで大丈夫です。注射針、ポンプ、100mlを超える液体は係員に伝えてください。"],
    ko: ["라벨이 붙은 채로 기내 수하물에 넣으세요.", "알약 같은 고체 약은 가방에 두어도 됩니다. 주삿바늘, 펌프, 100ml가 넘는 액체는 직원에게 알리세요."],
  },
  medicalAid: {
    en: ["Tell the airline and the officer about it in advance.", "Say that it's a medical aid before screening starts. It may be X-rayed or checked by hand, and you can ask to stay seated or have it back straight away."],
    es: ["Avisa con antelación a la aerolínea y al agente.", "Di que es un producto de apoyo médico antes del control. Puede pasar por el escáner o revisarse a mano, y puedes pedir seguir sentado o que te lo devuelvan enseguida."],
    de: ["Airline und Kontrollpersonal vorher informieren.", "Sagen Sie vor der Kontrolle, dass es ein medizinisches Hilfsmittel ist. Es wird geröntgt oder von Hand geprüft. Sie können darum bitten, sitzen zu bleiben oder es sofort zurückzubekommen."],
    fr: ["Prévenez à l’avance la compagnie et l’agent.", "Signalez avant le contrôle qu’il s’agit d’une aide médicale. Elle peut passer aux rayons X ou être examinée à la main, et vous pouvez demander à rester assis ou à la récupérer aussitôt."],
    it: ["Avvisa in anticipo la compagnia e l’addetto.", "Di’ prima del controllo che è un ausilio medico. Può passare ai raggi X o essere controllato a mano, e puoi chiedere di restare seduto o di riaverlo subito."],
    pt: ["Avise antes a companhia e o agente.", "Diga antes da inspeção que é um equipamento médico. Ele pode passar pelo raio X ou ser verificado à mão, e você pode pedir para ficar sentado ou recebê-lo de volta logo."],
    ja: ["航空会社と検査係員に前もって伝えましょう。", "検査の前に、医療用の補助具であることを伝えてください。X線か手作業で検査されます。座ったまま検査を受けたい、すぐに返してほしいといった希望も伝えられます。"],
    ko: ["항공사와 검색 직원에게 미리 알리세요.", "검색 전에 의료 보조 기구라고 말하세요. X-ray나 손으로 검사하며, 앉은 채로 검색받거나 바로 돌려받고 싶다고 요청할 수 있습니다."],
  },
  pet: {
    en: ["Keep a leash or harness on your pet at the checkpoint.", "Take your pet out of the carrier. The empty carrier goes through the X-ray, and you carry or lead your pet through the metal detector. Animals never go through the X-ray."],
    es: ["Lleva a tu mascota con correa o arnés en el control.", "Saca a tu mascota del transportín. El transportín vacío pasa por el escáner y tú cruzas el arco con ella en brazos o con correa. Los animales nunca pasan por los rayos X."],
    de: ["Das Tier an der Kontrolle mit Leine oder Geschirr sichern.", "Nehmen Sie das Tier aus der Transportbox. Die leere Box wird geröntgt, das Tier tragen oder führen Sie durch den Metalldetektor. Tiere gehören nie ins Röntgengerät."],
    fr: ["Gardez l’animal en laisse ou avec un harnais au contrôle.", "Sortez l’animal de sa caisse. La caisse vide passe aux rayons X et vous franchissez le portique avec lui, dans les bras ou en laisse. Un animal ne passe jamais aux rayons X."],
    it: ["Ai controlli tieni l’animale con guinzaglio o pettorina.", "Fai uscire l’animale dal trasportino. Il trasportino vuoto passa ai raggi X e tu attraversi il metal detector con l’animale in braccio o al guinzaglio. Gli animali non passano mai ai raggi X."],
    pt: ["Mantenha o animal com guia ou peitoral na inspeção.", "Tire o animal da caixa de transporte. A caixa vazia passa pelo raio X e você atravessa o detector com ele no colo ou na guia. Animais nunca passam pelo raio X."],
    ja: ["検査場では、ペットにリードかハーネスを付けておきましょう。", "ペットをキャリーから出してください。空のキャリーはX線検査に通し、ペットは抱くかリードを持って金属探知機を通ります。動物をX線検査機に通すことはありません。"],
    ko: ["검색대에서는 반려동물에게 목줄이나 하네스를 해 주세요.", "반려동물을 이동장에서 꺼내세요. 빈 이동장은 X-ray를 통과하고, 동물은 안거나 줄을 잡고 금속 탐지기를 지나갑니다. 동물은 절대 X-ray에 넣지 않습니다."],
  },
  childGear: {
    en: ["Empty the pockets and basket before you reach the belt.", "Carry your child through the metal detector. The folded stroller or car seat goes through the X-ray, or is checked by hand if it doesn't fit."],
    es: ["Vacía los bolsillos y la cesta antes de llegar al control.", "Pasa el arco con tu hijo en brazos. El carrito plegado o la silla de coche pasa por el escáner, o se revisa a mano si no cabe."],
    de: ["Taschen und Korb vor der Kontrolle leeren.", "Tragen Sie Ihr Kind durch den Metalldetektor. Der zusammengeklappte Kinderwagen oder Autositz wird geröntgt oder, wenn er nicht passt, von Hand geprüft."],
    fr: ["Videz les poches et le panier avant le contrôle.", "Franchissez le portique avec votre enfant dans les bras. La poussette pliée ou le siège auto passe aux rayons X, ou est examiné à la main s’il est trop grand."],
    it: ["Svuota le tasche e il cestino prima dei controlli.", "Attraversa il metal detector con il bambino in braccio. Il passeggino chiuso o il seggiolino passa ai raggi X, o viene controllato a mano se non ci sta."],
    pt: ["Esvazie os bolsos e o cesto antes da inspeção.", "Passe pelo detector com a criança no colo. O carrinho dobrado ou a cadeirinha passa pelo raio X, ou é verificado à mão se não couber."],
    ja: ["検査の前に、ポケットとかごを空にしておきましょう。", "お子さまは抱いて金属探知機を通ります。たたんだベビーカーやチャイルドシートはX線検査に通し、入らない場合は手作業で検査します。"],
    ko: ["검색 전에 주머니와 바구니를 비우세요.", "아이는 안고 금속 탐지기를 지나갑니다. 접은 유모차나 카시트는 X-ray를 통과시키고, 들어가지 않으면 손으로 검사합니다."],
  },
  checkedOnly: {
    en: ["Pack it in a checked bag, with sharp parts covered.", "It can't go through the checkpoint. If you find it in your cabin bag there, you'll have to go back and check it, or give it up."],
    es: ["Factúralo con las partes afiladas cubiertas.", "No puede pasar el control. Si lo encuentras allí en el equipaje de mano, tendrás que volver a facturarlo o dejarlo."],
    de: ["Aufgeben und scharfe Teile abdecken.", "Es darf nicht durch die Kontrolle. Finden Sie es dort im Handgepäck, müssen Sie es noch aufgeben oder dalassen."],
    fr: ["Mettez-le en soute, parties tranchantes protégées.", "Il ne peut pas passer le contrôle. Si vous le trouvez là dans votre bagage cabine, il faudra retourner l’enregistrer ou l’abandonner."],
    it: ["Mettilo in stiva, con le parti affilate coperte.", "Non può passare i controlli. Se lo trovi lì nel bagaglio a mano, dovrai tornare a imbarcarlo o lasciarlo."],
    pt: ["Despache com as partes afiadas cobertas.", "Não pode passar pela inspeção. Se você o encontrar ali na bagagem de mão, terá de voltar para despachar ou deixá-lo."],
    ja: ["鋭い部分を覆い、預け入れ荷物に入れましょう。", "保安検査場は通過できません。その場で手荷物から見つかった場合は、戻って預けるか、手放すことになります。"],
    ko: ["날카로운 부분을 감싸 위탁 수하물에 넣으세요.", "보안 검색대를 통과할 수 없습니다. 그 자리에서 기내 가방에서 발견되면 돌아가서 부치거나 포기해야 합니다."],
  },
  checkedHeavy: {
    en: ["Check it in, and look up your airline's weight and size limits first.", "It can't go through the checkpoint. If you find it in your cabin bag there, you'll have to go back and check it, or give it up."],
    es: ["Factúralo y consulta antes los límites de peso y tamaño de tu aerolínea.", "No puede pasar el control. Si lo encuentras allí en el equipaje de mano, tendrás que volver a facturarlo o dejarlo."],
    de: ["Aufgeben und vorher die Gewichts- und Größengrenzen der Airline prüfen.", "Es darf nicht durch die Kontrolle. Finden Sie es dort im Handgepäck, müssen Sie es noch aufgeben oder dalassen."],
    fr: ["Mettez-le en soute et vérifiez d’abord les limites de poids et de taille de la compagnie.", "Il ne peut pas passer le contrôle. Si vous le trouvez là dans votre bagage cabine, il faudra retourner l’enregistrer ou l’abandonner."],
    it: ["Mettilo in stiva e controlla prima i limiti di peso e misura della compagnia.", "Non può passare i controlli. Se lo trovi lì nel bagaglio a mano, dovrai tornare a imbarcarlo o lasciarlo."],
    pt: ["Despache e confira antes os limites de peso e tamanho da companhia.", "Não pode passar pela inspeção. Se você o encontrar ali na bagagem de mão, terá de voltar para despachar ou deixá-lo."],
    ja: ["航空会社の重量とサイズの制限を先に確認し、預け入れましょう。", "保安検査場は通過できません。その場で手荷物から見つかった場合は、戻って預けるか、手放すことになります。"],
    ko: ["항공사의 무게와 크기 제한을 먼저 확인하고 위탁하세요.", "보안 검색대를 통과할 수 없습니다. 그 자리에서 기내 가방에서 발견되면 돌아가서 부치거나 포기해야 합니다."],
  },
  gun: {
    en: ["Read your airline's rules first; some don't carry it.", "Never take it to the checkpoint. It's declared at the airline's check-in desk and travels only in a checked bag, under the airline's and the country's rules."],
    es: ["Lee antes las normas de tu aerolínea: algunas no lo aceptan.", "Nunca lo lleves al control. Se declara en el mostrador de la aerolínea y viaja solo en el equipaje facturado, según las normas de la aerolínea y del país."],
    de: ["Zuerst die Regeln der Airline lesen, manche befördern es nicht.", "Nie zur Sicherheitskontrolle mitnehmen. Es wird am Check-in-Schalter angemeldet und reist nur im Aufgabegepäck, nach den Regeln der Airline und des Landes."],
    fr: ["Lisez d’abord les règles de votre compagnie : certaines refusent.", "Ne l’apportez jamais au contrôle. Il se déclare au comptoir d’enregistrement et voyage seulement en soute, selon les règles de la compagnie et du pays."],
    it: ["Leggi prima le regole della compagnia: alcune non lo accettano.", "Non portarlo mai ai controlli. Si dichiara al banco del check-in e viaggia solo in stiva, secondo le regole della compagnia e del Paese."],
    pt: ["Leia antes as regras da companhia: algumas não aceitam.", "Nunca leve à inspeção. É declarado no balcão de check-in e viaja só na bagagem despachada, conforme as regras da companhia e do país."],
    ja: ["運ばない航空会社もあるので、先に規則を確認しましょう。", "保安検査場には絶対に持って行かないでください。航空会社のチェックインカウンターで申告し、航空会社と国の規則に従って預け入れでのみ運びます。"],
    ko: ["운송하지 않는 항공사도 있으니 먼저 규정을 확인하세요.", "보안 검색대에 절대 가져가지 마세요. 항공사 체크인 카운터에 신고하고, 항공사와 국가 규정에 따라 위탁 수하물로만 운송합니다."],
  },
  bulky: {
    en: ["Measure it against your airline's cabin limit.", "It goes through the X-ray, or is checked by hand if it's too big for the machine. After that, your airline's size limit decides."],
    es: ["Mídelo y compáralo con el límite de cabina de tu aerolínea.", "Pasa por el escáner, o se revisa a mano si es demasiado grande. Después decide el límite de tamaño de la aerolínea."],
    de: ["Nachmessen und mit dem Handgepäcklimit der Airline vergleichen.", "Es wird geröntgt oder, wenn es zu groß ist, von Hand geprüft. Danach zählt das Größenlimit der Airline."],
    fr: ["Mesurez-le et comparez avec la limite cabine de la compagnie.", "Il passe aux rayons X, ou est examiné à la main s’il est trop grand. Ensuite, c’est la limite de taille de la compagnie qui décide."],
    it: ["Misuralo e confrontalo con il limite di cabina della compagnia.", "Passa ai raggi X, o viene controllato a mano se è troppo grande. Poi decide il limite di misura della compagnia."],
    pt: ["Meça e compare com o limite de cabine da companhia.", "Passa pelo raio X ou é verificado à mão se for grande demais. Depois, vale o limite de tamanho da companhia."],
    ja: ["サイズを測り、航空会社の機内持ち込み制限と比べましょう。", "X線検査を受けます。大きすぎる場合は手作業で検査します。その後は、航空会社のサイズ制限で決まります。"],
    ko: ["크기를 재서 항공사의 기내 허용 크기와 비교하세요.", "X-ray 검색을 받으며, 너무 크면 손으로 검사합니다. 그다음은 항공사의 크기 제한에 따릅니다."],
  },
  documents: {
    en: ["Keep it with you, never in a checked bag.", "Paper, cards and cash can stay in your bag. Large sums of cash may have to be declared to customs when you cross a border."],
    es: ["Llévalo contigo, nunca en la maleta facturada.", "Los papeles, las tarjetas y el dinero pueden quedarse en la bolsa. Al cruzar una frontera, quizá debas declarar en aduana las sumas grandes de efectivo."],
    de: ["Immer bei sich tragen, nie aufgeben.", "Papiere, Karten und Bargeld können in der Tasche bleiben. Größere Bargeldbeträge müssen an der Grenze oft beim Zoll angemeldet werden."],
    fr: ["Gardez-le sur vous, jamais en soute.", "Papiers, cartes et espèces peuvent rester dans votre sac. À la frontière, les grosses sommes en espèces doivent souvent être déclarées à la douane."],
    it: ["Tienilo con te, mai in stiva.", "Documenti, carte e contanti possono restare nella borsa. Alla frontiera, le somme elevate in contanti spesso vanno dichiarate in dogana."],
    pt: ["Leve com você, nunca na mala despachada.", "Papéis, cartões e dinheiro podem ficar na bolsa. Ao cruzar fronteiras, grandes quantias em espécie podem ter de ser declaradas na alfândega."],
    ja: ["必ず身近に持ち、預け入れないでください。", "書類、カード、現金はかばんに入れたままで大丈夫です。国境を越えるときは、多額の現金を税関に申告する必要がある場合があります。"],
    ko: ["항상 직접 지니고, 절대 부치지 마세요.", "서류, 카드, 현금은 가방에 두어도 됩니다. 국경을 넘을 때 큰 금액의 현금은 세관에 신고해야 할 수 있습니다."],
  },
  nature: {
    en: ["Check the arrival country's rules before you pack it.", "Security usually lets it through. Customs and plant or wildlife inspectors decide when you land, so declare it."],
    es: ["Consulta las normas del país de llegada antes de empacarlo.", "El control de seguridad suele dejarlo pasar. Quien decide es la aduana y la inspección de plantas o fauna al llegar, así que decláralo."],
    de: ["Vor dem Packen die Regeln des Ziellandes prüfen.", "Die Sicherheitskontrolle lässt es meist durch. Bei der Einreise entscheiden Zoll und Pflanzen- oder Artenschutz, melden Sie es also an."],
    fr: ["Vérifiez les règles du pays d’arrivée avant de l’emporter.", "Le contrôle de sûreté le laisse en général passer. À l’arrivée, la douane et les services phytosanitaires ou de protection des espèces décident : déclarez-le."],
    it: ["Controlla le regole del Paese di arrivo prima di metterlo in valigia.", "I controlli di sicurezza di solito lo lasciano passare. All’arrivo decidono la dogana e i servizi fitosanitari o per la fauna, quindi dichiaralo."],
    pt: ["Confira as regras do país de chegada antes de levar.", "A inspeção de segurança costuma deixar passar. Na chegada, quem decide é a alfândega e a fiscalização de plantas ou fauna, então declare."],
    ja: ["荷造りの前に、到着国の規則を確認しましょう。", "保安検査は通常通過できます。到着時に税関や動植物の検疫が判断するので、必ず申告してください。"],
    ko: ["짐을 싸기 전에 도착 국가의 규정을 확인하세요.", "보안 검색은 보통 통과합니다. 도착할 때 세관과 동식물 검역에서 결정하므로 신고하세요."],
  },
  film: {
    en: ["Carry it in the cabin and ask for a hand check.", "X-rays can fog undeveloped film. Ask for a hand inspection before your bag goes on the belt; the airport may refuse."],
    es: ["Llévala en cabina y pide una revisión manual.", "Los rayos X pueden velar la película sin revelar. Pide que la revisen a mano antes de poner la bolsa en la cinta; el aeropuerto puede negarse."],
    de: ["In die Kabine nehmen und um Handkontrolle bitten.", "Röntgenstrahlen können unentwickelte Filme beschädigen. Bitten Sie um eine Handkontrolle, bevor die Tasche aufs Band kommt. Der Flughafen kann ablehnen."],
    fr: ["Gardez-la en cabine et demandez un contrôle manuel.", "Les rayons X peuvent voiler une pellicule non développée. Demandez un contrôle à la main avant de poser le sac sur le tapis ; l’aéroport peut refuser."],
    it: ["Portala in cabina e chiedi un controllo a mano.", "I raggi X possono rovinare la pellicola non sviluppata. Chiedi un controllo manuale prima di mettere la borsa sul nastro; l’aeroporto può rifiutare."],
    pt: ["Leve na cabine e peça verificação manual.", "O raio X pode velar filme não revelado. Peça a verificação manual antes de pôr a bolsa na esteira; o aeroporto pode recusar."],
    ja: ["機内持ち込みにし、手検査をお願いしましょう。", "未現像のフィルムはX線で感光することがあります。かばんを検査機に載せる前に、手検査を頼んでください。空港によっては断られます。"],
    ko: ["기내로 가져가고 수검사를 요청하세요.", "현상하지 않은 필름은 X-ray에 손상될 수 있습니다. 가방을 벨트에 올리기 전에 수검사를 요청하세요. 공항에 따라 거절될 수 있습니다."],
  },
};

/** Item type in data/itemAdvice.ts to text above. Types left out keep the general text. */
const MAP: Record<string, string> = {
  emptyContainer: "empty", frozen: "frozen", powder: "powder", solidToiletry: "solid", smallSharp: "smallSharp", worn: "worn",
  largeDevice: "largeDevice", smallDevice: "smallDevice", noBattery: "noBattery", hotTool: "noBattery", dryCells: "dryCells", spareBattery: "spareBattery", powerBank: "powerBank",
  solidFood: "solidFood", spreadFood: "liquid", liquidToiletry: "liquid", drink: "liquid", alcohol: "liquid",
  babyMilk: "babyMilk", liquidMedicine: "liquidMedicine", solidMedicine: "medicine", injectable: "medicine", medicalDevice: "medicalAid", mobility: "medicalAid",
  pet: "pet", childGear: "childGear", checkedSharp: "checkedOnly", checkedHeavy: "checkedHeavy", firearm: "gun", ammo: "gun",
  cabinSports: "bulky", household: "bulky", instrument: "bulky", documents: "documents", nature: "nature", film: "film",
};

const PET: Record<Exclude<Lang, "en">, string[]> = {
  es: ["Reserva pronto: las aerolíneas admiten pocas mascotas por vuelo.", "Acostumbra a tu mascota al transportín durante las semanas previas.", "Lleva la cartilla de vacunas y los papeles sanitarios en el equipaje de mano."],
  de: ["Früh buchen, denn pro Flug sind nur wenige Tiere erlaubt.", "Das Tier in den Wochen davor an die Transportbox gewöhnen.", "Impfausweis und Gesundheitspapiere ins Handgepäck legen."],
  fr: ["Réservez tôt : peu d’animaux sont acceptés par vol.", "Habituez l’animal à sa caisse dans les semaines qui précèdent.", "Gardez le carnet de vaccination et les papiers sanitaires en cabine."],
  it: ["Prenota presto: ogni volo accetta pochi animali.", "Abitua l’animale al trasportino nelle settimane prima.", "Tieni libretto delle vaccinazioni e documenti sanitari nel bagaglio a mano."],
  pt: ["Reserve cedo: cada voo aceita poucos animais.", "Acostume o animal à caixa nas semanas anteriores.", "Leve a carteira de vacinação e os documentos de saúde na bagagem de mão."],
  ja: ["1便あたりの頭数に限りがあるので、早めに予約します。", "出発の数週間前から、キャリーに慣れさせておきます。", "ワクチン証明書と健康書類は手荷物に入れます。"],
  ko: ["항공편마다 받을 수 있는 수가 적으니 일찍 예약하세요.", "출발 몇 주 전부터 이동장에 익숙해지게 하세요.", "예방접종 기록과 건강 서류는 기내 가방에 넣으세요."],
};
const MILK: Record<Exclude<Lang, "en">, string[]> = {
  es: ["Lleva la cantidad para el viaje y algo más por si hay retrasos.", "Pon la leche en recipientes con etiqueta y fáciles de sacar.", "Usa una bolsa térmica con acumuladores de frío y decláralos también."],
  de: ["Menge für die Reise plus Reserve für Verspätungen einpacken.", "Milch in beschriftete Behälter füllen, die Sie schnell herausnehmen können.", "Kühltasche mit Kühlakkus nutzen und diese ebenfalls anmelden."],
  fr: ["Prévoyez la quantité du voyage, plus une réserve en cas de retard.", "Mettez le lait dans des récipients étiquetés, faciles à sortir.", "Utilisez un sac isotherme avec des pains de glace, et signalez-les aussi."],
  it: ["Porta la quantità per il viaggio e un po’ di scorta per i ritardi.", "Metti il latte in contenitori etichettati e facili da tirare fuori.", "Usa una borsa termica con siberini e dichiara anche quelli."],
  pt: ["Leve o suficiente para a viagem e uma reserva para atrasos.", "Coloque o leite em recipientes com rótulo, fáceis de tirar.", "Use uma bolsa térmica com gelo reutilizável e declare também."],
  ja: ["移動中に必要な量に、遅延に備えた分を足して用意します。", "ミルクはラベルを付けた容器に入れ、すぐ出せるようにします。", "保冷剤を入れた保冷バッグを使い、保冷剤も申告します。"],
  ko: ["이동 중 필요한 양에 지연 대비분을 더해 준비하세요.", "우유는 라벨을 붙인 용기에 담아 바로 꺼낼 수 있게 하세요.", "아이스팩을 넣은 보냉 가방을 쓰고, 아이스팩도 함께 신고하세요."],
};
const STEPS: Record<string, Record<Exclude<Lang, "en">, string[]>> = { pet: PET, babyMilk: MILK };

/** Single items whose English type is too narrow to map as a whole. */
const BY_ITEM: Record<string, string> = {
  shoes: "worn", sneakers: "worn", boots: "worn", "high-heels": "worn",
  "nail-polish": "liquid", "nail-polish-remover": "liquid", "hair-spray": "liquid", "shaving-cream": "liquid",
  drone: "largeDevice", cheese: "solidFood", tripod: "bulky", "heating-pad": "noBattery", inhaler: "medicine",
  // No fitting text: these keep the general one.
  "hearing-aids": "", "power-tools": "",
};

const localKind = (slug?: string): string | undefined => BY_ITEM[slug ?? ""] ?? MAP[getAdviceKind(slug) ?? ""];

export function getLocalTip(slug: string | undefined, lang: Lang): string | null {
  if (lang !== "en" && !NEW_TRANSLATIONS_LIVE) return null;
  const k = localKind(slug);
  return k ? TEXT[k][lang][0] : null;
}

/** TSA names handheld game consoles among the devices that are screened separately, so no CT-lane exception here. */
const CONSOLE_SCREENING: Partial<Record<Lang, string>> = {
  es: "En los controles habituales de EE. UU., los aparatos más grandes que un móvil van en una bandeja aparte. La TSA cita las consolas portátiles como ejemplo.",
  de: "An üblichen Kontrollen in den USA kommen Geräte, die größer als ein Handy sind, in eine eigene Wanne. Die TSA nennt tragbare Spielkonsolen als Beispiel.",
  fr: "Aux contrôles classiques aux États-Unis, les appareils plus grands qu’un téléphone vont dans un bac à part. La TSA cite les consoles portables en exemple.",
  it: "Ai controlli tradizionali negli Stati Uniti, i dispositivi più grandi di un telefono vanno in una vaschetta a parte. La TSA cita come esempio le console portatili.",
  pt: "Nas inspeções comuns dos EUA, aparelhos maiores que um celular vão em bandeja separada. A TSA cita os consoles portáteis como exemplo.",
  ja: "米国の通常の検査場では、スマートフォンより大きい電子機器を別のトレイに出します。TSAは携帯型ゲーム機を例に挙げています。",
  ko: "미국의 일반 검색대에서는 휴대폰보다 큰 전자기기를 따로 바구니에 담습니다. TSA는 휴대용 게임기를 예로 들고 있습니다.",
};

export function getLocalScreening(slug: string | undefined, lang: Lang): string | null {
  if (lang !== "en" && !NEW_TRANSLATIONS_LIVE) return null;
  if (slug === "gaming-console" && CONSOLE_SCREENING[lang]) return CONSOLE_SCREENING[lang];
  const k = localKind(slug);
  return k ? TEXT[k][lang][1] : null;
}

export function getLocalSteps(slug: string | undefined, lang: Lang): string[] | null {
  if (!NEW_TRANSLATIONS_LIVE) return null;
  const k = localKind(slug);
  return k && lang !== "en" && STEPS[k] ? STEPS[k][lang] : null;
}
