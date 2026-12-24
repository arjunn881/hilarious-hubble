/**
 * Extra About-page sections (vision, how the tools help, founder, traveler
 * feedback, Q&A). Each language is written natively for its readers, not
 * translated from English. Existing about.* strings in i18n/ui/<lang>.ts are
 * untouched; this file only adds new copy.
 *
 * Figures must match the site: 284 items, 68 guides, 8 languages, customs
 * notes for 8 destination countries, carry-on sizes for 35 airlines, online
 * since 2026 (Organization foundingDate in Layout.astro). Update them here
 * when the site grows.
 */
import type { Lang } from "./utils";

export interface AboutService {
  /** Site path, passed through translatePath(). */
  path: string;
  title: string;
  desc: string;
}

export interface AboutDict {
  glanceH2: string;
  /** One-sentence definition of BringOnPlane, used for answer engines. */
  glanceLead: string;
  facts: Array<[string, string]>;
  visionH2: string;
  vision: string[];
  helpsH2: string;
  helpsIntro: string;
  services: AboutService[];
  openTool: string;
  founderH2: string;
  founderBody: string;
  founderVisionH3: string;
  founderSignature: string;
  reviewTitle: string;
  /** HTML (only <strong> and the errors@ link). */
  reviewBody: string;
  voicesH2: string;
  voicesIntro: string;
  voicesEmpty: string;
  voicesCta: string;
  voicesPolicy: string;
  faqH2: string;
  faq: Array<{ q: string; a: string }>;
}

const ERR = '<a href="mailto:errors@bringonplane.com" class="text-link hover:underline">errors@bringonplane.com</a>';

const en: AboutDict = {
  glanceH2: "BringOnPlane at a glance",
  glanceLead:
    "BringOnPlane (bringonplane.com) is a free website that tells air travelers whether an item is allowed in carry-on or checked baggage, based on TSA, FAA, airline and customs rules, and helps them pack with free packing tools.",
  facts: [
    ["What it is", "A free “can I bring this on a plane?” checker, packing list tools and airline baggage guides"],
    ["Who it is for", "Anyone flying, from first-time flyers to frequent travelers, families and students"],
    ["What it covers", "284 items, 68 travel guides, airline carry-on sizes for 35 airlines, customs notes for 8 destination countries"],
    ["Sources", "TSA, FAA, CBP, IATA Dangerous Goods Regulations, airline and customs authority pages"],
    ["Cost", "Free, no sign-up. Paid for by ads and affiliate links, which never change a verdict"],
    ["Online since", "2026"],
    ["Who runs it", "A small independent project, not affiliated with TSA, any government or any airline"],
  ],
  visionH2: "Our Vision",
  vision: [
    "We want every traveler to walk up to airport security knowing that everything in their bag is allowed. No surprises at the X-ray belt, no confiscated gifts, no repacking at the counter.",
    "The rules exist, but they are spread across government sites, airline fine print and customs pages, often written in legal language. Our vision is one clear answer for every item, in the traveler’s own language, with the official source one click away so anyone can check it.",
  ],
  helpsH2: "How BringOnPlane Helps Travelers",
  helpsIntro: "Each tool answers a question travelers actually ask before a flight. All of them are free and work without an account.",
  services: [
    { path: "/", title: "Item checker", desc: "Type an item and see at once whether it can go in your carry-on, your checked bag, both or neither, with the limits that apply and the official rule behind it." },
    { path: "/packing-list-generator/", title: "Packing list generator", desc: "Enter where you are going, how long and what kind of trip, and get a packing list that already flags items you cannot carry on." },
    { path: "/carry-on-size-checker/", title: "Carry-on size checker", desc: "Enter your bag’s measurements and see which of 35 airlines accept it as a carry-on or personal item." },
    { path: "/checklist/", title: "Packing checklist", desc: "A printable checklist that keeps liquids, batteries and documents in the right bag." },
    { path: "/compare/", title: "Compare two items", desc: "Put two items side by side, for example a power bank and a laptop, to see how their rules differ." },
    { path: "/flights/", title: "Airline baggage rules", desc: "Carry-on and checked bag allowances and special rules for major airlines, in one place." },
    { path: "/countries/", title: "Customs by country", desc: "What you can bring into 8 destination countries, including duty-free allowances and banned foods." },
    { path: "/guides/", title: "Travel guides", desc: "68 in-depth guides on tricky topics such as liquids, medication, power banks and traveling with food." },
  ],
  openTool: "Open",
  founderH2: "Who Runs BringOnPlane",
  founderBody:
    "BringOnPlane is a small, independent project. There is no large editorial team behind it: every item page and guide is written, checked against the official TSA, FAA, CBP and airline pages linked on it, and kept up to date by the site owner.",
  founderVisionH3: "The founder’s vision",
  founderSignature: "Founder of BringOnPlane",
  reviewTitle: "Our Review Process",
  reviewBody: `All guides are verified against primary sources including <strong class="text-ink">TSA.gov</strong>, <strong class="text-ink">FAA.gov</strong>, <strong class="text-ink">IATA Dangerous Goods Regulations</strong>, and official airline policy pages before publication. Guides are re-checked on a regular cycle, and as soon as possible after a major regulatory change. If you notice outdated information, please contact ${ERR}.`,
  voicesH2: "How BringOnPlane Has Helped Travelers",
  voicesIntro: "Real feedback from travelers who used BringOnPlane before a trip.",
  voicesEmpty: "We are collecting stories from travelers right now. Did BringOnPlane help you pack, keep an item or avoid a fee? We would love to hear about it.",
  voicesCta: "Share your story",
  voicesPolicy: "We only publish real feedback, with the traveler’s permission. We never pay for reviews, never write them ourselves and never show star ratings we cannot back up.",
  faqH2: "Questions About BringOnPlane",
  faq: [
    { q: "What is BringOnPlane?", a: "BringOnPlane is a free website that tells you whether an item can go in your carry-on or checked bag. It covers 284 items, airline baggage rules and customs notes for 8 countries." },
    { q: "Is BringOnPlane free?", a: "Yes. Every tool and guide is free and needs no account. The site is paid for by ads and affiliate links; a commission never changes whether an item is allowed." },
    { q: "Is BringOnPlane the official TSA website?", a: "No. BringOnPlane is independent and not affiliated with TSA, any government or any airline. Each answer links to the official source, and the security officer at the checkpoint always has the final say." },
    { q: "Where does BringOnPlane get its information?", a: "From primary sources: TSA, FAA, CBP, the IATA Dangerous Goods Regulations, airline policy pages and the customs authorities of each destination country." },
    { q: "How often is the information updated?", a: "Pages are re-checked on a regular cycle and updated as soon as possible after an official rule change, such as new power bank limits." },
    { q: "How do I report a mistake?", a: "Email errors@bringonplane.com with the page and what changed. Corrections are checked against the official source and fixed quickly." },
  ],
};

