/** Advice for items that are banned from both carry-on and checked bags. */
import type { Lang } from "./config";

interface BannableItem {
  carryOn?: { status?: string };
  checkedBag?: { status?: string };
}

export function isBannedInBothBags(item: BannableItem): boolean {
  return item.carryOn?.status === "NOT_ALLOWED" && item.checkedBag?.status === "NOT_ALLOWED";
}

const STEPS: Record<string, (n: string) => string[]> = {
  en: (n) => [
    `Leave this at home: ${n} can't fly in carry-on or checked bags.`,
    "Check every pocket of your suitcase, backpack and jacket before you leave, above all if you last used the bag for camping or a party.",
    "If you find it at the airport, tell a security officer or airline agent before your bag is screened. Don't move it to your checked bag.",
  ],
  es: (n) => [
    `Déjalo en casa: «${n}» no puede viajar ni en el equipaje de mano ni en el facturado.`,
    "Revisa todos los bolsillos de la maleta, la mochila y la chaqueta antes de salir, sobre todo si usaste el bolso para acampar o en una fiesta.",
    "Si lo encuentras en el aeropuerto, avisa a un agente de seguridad o de la aerolínea antes del control. No lo pases a la maleta facturada.",
  ],
  de: (n) => [
    `Zu Hause lassen: „${n}“ darf weder ins Handgepäck noch ins aufgegebene Gepäck.`,
    "Kontrollieren Sie vor der Abreise alle Taschen von Koffer, Rucksack und Jacke, besonders wenn Sie das Gepäck zuletzt beim Camping oder auf einer Feier dabeihatten.",
    "Wenn Sie es erst am Flughafen bemerken, sagen Sie dem Sicherheitspersonal oder der Airline vor der Kontrolle Bescheid. Packen Sie es nicht in den Koffer um.",
  ],
  fr: (n) => [
    `À laisser chez vous : « ${n} » est interdit en cabine comme en soute.`,
    "Avant de partir, vérifiez toutes les poches de la valise, du sac à dos et de la veste, surtout si le sac a servi au camping ou à une fête.",
    "Si vous le trouvez à l’aéroport, prévenez un agent de sûreté ou de la compagnie avant le contrôle. Ne le déplacez pas dans la valise enregistrée.",
  ],
  it: (n) => [
    `Da lasciare a casa: «${n}» non può viaggiare né nel bagaglio a mano né in stiva.`,
    "Prima di partire controlla tutte le tasche di valigia, zaino e giacca, soprattutto se hai usato la borsa in campeggio o a una festa.",
    "Se lo trovi in aeroporto, avvisa un addetto alla sicurezza o della compagnia prima dei controlli. Non spostarlo nel bagaglio da stiva.",
  ],
  pt: (n) => [
    `Deixe em casa: “${n}” não pode ir na bagagem de mão nem na despachada.`,
    "Antes de sair, confira todos os bolsos da mala, da mochila e do casaco, principalmente se a bolsa foi usada em acampamento ou festa.",
    "Se encontrar no aeroporto, avise um agente de segurança ou da companhia antes da inspeção. Não passe para a mala despachada.",
  ],
  ja: (n) => [
    `${n}は機内持ち込みも預け入れもできません。自宅に置いていってください。`,
    "出発前に、スーツケース、リュック、上着のポケットをすべて確認してください。キャンプやパーティーで使ったかばんは特に注意が必要です。",
    "空港で見つけた場合は、検査を受ける前に保安検査員か航空会社の係員に伝えてください。預け入れ荷物に移さないでください。",
  ],
  ko: (n) => [
    `${n}: 기내 반입과 위탁이 모두 금지되므로 집에 두고 가세요.`,
    "출발 전에 여행 가방, 배낭, 겉옷의 주머니를 모두 확인하세요. 캠핑이나 파티에 썼던 가방이라면 특히 꼼꼼히 살펴보세요.",
    "공항에서 발견했다면 검색을 받기 전에 보안 요원이나 항공사 직원에게 알리세요. 위탁 가방으로 옮기지 마세요.",
  ],
};

export function getBannedSteps(name: string, lang: Lang | string): string[] {
  return (STEPS[lang] ?? STEPS.en)(name);
}

export function getBannedTip(name: string, lang: Lang | string): string {
  return getBannedSteps(name, lang)[0];
}
