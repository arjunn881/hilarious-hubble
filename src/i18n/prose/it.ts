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
};