const de: AboutDict = {
  glanceH2: "BringOnPlane auf einen Blick",
  glanceLead:
    "BringOnPlane (bringonplane.com) ist eine kostenlose Website, die Flugreisenden sagt, ob ein Gegenstand ins Handgepäck oder ins aufgegebene Gepäck darf – auf Grundlage der Regeln von TSA, FAA, EU, Airlines und Zoll – und beim Packen mit kostenlosen Packhilfen unterstützt.",
  facts: [
    ["Was es ist", "Ein kostenloser Check „Darf das mit ins Flugzeug?“, Packlisten-Tools und Gepäckinfos der Airlines"],
    ["Für wen", "Für alle, die fliegen: vom ersten Urlaubsflug bis zum Vielflieger, für Familien und Studierende"],
    ["Umfang", "284 Gegenstände, 68 Ratgeber, Handgepäckmaße von 35 Airlines, Zollhinweise für 8 Zielländer"],
    ["Quellen", "TSA, FAA, CBP, IATA-Gefahrgutvorschriften, EU-Vorschriften, Seiten der Airlines und des Zolls"],
    ["Kosten", "Kostenlos, ohne Anmeldung. Finanziert durch Werbung und Affiliate-Links, die nie eine Einstufung beeinflussen"],
    ["Online seit", "2026"],
    ["Betreiber", "Ein kleines, unabhängiges Projekt – weder mit der TSA noch mit Behörden oder Airlines verbunden"],
  ],
  visionH2: "Unsere Vision",
  vision: [
    "Jeder soll entspannt zur Sicherheitskontrolle gehen und wissen: Alles im Koffer ist erlaubt. Kein Ärger am Röntgenband, kein abgenommenes Mitbringsel, kein hektisches Umpacken am Schalter.",
    "Die Regeln gibt es längst, aber sie sind verstreut – auf Behördenseiten, im Kleingedruckten der Airlines und beim Zoll, oft in Amtsdeutsch. Wir wollen für jeden Gegenstand eine klare Antwort in der eigenen Sprache geben, mit der offiziellen Quelle nur einen Klick entfernt, damit jeder selbst nachprüfen kann.",
  ],
  helpsH2: "So hilft BringOnPlane Reisenden",
  helpsIntro: "Jedes Tool beantwortet eine Frage, die man sich vor dem Abflug wirklich stellt. Alle sind kostenlos und funktionieren ohne Konto.",
  services: [
    { path: "/", title: "Gegenstand prüfen", desc: "Gegenstand eingeben und sofort sehen, ob er ins Handgepäck, in den Koffer, in beides oder nirgendwohin darf – mit Grenzwerten und der offiziellen Regel dahinter." },
    { path: "/packing-list-generator/", title: "Packlisten-Generator", desc: "Reiseziel, Dauer und Art der Reise angeben und eine Packliste bekommen, die Verbotenes fürs Handgepäck schon markiert." },
    { path: "/carry-on-size-checker/", title: "Handgepäck-Größencheck", desc: "Maße der Tasche eingeben und sehen, welche der 35 Airlines sie als Handgepäck oder persönlichen Gegenstand akzeptieren." },
    { path: "/checklist/", title: "Pack-Checkliste", desc: "Eine Checkliste zum Ausdrucken, damit Flüssigkeiten, Akkus und Dokumente im richtigen Gepäckstück landen." },
    { path: "/compare/", title: "Zwei Gegenstände vergleichen", desc: "Zwei Gegenstände nebeneinander, etwa Powerbank und Laptop, um die Unterschiede in den Regeln zu sehen." },
    { path: "/flights/", title: "Gepäckregeln der Airlines", desc: "Freigepäck, Handgepäck und Sonderregeln großer Airlines an einem Ort." },
    { path: "/countries/", title: "Zoll nach Land", desc: "Was man in 8 Zielländer einführen darf, inklusive Freimengen und verbotener Lebensmittel." },
    { path: "/guides/", title: "Reise-Ratgeber", desc: "68 ausführliche Ratgeber zu kniffligen Themen wie Flüssigkeiten, Medikamente, Powerbanks und Essen im Gepäck." },
  ],
  openTool: "Öffnen",
  founderH2: "Wer hinter BringOnPlane steht",
  founderBody:
    "BringOnPlane ist ein kleines, unabhängiges Projekt ohne große Redaktion. Jede Gegenstandsseite und jeden Ratgeber schreibt der Betreiber der Website selbst, prüft sie anhand der verlinkten offiziellen Seiten von TSA, FAA, CBP und den Airlines und hält sie aktuell.",
  founderVisionH3: "Die Vision des Gründers",
  founderSignature: "Gründer von BringOnPlane",
  reviewTitle: "So prüfen wir",
  reviewBody: `Vor der Veröffentlichung wird jeder Ratgeber mit Primärquellen abgeglichen, darunter <strong class="text-ink">TSA.gov</strong>, <strong class="text-ink">FAA.gov</strong>, die <strong class="text-ink">IATA-Gefahrgutvorschriften</strong> und die offiziellen Gepäckseiten der Airlines. Wir prüfen regelmäßig nach und so schnell wie möglich, wenn sich eine Vorschrift ändert. Ist etwas veraltet? Schreiben Sie an ${ERR}.`,
  voicesH2: "Wie BringOnPlane Reisenden geholfen hat",
  voicesIntro: "Echte Rückmeldungen von Reisenden, die BringOnPlane vor ihrer Reise genutzt haben.",
  voicesEmpty: "Wir sammeln gerade Erfahrungen von Reisenden. Hat Ihnen BringOnPlane beim Packen geholfen, ein Mitbringsel gerettet oder eine Gebühr erspart? Erzählen Sie es uns.",
  voicesCta: "Erfahrung teilen",
  voicesPolicy: "Wir veröffentlichen nur echte Rückmeldungen und nur mit Erlaubnis. Wir kaufen keine Bewertungen, schreiben keine selbst und zeigen keine Sterne, die wir nicht belegen können.",
  faqH2: "Fragen zu BringOnPlane",
  faq: [
    { q: "Was ist BringOnPlane?", a: "BringOnPlane ist eine kostenlose Website, die zeigt, ob ein Gegenstand ins Handgepäck oder ins aufgegebene Gepäck darf. Sie umfasst 284 Gegenstände, Gepäckregeln der Airlines und Zollhinweise für 8 Länder." },
    { q: "Kostet BringOnPlane etwas?", a: "Nein. Alle Tools und Ratgeber sind kostenlos und brauchen kein Konto. Die Seite finanziert sich über Werbung und Affiliate-Links; eine Provision ändert nie, ob etwas erlaubt ist." },
    { q: "Ist BringOnPlane eine offizielle Seite der TSA oder einer Behörde?", a: "Nein. BringOnPlane ist unabhängig und weder mit der TSA noch mit Behörden oder Airlines verbunden. Jede Antwort verlinkt die offizielle Quelle; das letzte Wort hat immer das Sicherheitspersonal an der Kontrolle." },
    { q: "Woher stammen die Informationen?", a: "Aus Primärquellen: TSA, FAA, CBP, den IATA-Gefahrgutvorschriften, EU-Vorschriften, den Gepäckseiten der Airlines und den Zollbehörden der Zielländer." },
    { q: "Wie aktuell sind die Angaben?", a: "Die Seiten werden regelmäßig überprüft und nach einer offiziellen Regeländerung, etwa neuen Powerbank-Grenzen, so schnell wie möglich angepasst." },
    { q: "Wie melde ich einen Fehler?", a: "Per E-Mail an errors@bringonplane.com mit der Seite und dem, was sich geändert hat. Wir prüfen es an der offiziellen Quelle und korrigieren zügig." },
  ],
};

