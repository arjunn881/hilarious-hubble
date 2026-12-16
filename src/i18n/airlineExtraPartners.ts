/**
 * Strings for the extra partner cards on airline pages (/flights/<airline>-baggage-and-tickets/):
 * Compensair (flight delay claims), GetTransfer (airport rides) and Priority Pass (lounges).
 * AirHelp strings live in src/i18n/flights.ts (partners.airhelp*).
 */
export interface ExtraPartnerCopy {
  badge: string;
  title: string;
  desc: string;
  cta: string;
}

export interface AirlineExtraPartnersDict {
  heading: string;
  compensair: ExtraPartnerCopy;
  getTransfer: ExtraPartnerCopy;
  priorityPass: ExtraPartnerCopy;
}

export const AIRLINE_EXTRA_PARTNERS: Record<string, AirlineExtraPartnersDict> = {
  en: {
    heading: "Delays, airport rides and lounges",
    compensair: { badge: "No win, no fee", title: "Compensair Flight Claims", desc: "Flight delayed, cancelled or overbooked? Compensair files your EU 261 / UK 261 claim and only charges if you get paid.", cta: "Start a Free Claim" },
    getTransfer: { badge: "Fixed price", title: "GetTransfer Airport Rides", desc: "Compare offers from local drivers and book a fixed-price ride from the airport before you land.", cta: "Compare Transfer Prices" },
    priorityPass: { badge: "Airport lounges", title: "Priority Pass Lounges", desc: "Wait for your flight in airport lounges worldwide with one membership: seats, Wi-Fi, food and drinks.", cta: "See Lounge Access" },
  },
  de: {
    heading: "Verspätungen, Transfers und Lounges",
    compensair: { badge: "Nur bei Erfolg", title: "Compensair Fluggastrechte", desc: "Flug verspätet, annulliert oder überbucht? Compensair reicht Ihren Anspruch nach EU 261 / UK 261 ein und berechnet nur bei Erfolg.", cta: "Kostenlos prüfen" },
    getTransfer: { badge: "Festpreis", title: "GetTransfer Flughafentransfer", desc: "Vergleichen Sie Angebote lokaler Fahrer und buchen Sie Ihre Fahrt vom Flughafen zum Festpreis schon vor der Landung.", cta: "Transferpreise vergleichen" },
    priorityPass: { badge: "Flughafen-Lounges", title: "Priority Pass Lounges", desc: "Warten Sie mit einer Mitgliedschaft in Flughafen-Lounges weltweit: Sitzplatz, WLAN, Essen und Getränke.", cta: "Lounge-Zugang ansehen" },
  },
  es: {
    heading: "Retrasos, traslados y salas VIP",
    compensair: { badge: "Sin éxito, sin coste", title: "Reclamaciones con Compensair", desc: "¿Vuelo retrasado, cancelado o con overbooking? Compensair presenta tu reclamación EU 261 / UK 261 y solo cobra si recibes la compensación.", cta: "Reclamar gratis" },
    getTransfer: { badge: "Precio fijo", title: "Traslados GetTransfer", desc: "Compara ofertas de conductores locales y reserva tu traslado desde el aeropuerto a precio fijo antes de aterrizar.", cta: "Comparar precios" },
    priorityPass: { badge: "Salas VIP", title: "Salas VIP Priority Pass", desc: "Espera tu vuelo en salas VIP de aeropuertos de todo el mundo con una sola membresía: asientos, Wi-Fi, comida y bebida.", cta: "Ver acceso a salas" },
  },
  fr: {
    heading: "Retards, transferts et salons",
    compensair: { badge: "Sans succès, sans frais", title: "Indemnisation Compensair", desc: "Vol retardé, annulé ou surbooké ? Compensair dépose votre réclamation EU 261 / UK 261 et ne facture qu'en cas de succès.", cta: "Réclamer gratuitement" },
    getTransfer: { badge: "Prix fixe", title: "Transferts GetTransfer", desc: "Comparez les offres de chauffeurs locaux et réservez votre trajet depuis l'aéroport à prix fixe avant d'atterrir.", cta: "Comparer les prix" },
    priorityPass: { badge: "Salons d'aéroport", title: "Salons Priority Pass", desc: "Attendez votre vol dans des salons d'aéroport du monde entier avec une seule adhésion : sièges, Wi-Fi, repas et boissons.", cta: "Voir l'accès aux salons" },
  },
  it: {
    heading: "Ritardi, transfer e lounge",
    compensair: { badge: "Nessun successo, nessun costo", title: "Rimborsi con Compensair", desc: "Volo in ritardo, cancellato o in overbooking? Compensair presenta la tua richiesta EU 261 / UK 261 e si fa pagare solo se ottieni il rimborso.", cta: "Richiedi gratis" },
    getTransfer: { badge: "Prezzo fisso", title: "Transfer GetTransfer", desc: "Confronta le offerte degli autisti locali e prenota il transfer dall'aeroporto a prezzo fisso prima di atterrare.", cta: "Confronta i prezzi" },
    priorityPass: { badge: "Lounge aeroportuali", title: "Lounge Priority Pass", desc: "Aspetta il volo nelle lounge aeroportuali di tutto il mondo con un'unica iscrizione: posti a sedere, Wi-Fi, cibo e bevande.", cta: "Vedi accesso lounge" },
  },
  ja: {
    heading: "遅延補償・空港送迎・ラウンジ",
    compensair: { badge: "成功報酬", title: "Compensair 遅延補償請求", desc: "フライトの遅延・欠航・オーバーブッキングに。Compensair が EU 261 / UK 261 の補償請求を代行し、補償を受け取れた場合のみ手数料がかかります。", cta: "無料で請求を始める" },
    getTransfer: { badge: "定額", title: "GetTransfer 空港送迎", desc: "現地ドライバーの見積もりを比較し、着陸前に空港からの送迎を定額で予約できます。", cta: "送迎料金を比較" },
    priorityPass: { badge: "空港ラウンジ", title: "Priority Pass ラウンジ", desc: "1つのメンバーシップで世界中の空港ラウンジを利用できます。座席・Wi-Fi・軽食・ドリンク付き。", cta: "ラウンジ利用を見る" },
  },
  ko: {
    heading: "지연 보상 · 공항 픽업 · 라운지",
    compensair: { badge: "성공 시에만 수수료", title: "Compensair 지연 보상 청구", desc: "항공편 지연, 결항, 오버부킹이 있었나요? Compensair가 EU 261 / UK 261 보상을 대신 청구하고 보상을 받을 때만 수수료를 받습니다.", cta: "무료로 청구 시작" },
    getTransfer: { badge: "고정 요금", title: "GetTransfer 공항 픽업", desc: "현지 기사들의 견적을 비교하고 착륙 전에 공항 픽업을 고정 요금으로 예약하세요.", cta: "픽업 요금 비교" },
    priorityPass: { badge: "공항 라운지", title: "Priority Pass 라운지", desc: "하나의 멤버십으로 전 세계 공항 라운지에서 좌석, Wi-Fi, 음식과 음료를 이용하세요.", cta: "라운지 이용 보기" },
  },
  pt: {
    heading: "Atrasos, transfers e salas VIP",
    compensair: { badge: "Sem sucesso, sem custo", title: "Indenização com Compensair", desc: "Voo atrasado, cancelado ou com overbooking? A Compensair faz sua reclamação EU 261 / UK 261 e só cobra se você receber.", cta: "Reclamar grátis" },
    getTransfer: { badge: "Preço fixo", title: "Transfers GetTransfer", desc: "Compare ofertas de motoristas locais e reserve seu transfer do aeroporto com preço fixo antes de pousar.", cta: "Comparar preços" },
    priorityPass: { badge: "Salas VIP", title: "Salas VIP Priority Pass", desc: "Espere seu voo em salas VIP de aeroportos no mundo todo com uma única assinatura: assentos, Wi-Fi, comida e bebida.", cta: "Ver acesso às salas" },
  },
};
