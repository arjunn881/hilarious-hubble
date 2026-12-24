/**
 * Italian (it) item prose — slug → translated regulatory copy.
 *
 * Sparse on purpose: see `./index.ts`. An item that is absent here, or an
 * entry that omits a field, renders the English source text. Fill this in item
 * by item; nothing else needs to change.
 *
 * Shape:
 *
 *   'aa-batteries': {
 *     carryOnReason: '…',
 *     carryOnConditions: ['…', '…'],
 *     checkedReason: '…',
 *     travelTips: ['…'],
 *   },
 *
 * Slugs must match `src/data/metadata-summary.json`.
 */
import type { ProseOverlay } from './index';

export const it: ProseOverlay = {
  'shaving-cream': {
    seoTitle: 'Schiuma da barba in aereo: bagaglio a mano e stiva (2026)',
    seoDescription: 'La schiuma da barba spray è consentita nel bagaglio a mano solo in flaconi fino a 100 ml (busta trasparente). Flaconi più grandi vanno in stiva secondo le regole ENAC e TSA 2026.',
    description: 'Regole ENAC, EASA e TSA per portare schiuma da barba spray, gel da rasatura e saponi solidi nel bagaglio a mano e in stiva.',
    carryOnReason: 'La schiuma da barba spray o in gel è ammessa nel bagaglio a mano solo in bombolette da massimo 100 ml (3,4 oz) inserite nella busta trasparente richiudibile da 1 litro.',
    checkedReason: 'Flaconi e bombolette di schiuma da barba in formato standard (superiori a 100 ml) devono viaggiare in stiva entro i limiti aerosol consentiti (fino a 500 ml per contenitore e 2 litri totali).',
    faq: [
      {
        question: 'Si può portare la schiuma da barba spray nel bagaglio a mano?',
        answer: 'Sì, la schiuma da barba in bomboletta spray o gel è consentita nel bagaglio a mano solo se il contenitore ha capacità nominale pari o inferiore a 100 ml e rientra nella bustina trasparente da 1 litro per i liquidi prevista da ENAC, EASA e TSA.',
      },
      {
        question: 'Dove mettere la bomboletta di schiuma da barba grande da 200 o 300 ml?',
        answer: 'Una bomboletta standard oltre i 100 ml verrà confiscata ai controlli di sicurezza se tenuta in cabina. Devi riporla nel bagaglio da stiva con il tappo protettivo ben chiuso, rispettando il limite aeronautico massimo di 500 ml per singolo spray da toeletta.',
      },
      {
        question: 'Il sapone da barba solido conta come liquido nei controlli in aeroporto?',
        answer: 'No, il sapone solido da barba in panetto o stick non è considerato liquido o crema, quindi può viaggiare nel bagaglio a mano in qualsiasi quantità senza dover essere inserito nella busta trasparente dei liquidi.',
      },
      {
        question: 'Posso portare insieme alla schiuma anche lamette usa e getta in cabina?',
        answer: 'Sì, i rasoi usa e getta e le testine multilama chiuse in cartuccia di plastica sono ammessi nel bagaglio a mano. Solo le lamette sciolte a doppio taglio per rasoi di sicurezza e i rasoi a mano libera devono viaggiare nel bagaglio da stiva.',
      },
    ],
  },
  'contact-lenses': {
    seoTitle: 'Lenti a contatto e liquido in aereo: regole bagaglio (2026)',
    seoDescription: 'Lenti a contatto e soluzione salina sono ammesse in cabina: i flaconi oltre 100 ml rientrano nelle esenzioni mediche dichiarandoli ai controlli di sicurezza (regole 2026).',
    description: 'Normativa aeroportuale per portare lenti a contatto giornaliere o mensili, portalenti e soluzione salina oltre i 100 ml in cabina e in stiva.',
    carryOnReason: 'Le lenti a contatto (giornaliere, mensili e con liquido nel portalenti) e le soluzioni saline mediche sono sempre consentite nel bagaglio a mano; i flaconi superiori a 100 ml vanno dichiarati al controllo come necessità medica.',
    checkedReason: 'Scorte extra di lenti a contatto e flaconi grandi di liquido disinfettante possono essere imbarcati nel bagaglio da stiva, ben sigillati in sacchetti anti-perdita.',
    faq: [
      {
        question: 'Si possono portare le lenti a contatto nel bagaglio a mano in aereo?',
        answer: 'Sì, le lenti a contatto giornaliere, mensili e il portalenti con liquido sono pienamente ammessi nel bagaglio a mano su tutti i voli nazionali e internazionali. Porta sempre almeno una scorta con te in cabina in caso di smarrimento o ritardo del bagaglio in stiva.',
      },
      {
        question: 'Il liquido per lenti a contatto oltre 100 ml passa i controlli di sicurezza?',
        answer: 'Sì, la soluzione salina o disinfettante per lenti a contatto è classificata da TSA ed ENAC come liquido medicale necessario, quindi flaconi superiori a 100 ml sono consentiti in cabina se dichiarati separatamente agli addetti al controllo raggi X.',
      },
      {
        question: 'I blister delle lenti giornaliere vanno messi nella bustina dei liquidi da 1 litro?',
        answer: 'Le singole fialette o blister di lenti giornaliere contengono pochissimi millilitri di soluzione e di solito passano senza problemi; riporre la scatolina nella bustina trasparente o con i farmaci velocizza comunque il passaggio negli aeroporti più rigidi.',
      },
      {
        question: 'Conviene portare le lenti e i colliri idratanti in cabina o in stiva?',
        answer: 'È consigliabile tenere lenti di ricambio, occhiali da vista e gocce umettanti monodose nel bagaglio a mano o sotto il sedile, perché l’aria secca in cabina può irritare gli occhi durante il volo e in stiva potrebbero subire ritardi.',
      },
    ],
  },
  'coin-cell-batteries': {
    seoDescription: "Sì, le batterie a bottone vanno nel bagaglio a mano. Quelle al litio sfuse, come la CR2032, sono vietate in stiva, salvo se inserite in un dispositivo.",
    whatIsThis: "Sì, puoi portare le batterie a bottone in aereo, ma quelle al litio sfuse, come la CR2032, solo nel bagaglio a mano. In stiva sono ammesse soltanto se inserite in un dispositivo, come un orologio, la chiave dell’auto o un localizzatore per bagagli.",
    carryOnReason: "Le batterie a bottone sono ammesse in cabina, comprese quelle al litio sfuse come la CR2032 o la CR2025. Proteggi i contatti con la confezione originale, del nastro adesivo o una bustina.",
    checkedReason: "Ammesse solo se inserite in un dispositivo. Le batterie a bottone al litio sfuse, come la CR2032, non possono viaggiare in stiva. Quelle alcaline, come la LR44, sì.",
    faq: [
      {
        question: "Si possono portare le batterie a bottone in aereo (2026)?",
        answer: "Sì. In cabina sono ammesse tutte le comuni batterie a bottone. In stiva dipende dal tipo: quelle al litio sfuse sono vietate, quelle alcaline sono consentite.",
      },
      {
        question: "Si possono portare le batterie a bottone nel bagaglio a mano?",
        answer: "Sì, anche sfuse come ricambio. Evita che si tocchino tra loro o che tocchino monete e chiavi, per non causare un cortocircuito.",
      },
      {
        question: "Si possono mettere le batterie a bottone nella valigia in stiva?",
        answer: "Quelle al litio, come la CR2032, solo dentro un dispositivo. La FAA, l’autorità dell’aviazione statunitense, impone di tenere in cabina quelle sfuse. Quelle alcaline, come la LR44, possono viaggiare in entrambi i bagagli.",
      },
      {
        question: "Come capisco se la mia batteria a bottone è al litio?",
        answer: "Guarda la sigla: i modelli che iniziano con CR, come CR2032, CR2025 o CR2016, sono al litio. Quelli che iniziano con LR, come la LR44, sono alcalini.",
      },
      {
        question: "Cosa accade ai controlli di sicurezza con Batterie a bottone?",
        answer: "Se gli addetti aeroportuali individuano Batterie a bottone ai raggi X, il bagaglio potrà essere sottoposto a verifica manuale. La decisione definitiva spetta al personale di sicurezza.",
      },
      {
        question: "Le regole per Batterie a bottone variano sui voli internazionali?",
        answer: "In Europa vigono gli standard EASA/ENAC per gli articoli di categoria Elettronica. Verificate sempre le politiche specifiche della vostra compagnia di volo.",
      },
    ],
  },
  'rechargeable-batteries': {
    seoDescription: "Sì, le batterie ricaricabili vanno nel bagaglio a mano. Quelle agli ioni di litio sfuse sono vietate in stiva; le NiMH (AA, AAA) sono ammesse in entrambi.",
    whatIsThis: "Sì, puoi portare le batterie ricaricabili in aereo. Quelle agli ioni di litio sfuse viaggiano solo nel bagaglio a mano. Le NiMH e NiCd, cioè le comuni AA e AAA ricaricabili, possono andare anche in stiva.",
    carryOnReason: "Le batterie ricaricabili sono ammesse in cabina, sia quelle agli ioni di litio sia le NiMH e NiCd. Riponi quelle sfuse in una custodia, con del nastro sui contatti o in bustine separate, per evitare cortocircuiti.",
    checkedReason: "Le batterie agli ioni di litio sfuse sono vietate in stiva. Le NiMH e NiCd sono consentite se i contatti sono protetti dai cortocircuiti.",
    faq: [
      {
        question: "Si possono portare le batterie ricaricabili in aereo (2026)?",
        answer: "Sì. Conta il tipo: quelle agli ioni di litio sfuse solo in cabina, le NiMH e NiCd in cabina o in stiva.",
      },
      {
        question: "Si possono portare le batterie ricaricabili nel bagaglio a mano?",
        answer: "Sì, ed è la soluzione più semplice per qualsiasi batteria ricaricabile. Tieni separate quelle sfuse, in modo che i contatti non si tocchino.",
      },
      {
        question: "Si possono mettere le batterie ricaricabili nella valigia in stiva?",
        answer: "Quelle agli ioni di litio sfuse no, perché possono prendere fuoco nella stiva. Le NiMH e NiCd sì. Un dispositivo imbarcato con la batteria al litio inserita deve essere completamente spento e protetto dagli urti.",
      },
      {
        question: "Come capisco che tipo di batteria ricaricabile ho?",
        answer: "Leggi l’etichetta: «Li-ion» indica gli ioni di litio, «NiMH» o «Ni-MH» il nichel-metallo idruro. Se non si legge, porta la batteria in cabina.",
      },
      {
        question: "Cosa accade ai controlli di sicurezza con Batterie ricaricabili?",
        answer: "Se gli addetti aeroportuali individuano Batterie ricaricabili ai raggi X, il bagaglio potrà essere sottoposto a verifica manuale. La decisione definitiva spetta al personale di sicurezza.",
      },
      {
        question: "Le regole per Batterie ricaricabili variano sui voli internazionali?",
        answer: "In Europa vigono gli standard EASA/ENAC per gli articoli di categoria Elettronica. Verificate sempre le politiche specifiche della vostra compagnia di volo.",
      },
    ],
  },
};