const es: AboutDict = {
  glanceH2: "BringOnPlane en pocas palabras",
  glanceLead:
    "BringOnPlane (bringonplane.com) es una web gratuita que te dice si un objeto puede ir en el equipaje de mano o en la maleta facturada, según las normas de la TSA, la FAA, las aerolíneas y las aduanas, y te ayuda a hacer la maleta con herramientas gratuitas.",
  facts: [
    ["Qué es", "Un buscador gratuito de «¿puedo llevar esto en el avión?», herramientas para hacer la maleta y guías de equipaje por aerolínea"],
    ["Para quién", "Para cualquiera que vuele: desde quien viaja por primera vez hasta viajeros frecuentes, familias y estudiantes"],
    ["Qué incluye", "284 objetos, 68 guías, medidas de equipaje de mano de 35 aerolíneas y notas de aduana de 8 países de destino"],
    ["Fuentes", "TSA, FAA, CBP, normativa IATA de mercancías peligrosas, AESA y páginas oficiales de aerolíneas y aduanas"],
    ["Precio", "Gratis y sin registro. Se financia con anuncios y enlaces de afiliado, que nunca cambian una respuesta"],
    ["En línea desde", "2026"],
    ["Quién está detrás", "Un proyecto pequeño e independiente, sin relación con la TSA, ningún gobierno ni ninguna aerolínea"],
  ],
  visionH2: "Nuestra visión",
  vision: [
    "Queremos que llegues al control de seguridad tranquilo, sabiendo que todo lo que llevas está permitido. Sin sustos en la cinta de rayos X, sin regalos requisados y sin rehacer la maleta en el mostrador.",
    "Las normas existen, pero están repartidas entre webs oficiales, la letra pequeña de cada aerolínea y las páginas de aduanas, casi siempre en lenguaje jurídico. Nuestra visión es dar una respuesta clara para cada objeto, en tu idioma, con la fuente oficial a un clic para que puedas comprobarla.",
  ],
  helpsH2: "Cómo te ayuda BringOnPlane",
  helpsIntro: "Cada herramienta responde a una duda real antes de volar. Todas son gratuitas y funcionan sin cuenta.",
  services: [
    { path: "/", title: "Buscador de objetos", desc: "Escribe un objeto y ve al instante si puede ir en cabina, en bodega, en ambas o en ninguna, con los límites que aplican y la norma oficial." },
    { path: "/packing-list-generator/", title: "Generador de lista de equipaje", desc: "Indica destino, duración y tipo de viaje y recibe una lista que ya marca lo que no puede ir en cabina." },
    { path: "/carry-on-size-checker/", title: "Comprobador de medidas de equipaje de mano", desc: "Introduce las medidas de tu maleta o mochila y comprueba cuáles de las 35 aerolíneas la aceptan en cabina o como artículo personal." },
    { path: "/checklist/", title: "Lista de comprobación", desc: "Una lista imprimible para que líquidos, baterías y documentos vayan en la maleta correcta." },
    { path: "/compare/", title: "Comparar dos objetos", desc: "Pon dos objetos frente a frente, por ejemplo una batería externa y un portátil, y mira en qué se diferencian sus normas." },
    { path: "/flights/", title: "Normas de equipaje por aerolínea", desc: "Franquicias de equipaje de mano y facturado, y normas especiales de las grandes aerolíneas, en un solo sitio." },
    { path: "/countries/", title: "Aduanas por país", desc: "Qué puedes entrar en 8 países de destino, con franquicias y alimentos prohibidos." },
    { path: "/guides/", title: "Guías de viaje", desc: "68 guías a fondo sobre temas complicados: líquidos, medicamentos, baterías externas o viajar con comida." },
  ],
  openTool: "Abrir",
  founderH2: "Quién está detrás de BringOnPlane",
  founderBody:
    "BringOnPlane es un proyecto pequeño e independiente, sin una gran redacción detrás. El responsable de la web escribe cada ficha de objeto y cada guía, las contrasta con las páginas oficiales de la TSA, la FAA, la CBP y las aerolíneas que enlaza, y las mantiene al día.",
  founderVisionH3: "La visión del fundador",
  founderSignature: "Fundador de BringOnPlane",
  reviewTitle: "Cómo lo revisamos",
  reviewBody: `Antes de publicarse, cada guía se contrasta con fuentes primarias como <strong class="text-ink">TSA.gov</strong>, <strong class="text-ink">FAA.gov</strong>, la <strong class="text-ink">normativa IATA de mercancías peligrosas</strong> y las páginas oficiales de equipaje de las aerolíneas. Se revisan de forma periódica y lo antes posible cuando cambia una norma importante. ¿Ves algo desactualizado? Escríbenos a ${ERR}.`,
  voicesH2: "Cómo ha ayudado BringOnPlane a los viajeros",
  voicesIntro: "Opiniones reales de viajeros que usaron BringOnPlane antes de su viaje.",
  voicesEmpty: "Estamos reuniendo experiencias de viajeros. ¿Te ayudó BringOnPlane a hacer la maleta, a no perder un objeto en el control o a ahorrarte un cargo? Nos encantaría saberlo.",
  voicesCta: "Cuéntanos tu experiencia",
  voicesPolicy: "Solo publicamos opiniones reales y con permiso de quien las escribe. Nunca pagamos por reseñas, nunca las escribimos nosotros y nunca mostramos estrellas que no podamos respaldar.",
  faqH2: "Preguntas sobre BringOnPlane",
  faq: [
    { q: "¿Qué es BringOnPlane?", a: "BringOnPlane es una web gratuita que te dice si un objeto puede ir en el equipaje de mano o en la maleta facturada. Incluye 284 objetos, normas de equipaje de aerolíneas y notas de aduana de 8 países." },
    { q: "¿BringOnPlane es gratis?", a: "Sí. Todas las herramientas y guías son gratuitas y no piden cuenta. La web se mantiene con anuncios y enlaces de afiliado; una comisión nunca cambia si algo está permitido." },
    { q: "¿BringOnPlane es la web oficial de la TSA o de AENA?", a: "No. BringOnPlane es independiente y no tiene relación con la TSA, AENA, ningún gobierno ni ninguna aerolínea. Cada respuesta enlaza la fuente oficial, y la última palabra la tiene siempre el personal del control de seguridad." },
    { q: "¿De dónde sale la información?", a: "De fuentes primarias: TSA, FAA, CBP, la normativa IATA de mercancías peligrosas, AESA, las páginas de equipaje de cada aerolínea y las aduanas de cada país de destino." },
    { q: "¿Cada cuánto se actualiza?", a: "Las páginas se revisan periódicamente y se actualizan lo antes posible tras un cambio oficial, como los nuevos límites para baterías externas." },
    { q: "¿Cómo aviso de un error?", a: "Escribe a errors@bringonplane.com indicando la página y qué ha cambiado. Lo comprobamos con la fuente oficial y lo corregimos rápido." },
  ],
};

