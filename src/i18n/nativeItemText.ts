/**
 * Item-page sentences for the 7 non-English languages, written in each language on its own
 * (27 Dec 2026). They replaced one shared set of template sentences that read like a translation.
 *
 * Rules for editing:
 *  - Item names can be singular, plural, masculine or feminine, so never build a sentence that has
 *    to agree with the name. Put the name in front of a colon, or leave it out.
 *  - Register: de "Sie", es "tú", fr "vous", it "tu", pt "você", ja です・ます, ko 존댓말.
 *  - `fire` is true only for batteries, lighters and similar items. Other items that are not allowed in
 *    the hold (a live fish, for example) must not get the fire explanation.
 */
import type { Lang } from "./config";

export type NonEn = Exclude<Lang, "en">;
export type S = "A" | "R" | "N";
export type Kind = "liquid" | "care" | "battery" | "other";
export interface Ctx { n: string; c: S; h: S; kind: Kind; fire: boolean }

interface Pack {
  /** Verdict for both bags, after "name:". Key is carry-on + hold. */
  both: Record<`${S}${S}`, string>;
  quick: (x: Ctx, both: string) => string;
  /** One extra sentence for the quick answer. */
  tail: (x: Ctx) => string;
  faq: (x: Ctx, both: string) => string[];
  screen: (x: Ctx) => string;
  law: (x: Ctx) => string;
  airline: (x: Ctx) => string;
  measure: string;
  holdSteps: (x: Ctx) => string[];
  carry: (x: Ctx) => string;
  hold: (x: Ctx) => string;
}