const fr: AboutDict = {
  glanceH2: "BringOnPlane en bref",
  glanceLead:
    "BringOnPlane (bringonplane.com) est un site gratuit qui indique aux voyageurs si un objet est autorisé en bagage cabine ou en soute, d’après les règles de la TSA, de la FAA, des compagnies aériennes et des douanes, et qui aide à préparer sa valise avec des outils gratuits.",
  facts: [
    ["Ce que c’est", "Un outil gratuit « Puis-je emporter ça dans l’avion ? », des outils pour faire sa valise et des fiches bagages par compagnie"],
    ["Pour qui", "Pour tous ceux qui prennent l’avion : premier vol, grands voyageurs, familles, étudiants"],
    ["Contenu", "284 objets, 68 guides, dimensions cabine de 35 compagnies, informations douanières pour 8 pays de destination"],
    ["Sources", "TSA, FAA, CBP, réglementation IATA des marchandises dangereuses, DGAC, pages officielles des compagnies et des douanes"],
    ["Prix", "Gratuit, sans inscription. Financé par la publicité et des liens affiliés, qui ne modifient jamais une réponse"],
    ["En ligne depuis", "2026"],
    ["Qui le gère", "Un petit projet indépendant, sans lien avec la TSA, un gouvernement ou une compagnie aérienne"],
  ],
  visionH2: "Notre vision",
  vision: [
    "Nous voulons que chaque voyageur arrive au contrôle de sûreté serein, en sachant que tout ce qu’il transporte est autorisé. Pas de mauvaise surprise au tapis, pas de cadeau confisqué, pas de valise à refaire au comptoir.",
    "Les règles existent, mais elles sont éparpillées entre sites officiels, petites lignes des compagnies et pages des douanes, souvent dans un jargon juridique. Notre vision : une réponse claire pour chaque objet, dans votre langue, avec la source officielle à portée de clic pour vérifier par vous-même.",
  ],
  helpsH2: "Comment BringOnPlane aide les voyageurs",
  helpsIntro: "Chaque outil répond à une question qu’on se pose vraiment avant de partir. Tous sont gratuits et fonctionnent sans compte.",
  services: [
    { path: "/", title: "Vérificateur d’objets", desc: "Tapez un objet et voyez tout de suite s’il passe en cabine, en soute, dans les deux ou nulle part, avec les limites et la règle officielle." },
    { path: "/packing-list-generator/", title: "Générateur de liste de bagages", desc: "Indiquez la destination, la durée et le type de voyage pour obtenir une liste qui signale déjà ce qui est interdit en cabine." },
    { path: "/carry-on-size-checker/", title: "Vérificateur de taille de bagage cabine", desc: "Saisissez les dimensions de votre sac et voyez lesquelles des 35 compagnies l’acceptent en cabine ou comme accessoire personnel." },
    { path: "/checklist/", title: "Check-list de voyage", desc: "Une check-list à imprimer pour ranger liquides, batteries et papiers dans le bon bagage." },
    { path: "/compare/", title: "Comparer deux objets", desc: "Mettez deux objets côte à côte, par exemple une batterie externe et un ordinateur portable, pour voir ce qui change." },
    { path: "/flights/", title: "Règles bagages des compagnies", desc: "Franchises cabine et soute et règles particulières des grandes compagnies, réunies au même endroit." },
    { path: "/countries/", title: "Douane par pays", desc: "Ce que vous pouvez faire entrer dans 8 pays de destination, franchises et aliments interdits compris." },
    { path: "/guides/", title: "Guides de voyage", desc: "68 guides détaillés sur les sujets épineux : liquides, médicaments, batteries externes, nourriture en voyage." },
  ],
  openTool: "Ouvrir",
  founderH2: "Qui est derrière BringOnPlane",
  founderBody:
    "BringOnPlane est un petit projet indépendant, sans grande rédaction derrière lui. Le responsable du site rédige chaque fiche objet et chaque guide, les vérifie à partir des pages officielles de la TSA, de la FAA, de la CBP et des compagnies qui y sont liées, et les tient à jour.",
  founderVisionH3: "La vision du fondateur",
  founderSignature: "Fondateur de BringOnPlane",
  reviewTitle: "Notre méthode de vérification",
  reviewBody: `Avant publication, chaque guide est vérifié à partir de sources primaires, dont <strong class="text-ink">TSA.gov</strong>, <strong class="text-ink">FAA.gov</strong>, la <strong class="text-ink">réglementation IATA des marchandises dangereuses</strong> et les pages bagages officielles des compagnies. Ils sont revus régulièrement, et au plus vite après un changement de réglementation important. Une information vous semble dépassée ? Écrivez à ${ERR}.`,
  voicesH2: "Ce que BringOnPlane a changé pour des voyageurs",
  voicesIntro: "Des retours authentiques de voyageurs qui ont utilisé BringOnPlane avant de partir.",
  voicesEmpty: "Nous recueillons en ce moment les témoignages de voyageurs. BringOnPlane vous a aidé à faire votre valise, à garder un objet au contrôle ou à éviter des frais ? Racontez-nous.",
  voicesCta: "Partager votre témoignage",
  voicesPolicy: "Nous ne publions que de vrais témoignages, avec l’accord de leur auteur. Nous n’achetons jamais d’avis, n’en rédigeons jamais nous-mêmes et n’affichons aucune note que nous ne pourrions pas justifier.",
  faqH2: "Questions sur BringOnPlane",
  faq: [
    { q: "Qu’est-ce que BringOnPlane ?", a: "BringOnPlane est un site gratuit qui vous dit si un objet peut aller en bagage cabine ou en soute. Il couvre 284 objets, les règles bagages des compagnies et la douane de 8 pays." },
    { q: "BringOnPlane est-il gratuit ?", a: "Oui. Tous les outils et guides sont gratuits et sans compte. Le site vit de la publicité et de liens affiliés ; une commission ne change jamais le fait qu’un objet soit autorisé ou non." },
    { q: "BringOnPlane est-il un site officiel de la TSA ou de la DGAC ?", a: "Non. BringOnPlane est indépendant et sans lien avec la TSA, la DGAC, un gouvernement ou une compagnie aérienne. Chaque réponse renvoie à la source officielle, et l’agent de sûreté a toujours le dernier mot." },
    { q: "D’où viennent les informations ?", a: "De sources primaires : TSA, FAA, CBP, réglementation IATA des marchandises dangereuses, DGAC, pages bagages des compagnies et douanes de chaque pays de destination." },
    { q: "À quelle fréquence le contenu est-il mis à jour ?", a: "Les pages sont revues régulièrement et mises à jour au plus vite après un changement officiel, comme les nouvelles limites pour les batteries externes." },
    { q: "Comment signaler une erreur ?", a: "Écrivez à errors@bringonplane.com en indiquant la page et ce qui a changé. Nous vérifions auprès de la source officielle et corrigeons rapidement." },
  ],
};

const it: AboutDict = {
  glanceH2: "BringOnPlane in breve",
  glanceLead:
    "BringOnPlane (bringonplane.com) è un sito gratuito che dice a chi vola se un oggetto è ammesso nel bagaglio a mano o in stiva, in base alle regole di TSA, FAA, compagnie aeree e dogane, e aiuta a preparare la valigia con strumenti gratuiti.",
  facts: [
    ["Cos’è", "Un controllo gratuito «Posso portarlo in aereo?», strumenti per fare la valigia e schede bagagli per compagnia"],
    ["Per chi", "Per chiunque voli: dal primo viaggio a chi prende l’aereo spesso, famiglie e studenti"],
    ["Cosa contiene", "284 oggetti, 68 guide, misure del bagaglio a mano di 35 compagnie, note doganali per 8 paesi di destinazione"],
    ["Fonti", "TSA, FAA, CBP, regolamento IATA sulle merci pericolose, norme UE, pagine ufficiali di compagnie e dogane"],
    ["Costo", "Gratis, senza registrazione. Si sostiene con pubblicità e link di affiliazione, che non cambiano mai una risposta"],
    ["Online dal", "2026"],
    ["Chi lo gestisce", "Un piccolo progetto indipendente, senza legami con la TSA, governi o compagnie aeree"],
  ],
  visionH2: "La nostra visione",
  vision: [
    "Vogliamo che chiunque arrivi ai controlli di sicurezza tranquillo, sapendo che tutto ciò che ha in valigia è consentito. Nessuna sorpresa al nastro, nessun regalo sequestrato, nessuna valigia da rifare al banco.",
    "Le regole ci sono, ma sono sparse tra siti istituzionali, clausole delle compagnie e pagine delle dogane, spesso in burocratese. La nostra visione è una risposta chiara per ogni oggetto, nella tua lingua, con la fonte ufficiale a un clic per verificarla da te.",
  ],
  helpsH2: "Come BringOnPlane aiuta chi viaggia",
  helpsIntro: "Ogni strumento risponde a una domanda che ci si fa davvero prima di partire. Sono tutti gratuiti e funzionano senza account.",
  services: [
    { path: "/", title: "Verifica oggetti", desc: "Scrivi un oggetto e scopri subito se va nel bagaglio a mano, in stiva, in entrambi o in nessuno, con i limiti e la regola ufficiale." },
    { path: "/packing-list-generator/", title: "Generatore di lista bagagli", desc: "Indica meta, durata e tipo di viaggio e ottieni una lista che segnala già cosa non può salire in cabina." },
    { path: "/carry-on-size-checker/", title: "Verifica misure bagaglio a mano", desc: "Inserisci le misure della borsa e scopri quali delle 35 compagnie la accettano in cabina o come oggetto personale." },
    { path: "/checklist/", title: "Checklist di viaggio", desc: "Una checklist da stampare per mettere liquidi, batterie e documenti nel bagaglio giusto." },
    { path: "/compare/", title: "Confronta due oggetti", desc: "Metti due oggetti a confronto, ad esempio power bank e portatile, per vedere come cambiano le regole." },
    { path: "/flights/", title: "Regole bagagli delle compagnie", desc: "Franchigie per bagaglio a mano e in stiva e regole speciali delle principali compagnie, in un solo posto." },
    { path: "/countries/", title: "Dogana per paese", desc: "Cosa puoi portare in 8 paesi di destinazione, con franchigie e alimenti vietati." },
    { path: "/guides/", title: "Guide di viaggio", desc: "68 guide approfondite sui temi più delicati: liquidi, farmaci, power bank e cibo in viaggio." },
  ],
  openTool: "Apri",
  founderH2: "Chi c’è dietro BringOnPlane",
  founderBody:
    "BringOnPlane è un piccolo progetto indipendente, senza una grande redazione alle spalle. Il gestore del sito scrive ogni scheda e ogni guida, le controlla sulle pagine ufficiali di TSA, FAA, CBP e delle compagnie aeree citate e le tiene aggiornate.",
  founderVisionH3: "La visione del fondatore",
  founderSignature: "Fondatore di BringOnPlane",
  reviewTitle: "Come verifichiamo",
  reviewBody: `Prima della pubblicazione ogni guida viene controllata su fonti primarie, tra cui <strong class="text-ink">TSA.gov</strong>, <strong class="text-ink">FAA.gov</strong>, il <strong class="text-ink">regolamento IATA sulle merci pericolose</strong> e le pagine ufficiali bagagli delle compagnie. Le guide vengono riviste periodicamente e il prima possibile dopo un cambio di normativa importante. Hai trovato un’informazione superata? Scrivi a ${ERR}.`,
  voicesH2: "Come BringOnPlane ha aiutato chi viaggia",
  voicesIntro: "Opinioni vere di viaggiatori che hanno usato BringOnPlane prima di partire.",
  voicesEmpty: "Stiamo raccogliendo le esperienze di chi viaggia. BringOnPlane ti ha aiutato a fare la valigia, a non farti sequestrare qualcosa o a evitare un costo extra? Raccontacelo.",
  voicesCta: "Racconta la tua esperienza",
  voicesPolicy: "Pubblichiamo solo opinioni vere e con il permesso di chi le scrive. Non paghiamo recensioni, non le scriviamo noi e non mostriamo stelle che non possiamo dimostrare.",
  faqH2: "Domande su BringOnPlane",
  faq: [
    { q: "Che cos’è BringOnPlane?", a: "BringOnPlane è un sito gratuito che ti dice se un oggetto può andare nel bagaglio a mano o in stiva. Copre 284 oggetti, le regole bagagli delle compagnie e la dogana di 8 paesi." },
    { q: "BringOnPlane è gratuito?", a: "Sì. Tutti gli strumenti e le guide sono gratis e senza account. Il sito si sostiene con pubblicità e link di affiliazione; una commissione non cambia mai se un oggetto è ammesso." },
    { q: "BringOnPlane è il sito ufficiale della TSA o dell’ENAC?", a: "No. BringOnPlane è indipendente e non ha legami con TSA, ENAC, governi o compagnie aeree. Ogni risposta rimanda alla fonte ufficiale, e l’ultima parola spetta sempre al personale dei controlli." },
    { q: "Da dove arrivano le informazioni?", a: "Da fonti primarie: TSA, FAA, CBP, regolamento IATA sulle merci pericolose, norme UE, pagine bagagli delle compagnie e dogane dei paesi di destinazione." },
    { q: "Ogni quanto vengono aggiornate?", a: "Le pagine vengono riviste periodicamente e aggiornate appena possibile dopo una modifica ufficiale, come i nuovi limiti per i power bank." },
    { q: "Come segnalo un errore?", a: "Scrivi a errors@bringonplane.com indicando la pagina e cosa è cambiato. Verifichiamo sulla fonte ufficiale e correggiamo in fretta." },
  ],
};