export const NATIVE: Record<NonEn, Pack> = {
  de: {
    both: {
      AA: "ja, im Handgepäck und im Aufgabegepäck", AR: "ja im Handgepäck, im Aufgabegepäck nur unter Bedingungen", AN: "ja, aber nur im Handgepäck und nie im Koffer",
      RA: "im Handgepäck mit Einschränkungen, im Aufgabegepäck ja", RR: "im Handgepäck und im Aufgabegepäck nur unter Bedingungen", RN: "im Handgepäck mit Einschränkungen, im Koffer gar nicht",
      NA: "nicht im Handgepäck, im Aufgabegepäck schon", NR: "nicht im Handgepäck, im Aufgabegepäck nur unter Bedingungen", NN: "verboten, im Handgepäck genauso wie im Koffer",
    },
    quick: (x, b) => `${x.n} im Flugzeug: ${b}. ${NATIVE.de.tail(x)}`,
    tail: ({ c, h, kind, fire }) =>
      c === "N" && h === "N" ? "Lassen Sie es zu Hause."
      : c === "N" ? "An der Sicherheitskontrolle wird es Ihnen sonst abgenommen."
      : h === "N" && fire ? "Ein Brand im Frachtraum bliebe zu lange unbemerkt, in der Kabine kann die Crew eingreifen."
      : c === "R" && kind === "liquid" ? "In der Kabine sind höchstens 100 ml pro Behälter erlaubt, alles zusammen in einem durchsichtigen 1-Liter-Beutel."
      : c === "R" && kind === "care" ? "Was Sie oder Ihr Kind unterwegs brauchen, darf mehr als 100 ml haben, wenn Sie es an der Kontrolle anmelden."
      : c === "R" || h === "R" ? "Welche Bedingungen gelten, lesen Sie weiter unten."
      : "Achten Sie nur auf Maße und Gewicht, die Ihre Airline erlaubt.",
    faq: (x, b) => [
      `${x.n}: ${b}. So stuft es die amerikanische TSA ein. Beim Flug ab Europa gelten die EU-Regeln, die in den meisten Punkten gleich sind.`,
      x.c === "A" ? "Ja. An der Kontrolle bleibt es in der Tasche, solange das Personal nichts anderes sagt."
        : x.c === "R" ? `Ja, mit Einschränkungen. ${NATIVE.de.tail({ ...x, h: "A" })}`
        : "Nein. Wer es trotzdem dabeihat, muss es an der Sicherheitskontrolle abgeben.",
      x.h === "A" ? "Ja. Polstern Sie Zerbrechliches gut und packen Sie Wertvolles lieber ins Handgepäck."
        : x.h === "R" ? "Nur wenn die Bedingungen auf dieser Seite erfüllt sind. Fragen Sie im Zweifel vor der Reise bei der Airline nach."
        : x.fire && x.c !== "N" ? "Nein. Wegen der Brandgefahr darf es nicht in den Frachtraum. Nehmen Sie es auch heraus, wenn Ihr Handgepäck am Gate eingesammelt wird."
        : "Nein, im aufgegebenen Gepäck ist es nicht erlaubt.",
      "Ihr Gepäck läuft durch das Röntgengerät. Ist auf dem Bild etwas unklar, schaut das Personal in die Tasche oder macht einen Abstrich. Das letzte Wort hat immer die Kontrollstelle.",
      "Das kann sein. In der EU, in Großbritannien und in den USA gelten eigene Sicherheitsregeln, dazu kommen die Maße der Airline und der Zoll im Zielland. Prüfen Sie bei Umsteigeverbindungen auch den Umsteigeflughafen.",
    ],
    screen: ({ n, c, kind }) =>
      c === "N" ? `${n}: An der Kontrolle fürs Handgepäck ist Schluss. Geben Sie es vorher am Schalter mit dem Koffer auf, sofern das erlaubt ist.`
      : kind === "liquid" ? `${n}: Behälter bis 100 ml in den 1-Liter-Beutel legen und den Beutel griffbereit halten. An Flughäfen mit neuen CT-Scannern bleibt er oft in der Tasche. Folgen Sie den Hinweisen an der Spur.`
      : kind === "care" ? `${n}: Sagen Sie vor der Kontrolle, was Sie dabeihaben. Größere Mengen, Kühlakkus und Geräte werden getrennt geprüft, planen Sie dafür ein paar Minuten ein.`
      : kind === "battery" ? `${n}: Geräte, die größer als ein Smartphone sind, kommen an vielen Kontrollen einzeln in die Wanne. Lose Akkus und Powerbanks bleiben im Handgepäck.`
      : `${n}: läuft mit dem übrigen Gepäck durch das Röntgengerät. Je aufgeräumter die Tasche, desto seltener wird nachgeschaut.`,
    law: ({ n, kind }) => kind === "battery"
      ? `${n}: Für Lithium-Akkus gelten weltweit die Gefahrgutregeln von ICAO und IATA. Akkus bis 100 Wh dürfen ohne Anmeldung mit, lose Ersatzakkus nur in die Kabine.`
      : `${n}: Was in Europa durch die Kontrolle darf, regelt die Durchführungsverordnung (EU) 2015/1998. Für Flüge ab den USA zählt die Liste der TSA.`,
    airline: ({ n }) => `${n}: Die Sicherheitsregeln sind überall ähnlich, die Gepäckmaße nicht. Lufthansa, Eurowings, Ryanair und Emirates erlauben unterschiedlich große und schwere Taschen. Sehen Sie in Ihrer Buchung nach, was Ihr Tarif enthält.`,
    measure: "Messen und wiegen Sie Ihr gepacktes Handgepäck zu Hause und vergleichen Sie es mit den Maßen Ihrer Airline.",
    holdSteps: ({ n }) => [
      `${n} in den Koffer packen, bevor Sie zum Flughafen fahren. Nach der Gepäckaufgabe ist es zu spät.`,
      "Spitzen und Schneiden abdecken, damit sich beim Öffnen des Koffers niemand verletzt.",
      "In die Mitte des Koffers legen, mit weicher Kleidung ringsum.",
      "Koffer wiegen. In der Economy sind oft 23 kg erlaubt, Ihr Ticket nennt den genauen Wert.",
    ],
    carry: ({ n, c, h, kind, fire }) => c === "A" ? `${n}: im Handgepäck erlaubt. ${h === "N" && fire ? "Es muss sogar in die Kabine, der Koffer ist tabu." : "Ihre Airline gibt nur Maße und Gewicht der Tasche vor."}`
      : c === "N" ? `${n}: im Handgepäck verboten.` : `${n}: im Handgepäck mit Einschränkungen erlaubt. ${NATIVE.de.tail({ n, c, h: "A", kind, fire })}`,
    hold: ({ n, c, h, fire }) => h === "A" ? `${n}: im Aufgabegepäck erlaubt. Gut polstern, denn Koffer werden geworfen und gestapelt.`
      : h === "R" ? `${n}: im Aufgabegepäck nur unter Bedingungen erlaubt.`
      : c === "N" ? `${n}: auch im Aufgabegepäck verboten.` : `${n}: im Aufgabegepäck verboten.${fire ? " Grund ist die Brandgefahr im Frachtraum." : ""}`,
  },
  es: {
    both: {
      AA: "sí, en el equipaje de mano y en el facturado", AR: "sí en cabina; facturado, solo con condiciones", AN: "sí, pero solo en el equipaje de mano, nunca facturado",
      RA: "en cabina con límites y sin problema en la maleta facturada", RR: "con condiciones, tanto en cabina como en bodega", RN: "en cabina con límites; facturado, no",
      NA: "no en el equipaje de mano, sí en la maleta facturada", NR: "no en el equipaje de mano; facturado, solo con condiciones", NN: "prohibido, ni en cabina ni en bodega",
    },
    quick: (x, b) => `${x.n} en el avión: ${b}. ${NATIVE.es.tail(x)}`,
    tail: ({ c, h, kind, fire }) =>
      c === "N" && h === "N" ? "Mejor déjalo en casa."
      : c === "N" ? "Si lo llevas en el bolso, tendrás que dejarlo en el control."
      : h === "N" && fire ? "En la bodega nadie vería a tiempo un incendio; en cabina, la tripulación puede apagarlo."
      : c === "R" && kind === "liquid" ? "En cabina, cada envase puede tener 100 ml como máximo y todos van juntos en una bolsa transparente de un litro."
      : c === "R" && kind === "care" ? "Lo que tú o tu bebé necesitéis durante el viaje puede pasar de 100 ml si lo declaras en el control."
      : c === "R" || h === "R" ? "Más abajo te contamos qué condiciones se piden."
      : "Solo tienes que respetar las medidas y el peso de tu aerolínea.",
    faq: (x, b) => [
      `${x.n}: ${b}. Es lo que indica la TSA de Estados Unidos. Si sales de un aeropuerto europeo se aplican las normas de la UE, muy parecidas en casi todo.`,
      x.c === "A" ? "Sí. Puede quedarse dentro de la bolsa en el control, salvo que el agente te pida sacarlo."
        : x.c === "R" ? `Sí, con límites. ${NATIVE.es.tail({ ...x, h: "A" })}`
        : "No. Si lo llevas encima, tendrás que dejarlo en el control de seguridad.",
      x.h === "A" ? "Sí. Protege bien lo frágil y deja lo de valor para el equipaje de mano."
        : x.h === "R" ? "Solo si cumple las condiciones de esta página. Si tienes dudas, pregunta a la aerolínea antes de viajar."
        : x.fire && x.c !== "N" ? "No, por el riesgo de incendio en la bodega. Sácalo también si te recogen la maleta de mano en la puerta de embarque."
        : "No, no se admite en el equipaje facturado.",
      "Tu equipaje pasa por el escáner. Si algo no se ve claro, el agente abrirá la bolsa o pasará una tira para detectar explosivos. La última palabra la tiene siempre el control.",
      "Pueden variar. La UE, el Reino Unido y Estados Unidos tienen normas propias, y a eso se suman las medidas de cada aerolínea (Iberia y Vueling, por ejemplo, no piden lo mismo) y la aduana del destino. Si haces escala, mira también las del aeropuerto intermedio.",
    ],
    screen: ({ n, c, kind }) =>
      c === "N" ? `${n}: no pasa el control de cabina. Si se puede facturar, hazlo en el mostrador antes de ir a seguridad.`
      : kind === "liquid" ? `${n}: envases de hasta 100 ml, dentro de la bolsa de un litro y a mano. En los aeropuertos con escáneres CT nuevos muchas veces no hace falta sacarla; sigue las indicaciones de la fila.`
      : kind === "care" ? `${n}: avisa antes de empezar el control. Las cantidades grandes, el frío y los aparatos se revisan aparte, así que ve con unos minutos de margen.`
      : kind === "battery" ? `${n}: en muchos controles, los aparatos más grandes que un móvil van solos en una bandeja. Las baterías sueltas y externas se quedan en el equipaje de mano.`
      : `${n}: pasa por el escáner con el resto del equipaje. Cuanto más ordenada vaya la bolsa, menos probable es que la abran.`,
    law: ({ n, kind }) => kind === "battery"
      ? `${n}: las baterías de litio siguen en todo el mundo las normas de mercancías peligrosas de la OACI y la IATA. Hasta 100 Wh viajan sin pedir permiso, y las de repuesto solo en cabina.`
      : `${n}: en Europa, lo que puede pasar el control lo fija el Reglamento de Ejecución (UE) 2015/1998. En los vuelos que salen de Estados Unidos manda la lista de la TSA.`,
    airline: ({ n }) => `${n}: las normas de seguridad se parecen en todas partes, pero las medidas del equipaje no. Iberia, Vueling, Ryanair y Air Europa admiten bolsas de tamaño y peso distintos. Mira en tu reserva qué incluye tu tarifa.`,
    measure: "Mide y pesa en casa el equipaje de mano ya hecho y compáralo con lo que admite tu aerolínea.",
    holdSteps: ({ n }) => [
      `${n}: a la maleta grande antes de salir de casa. Una vez facturada, ya no hay arreglo.`,
      "Tapa puntas y filos para que nadie se corte al abrir la maleta.",
      "Ponlo en el centro, rodeado de ropa blanda.",
      "Pesa la maleta. En turista suelen ser 23 kg, pero la cifra exacta está en tu billete.",
    ],
    carry: ({ n, c, h, kind, fire }) => c === "A" ? `${n}: se permite en el equipaje de mano. ${h === "N" && fire ? "Es más, tiene que ir ahí: no se puede facturar." : "La aerolínea solo mira las medidas y el peso de la bolsa."}`
      : c === "N" ? `${n}: no se permite en el equipaje de mano.` : `${n}: se permite en cabina con límites. ${NATIVE.es.tail({ n, c, h: "A", kind, fire })}`,
    hold: ({ n, c, h, fire }) => h === "A" ? `${n}: se puede facturar. Protégelo bien, porque las maletas reciben golpes.`
      : h === "R" ? `${n}: solo se puede facturar con ciertas condiciones.`
      : c === "N" ? `${n}: tampoco se puede facturar.` : `${n}: no se puede facturar.${fire ? " El motivo es el riesgo de incendio en la bodega." : ""}`,
  },
  fr: {
    both: {
      AA: "oui, en cabine comme en soute", AR: "oui en cabine, en soute sous conditions", AN: "oui, mais uniquement en cabine, jamais en soute",
      RA: "en cabine avec des limites, en soute sans problème", RR: "sous conditions, en cabine comme en soute", RN: "en cabine avec des limites, en soute non",
      NA: "non en cabine, oui en soute", NR: "non en cabine, en soute sous conditions", NN: "interdit, en cabine comme en soute",
    },
    quick: (x, b) => `${x.n} en avion : ${b}. ${NATIVE.fr.tail(x)}`,
    tail: ({ c, h, kind, fire }) =>
      c === "N" && h === "N" ? "Mieux vaut le laisser chez vous."
      : c === "N" ? "Au contrôle de sûreté, il faudrait l’abandonner."
      : h === "N" && fire ? "Un départ de feu en soute passerait inaperçu, alors qu’en cabine l’équipage peut intervenir."
      : c === "R" && kind === "liquid" ? "En cabine, chaque flacon contient 100 ml au plus, et tous tiennent dans un sachet transparent d’un litre."
      : c === "R" && kind === "care" ? "Ce dont vous ou votre bébé avez besoin pendant le trajet peut dépasser 100 ml, à condition de le signaler au contrôle."
      : c === "R" || h === "R" ? "Les conditions sont détaillées plus bas."
      : "Il suffit de respecter les dimensions et le poids fixés par votre compagnie.",
    faq: (x, b) => [
      `${x.n} : ${b}. C’est la position de la TSA américaine. Au départ de l’Europe, ce sont les règles de l’UE qui s’appliquent, et elles sont proches sur la plupart des points.`,
      x.c === "A" ? "Oui. Au contrôle, tout peut rester dans le sac, sauf si l’agent vous demande de l’ouvrir."
        : x.c === "R" ? `Oui, dans certaines limites. ${NATIVE.fr.tail({ ...x, h: "A" })}`
        : "Non. Si vous l’avez sur vous, il faudra le laisser au contrôle.",
      x.h === "A" ? "Oui. Calez bien ce qui est fragile et gardez vos objets de valeur en cabine."
        : x.h === "R" ? "Seulement si les conditions indiquées sur cette page sont remplies. En cas de doute, appelez la compagnie avant le départ."
        : x.fire && x.c !== "N" ? "Non, à cause du risque d’incendie en soute. Pensez aussi à le sortir si votre bagage cabine est mis en soute à la porte d’embarquement."
        : "Non, ce n’est pas accepté en soute.",
      "Le bagage passe aux rayons X. Si l’image n’est pas claire, l’agent ouvre le sac ou fait un prélèvement pour rechercher des traces d’explosif. C’est toujours lui qui tranche.",
      "Oui, c’est possible. L’UE, le Royaume-Uni et les États-Unis ont chacun leurs règles, auxquelles s’ajoutent les dimensions de la compagnie (Air France et Transavia n’ont pas les mêmes) et la douane à l’arrivée. En correspondance, regardez aussi celles de l’aéroport de transit.",
    ],
    screen: ({ n, c, kind }) =>
      c === "N" ? `${n} : cela ne passe pas le contrôle cabine. Si la soute est permise, enregistrez votre valise avant de vous présenter à la sûreté.`
      : kind === "liquid" ? `${n} : flacons de 100 ml maximum, dans le sachet d’un litre, à portée de main. Dans les aéroports équipés des nouveaux scanners CT, il reste souvent dans le sac ; suivez les consignes affichées.`
      : kind === "care" ? `${n} : prévenez l’agent avant le contrôle. Les grandes quantités, les pains de glace et les appareils sont vérifiés à part, prévoyez quelques minutes de plus.`
      : kind === "battery" ? `${n} : à de nombreux contrôles, tout appareil plus grand qu’un téléphone passe seul dans un bac. Les batteries de rechange et les batteries externes restent en cabine.`
      : `${n} : passe aux rayons X avec le reste du bagage. Un sac bien rangé est rarement ouvert.`,
    law: ({ n, kind }) => kind === "battery"
      ? `${n} : les batteries au lithium suivent partout les règles de l’OACI et de l’IATA sur les marchandises dangereuses. Jusqu’à 100 Wh, aucune demande à faire ; les batteries de rechange voyagent uniquement en cabine.`
      : `${n} : en Europe, le règlement d’exécution (UE) 2015/1998 fixe ce qui passe le contrôle. Au départ des États-Unis, c’est la liste de la TSA qui fait foi.`,
    airline: ({ n }) => `${n} : les règles de sûreté se ressemblent partout, pas les dimensions des bagages. Air France, Transavia, easyJet et Ryanair n’acceptent ni la même taille ni le même poids. Votre réservation indique ce que comprend votre tarif.`,
    measure: "Mesurez et pesez votre bagage cabine une fois prêt, puis comparez avec les limites de votre compagnie.",
    holdSteps: ({ n }) => [
      `${n} : à mettre dans la valise avant de partir. Une fois la valise enregistrée, il est trop tard.`,
      "Couvrez les pointes et les lames pour que personne ne se blesse en ouvrant la valise.",
      "Placez-le au milieu, entouré de vêtements souples.",
      "Pesez la valise. C’est souvent 23 kg en classe économique ; votre billet donne le chiffre exact.",
    ],
    carry: ({ n, c, h, kind, fire }) => c === "A" ? `${n} : admis en cabine. ${h === "N" && fire ? "C’est même obligatoire, puisque la soute est interdite." : "La compagnie ne regarde que la taille et le poids du sac."}`
      : c === "N" ? `${n} : interdit en cabine.` : `${n} : admis en cabine avec des limites. ${NATIVE.fr.tail({ n, c, h: "A", kind, fire })}`,
    hold: ({ n, c, h, fire }) => h === "A" ? `${n} : admis en soute. Calez bien le tout, les valises sont malmenées.`
      : h === "R" ? `${n} : admis en soute sous conditions.`
      : c === "N" ? `${n} : interdit en soute également.` : `${n} : interdit en soute.${fire ? " En cause, le risque d’incendie." : ""}`,
  },
  it: {
    both: {
      AA: "sì, nel bagaglio a mano e in stiva", AR: "sì in cabina, in stiva solo a certe condizioni", AN: "sì, ma solo nel bagaglio a mano, mai in stiva",
      RA: "in cabina con dei limiti, in stiva senza problemi", RR: "solo a certe condizioni, in cabina e in stiva", RN: "in cabina con dei limiti, in stiva no",
      NA: "no nel bagaglio a mano, sì in stiva", NR: "no nel bagaglio a mano, in stiva solo a certe condizioni", NN: "vietato, sia in cabina sia in stiva",
    },
    quick: (x, b) => `${x.n} in aereo: ${b}. ${NATIVE.it.tail(x)}`,
    tail: ({ c, h, kind, fire }) =>
      c === "N" && h === "N" ? "Meglio lasciarlo a casa."
      : c === "N" ? "Ai controlli dovresti lasciarlo lì."
      : h === "N" && fire ? "In stiva un principio d’incendio passerebbe inosservato, in cabina l’equipaggio può intervenire."
      : c === "R" && kind === "liquid" ? "In cabina ogni flacone può contenere al massimo 100 ml e tutti vanno in una busta trasparente da un litro."
      : c === "R" && kind === "care" ? "Quello che serve a te o al bambino durante il viaggio può superare i 100 ml, basta dirlo ai controlli."
      : c === "R" || h === "R" ? "Le condizioni le trovi più sotto."
      : "Devi solo rispettare misure e peso della tua compagnia.",
    faq: (x, b) => [
      `${x.n}: ${b}. Così indica la TSA americana. Se parti da un aeroporto europeo valgono le regole UE, quasi sempre simili.`,
      x.c === "A" ? "Sì. Ai controlli può restare in borsa, a meno che l’addetto ti chieda di aprirla."
        : x.c === "R" ? `Sì, con dei limiti. ${NATIVE.it.tail({ ...x, h: "A" })}`
        : "No. Se ce l’hai con te, dovrai lasciarlo ai controlli di sicurezza.",
      x.h === "A" ? "Sì. Proteggi bene le cose fragili e tieni quelle di valore nel bagaglio a mano."
        : x.h === "R" ? "Solo se rispetta le condizioni di questa pagina. Nel dubbio chiedi alla compagnia prima di partire."
        : x.fire && x.c !== "N" ? "No, per il rischio d’incendio in stiva. Tiralo fuori anche se al gate ti imbarcano il trolley."
        : "No, in stiva non è ammesso.",
      "Il bagaglio passa ai raggi X. Se qualcosa non è chiaro, l’addetto apre la borsa o fa un tampone per cercare tracce di esplosivo. L’ultima parola spetta sempre a chi controlla.",
      "Possono cambiare. UE, Regno Unito e Stati Uniti hanno regole proprie, poi ci sono le misure della compagnia e la dogana del Paese di arrivo. Se fai scalo, guarda anche quelle dell’aeroporto di transito.",
    ],
    screen: ({ n, c, kind }) =>
      c === "N" ? `${n}: ai controlli per la cabina non passa. Se in stiva è ammesso, consegna la valigia prima di andare ai varchi.`
      : kind === "liquid" ? `${n}: flaconi fino a 100 ml nella busta da un litro, a portata di mano. Dove ci sono i nuovi scanner CT spesso resta in borsa: segui le indicazioni della fila.`
      : kind === "care" ? `${n}: avvisa l’addetto prima del controllo. Quantità grandi, siberini e apparecchi vengono verificati a parte, quindi calcola qualche minuto in più.`
      : kind === "battery" ? `${n}: a molti controlli i dispositivi più grandi di un telefono vanno da soli nella vaschetta. Batterie di riserva e power bank restano nel bagaglio a mano.`
      : `${n}: passa ai raggi X con il resto del bagaglio. Una borsa in ordine viene aperta di rado.`,
    law: ({ n, kind }) => kind === "battery"
      ? `${n}: per le batterie al litio valgono ovunque le regole ICAO e IATA sulle merci pericolose. Fino a 100 Wh non serve chiedere nulla, quelle di riserva viaggiano solo in cabina.`
      : `${n}: in Europa è il regolamento di esecuzione (UE) 2015/1998 a stabilire cosa passa i controlli. Per i voli in partenza dagli Stati Uniti conta l’elenco della TSA.`,
    airline: ({ n }) => `${n}: le regole di sicurezza si somigliano dappertutto, le misure del bagaglio no. ITA Airways, Ryanair, easyJet e Lufthansa accettano borse di dimensioni e peso diversi. Nella prenotazione trovi cosa comprende la tua tariffa.`,
    measure: "Misura e pesa a casa il bagaglio a mano già pronto e confrontalo con i limiti della compagnia.",
    holdSteps: ({ n }) => [
      `${n}: in valigia prima di uscire di casa. Dopo il check-in del bagaglio è troppo tardi.`,
      "Copri punte e lame, così chi apre la valigia non si fa male.",
      "Mettilo al centro, circondato da vestiti morbidi.",
      "Pesa la valigia. In economy il limite è spesso 23 kg, quello esatto è sul biglietto.",
    ],
    carry: ({ n, c, h, kind, fire }) => c === "A" ? `${n}: ammesso nel bagaglio a mano. ${h === "N" && fire ? "Anzi, deve stare lì, perché in stiva è vietato." : "La compagnia guarda solo misure e peso della borsa."}`
      : c === "N" ? `${n}: vietato nel bagaglio a mano.` : `${n}: ammesso in cabina con dei limiti. ${NATIVE.it.tail({ n, c, h: "A", kind, fire })}`,
    hold: ({ n, c, h, fire }) => h === "A" ? `${n}: ammesso in stiva. Proteggi bene il contenuto, le valigie prendono colpi.`
      : h === "R" ? `${n}: in stiva solo a certe condizioni.`
      : c === "N" ? `${n}: vietato anche in stiva.` : `${n}: vietato in stiva.${fire ? " Il motivo è il rischio d’incendio." : ""}`,
  },
  pt: {
    both: {
      AA: "sim, na bagagem de mão e na despachada", AR: "sim na bagagem de mão; na despachada, só com condições", AN: "sim, mas só na bagagem de mão, nunca na despachada",
      RA: "na bagagem de mão com limites; na despachada, sem problema", RR: "com condições, tanto na cabine quanto no porão", RN: "na bagagem de mão com limites; na despachada, não",
      NA: "não na bagagem de mão, sim na despachada", NR: "não na bagagem de mão; na despachada, só com condições", NN: "proibido, tanto na cabine quanto no porão",
    },
    quick: (x, b) => `${x.n} no avião: ${b}. ${NATIVE.pt.tail(x)}`,
    tail: ({ c, h, kind, fire }) =>
      c === "N" && h === "N" ? "Melhor deixar em casa."
      : c === "N" ? "Se aparecer no raio X da bagagem de mão, você terá de deixar para trás."
      : h === "N" && fire ? "No porão, um princípio de incêndio passaria despercebido; na cabine, a tripulação consegue agir."
      : c === "R" && kind === "liquid" ? "Em voos internacionais e nos Estados Unidos, cada frasco pode ter até 100 ml, e todos vão juntos em um saco transparente de 1 litro."
      : c === "R" && kind === "care" ? "O que você ou o bebê precisar durante a viagem pode passar de 100 ml, desde que seja declarado na inspeção."
      : c === "R" || h === "R" ? "As condições estão explicadas mais abaixo."
      : "Basta respeitar as medidas e o peso da sua companhia.",
    faq: (x, b) => [
      `${x.n}: ${b}. É o que diz a TSA, dos Estados Unidos. Em voos que saem do Brasil valem as regras da ANAC e, na Europa, as da União Europeia, parecidas na maior parte dos casos.`,
      x.c === "A" ? "Sim. Pode ficar dentro da bolsa na inspeção, a não ser que o agente peça para tirar."
        : x.c === "R" ? `Sim, com limites. ${NATIVE.pt.tail({ ...x, h: "A" })}`
        : "Não. Se estiver com você, vai ficar na inspeção de segurança.",
      x.h === "A" ? "Sim. Proteja bem o que quebra e leve o que tem valor na bagagem de mão."
        : x.h === "R" ? "Só se cumprir as condições desta página. Na dúvida, fale com a companhia antes da viagem."
        : x.fire && x.c !== "N" ? "Não, por causa do risco de incêndio no porão. Tire da mala também se a bagagem de mão for recolhida no portão."
        : "Não, não é aceito na bagagem despachada.",
      "A bagagem passa pelo raio X. Se a imagem não ficar clara, o agente abre a bolsa ou faz um teste para detectar explosivos. A decisão final é sempre de quem está na inspeção.",
      "Podem mudar. Brasil, União Europeia e Estados Unidos têm regras próprias, e ainda há as medidas da companhia (LATAM e TAP, por exemplo, não são iguais) e a alfândega do destino. Com conexão, confira também as do aeroporto de passagem.",
    ],
    screen: ({ n, c, kind }) =>
      c === "N" ? `${n}: não passa na inspeção da bagagem de mão. Se puder ir no porão, despache a mala antes de ir para o raio X.`
      : kind === "liquid" ? `${n}: frascos de até 100 ml no saco de 1 litro, fácil de pegar. Em aeroportos com os novos scanners CT, muitas vezes ele fica na bolsa; siga a orientação da fila.`
      : kind === "care" ? `${n}: avise o agente antes da inspeção. Quantidades maiores, gelo e aparelhos são verificados à parte, então chegue com alguns minutos de folga.`
      : kind === "battery" ? `${n}: em muitos aeroportos, aparelhos maiores que um celular passam sozinhos na bandeja. Baterias avulsas e power banks ficam na bagagem de mão.`
      : `${n}: passa no raio X com o resto da bagagem. Bolsa arrumada raramente é aberta.`,
    law: ({ n, kind }) => kind === "battery"
      ? `${n}: as baterias de lítio seguem no mundo todo as regras de artigos perigosos da OACI e da IATA, aplicadas no Brasil pela ANAC. Até 100 Wh não é preciso pedir autorização, e as avulsas vão só na cabine.`
      : `${n}: no Brasil, quem define o que passa na inspeção é a ANAC. Na Europa vale o Regulamento de Execução (UE) 2015/1998 e, em voos que saem dos Estados Unidos, a lista da TSA.`,
    airline: ({ n }) => `${n}: as regras de segurança são parecidas em todo lugar, mas as medidas da bagagem não. LATAM, Azul, TAP e Ryanair aceitam bolsas de tamanho e peso diferentes. Veja na reserva o que a sua tarifa inclui.`,
    measure: "Meça e pese em casa a bagagem de mão já pronta e compare com o limite da companhia.",
    holdSteps: ({ n }) => [
      `${n}: na mala antes de sair de casa. Depois de despachar, não dá mais tempo.`,
      "Cubra pontas e lâminas para ninguém se machucar ao abrir a mala.",
      "Coloque no meio da mala, cercado de roupas macias.",
      "Pese a mala. Em geral são 23 kg na econômica, mas o número certo está na passagem.",
    ],
    carry: ({ n, c, h, kind, fire }) => c === "A" ? `${n}: pode ir na bagagem de mão. ${h === "N" && fire ? "Aliás, tem de ir ali, porque não pode ser despachado." : "A companhia só olha as medidas e o peso da bolsa."}`
      : c === "N" ? `${n}: proibido na bagagem de mão.` : `${n}: permitido na cabine com limites. ${NATIVE.pt.tail({ n, c, h: "A", kind, fire })}`,
    hold: ({ n, c, h, fire }) => h === "A" ? `${n}: pode ser despachado. Proteja bem, porque as malas levam pancada.`
      : h === "R" ? `${n}: só pode ser despachado em certas condições.`
      : c === "N" ? `${n}: também não pode ser despachado.` : `${n}: não pode ser despachado.${fire ? " O motivo é o risco de incêndio no porão." : ""}`,
  },
  ja: {
    both: {
      AA: "機内持ち込みも預け入れもできます", AR: "機内持ち込みはできます。預け入れには条件があります", AN: "機内持ち込みはできますが、預けることはできません",
      RA: "預け入れはできます。機内持ち込みには制限があります", RR: "機内持ち込みにも預け入れにも条件があります", RN: "機内持ち込みには制限があり、預けることはできません",
      NA: "機内には持ち込めませんが、預けることはできます", NR: "機内には持ち込めません。預け入れには条件があります", NN: "機内持ち込みも預け入れもできません",
    },
    quick: (x, b) => `${x.n}は、${b}。${NATIVE.ja.tail(x)}`,
    tail: ({ c, h, kind, fire }) =>
      c === "N" && h === "N" ? "家に置いていきましょう。"
      : c === "N" ? "手荷物に入れたままだと、保安検査場で手放すことになります。"
      : h === "N" && fire ? "貨物室で発火すると気づくのが遅れますが、客室なら乗務員がすぐに対処できるためです。"
      : c === "R" && kind === "liquid" ? "国際線では1容器100ml以下にし、1リットル以下の透明な袋1枚にまとめます。"
      : c === "R" && kind === "care" ? "移動中に本人や赤ちゃんに必要な分は、検査で申し出れば100mlを超えても持ち込めます。"
      : c === "R" || h === "R" ? "条件の中身は、このページの下のほうで説明しています。"
      : "あとは航空会社のサイズと重さの制限を守れば大丈夫です。",
    faq: (x, b) => [
      `${x.n}は、${b}。これは米国TSAの基準です。日本発の便では国土交通省の基準が適用されますが、多くの点で共通しています。`,
      x.c === "A" ? "はい。検査員に言われないかぎり、かばんから出さずに検査を受けられます。"
        : x.c === "R" ? `はい、ただし制限があります。${NATIVE.ja.tail({ ...x, h: "A" })}`
        : "いいえ。持っていると、保安検査場で手放すことになります。",
      x.h === "A" ? "はい。壊れやすい物はしっかり包み、貴重品は手荷物に入れましょう。"
        : x.h === "R" ? "このページにある条件を満たす場合だけ預けられます。迷ったら、出発前に航空会社へ確認してください。"
        : x.fire && x.c !== "N" ? "いいえ。貨物室での火災を防ぐため、預けられません。搭乗口で手荷物を預けることになったときも、必ず取り出してください。"
        : "いいえ、預け入れはできません。",
      "手荷物はX線検査を受けます。画像で判別できない物があると、かばんを開けて確認したり、爆発物の検査をしたりします。最終的に判断するのは現場の検査員です。",
      "異なることがあります。日本、EU、米国にはそれぞれの保安基準があり、さらに航空会社のサイズ制限と到着国の税関の規則が加わります。乗り継ぐ場合は、経由地の空港の規則も確認しましょう。",
    ],
    screen: ({ n, c, kind }) =>
      c === "N" ? `${n}は、手荷物の保安検査を通れません。預けられる物は、検査場へ向かう前にカウンターで預けましょう。`
      : kind === "liquid" ? `${n}は、国際線では100ml以下の容器に入れ、1リットル以下の透明な袋にまとめて、すぐ出せるようにしておきます。新しいCT検査機のある空港では、出さずに済むこともあります。`
      : kind === "care" ? `${n}は、検査の前に係員へ申し出てください。量が多い物、保冷剤、機器は別に確認されるので、少し早めに検査場へ向かうと安心です。`
      : kind === "battery" ? `${n}の検査では、スマートフォンより大きい機器を単独でトレーに載せるよう求められることがあります。予備電池とモバイルバッテリーは手荷物に入れておきます。`
      : `${n}は、ほかの荷物と一緒にX線検査を受けます。中身が整理されているほど、かばんを開けられることは少なくなります。`,
    law: ({ n, kind }) => kind === "battery"
      ? `${n}に使われるリチウム電池には、ICAOとIATAの危険物規則が世界共通で適用され、日本では国土交通省が基準を定めています。100Wh以下なら承認は不要で、予備電池は機内持ち込みに限られます。`
      : `${n}の扱いは、日本発の便では国土交通省、米国発の便ではTSAの基準で決まります。欧州の空港ではEU規則2015/1998が適用されます。`,
    airline: ({ n }) => `${n}に関する保安上の決まりはどの航空会社でもほぼ同じですが、手荷物のサイズと重さの制限は違います。ANAとJALの国内線・国際線は合計10kgまで、LCCは7kgまでが一般的です。予約した運賃の条件を確認しましょう。`,
    measure: "荷造りを終えた手荷物のサイズと重さを家で測り、航空会社の制限と比べます。",
    holdSteps: ({ n }) => [
      `${n}は、家を出る前にスーツケースへ入れます。預けた後では間に合いません。`,
      "とがった部分や刃にはカバーを付け、荷物を開ける人がけがをしないようにします。",
      "スーツケースの中央に置き、まわりを服で包みます。",
      "スーツケースの重さを量ります。上限はエコノミーで20〜23kgのことが多く、正確な数字は航空券で確認できます。",
    ],
    carry: ({ n, c, h, kind, fire }) => c === "A" ? `${n}は機内に持ち込めます。${h === "N" && fire ? "預けられないので、必ず手荷物に入れてください。" : "航空会社が確認するのは、かばんのサイズと重さです。"}`
      : c === "N" ? `${n}は機内に持ち込めません。` : `${n}の機内持ち込みには制限があります。${NATIVE.ja.tail({ n, c, h: "A", kind, fire })}`,
    hold: ({ n, c, h, fire }) => h === "A" ? `${n}は預けられます。荷物は強い衝撃を受けることがあるので、しっかり包みましょう。`
      : h === "R" ? `${n}を預けるには条件があります。`
      : c === "N" ? `${n}は預けることもできません。` : `${n}は預けられません。${fire ? "貨物室で火災が起きるおそれがあるためです。" : ""}`,
  },
  ko: {
    both: {
      AA: "기내에도 위탁 수하물에도 넣을 수 있습니다", AR: "기내 반입은 되고, 위탁 수하물은 조건이 있습니다", AN: "기내에만 가져갈 수 있고 위탁 수하물로는 부칠 수 없습니다",
      RA: "위탁 수하물로 부칠 수 있고, 기내 반입에는 제한이 있습니다", RR: "기내 반입과 위탁 모두 조건이 있습니다", RN: "기내 반입에 제한이 있고 위탁 수하물로는 부칠 수 없습니다",
      NA: "기내에는 가져갈 수 없지만 위탁 수하물로 부칠 수 있습니다", NR: "기내에는 가져갈 수 없고, 위탁 수하물도 조건이 있습니다", NN: "기내에도 위탁 수하물에도 넣을 수 없습니다",
    },
    quick: (x, b) => `${x.n}은(는) ${b}. ${NATIVE.ko.tail(x)}`,
    tail: ({ c, h, kind, fire }) =>
      c === "N" && h === "N" ? "집에 두고 가세요."
      : c === "N" ? "기내 가방에 있으면 보안 검색대에서 포기해야 합니다."
      : h === "N" && fire ? "화물칸에서 불이 나면 늦게 발견되지만, 객실에서는 승무원이 바로 끌 수 있기 때문입니다."
      : c === "R" && kind === "liquid" ? "국제선에서는 용기 하나에 100ml까지이고, 모두 1리터 투명 지퍼백 하나에 담아야 합니다."
      : c === "R" && kind === "care" ? "이동 중에 본인이나 아기에게 필요한 양은 검색대에서 알리면 100ml를 넘어도 됩니다."
      : c === "R" || h === "R" ? "어떤 조건인지는 아래에 정리했습니다."
      : "항공사의 크기와 무게 기준만 지키면 됩니다.",
    faq: (x, b) => [
      `${x.n}은(는) ${b}. 미국 TSA 기준입니다. 한국에서 출발하는 항공편은 국토교통부 기준을 따르며, 대부분 비슷합니다.`,
      x.c === "A" ? "네. 검색 요원이 꺼내 달라고 하지 않으면 가방에 둔 채 통과합니다."
        : x.c === "R" ? `네, 다만 제한이 있습니다. ${NATIVE.ko.tail({ ...x, h: "A" })}`
        : "아니요. 가지고 있으면 보안 검색대에서 포기해야 합니다.",
      x.h === "A" ? "네. 깨지기 쉬운 물건은 잘 감싸고, 귀중품은 기내에 들고 타세요."
        : x.h === "R" ? "이 페이지의 조건에 맞을 때만 부칠 수 있습니다. 헷갈리면 출발 전에 항공사에 물어보세요."
        : x.fire && x.c !== "N" ? "아니요. 화물칸 화재 위험 때문에 부칠 수 없습니다. 탑승구에서 기내 가방을 맡기게 될 때도 꼭 꺼내세요."
        : "아니요, 위탁 수하물로 부칠 수 없습니다.",
      "짐은 X-ray 검색을 받습니다. 화면에서 잘 구분되지 않으면 가방을 열어 보거나 폭발물 흔적 검사를 합니다. 최종 판단은 현장 검색 요원이 합니다.",
      "다를 수 있습니다. 한국, 유럽, 미국의 보안 기준이 각각 있고, 여기에 항공사의 수하물 규격과 도착 국가의 세관 규정이 더해집니다. 환승한다면 경유 공항의 규정도 확인하세요.",
    ],
    screen: ({ n, c, kind }) =>
      c === "N" ? `${n}은(는) 기내 수하물 검색을 통과할 수 없습니다. 부칠 수 있는 물건이라면 검색대로 가기 전에 카운터에서 맡기세요.`
      : kind === "liquid" ? `${n}은(는) 국제선이라면 100ml 이하 용기에 담아 1리터 지퍼백에 넣고 바로 꺼낼 수 있게 두세요. 새 CT 검색대가 있는 공항에서는 꺼내지 않아도 될 때가 많습니다.`
      : kind === "care" ? `${n}은(는) 검색을 시작하기 전에 직원에게 알리세요. 양이 많거나 아이스팩, 기기가 있으면 따로 확인하므로 시간을 조금 넉넉히 잡는 편이 좋습니다.`
      : kind === "battery" ? `${n} 검색: 스마트폰보다 큰 기기는 바구니에 따로 담으라고 하는 곳이 많습니다. 여분 배터리와 보조배터리는 기내 가방에 두세요.`
      : `${n}은(는) 다른 짐과 함께 X-ray 검색을 받습니다. 가방이 정리되어 있을수록 열어 보는 일이 적습니다.`,
    law: ({ n, kind }) => kind === "battery"
      ? `${n}에 쓰이는 리튬 배터리는 세계 공통인 ICAO·IATA 위험물 규정을 따르고, 한국에서는 국토교통부가 기준을 정합니다. 100Wh 이하는 승인이 필요 없으며, 여분 배터리는 기내로만 가져갈 수 있습니다.`
      : `${n} 반입 기준은 한국 출발편은 국토교통부, 미국 출발편은 TSA가 정합니다. 유럽 공항에서는 EU 규정 2015/1998을 적용합니다.`,
    airline: ({ n }) => `${n}에 대한 보안 규정은 항공사마다 비슷하지만 수하물 크기와 무게 기준은 다릅니다. 대한항공, 아시아나항공, 제주항공의 기준이 서로 다르니 예약한 운임에 무엇이 포함되는지 확인하세요.`,
    measure: "짐을 다 싼 기내 가방의 크기와 무게를 집에서 재고 항공사 기준과 비교합니다.",
    holdSteps: ({ n }) => [
      `${n}은(는) 집에서 나서기 전에 부칠 가방에 넣습니다. 가방을 맡긴 뒤에는 늦습니다.`,
      "뾰족한 끝과 날은 덮개를 씌워 가방을 여는 사람이 다치지 않게 합니다.",
      "가방 한가운데에 놓고 부드러운 옷으로 감쌉니다.",
      "가방 무게를 잽니다. 일반석은 보통 23kg이며 정확한 한도는 항공권에 있습니다.",
    ],
    carry: ({ n, c, h, kind, fire }) => c === "A" ? `${n}은(는) 기내에 가져갈 수 있습니다. ${h === "N" && fire ? "부칠 수 없으니 반드시 들고 타세요." : "항공사는 가방의 크기와 무게만 봅니다."}`
      : c === "N" ? `${n}은(는) 기내에 가져갈 수 없습니다.` : `${n}은(는) 기내 반입에 제한이 있습니다. ${NATIVE.ko.tail({ n, c, h: "A", kind, fire })}`,
    hold: ({ n, c, h, fire }) => h === "A" ? `${n}은(는) 위탁 수하물로 부칠 수 있습니다. 가방이 충격을 받기 쉬우니 잘 감싸세요.`
      : h === "R" ? `${n}은(는) 조건에 맞아야 부칠 수 있습니다.`
      : c === "N" ? `${n}은(는) 위탁 수하물로도 부칠 수 없습니다.` : `${n}은(는) 위탁 수하물로 부칠 수 없습니다.${fire ? " 화물칸 화재 위험 때문입니다." : ""}`,
  },
};

/** Picks 은/는, 이/가, 을/를, 과/와 and 으로/로 from the last Hangul syllable of the word in front. */
export function fixKoreanParticles(s: string): string {
  return s.replace(/([가-힣A-Za-z0-9])(\s*[)\]”"’'»]*)(은\(는\)|는\(은\)|이\(가\)|가\(이\)|을\(를\)|를\(을\)|과\(와\)|와\(과\)|\(으\)로)/g, (_m, ch: string, close: string, p: string) => {
    // Latin letters and digits go by how they are read aloud: PC, Mini and Libre end in a vowel sound.
    const tail = /[가-힣]/.test(ch) ? (ch.charCodeAt(0) - 0xac00) % 28 : /[LlRr1780]/.test(ch) && ch !== '0' ? (ch === 'r' ? 0 : 8) : /[MmNn036]/.test(ch) ? 1 : 0;
    const has = tail !== 0;
    const pick = p.includes("은") ? (has ? "은" : "는") : p.includes("이") ? (has ? "이" : "가") : p.includes("을") ? (has ? "을" : "를") : p.includes("과") ? (has ? "과" : "와") : has && tail !== 8 ? "으로" : "로";
    return ch + close + pick;
  });
}