const pt: AboutDict = {
  glanceH2: "BringOnPlane em resumo",
  glanceLead:
    "O BringOnPlane (bringonplane.com) é um site gratuito que mostra se um item pode ir na bagagem de mão ou na bagagem despachada, com base nas regras da TSA, da FAA, da ANAC, das companhias aéreas e da alfândega, e ajuda a fazer a mala com ferramentas gratuitas.",
  facts: [
    ["O que é", "Um verificador gratuito de “posso levar isso no avião?”, ferramentas para fazer a mala e guias de bagagem por companhia"],
    ["Para quem", "Para quem vai voar: do primeiro voo a quem viaja sempre, famílias e estudantes"],
    ["O que cobre", "284 itens, 68 guias, medidas de bagagem de mão de 35 companhias e regras de alfândega de 8 países de destino"],
    ["Fontes", "TSA, FAA, CBP, regulamento IATA de artigos perigosos, ANAC e páginas oficiais de companhias aéreas e alfândegas"],
    ["Custo", "Grátis e sem cadastro. Mantido por anúncios e links de afiliado, que nunca mudam uma resposta"],
    ["No ar desde", "2026"],
    ["Quem mantém", "Um projeto pequeno e independente, sem vínculo com a TSA, governos ou companhias aéreas"],
  ],
  visionH2: "Nossa visão",
  vision: [
    "Queremos que você chegue à inspeção de segurança tranquilo, sabendo que tudo na sua mala é permitido. Sem susto no raio-x, sem presente apreendido e sem ter que refazer a mala no balcão.",
    "As regras existem, mas estão espalhadas entre sites de órgãos públicos, letras miúdas das companhias e páginas da alfândega, quase sempre em linguagem jurídica. Nossa visão é dar uma resposta clara para cada item, no seu idioma, com a fonte oficial a um clique para você conferir.",
  ],
  helpsH2: "Como o BringOnPlane ajuda quem viaja",
  helpsIntro: "Cada ferramenta responde a uma dúvida real antes do voo. Todas são gratuitas e funcionam sem conta.",
  services: [
    { path: "/", title: "Verificador de itens", desc: "Digite um item e veja na hora se ele pode ir na bagagem de mão, na despachada, nas duas ou em nenhuma, com os limites e a regra oficial." },
    { path: "/packing-list-generator/", title: "Gerador de lista de mala", desc: "Informe destino, duração e tipo de viagem e receba uma lista que já marca o que não pode ir na cabine." },
    { path: "/carry-on-size-checker/", title: "Verificador de tamanho da bagagem de mão", desc: "Informe as medidas da mala ou mochila e veja quais das 35 companhias aceitam como bagagem de mão ou item pessoal." },
    { path: "/checklist/", title: "Checklist de viagem", desc: "Uma checklist para imprimir e colocar líquidos, baterias e documentos na mala certa." },
    { path: "/compare/", title: "Comparar dois itens", desc: "Coloque dois itens lado a lado, como power bank e notebook, e veja o que muda nas regras." },
    { path: "/flights/", title: "Regras de bagagem das companhias", desc: "Franquias de bagagem de mão e despachada e regras especiais das principais companhias, num só lugar." },
    { path: "/countries/", title: "Alfândega por país", desc: "O que você pode levar para 8 países de destino, incluindo cotas de isenção e alimentos proibidos." },
    { path: "/guides/", title: "Guias de viagem", desc: "68 guias completos sobre temas difíceis: líquidos, remédios, power banks e viajar com comida." },
  ],
  openTool: "Abrir",
  founderH2: "Quem está por trás do BringOnPlane",
  founderBody:
    "O BringOnPlane é um projeto pequeno e independente, sem uma grande redação por trás. O responsável pelo site escreve cada página de item e cada guia, confere tudo nas páginas oficiais da TSA, da FAA, da CBP e das companhias aéreas citadas e mantém o conteúdo atualizado.",
  founderVisionH3: "A visão do fundador",
  founderSignature: "Fundador do BringOnPlane",
  reviewTitle: "Como conferimos",
  reviewBody: `Antes de ser publicado, cada guia é conferido em fontes primárias, como <strong class="text-ink">TSA.gov</strong>, <strong class="text-ink">FAA.gov</strong>, o <strong class="text-ink">regulamento IATA de artigos perigosos</strong> e as páginas oficiais de bagagem das companhias. Os guias são revisados periodicamente e o quanto antes após uma mudança importante nas regras. Viu algo desatualizado? Escreva para ${ERR}.`,
  voicesH2: "Como o BringOnPlane já ajudou viajantes",
  voicesIntro: "Relatos reais de viajantes que usaram o BringOnPlane antes de viajar.",
  voicesEmpty: "Estamos reunindo relatos de viajantes. O BringOnPlane ajudou você a fazer a mala, a não perder um item na inspeção ou a evitar uma taxa? Conte pra gente.",
  voicesCta: "Contar minha experiência",
  voicesPolicy: "Só publicamos relatos reais e com autorização de quem escreveu. Nunca pagamos por avaliações, nunca escrevemos avaliações nós mesmos e nunca mostramos estrelas que não podemos comprovar.",
  faqH2: "Perguntas sobre o BringOnPlane",
  faq: [
    { q: "O que é o BringOnPlane?", a: "O BringOnPlane é um site gratuito que mostra se um item pode ir na bagagem de mão ou na despachada. Ele cobre 284 itens, regras de bagagem das companhias e alfândega de 8 países, em ." },
    { q: "O BringOnPlane é grátis?", a: "Sim. Todas as ferramentas e guias são grátis e não pedem cadastro. O site é mantido por anúncios e links de afiliado; uma comissão nunca muda se um item é permitido." },
    { q: "O BringOnPlane é o site oficial da TSA ou da ANAC?", a: "Não. O BringOnPlane é independente e não tem vínculo com a TSA, a ANAC, governos ou companhias aéreas. Cada resposta indica a fonte oficial, e a decisão final é sempre do agente da inspeção de segurança." },
    { q: "De onde vêm as informações?", a: "De fontes primárias: TSA, FAA, CBP, regulamento IATA de artigos perigosos, ANAC, páginas de bagagem das companhias e alfândegas de cada país de destino." },
    { q: "Com que frequência o conteúdo é atualizado?", a: "As páginas são revisadas periodicamente e atualizadas o quanto antes após uma mudança oficial, como os novos limites para power banks." },
    { q: "Como aviso sobre um erro?", a: "Envie um e-mail para errors@bringonplane.com com a página e o que mudou. Conferimos na fonte oficial e corrigimos rápido." },
  ],
};

const ja: AboutDict = {
  glanceH2: "BringOnPlaneとは",
  glanceLead:
    "BringOnPlane（bringonplane.com）は、TSA・FAA・国土交通省・各航空会社・各国税関のルールをもとに、その品物を機内持ち込みや預け入れ手荷物にできるかを調べられる無料サイトです。持ち物リスト作成などの無料ツールで荷造りもサポートします。",
  facts: [
    ["サービス内容", "「これ、飛行機に持ち込める？」がわかる無料チェッカー、荷造りツール、航空会社別の手荷物ガイド"],
    ["対象", "初めて飛行機に乗る人から出張の多い人、家族旅行、留学生まで、飛行機を使うすべての人"],
    ["収録内容", "284品目、68本のガイド、35社の機内持ち込みサイズ、渡航先8か国の税関情報"],
    ["情報源", "TSA、FAA、CBP、IATA危険物規則、国土交通省、航空会社・税関の公式ページ"],
    ["料金", "無料・登録不要。広告とアフィリエイトリンクで運営していますが、可否の判定が変わることはありません"],
    ["公開", "2026年"],
    ["運営", "TSA・政府機関・航空会社とは関係のない、小規模な個人運営の独立プロジェクト"],
  ],
  visionH2: "私たちのビジョン",
  vision: [
    "保安検査場に向かうとき、「カバンの中身は全部大丈夫」と安心していられること。X線検査で呼び止められたり、お土産を没収されたり、カウンターで荷物を詰め直したりすることのない旅を目指しています。",
    "ルール自体はありますが、政府のサイト、航空会社の細かな規約、税関のページに分かれていて、しかも難しい言葉で書かれています。品物ごとに、母国語で、はっきりした答えを。そして公式の情報源にワンクリックで確かめられること。それが私たちのビジョンです。",
  ],
  helpsH2: "BringOnPlaneでできること",
  helpsIntro: "どのツールも、出発前に実際によく浮かぶ疑問に答えるためのものです。すべて無料で、アカウントも必要ありません。",
  services: [
    { path: "/", title: "持ち込み可否チェッカー", desc: "品物の名前を入れるだけで、機内持ち込み・預け入れ・両方OK・どちらも不可のどれかがすぐわかります。制限量や根拠となる公式ルールも表示します。" },
    { path: "/packing-list-generator/", title: "持ち物リスト自動作成", desc: "行き先・日数・旅行のタイプを選ぶと、機内に持ち込めない物にあらかじめ印のついた持ち物リストができます。" },
    { path: "/carry-on-size-checker/", title: "機内持ち込みサイズチェッカー", desc: "バッグの寸法を入れると、35社のうちどの航空会社で機内持ち込み手荷物や身の回り品として認められるかがわかります。" },
    { path: "/checklist/", title: "持ち物チェックリスト", desc: "液体・バッテリー・書類を正しいバッグに入れるための、印刷できるチェックリストです。" },
    { path: "/compare/", title: "2つの品目を比較", desc: "モバイルバッテリーとノートPCなど、2つの品物を並べてルールの違いを確認できます。" },
    { path: "/flights/", title: "航空会社の手荷物ルール", desc: "主要航空会社の機内持ち込み・受託手荷物の規定や特別ルールをまとめて確認できます。" },
    { path: "/countries/", title: "国別の税関情報", desc: "渡航先8か国に持ち込めるもの、免税範囲、持ち込み禁止の食品などをまとめています。" },
    { path: "/guides/", title: "旅行ガイド", desc: "液体物、薬、モバイルバッテリー、食べ物の持ち込みなど、迷いやすいテーマを68本のガイドで詳しく解説しています。" },
  ],
  openTool: "開く",
  founderH2: "BringOnPlaneの運営について",
  founderBody:
    "BringOnPlaneは小規模な独立プロジェクトで、大きな編集チームはありません。品目ページやガイドはすべてサイト運営者が自ら執筆し、ページ内でリンクしているTSA・FAA・CBP・航空会社の公式ページと照らし合わせて確認し、更新しています。",
  founderVisionH3: "創設者のビジョン",
  founderSignature: "BringOnPlane 創設者",
  reviewTitle: "確認の方法",
  reviewBody: `すべてのガイドは、公開前に<strong class="text-ink">TSA.gov</strong>、<strong class="text-ink">FAA.gov</strong>、<strong class="text-ink">IATA危険物規則</strong>、各航空会社の公式手荷物ページなどの一次情報と照合しています。定期的に見直すほか、大きな規則変更があればできるだけ早く反映します。古い情報に気づいたら ${ERR} までお知らせください。`,
  voicesH2: "BringOnPlaneを使った旅行者の声",
  voicesIntro: "出発前にBringOnPlaneを使った旅行者から届いた、実際の声です。",
  voicesEmpty: "現在、旅行者の皆さんの体験談を集めています。荷造りが楽になった、保安検査で没収されずに済んだ、追加料金を避けられた――そんな経験があれば、ぜひ教えてください。",
  voicesCta: "体験談を送る",
  voicesPolicy: "掲載するのは、ご本人の許可をいただいた実際の声だけです。レビューを買ったり、自分たちで書いたりすることはなく、裏付けのない星評価も表示しません。",
  faqH2: "BringOnPlaneについてのよくある質問",
  faq: [
    { q: "BringOnPlaneとは何ですか？", a: "品物を機内持ち込みや預け入れ手荷物にできるかを調べられる無料サイトです。284品目、航空会社の手荷物ルール、8か国の税関情報を掲載しています。" },
    { q: "BringOnPlaneは無料ですか？", a: "はい。ツールもガイドもすべて無料で、登録も不要です。広告とアフィリエイトリンクで運営していますが、報酬によって持ち込み可否の判定が変わることはありません。" },
    { q: "BringOnPlaneはTSAや国土交通省の公式サイトですか？", a: "いいえ。TSA・国土交通省・政府機関・航空会社とは関係のない独立したサイトです。各回答には公式の情報源へのリンクがあり、最終的な判断は常に保安検査員が行います。" },
    { q: "情報はどこから得ていますか？", a: "TSA、FAA、CBP、IATA危険物規則、国土交通省、各航空会社の手荷物ページ、渡航先各国の税関といった一次情報です。" },
    { q: "情報はどのくらいの頻度で更新されますか？", a: "定期的に見直しているほか、モバイルバッテリーの新しい制限のような公式ルールの変更があれば、できるだけ早く反映します。" },
    { q: "間違いを見つけたらどうすればいいですか？", a: "該当ページと変更点を添えて errors@bringonplane.com までメールしてください。公式の情報源で確認し、速やかに修正します。" },
  ],
};

const ko: AboutDict = {
  glanceH2: "한눈에 보는 BringOnPlane",
  glanceLead:
    "BringOnPlane(bringonplane.com)은 TSA, FAA, 국토교통부, 항공사, 각국 세관 규정을 바탕으로 물품을 기내에 들고 탈 수 있는지, 위탁 수하물로 부칠 수 있는지 알려 주는 무료 사이트입니다. 짐 목록 만들기 같은 무료 도구로 짐 싸기도 도와드립니다.",
  facts: [
    ["무엇인가요", "‘이거 비행기에 가져가도 되나?’를 확인하는 무료 검색, 짐 싸기 도구, 항공사별 수하물 안내"],
    ["누구를 위한가요", "첫 비행기 여행부터 출장이 잦은 분, 가족 여행객, 유학생까지 비행기를 타는 모든 분"],
    ["다루는 내용", "물품 284개, 가이드 68편, 항공사 35곳의 기내 반입 크기, 목적지 8개국의 세관 정보"],
    ["출처", "TSA, FAA, CBP, IATA 위험물 규정, 국토교통부, 항공사·세관 공식 페이지"],
    ["비용", "무료, 가입 불필요. 광고와 제휴 링크로 운영되며, 이 때문에 반입 가능 여부가 바뀌는 일은 없습니다"],
    ["서비스 시작", "2026년"],
    ["운영", "TSA, 정부 기관, 항공사와 관계없는 작은 독립 프로젝트"],
  ],
  visionH2: "우리의 비전",
  vision: [
    "보안검색대 앞에서 ‘가방 속 물건은 다 괜찮아’라고 마음 편히 설 수 있는 여행. 엑스레이에서 걸리거나, 선물을 압수당하거나, 카운터 앞에서 짐을 다시 싸는 일이 없도록 하는 것이 목표입니다.",
    "규정은 있지만 정부 사이트, 항공사 약관, 세관 안내에 흩어져 있고 대부분 어려운 법률 용어로 쓰여 있습니다. 물품마다 내 언어로 된 분명한 답을 주고, 누구나 직접 확인할 수 있도록 공식 출처를 바로 연결하는 것, 그것이 우리의 비전입니다.",
  ],
  helpsH2: "BringOnPlane이 여행자에게 주는 도움",
  helpsIntro: "모든 도구는 출발 전에 실제로 생기는 궁금증에 답하기 위해 만들었습니다. 전부 무료이며 계정 없이 쓸 수 있습니다.",
  services: [
    { path: "/", title: "기내 반입 검색", desc: "물품 이름만 입력하면 기내 반입, 위탁 수하물, 둘 다 가능, 둘 다 불가 중 무엇인지 바로 알 수 있습니다. 허용 한도와 근거가 되는 공식 규정도 함께 보여 줍니다." },
    { path: "/packing-list-generator/", title: "짐 목록 만들기", desc: "목적지, 기간, 여행 종류를 고르면 기내에 가져갈 수 없는 물품이 미리 표시된 짐 목록이 만들어집니다." },
    { path: "/carry-on-size-checker/", title: "기내 수하물 크기 확인", desc: "가방 크기를 입력하면 35개 항공사 중 어디에서 기내 수하물이나 개인 소지품으로 인정되는지 알 수 있습니다." },
    { path: "/checklist/", title: "짐 싸기 체크리스트", desc: "액체류, 배터리, 서류를 알맞은 가방에 넣도록 돕는, 인쇄할 수 있는 체크리스트입니다." },
    { path: "/compare/", title: "두 물품 비교", desc: "보조배터리와 노트북처럼 두 물품을 나란히 놓고 규정이 어떻게 다른지 확인할 수 있습니다." },
    { path: "/flights/", title: "항공사 수하물 규정", desc: "주요 항공사의 기내·위탁 수하물 허용량과 특별 규정을 한곳에서 볼 수 있습니다." },
    { path: "/countries/", title: "국가별 세관 정보", desc: "목적지 8개국에 가져갈 수 있는 물품, 면세 한도, 반입 금지 식품을 정리했습니다." },
    { path: "/guides/", title: "여행 가이드", desc: "액체류, 의약품, 보조배터리, 음식 반입처럼 헷갈리기 쉬운 주제를 68편의 가이드로 자세히 설명합니다." },
  ],
  openTool: "열기",
  founderH2: "BringOnPlane은 누가 운영하나요",
  founderBody:
    "BringOnPlane은 큰 편집팀 없이 운영되는 작은 독립 프로젝트입니다. 모든 물품 페이지와 가이드는 사이트 운영자가 직접 쓰고, 페이지에 연결된 TSA, FAA, CBP, 항공사 공식 페이지와 대조해 확인하며 최신 상태로 관리합니다.",
  founderVisionH3: "창립자의 비전",
  founderSignature: "BringOnPlane 창립자",
  reviewTitle: "검수 방식",
  reviewBody: `모든 가이드는 게시 전에 <strong class="text-ink">TSA.gov</strong>, <strong class="text-ink">FAA.gov</strong>, <strong class="text-ink">IATA 위험물 규정</strong>, 항공사 공식 수하물 페이지 같은 1차 자료와 대조합니다. 정기적으로 다시 확인하고, 중요한 규정이 바뀌면 최대한 빨리 반영합니다. 오래된 정보를 발견하셨다면 ${ERR}로 알려 주세요.`,
  voicesH2: "BringOnPlane이 도움이 된 여행자 이야기",
  voicesIntro: "출발 전에 BringOnPlane을 사용한 여행자들이 보내 준 실제 후기입니다.",
  voicesEmpty: "지금 여행자분들의 이야기를 모으고 있습니다. 짐 싸기가 쉬워졌거나, 보안검색에서 물건을 지켰거나, 추가 요금을 피하셨다면 꼭 들려주세요.",
  voicesCta: "후기 보내기",
  voicesPolicy: "본인의 허락을 받은 실제 후기만 싣습니다. 후기를 돈 주고 사거나 직접 써서 올리지 않으며, 근거 없는 별점도 표시하지 않습니다.",
  faqH2: "BringOnPlane에 대해 자주 묻는 질문",
  faq: [
    { q: "BringOnPlane은 어떤 사이트인가요?", a: "물품을 기내에 들고 탈 수 있는지, 위탁 수하물로 부칠 수 있는지 알려 주는 무료 사이트입니다. 물품 284개, 항공사 수하물 규정, 8개국 세관 정보를 제공합니다." },
    { q: "BringOnPlane은 무료인가요?", a: "네. 모든 도구와 가이드는 무료이며 가입도 필요 없습니다. 광고와 제휴 링크로 운영되지만, 수수료 때문에 반입 가능 여부가 달라지는 일은 없습니다." },
    { q: "BringOnPlane은 TSA나 국토교통부의 공식 사이트인가요?", a: "아닙니다. TSA, 국토교통부, 정부 기관, 항공사와 관계없는 독립 사이트입니다. 각 답변에는 공식 출처가 연결되어 있으며, 최종 판단은 언제나 보안검색 요원이 합니다." },
    { q: "정보는 어디에서 가져오나요?", a: "TSA, FAA, CBP, IATA 위험물 규정, 국토교통부, 항공사 수하물 페이지, 목적지 국가의 세관 등 1차 자료를 사용합니다." },
    { q: "정보는 얼마나 자주 업데이트되나요?", a: "정기적으로 다시 확인하며, 보조배터리 새 규정처럼 공식 규정이 바뀌면 최대한 빨리 반영합니다." },
    { q: "잘못된 정보를 발견하면 어떻게 하나요?", a: "해당 페이지와 바뀐 내용을 적어 errors@bringonplane.com으로 메일을 보내 주세요. 공식 출처로 확인한 뒤 빠르게 고칩니다." },
  ],
};

export const ABOUT_PAGE: Record<Lang, AboutDict> = { en, de, es, fr, it, pt, ja, ko };
