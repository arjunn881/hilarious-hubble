/**
 * Italian (it) item prose written natively for Italian-speaking travellers (Italy, Ticino), not translated.
 * Merged over ./it.ts field by field in ./index.ts; titles and meta stay in ./it.ts.
 * Sources: Your Europe (21-09-2026), Altroconsumo (23-12-2025), Sky TG24 (01-08-2025), Il Sole 24 Ore (04-08-2025),
 * AirAdvisor (05-09-2026), Quotidiano Motori (19-11-2026), The Flight Club (16-01-2026, ITA Airways power banks),
 * TheWom Travel (06-05-2026, ITA Airways cabin bags), Nutraingredients (2013, melatonin). Checked 2026-12-19.
 */
import type { ProseOverlay } from '../index';

export const itNative: ProseOverlay = {
  "gaming-console": {
    "whatIsThis": "Le console portatili come Nintendo Switch o Steam Deck hanno una batteria al litio integrata; PlayStation e Xbox da salotto no.",
    "carryOnReason": "Una console portatile può viaggiare in cabina, che è il posto migliore: i dispositivi con batteria al litio vanno tenuti dove l'equipaggio può intervenire se si surriscaldano.",
    "checkedReason": "Una console portatile può andare in stiva solo se completamente spento e protetto, ma conviene la cabina (urti, furti). Batterie di ricambio e power bank in stiva sono vietati.",
    "carryOnConditions": [
      "Batterie di ricambio e power bank solo in cabina",
      "Ai controlli potrebbero chiedervi di metterlo in una vaschetta separata"
    ],
    "checkedConditions": [
      "Spegnetelo del tutto, non in standby",
      "Nessuna batteria sciolta in valigia"
    ],
    "travelTips": [
      "Sulla Switch si può giocare durante il volo, ma non ricaricarla con il power bank se la compagnia lo vieta, come ITA Airways dal 2026.",
      "Una PS5 o una Xbox può andare in stiva nella scatola originale o ben imbottita; i controller con batteria meglio in cabina.",
      "Dal 2026 le regole sui power bank sono più severe: ITA Airways ne ammette al massimo 2 a persona, da tenere sempre a vista, mai in stiva e mai nelle cappelliere. Di norma la capacità deve restare entro 100 Wh; tra 100 e 160 Wh serve l'autorizzazione della compagnia, e dal 1º gennaio 2027 le regole IATA non ammettono più power bank oltre 100 Wh."
    ],
    "faq": [
      {
        "question": "Posso portare la Nintendo Switch in aereo?",
        "answer": "Sì, nel bagaglio a mano. Attenzione a non ricaricarla con un power bank a bordo."
      },
      {
        "question": "La PS5 può andare in stiva?",
        "answer": "Sì, non ha batteria. Imballatela bene e tenete i controller con voi."
      }
    ]
  },
  "bluetooth-speaker": {
    "whatIsThis": "Le casse Bluetooth portatili hanno una batteria al litio integrata: sono un dispositivo elettronico, non un power bank.",
    "carryOnReason": "Una cassa Bluetooth può viaggiare in cabina, che è il posto migliore: i dispositivi con batteria al litio vanno tenuti dove l'equipaggio può intervenire se si surriscaldano.",
    "checkedReason": "In stiva solo spenta e protetta perché non si accenda. Con la batteria integrata, consigliamo di tenerla in cabina.",
    "carryOnConditions": [
      "Batterie di ricambio e power bank solo in cabina",
      "Ai controlli potrebbero chiedervi di metterlo in una vaschetta separata"
    ],
    "checkedConditions": [
      "Spegnetelo del tutto, non in standby",
      "Nessuna batteria sciolta in valigia"
    ],
    "travelTips": [
      "A bordo non si può ascoltare musica ad alto volume.",
      "Se la cassa serve anche a ricaricare il telefono, ai controlli può essere trattata come un power bank.",
      "Dal 2026 le regole sui power bank sono più severe: ITA Airways ne ammette al massimo 2 a persona, da tenere sempre a vista, mai in stiva e mai nelle cappelliere. Di norma la capacità deve restare entro 100 Wh; tra 100 e 160 Wh serve l'autorizzazione della compagnia, e dal 1º gennaio 2027 le regole IATA non ammettono più power bank oltre 100 Wh."
    ],
    "faq": [
      {
        "question": "La cassa JBL è ammessa nel bagaglio a mano?",
        "answer": "Sì, ed è il posto migliore perché ha una batteria."
      },
      {
        "question": "E in stiva?",
        "answer": "Solo spenta e protetta dall'accensione accidentale. Consigliamo la cabina."
      }
    ]
  },
  "airtag": {
    "whatIsThis": "Gli AirTag e gli altri localizzatori usano una pila a bottone (CR2032), non una batteria agli ioni di litio.",
    "carryOnReason": "Un AirTag può viaggiare in cabina, che è il posto migliore: i dispositivi con batteria al litio vanno tenuti dove l'equipaggio può intervenire se si surriscaldano.",
    "checkedReason": "Sì, anche in stiva: la pila a bottone non rientra nel divieto delle batterie al litio in stiva.",
    "carryOnConditions": [
      "Batterie di ricambio e power bank solo in cabina",
      "Ai controlli potrebbero chiedervi di metterlo in una vaschetta separata"
    ],
    "checkedConditions": [
      "Spegnetelo del tutto, non in standby",
      "Nessuna batteria sciolta in valigia"
    ],
    "travelTips": [
      "Sono fatti apposta per la valigia in stiva: se si perde, vedete dove si trova.",
      "Con \"Condividi posizione oggetto\" potete mandare alla compagnia un link alla posizione della valigia smarrita.",
      "Dal 2026 le regole sui power bank sono più severe: ITA Airways ne ammette al massimo 2 a persona, da tenere sempre a vista, mai in stiva e mai nelle cappelliere. Di norma la capacità deve restare entro 100 Wh; tra 100 e 160 Wh serve l'autorizzazione della compagnia, e dal 1º gennaio 2027 le regole IATA non ammettono più power bank oltre 100 Wh."
    ],
    "faq": [
      {
        "question": "Posso mettere l'AirTag nella valigia in stiva?",
        "answer": "Sì. La pila a bottone è ammessa in stiva; Lufthansa lo ha confermato nel 2022 dopo il parere dell'autorità tedesca."
      }
    ]
  },
  "kindle": {
    "whatIsThis": "Il Kindle ha una batteria al litio integrata di piccola capacità.",
    "carryOnReason": "Un Kindle può viaggiare in cabina, che è il posto migliore: i dispositivi con batteria al litio vanno tenuti dove l'equipaggio può intervenire se si surriscaldano.",
    "checkedReason": "Un Kindle può andare in stiva solo se completamente spento e protetto, ma conviene la cabina (urti, furti). Batterie di ricambio e power bank in stiva sono vietati.",
    "carryOnConditions": [
      "Batterie di ricambio e power bank solo in cabina",
      "Ai controlli potrebbero chiedervi di metterlo in una vaschetta separata"
    ],
    "checkedConditions": [
      "Spegnetelo del tutto, non in standby",
      "Nessuna batteria sciolta in valigia"
    ],
    "travelTips": [
      "Scaricate i libri prima di partire: il Wi-Fi a bordo è spesso a pagamento.",
      "Ai controlli di solito resta nello zaino, salvo richiesta.",
      "Dal 2026 le regole sui power bank sono più severe: ITA Airways ne ammette al massimo 2 a persona, da tenere sempre a vista, mai in stiva e mai nelle cappelliere. Di norma la capacità deve restare entro 100 Wh; tra 100 e 160 Wh serve l'autorizzazione della compagnia, e dal 1º gennaio 2027 le regole IATA non ammettono più power bank oltre 100 Wh."
    ],
    "faq": [
      {
        "question": "Il Kindle va tolto dallo zaino ai controlli?",
        "answer": "Di solito no, a differenza del portatile nelle corsie con scanner tradizionali."
      }
    ]
  },
  "e-reader": {
    "whatIsThis": "Gli e-reader (Kindle, Kobo, PocketBook) hanno una piccola batteria al litio integrata, come un tablet.",
    "carryOnReason": "Un e-reader può viaggiare in cabina, che è il posto migliore: i dispositivi con batteria al litio vanno tenuti dove l'equipaggio può intervenire se si surriscaldano.",
    "checkedReason": "Un e-reader può andare in stiva solo se completamente spento e protetto, ma conviene la cabina (urti, furti). Batterie di ricambio e power bank in stiva sono vietati.",
    "carryOnConditions": [
      "Batterie di ricambio e power bank solo in cabina",
      "Ai controlli potrebbero chiedervi di metterlo in una vaschetta separata"
    ],
    "checkedConditions": [
      "Spegnetelo del tutto, non in standby",
      "Nessuna batteria sciolta in valigia"
    ],
    "travelTips": [
      "Si può usare per tutto il volo, decollo compreso, in modalità aereo.",
      "Una custodia rigida evita lo schermo incrinato in uno zaino pieno.",
      "Dal 2026 le regole sui power bank sono più severe: ITA Airways ne ammette al massimo 2 a persona, da tenere sempre a vista, mai in stiva e mai nelle cappelliere. Di norma la capacità deve restare entro 100 Wh; tra 100 e 160 Wh serve l'autorizzazione della compagnia, e dal 1º gennaio 2027 le regole IATA non ammettono più power bank oltre 100 Wh."
    ],
    "faq": [
      {
        "question": "Posso leggere sull'e-reader durante il decollo?",
        "answer": "Sì, in modalità aereo, salvo indicazioni diverse dell'equipaggio."
      }
    ]
  },
  "tablet": {
    "whatIsThis": "Tablet come iPad o Galaxy Tab hanno una batteria al litio integrata.",
    "carryOnReason": "Un tablet può viaggiare in cabina, che è il posto migliore: i dispositivi con batteria al litio vanno tenuti dove l'equipaggio può intervenire se si surriscaldano.",
    "checkedReason": "Un tablet può andare in stiva solo se completamente spento e protetto, ma conviene la cabina (urti, furti). Batterie di ricambio e power bank in stiva sono vietati.",
    "carryOnConditions": [
      "Batterie di ricambio e power bank solo in cabina",
      "Ai controlli potrebbero chiedervi di metterlo in una vaschetta separata"
    ],
    "checkedConditions": [
      "Spegnetelo del tutto, non in standby",
      "Nessuna batteria sciolta in valigia"
    ],
    "travelTips": [
      "Nelle corsie con scanner tradizionali potrebbero chiedervi di toglierlo dallo zaino; con i nuovi scanner TC di solito no.",
      "Scaricate film e serie prima del volo: su molti voli Ryanair o easyJet non c'è intrattenimento a bordo.",
      "Dal 2026 le regole sui power bank sono più severe: ITA Airways ne ammette al massimo 2 a persona, da tenere sempre a vista, mai in stiva e mai nelle cappelliere. Di norma la capacità deve restare entro 100 Wh; tra 100 e 160 Wh serve l'autorizzazione della compagnia, e dal 1º gennaio 2027 le regole IATA non ammettono più power bank oltre 100 Wh."
    ],
    "faq": [
      {
        "question": "Il tablet va in cabina o in stiva?",
        "answer": "In cabina. In stiva solo spento e protetto, ma è sconsigliato."
      }
    ]
  },
  "watch": {
    "whatIsThis": "Gli orologi tradizionali hanno una pila a bottone o un movimento automatico; gli smartwatch una piccola batteria al litio.",
    "carryOnReason": "Un orologio può viaggiare in cabina, che è il posto migliore: i dispositivi con batteria al litio vanno tenuti dove l'equipaggio può intervenire se si surriscaldano.",
    "checkedReason": "Sì, anche in stiva, ma un orologio di valore va sempre nel bagaglio a mano.",
    "carryOnConditions": [
      "Batterie di ricambio e power bank solo in cabina",
      "Ai controlli potrebbero chiedervi di metterlo in una vaschetta separata"
    ],
    "checkedConditions": [
      "Spegnetelo del tutto, non in standby",
      "Nessuna batteria sciolta in valigia"
    ],
    "travelTips": [
      "Toglietelo ai controlli se ve lo chiedono: il metal detector può suonare.",
      "Un orologio di valore comprato fuori UE rientra nella franchigia di 430 euro al ritorno; lo scontrino aiuta in dogana.",
      "Dal 2026 le regole sui power bank sono più severe: ITA Airways ne ammette al massimo 2 a persona, da tenere sempre a vista, mai in stiva e mai nelle cappelliere. Di norma la capacità deve restare entro 100 Wh; tra 100 e 160 Wh serve l'autorizzazione della compagnia, e dal 1º gennaio 2027 le regole IATA non ammettono più power bank oltre 100 Wh."
    ],
    "faq": [
      {
        "question": "Devo dichiarare l'orologio in dogana?",
        "answer": "Il vostro orologio personale no. Uno acquistato fuori UE sopra i 430 euro sì."
      }
    ]
  },
  "camera-battery": {
    "whatIsThis": "Le batterie per fotocamere sono batterie agli ioni di litio, di solito tra 7 e 20 Wh.",
    "carryOnReason": "Le batterie di ricambio sono ammesse solo in cabina, con i poli protetti; quella dentro la fotocamera può restare inserita.",
    "checkedReason": "Le batterie di ricambio in stiva sono vietate. La fotocamera con la batteria inserita può andare in stiva spenta, ma conviene la cabina.",
    "travelTips": [
      "Sotto i 100 Wh non serve alcuna autorizzazione; per le batterie professionali tra 100 e 160 Wh serve l'ok della compagnia, al massimo due.",
      "Usate i cappucci originali o un sacchetto per batteria."
    ],
    "faq": [
      {
        "question": "Quante batterie per la fotocamera posso portare?",
        "answer": "Per uso personale sotto i 100 Wh non c'è un limite fisso, purché siano in cabina e protette."
      }
    ],
    "carryOnConditions": [
      "Solo in cabina",
      "Poli protetti con cappuccio o nastro",
      "Oltre 100 Wh serve l'autorizzazione"
    ]
  },
  "aa-batteries": {
    "whatIsThis": "Le pile stilo AA sono pile usa e getta (alcaline) o ricaricabili (NiMH); non sono batterie al litio di grande capacità.",
    "carryOnReason": "Le pile stilo AA sono ammesse in cabina, sciolte o dentro i dispositivi.",
    "checkedReason": "Anche in stiva le pile stilo AA alcaline o NiMH sono ammesse; le pile al litio di ricambio, invece, vanno solo in cabina.",
    "travelTips": [
      "Tenete i poli protetti: nella confezione originale o in una scatolina, così non vanno in corto con chiavi e monete.",
      "Le pile al litio stilo (Energizer Ultimate Lithium, per esempio) contano come batterie al litio: solo in cabina."
    ],
    "faq": [
      {
        "question": "Si possono portare pile stilo AA in aereo?",
        "answer": "Sì, in cabina e in stiva se alcaline o NiMH. Quelle al litio di ricambio solo in cabina."
      }
    ]
  },
  "aaa-batteries": {
    "whatIsThis": "Le pile ministilo AAA sono pile usa e getta (alcaline) o ricaricabili (NiMH); non sono batterie al litio di grande capacità.",
    "carryOnReason": "Le pile ministilo AAA sono ammesse in cabina, sciolte o dentro i dispositivi.",
    "checkedReason": "Anche in stiva le pile ministilo AAA alcaline o NiMH sono ammesse; le pile al litio di ricambio, invece, vanno solo in cabina.",
    "travelTips": [
      "Tenete i poli protetti: nella confezione originale o in una scatolina, così non vanno in corto con chiavi e monete.",
      "Le pile al litio stilo (Energizer Ultimate Lithium, per esempio) contano come batterie al litio: solo in cabina."
    ],
    "faq": [
      {
        "question": "Si possono portare pile ministilo AAA in aereo?",
        "answer": "Sì, in cabina e in stiva se alcaline o NiMH. Quelle al litio di ricambio solo in cabina."
      }
    ]
  },
  "hair-dryer": {
    "whatIsThis": "Gli asciugacapelli sono apparecchi elettrici senza batteria (salvo rari modelli cordless).",
    "carryOnReason": "Sono ammessi in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Quasi tutti gli hotel ne hanno uno: verificate prima di occupare spazio nel bagaglio a mano da 8 kg.",
      "Negli Stati Uniti la tensione è 120 V: un phon solo 230 V scalda poco o si danneggia."
    ],
    "faq": [
      {
        "question": "Si può portare il phon nel bagaglio a mano?",
        "answer": "Sì, senza limiti particolari."
      }
    ]
  },
  "electric-kettle": {
    "whatIsThis": "I bollitori da viaggio sono apparecchi elettrici senza batteria.",
    "carryOnReason": "Sono ammessi in cabina se vuoti e se entrano nel bagaglio.",
    "checkedReason": "Anche in stiva, vuoti e ben protetti.",
    "travelTips": [
      "Controllate la tensione: un bollitore europeo da 230 V non funziona bene negli Stati Uniti o in Canada (120 V).",
      "In Giappone e nel Regno Unito il bollitore in camera è quasi sempre già presente."
    ],
    "faq": [
      {
        "question": "Posso portare un bollitore in cabina?",
        "answer": "Sì, vuoto. Ma occupa molto spazio in un trolley piccolo."
      }
    ]
  },
  "hair-clippers": {
    "whatIsThis": "I regolacapelli elettrici hanno lame protette e una batteria o un cavo.",
    "carryOnReason": "Sono ammessi in cabina. Le lamette sciolte, invece, sono vietate.",
    "checkedReason": "Anche in stiva; bloccateli o togliete la batteria se possibile.",
    "travelTips": [
      "Le forbici da parrucchiere con lama oltre i 6 cm vanno in stiva.",
      "Secondo la lista UE, in cabina sono vietati coltelli e forbici con lama oltre i 6 cm, oltre a taglierini e lamette di qualsiasi misura. L'ultima parola spetta al personale di sicurezza."
    ],
    "faq": [
      {
        "question": "Posso portare il tagliacapelli in cabina?",
        "answer": "Sì. Sono vietate solo le lamette sciolte."
      }
    ]
  },
  "beard-trimmer": {
    "whatIsThis": "I regolabarba hanno lame protette e una batteria ricaricabile integrata.",
    "carryOnReason": "Sono ammessi in cabina, ed è il posto migliore per via della batteria.",
    "checkedReason": "Anche in stiva, spenti e con il blocco attivo.",
    "travelTips": [
      "Il pettine di plastica e il caricatore possono stare in stiva.",
      "Le lamette sciolte sono vietate in cabina: lasciatele a casa o mettetele in stiva."
    ],
    "faq": [
      {
        "question": "Il regolabarba è ammesso nel bagaglio a mano?",
        "answer": "Sì."
      }
    ]
  },
  "electric-razor": {
    "whatIsThis": "I rasoi elettrici hanno lame protette e una batteria o un cavo.",
    "carryOnReason": "Sono ammessi in cabina. I rasoi usa e getta sono ammessi; le lamette sciolte no.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Il rasoio a mano libera (a lama aperta) va solo in stiva.",
      "La schiuma da barba in cabina rientra nella regola dei liquidi."
    ],
    "faq": [
      {
        "question": "Posso portare il rasoio elettrico in aereo?",
        "answer": "Sì, in cabina e in stiva."
      }
    ]
  },
  "shampoo": {
    "whatIsThis": "Lo shampoo è un liquido.",
    "carryOnReason": "In cabina in flaconi da 100 ml al massimo. In Italia la regola dei 100 ml vale ancora nella maggior parte degli aeroporti: contenitori da 100 ml al massimo, in una busta trasparente richiudibile da un litro. Fanno eccezione gli scali con i nuovi scanner, dove si passa con contenitori fino a 2 litri: Fiumicino (tranne i voli per Stati Uniti e Israele), Linate, Malpensa T1, Bologna e Bergamo; a Torino solo al Fast Track. Al ritorno, però, conta l'aeroporto di partenza: controllate sempre il sito dello scalo.",
    "checkedReason": "In stiva senza limiti di capacità per uso personale, chiuso bene in un sacchetto.",
    "carryOnConditions": [
      "Contenitori da 100 ml al massimo, in una busta trasparente da un litro, una per passeggero",
      "Conta la capacità scritta sulla confezione, non quanto prodotto resta dentro",
      "Medicinali e alimenti per neonati possono superare i 100 ml se servono durante il viaggio"
    ],
    "travelTips": [
      "Gli shampoo solidi non sono liquidi e passano senza limiti.",
      "Molti hotel lo forniscono: se viaggiate solo con il bagaglio a mano, bastano i formati da viaggio."
    ],
    "faq": [
      {
        "question": "Quanto shampoo posso portare in cabina?",
        "answer": "Flaconi da 100 ml al massimo nella busta da un litro, salvo negli aeroporti con i nuovi scanner."
      }
    ]
  },
  "mouthwash": {
    "whatIsThis": "Il collutorio è un liquido.",
    "carryOnReason": "In cabina solo in flaconi da 100 ml al massimo. In Italia la regola dei 100 ml vale ancora nella maggior parte degli aeroporti: contenitori da 100 ml al massimo, in una busta trasparente richiudibile da un litro. Fanno eccezione gli scali con i nuovi scanner, dove si passa con contenitori fino a 2 litri: Fiumicino (tranne i voli per Stati Uniti e Israele), Linate, Malpensa T1, Bologna e Bergamo; a Torino solo al Fast Track. Al ritorno, però, conta l'aeroporto di partenza: controllate sempre il sito dello scalo.",
    "checkedReason": "In stiva, sì, ben chiuso.",
    "carryOnConditions": [
      "Contenitori da 100 ml al massimo, in una busta trasparente da un litro, una per passeggero",
      "Conta la capacità scritta sulla confezione, non quanto prodotto resta dentro",
      "Medicinali e alimenti per neonati possono superare i 100 ml se servono durante il viaggio"
    ],
    "travelTips": [
      "Esistono pastiglie per l'igiene orale che non contano come liquidi.",
      "Il collutorio contiene spesso alcol: comunque ammesso nelle quantità da bagno."
    ],
    "faq": [
      {
        "question": "Il collutorio è ammesso in cabina?",
        "answer": "Sì, in flacone da 100 ml al massimo."
      }
    ]
  },
  "shaving-cream": {
    "whatIsThis": "La schiuma da barba è un aerosol cosmetico; il gel e la crema contano come liquidi.",
    "carryOnReason": "In cabina rientra nella regola dei liquidi: 100 ml al massimo, nella busta. In Italia la regola dei 100 ml vale ancora nella maggior parte degli aeroporti: contenitori da 100 ml al massimo, in una busta trasparente richiudibile da un litro. Fanno eccezione gli scali con i nuovi scanner, dove si passa con contenitori fino a 2 litri: Fiumicino (tranne i voli per Stati Uniti e Israele), Linate, Malpensa T1, Bologna e Bergamo; a Torino solo al Fast Track. Al ritorno, però, conta l'aeroporto di partenza: controllate sempre il sito dello scalo.",
    "checkedReason": "In stiva gli aerosol cosmetici sono ammessi con un limite di quantità totale per passeggero (di norma 2 kg o 2 litri, massimo 0,5 per bomboletta).",
    "travelTips": [
      "La crema da barba in tubetto occupa meno spazio della bomboletta.",
      "Il tappo deve essere ben inserito per evitare che si svuoti in valigia."
    ],
    "faq": [
      {
        "question": "Si può portare la schiuma da barba in aereo?",
        "answer": "Sì: in cabina fino a 100 ml, in stiva in quantità da uso personale."
      }
    ],
    "carryOnConditions": [
      "Contenitori da 100 ml al massimo, in una busta trasparente da un litro, una per passeggero",
      "Conta la capacità scritta sulla confezione, non quanto prodotto resta dentro",
      "Medicinali e alimenti per neonati possono superare i 100 ml se servono durante il viaggio"
    ]
  },
  "dry-shampoo": {
    "whatIsThis": "Lo shampoo secco spray è un aerosol cosmetico; esiste anche in polvere.",
    "carryOnReason": "In cabina l'aerosol segue la regola dei liquidi: 100 ml al massimo, nella busta. In Italia la regola dei 100 ml vale ancora nella maggior parte degli aeroporti: contenitori da 100 ml al massimo, in una busta trasparente richiudibile da un litro. Fanno eccezione gli scali con i nuovi scanner, dove si passa con contenitori fino a 2 litri: Fiumicino (tranne i voli per Stati Uniti e Israele), Linate, Malpensa T1, Bologna e Bergamo; a Torino solo al Fast Track. Al ritorno, però, conta l'aeroporto di partenza: controllate sempre il sito dello scalo.",
    "checkedReason": "In stiva gli aerosol cosmetici sono ammessi entro un limite di quantità per passeggero; chiedete alla compagnia quello esatto.",
    "travelTips": [
      "Lo shampoo secco in polvere non conta come liquido.",
      "Il tappo deve restare ben inserito."
    ],
    "faq": [
      {
        "question": "Lo shampoo secco è ammesso in cabina?",
        "answer": "Sì, in bomboletta da 100 ml al massimo nella busta dei liquidi. In polvere senza limiti."
      }
    ],
    "carryOnConditions": [
      "Contenitori da 100 ml al massimo, in una busta trasparente da un litro, una per passeggero",
      "Conta la capacità scritta sulla confezione, non quanto prodotto resta dentro",
      "Medicinali e alimenti per neonati possono superare i 100 ml se servono durante il viaggio"
    ]
  },
  "aerosol-insect-repellent": {
    "whatIsThis": "Gli spray antizanzare per la pelle sono aerosol; quelli per ambienti sono insetticidi.",
    "carryOnReason": "In cabina il repellente spray rientra nella regola dei liquidi: 100 ml al massimo. In Italia la regola dei 100 ml vale ancora nella maggior parte degli aeroporti: contenitori da 100 ml al massimo, in una busta trasparente richiudibile da un litro. Fanno eccezione gli scali con i nuovi scanner, dove si passa con contenitori fino a 2 litri: Fiumicino (tranne i voli per Stati Uniti e Israele), Linate, Malpensa T1, Bologna e Bergamo; a Torino solo al Fast Track. Al ritorno, però, conta l'aeroporto di partenza: controllate sempre il sito dello scalo.",
    "checkedReason": "In stiva i repellenti per la pelle sono in genere trattati come articoli da toilette; gli insetticidi spray per ambienti sono merci pericolose e sono vietati.",
    "travelTips": [
      "Per i Tropici esistono repellenti in stick o in salviette, che non sono liquidi.",
      "Comprarlo all'arrivo (Thailandia, Brasile, Kenya) è spesso più semplice."
    ],
    "faq": [
      {
        "question": "Posso portare l'Autan spray in valigia?",
        "answer": "In cabina fino a 100 ml; in stiva i repellenti per la pelle di solito sì, gli insetticidi per ambienti no."
      }
    ],
    "carryOnConditions": [
      "Contenitori da 100 ml al massimo, in una busta trasparente da un litro, una per passeggero",
      "Conta la capacità scritta sulla confezione, non quanto prodotto resta dentro",
      "Medicinali e alimenti per neonati possono superare i 100 ml se servono durante il viaggio"
    ]
  },
  "tweezers": {
    "whatIsThis": "Le pinzette sono un piccolo strumento per l'igiene.",
    "carryOnReason": "Sono ammesse in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Le forbicine da unghie con lama sotto i 6 cm sono di solito ammesse; le limette di metallo anche.",
      "Secondo la lista UE, in cabina sono vietati coltelli e forbici con lama oltre i 6 cm, oltre a taglierini e lamette di qualsiasi misura. L'ultima parola spetta al personale di sicurezza."
    ],
    "faq": [
      {
        "question": "Posso portare le pinzette nel bagaglio a mano?",
        "answer": "Sì."
      }
    ]
  },
  "chocolate": {
    "whatIsThis": "Il cioccolato in tavolette o cioccolatini è un alimento solido; la crema spalmabile conta come liquido.",
    "carryOnReason": "Tavolette e cioccolatini passano senza limiti in cabina. La crema spalmabile solo in vasetti da 100 ml al massimo.",
    "checkedReason": "Anche in stiva; d'estate rischia di sciogliersi.",
    "travelTips": [
      "Nutella e creme di pistacchio di Bronte: il vasetto grande va in stiva.",
      "Il cioccolato comprato in Svizzera (fuori UE) rientra nella franchigia di 430 euro."
    ],
    "faq": [
      {
        "question": "Si può portare la Nutella in aereo?",
        "answer": "In cabina solo in vasetti da 100 ml al massimo; il barattolo grande in stiva."
      }
    ]
  },
  "chocolate-bar": {
    "whatIsThis": "Le barrette di cioccolato sono un alimento solido.",
    "carryOnReason": "Passano senza limiti in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Utili sui voli low cost dove il cibo a bordo è a pagamento.",
      "Le barrette con ripieno liquido sono comunque solide ai controlli."
    ],
    "faq": [
      {
        "question": "Posso portare barrette di cioccolato in cabina?",
        "answer": "Sì, senza limiti."
      }
    ]
  },
  "candy": {
    "whatIsThis": "Caramelle, lecca-lecca, gomme da masticare e torroni sono alimenti solidi.",
    "carryOnReason": "Passano senza limiti in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Una gomma o una caramella durante il decollo aiuta a stappare le orecchie.",
      "A Singapore l'importazione di gomme da masticare è vietata: per quel viaggio lasciatele a casa."
    ],
    "faq": [
      {
        "question": "Posso portare caramelle in cabina?",
        "answer": "Sì, senza limiti."
      }
    ]
  },
  "cookies": {
    "whatIsThis": "Biscotti, cantucci, amaretti e frollini sono alimenti solidi.",
    "carryOnReason": "Passano senza limiti in cabina.",
    "checkedReason": "Anche in stiva, in una scatola per non trovarli sbriciolati.",
    "travelTips": [
      "Biscotti confezionati nella confezione originale passano facilmente la dogana dei Paesi di arrivo.",
      "Dolci con crema o mascarpone sono da evitare: la crema conta come liquido e si conserva male."
    ],
    "faq": [
      {
        "question": "Posso portare i biscotti in aereo?",
        "answer": "Sì, in cabina e in stiva."
      }
    ]
  },
  "honey": {
    "whatIsThis": "Il miele è denso ma ai controlli conta come liquido, liquido o cremoso che sia.",
    "carryOnReason": "In cabina solo in vasetti da 100 ml al massimo. In Italia la regola dei 100 ml vale ancora nella maggior parte degli aeroporti: contenitori da 100 ml al massimo, in una busta trasparente richiudibile da un litro. Fanno eccezione gli scali con i nuovi scanner, dove si passa con contenitori fino a 2 litri: Fiumicino (tranne i voli per Stati Uniti e Israele), Linate, Malpensa T1, Bologna e Bergamo; a Torino solo al Fast Track. Al ritorno, però, conta l'aeroporto di partenza: controllate sempre il sito dello scalo.",
    "checkedReason": "In stiva sì, ben imballato in un sacchetto nel caso il vasetto si rompa.",
    "carryOnConditions": [
      "Contenitori da 100 ml al massimo, in una busta trasparente da un litro, una per passeggero",
      "Conta la capacità scritta sulla confezione, non quanto prodotto resta dentro",
      "Medicinali e alimenti per neonati possono superare i 100 ml se servono durante il viaggio"
    ],
    "travelTips": [
      "I vasetti da 100 ml sono perfetti per la cabina.",
      "Il miele è tra le eccezioni ammesse per i viaggiatori: fino a 2 kg possono entrare nell'UE da un Paese extra UE."
    ],
    "faq": [
      {
        "question": "Posso portare il miele nel bagaglio a mano?",
        "answer": "Solo in vasetti da 100 ml al massimo nella busta dei liquidi, o fino a 2 litri dagli aeroporti con i nuovi scanner."
      }
    ]
  },
  "spices": {
    "whatIsThis": "Le spezie secche (pepe, curry, paprika, zafferano) sono prodotti solidi.",
    "carryOnReason": "Passano in cabina; grandi quantità di polvere possono essere controllate a parte.",
    "checkedReason": "In stiva, in barattoli ben chiusi.",
    "travelTips": [
      "Zafferano e vaniglia comprati fuori UE rientrano nella franchigia di 430 euro.",
      "Pesto, salse e paste di spezie contano come liquidi: 100 ml al massimo in cabina."
    ],
    "faq": [
      {
        "question": "Posso portare spezie dal Marocco?",
        "answer": "Sì, spezie secche per uso personale. Rientrano nella franchigia di 430 euro."
      }
    ]
  },
  "tea-bags": {
    "whatIsThis": "Il tè in bustine o sfuso è un alimento secco.",
    "carryOnReason": "Passa senza limiti in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Le tisane di erbe essiccate passano di solito; le piante fresche no.",
      "Per il matcha in polvere tenete la confezione originale per evitare domande ai controlli."
    ],
    "faq": [
      {
        "question": "Posso portare il tè in aereo?",
        "answer": "Sì, in bustine o sfuso, in cabina e in stiva."
      }
    ]
  },
  "beef-jerky": {
    "whatIsThis": "La carne secca (jerky, biltong, bresaola) è un alimento solido a base di carne.",
    "carryOnReason": "Passa i controlli di sicurezza in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Il problema è la dogana: Carne, salumi, latte e latticini da Paesi extra UE sono vietati ai viaggiatori, con poche eccezioni come il latte in polvere per neonati (fino a 2 kg).",
      "Il beef jerky comprato negli Stati Uniti va quindi mangiato prima di atterrare in Italia."
    ],
    "faq": [
      {
        "question": "Posso portare il beef jerky dagli Stati Uniti?",
        "answer": "No in Italia: la carne da Paesi extra UE è vietata ai viaggiatori."
      }
    ]
  },
  "fresh-fruits": {
    "whatIsThis": "La frutta fresca passa i controlli di sicurezza come qualsiasi snack, ma non sempre la dogana.",
    "carryOnReason": "È ammessa in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Per portare in Italia frutta, verdura, piante o semi da un Paese extra UE serve un certificato fitosanitario, che il viaggiatore di fatto non ha. Sono esentati solo banane, ananas, noci di cocco, datteri e durian.",
      "Negli Stati Uniti, in Australia e in Giappone dichiarate sempre la frutta: quasi sempre viene sequestrata all'arrivo."
    ],
    "faq": [
      {
        "question": "Posso portare frutta in aereo?",
        "answer": "Sì per mangiarla in volo. Per entrare nell'UE da fuori, la maggior parte della frutta fresca è vietata senza certificato."
      }
    ]
  },
  "fruit": {
    "whatIsThis": "La frutta fresca passa i controlli di sicurezza come qualsiasi snack, ma non sempre la dogana.",
    "carryOnReason": "È ammessa in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Per portare in Italia frutta, verdura, piante o semi da un Paese extra UE serve un certificato fitosanitario, che il viaggiatore di fatto non ha. Sono esentati solo banane, ananas, noci di cocco, datteri e durian.",
      "Negli Stati Uniti, in Australia e in Giappone dichiarate sempre la frutta: quasi sempre viene sequestrata all'arrivo."
    ],
    "faq": [
      {
        "question": "Posso portare frutta in aereo?",
        "answer": "Sì per mangiarla in volo. Per entrare nell'UE da fuori, la maggior parte della frutta fresca è vietata senza certificato."
      }
    ]
  },
  "formula": {
    "whatIsThis": "Il latte artificiale in polvere è un alimento secco; quello liquido pronto conta come liquido, ma con un'eccezione per i neonati.",
    "carryOnReason": "In cabina il latte in polvere passa senza limiti; il latte liquido e gli omogeneizzati per il bambino possono superare i 100 ml nella quantità necessaria al viaggio.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Ai controlli tenete il latte del bambino separato: potrebbero chiedervi di aprirlo o testarlo.",
      "Il latte in polvere per neonati è una delle eccezioni ammesse in entrata nell'UE da Paesi extra UE: fino a 2 kg."
    ],
    "faq": [
      {
        "question": "Quanto latte per il neonato posso portare in cabina?",
        "answer": "Quello che serve per il viaggio, anche oltre i 100 ml. Il bambino deve viaggiare con voi."
      }
    ]
  },
  "melatonin": {
    "whatIsThis": "In Italia la melatonina si vende come integratore a basso dosaggio: dal 2013 il limite per gli integratori è 1 mg al giorno.",
    "carryOnReason": "Compresse e caramelle passano in cabina senza limiti. La melatonina in gocce o spray segue la regola dei liquidi, salvo che serva come medicinale durante il viaggio.",
    "checkedReason": "Anche in stiva, ma è meglio tenerla in cabina con gli altri farmaci.",
    "travelTips": [
      "La melatonina da 5 o 10 mg comprata negli Stati Uniti non è un integratore in Italia.",
      "Nel Regno Unito è su prescrizione; in Giappone e a Singapore è un farmaco: confezione originale e, se l'avete, ricetta."
    ],
    "faq": [
      {
        "question": "Posso portare la melatonina in aereo?",
        "answer": "Sì. Tenetela nella confezione originale, soprattutto per Regno Unito, Giappone o Singapore."
      },
      {
        "question": "Quando prenderla contro il jet lag?",
        "answer": "All'ora di andare a dormire nel Paese di arrivo, per qualche sera."
      }
    ]
  },
  "protein-powder": {
    "whatIsThis": "Le proteine in polvere (whey, vegetali) sono un alimento in polvere.",
    "carryOnReason": "Passano in cabina, ma grandi quantità di polvere possono essere controllate a parte: meglio in stiva se superate circa 350 ml, come chiede la TSA negli Stati Uniti.",
    "checkedReason": "In stiva, sì, in un barattolo ben chiuso.",
    "travelTips": [
      "Le dosi singole in bustine sono più comode ai controlli.",
      "Le proteine a base di latte da Paesi extra UE possono creare problemi in dogana: confezione originale sigillata."
    ],
    "faq": [
      {
        "question": "Si possono portare le proteine in polvere nel bagaglio a mano?",
        "answer": "Sì, ma per grandi quantità conviene la stiva."
      }
    ]
  },
  "creatine": {
    "whatIsThis": "La creatina in polvere è un integratore per sportivi.",
    "carryOnReason": "Passa in cabina; essendo una polvere bianca, può essere controllata a parte. Tenete la confezione originale.",
    "checkedReason": "In stiva, sì.",
    "travelTips": [
      "In Giappone gli integratori sono soggetti a limiti di quantità per uso personale.",
      "Una piccola scorta per il viaggio basta: la creatina si trova ovunque."
    ],
    "faq": [
      {
        "question": "Posso portare la creatina in aereo?",
        "answer": "Sì, meglio nella confezione originale e, per grandi quantità, in stiva."
      }
    ]
  },
  "syringes": {
    "whatIsThis": "Siringhe e penne per insulina sono dispositivi medici.",
    "carryOnReason": "Sono ammesse in cabina insieme al farmaco, con il certificato medico o la ricetta.",
    "checkedReason": "In stiva sì, ma l'insulina va sempre in cabina: in stiva può congelarsi.",
    "travelTips": [
      "Avvisate il personale ai controlli prima di passare; l'insulina e i liquidi medici possono superare i 100 ml.",
      "Le siringhe vuote senza farmaco possono suscitare domande: viaggiate con entrambe."
    ],
    "faq": [
      {
        "question": "Posso portare l'insulina e le siringhe in cabina?",
        "answer": "Sì, con un certificato medico. Non mettete l'insulina in stiva."
      }
    ]
  },
  "ice-pack": {
    "whatIsThis": "Le siberine (ghiaccio in gel) servono a tenere freschi farmaci, latte materno o cibo.",
    "carryOnReason": "In cabina una siberina in gel conta come liquido, salvo che serva per farmaci o latte per neonati; completamente congelata di solito passa. In Italia la regola dei 100 ml vale ancora nella maggior parte degli aeroporti: contenitori da 100 ml al massimo, in una busta trasparente richiudibile da un litro. Fanno eccezione gli scali con i nuovi scanner, dove si passa con contenitori fino a 2 litri: Fiumicino (tranne i voli per Stati Uniti e Israele), Linate, Malpensa T1, Bologna e Bergamo; a Torino solo al Fast Track. Al ritorno, però, conta l'aeroporto di partenza: controllate sempre il sito dello scalo.",
    "checkedReason": "In stiva, nessun problema.",
    "travelTips": [
      "Per insulina o latte materno, segnalatela ai controlli: è ammessa.",
      "Il ghiaccio secco è ammesso solo in piccole quantità (fino a 2,5 kg) e con l'ok della compagnia."
    ],
    "faq": [
      {
        "question": "Posso portare una siberina in aereo?",
        "answer": "Sì per farmaci o latte per neonati. Altrimenti in cabina deve rispettare la regola dei liquidi o essere del tutto congelata."
      }
    ]
  },
  "hiking-poles": {
    "whatIsThis": "I bastoncini da trekking sono attrezzatura sportiva con punta metallica.",
    "carryOnReason": "In cabina molti aeroporti europei li respingono perché possono essere usati come arma: non contateci.",
    "checkedReason": "In stiva sì, con le punte protette o legati alla valigia, oppure come bagaglio speciale.",
    "travelTips": [
      "I modelli pieghevoli entrano in valigia; legateli con le punte coperte.",
      "Per Dolomiti o Cammino di Santiago, molti preferiscono noleggiarli o comprarli sul posto."
    ],
    "faq": [
      {
        "question": "Posso portare i bastoncini da trekking nel bagaglio a mano?",
        "answer": "Spesso no in Europa: metteteli in stiva."
      }
    ]
  },
  "jump-rope": {
    "whatIsThis": "La corda per saltare è un attrezzo sportivo leggero.",
    "carryOnReason": "È ammessa in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Le corde con contatore elettronico hanno una piccola pila: nessun problema.",
      "Ottima per allenarsi in hotel senza palestra."
    ],
    "faq": [
      {
        "question": "Si può portare la corda per saltare in aereo?",
        "answer": "Sì, in cabina e in stiva."
      }
    ]
  },
  "candles": {
    "whatIsThis": "Le candele di cera solida sono ammesse; quelle in gel contano come gel.",
    "carryOnReason": "Le candele di cera passano in cabina. Quelle in gel solo fino a 100 ml, e non sono ammesse in cabina sui voli in partenza dagli Stati Uniti.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Le candele profumate in vasetto di vetro vanno avvolte nei vestiti.",
      "Fiammiferi e accendini sono limitati: uno solo a persona, addosso."
    ],
    "faq": [
      {
        "question": "Posso portare una candela profumata in cabina?",
        "answer": "Sì, se è di cera solida. Proteggete il vetro."
      }
    ]
  },
  "glass-bottle": {
    "whatIsThis": "Le bottiglie di vetro vuote non hanno restrizioni; il problema è il contenuto.",
    "carryOnReason": "Vuote sono ammesse in cabina. Piene, il liquido segue la regola dei 100 ml. In Italia la regola dei 100 ml vale ancora nella maggior parte degli aeroporti: contenitori da 100 ml al massimo, in una busta trasparente richiudibile da un litro. Fanno eccezione gli scali con i nuovi scanner, dove si passa con contenitori fino a 2 litri: Fiumicino (tranne i voli per Stati Uniti e Israele), Linate, Malpensa T1, Bologna e Bergamo; a Torino solo al Fast Track. Al ritorno, però, conta l'aeroporto di partenza: controllate sempre il sito dello scalo.",
    "checkedReason": "In stiva sì, anche piene, ben imballate.",
    "travelTips": [
      "Per vino e olio in stiva usate le buste imbottite per bottiglie o avvolgetele nei vestiti.",
      "Le bottiglie acquistate al duty free, nella busta sigillata con lo scontrino, possono salire a bordo."
    ],
    "faq": [
      {
        "question": "Posso portare una bottiglia di vino in cabina?",
        "answer": "Solo se acquistata al duty free dopo i controlli. Altrimenti in stiva."
      }
    ]
  },
  "picture-frame": {
    "whatIsThis": "Le cornici per foto non hanno restrizioni di sicurezza.",
    "carryOnReason": "Sono ammesse in cabina se entrano nel bagaglio.",
    "checkedReason": "Anche in stiva, con il vetro protetto.",
    "travelTips": [
      "Una cornice con vetro viaggia meglio in cabina.",
      "Le cornici digitali a batteria: meglio in cabina."
    ],
    "faq": [
      {
        "question": "Posso portare una cornice di vetro in aereo?",
        "answer": "Sì. Proteggete il vetro e tenetela in cabina se potete."
      }
    ]
  },
  "umbrella": {
    "whatIsThis": "Gli ombrelli pieghevoli e classici non sono vietati dalla lista UE.",
    "carryOnReason": "Sono ammessi in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "Gli ombrelli con punta metallica molto appuntita possono essere controllati, ma di solito passano.",
      "Uno pieghevole occupa poco spazio nel bagaglio da 8 kg."
    ],
    "faq": [
      {
        "question": "Si può portare l'ombrello in aereo?",
        "answer": "Sì, in cabina e in stiva."
      }
    ]
  },
  "corkscrew": {
    "whatIsThis": "I cavatappi da sommelier hanno spesso una piccola lama per tagliare la capsula.",
    "carryOnReason": "Con la lama meglio non portarlo in cabina: Secondo la lista UE, in cabina sono vietati coltelli e forbici con lama oltre i 6 cm, oltre a taglierini e lamette di qualsiasi misura. L'ultima parola spetta al personale di sicurezza. I cavatappi senza lama di solito sono accettati.",
    "checkedReason": "In stiva, qualsiasi cavatappi.",
    "travelTips": [
      "Se portate del vino a casa, mettete bottiglia e cavatappi insieme in stiva.",
      "Negli Stati Uniti anche la TSA vieta in cabina i cavatappi con lama."
    ],
    "faq": [
      {
        "question": "Posso portare il cavatappi nel bagaglio a mano?",
        "answer": "Senza lama di solito sì. Con la lama, in stiva."
      }
    ]
  },
  "knife": {
    "whatIsThis": "I coltelli sono oggetti taglienti.",
    "carryOnReason": "In cabina sono vietati quelli con lama oltre i 6 cm; anche sotto i 6 cm il personale può rifiutarli. Secondo la lista UE, in cabina sono vietati coltelli e forbici con lama oltre i 6 cm, oltre a taglierini e lamette di qualsiasi misura. L'ultima parola spetta al personale di sicurezza.",
    "checkedReason": "In stiva sono ammessi, avvolti e con la lama protetta.",
    "travelTips": [
      "I coltellini svizzeri con lama sotto i 6 cm possono passare, ma rischiate di lasciarli ai controlli.",
      "Coltelli da cucina, da caccia e serramanici grandi: solo in stiva."
    ],
    "faq": [
      {
        "question": "Posso portare un coltellino in cabina?",
        "answer": "Con lama sotto i 6 cm forse; sopra no. Il modo sicuro è la stiva."
      }
    ]
  },
  "lighter": {
    "whatIsThis": "Gli accendini usa e getta o a gas sono ammessi in quantità limitata.",
    "carryOnReason": "Un solo accendino a persona, da tenere addosso e non nel bagaglio.",
    "checkedReason": "In stiva gli accendini sono vietati, a meno di custodie speciali approvate.",
    "travelTips": [
      "Gli accendini tipo torcia (fiamma a getto) sono vietati sia in cabina sia in stiva.",
      "Le ricariche di gas per accendini sono vietate ovunque."
    ],
    "faq": [
      {
        "question": "Posso mettere l'accendino in valigia?",
        "answer": "No in stiva. Uno solo, tenuto addosso, è ammesso in cabina."
      }
    ]
  },
  "baby-toy": {
    "whatIsThis": "I giocattoli per bambini sono ammessi, anche quelli con piccole pile.",
    "carryOnReason": "Sono ammessi in cabina.",
    "checkedReason": "Anche in stiva; quelli a batteria al litio, meglio in cabina.",
    "travelTips": [
      "Pistole giocattolo realistiche possono essere fermate ai controlli: lasciatele a casa.",
      "Un piccolo gioco nuovo tiene occupato il bambino durante il volo."
    ],
    "faq": [
      {
        "question": "Posso portare giocattoli in cabina?",
        "answer": "Sì. Evitate solo armi giocattolo che sembrano vere."
      }
    ]
  },
  "high-heels": {
    "whatIsThis": "Le scarpe con i tacchi sono scarpe come le altre.",
    "carryOnReason": "Sono ammesse in cabina.",
    "checkedReason": "Anche in stiva.",
    "travelTips": [
      "I tacchi a spillo in metallo possono essere guardati allo scanner, ma non sono vietati.",
      "Con ITA Airways in Economy il bagaglio a mano è di 55×35×25 cm e 8 kg, più un oggetto personale sotto il sedile; con Ryanair l'unico bagaglio gratuito è la borsa 40×30×20 cm."
    ],
    "faq": [
      {
        "question": "I tacchi a spillo sono ammessi in cabina?",
        "answer": "Sì."
      }
    ]
  },
  "cough-syrup": {
    "carryOnReason": "I flaconi fino a 100 ml vanno nella busta dei liquidi da 1 litro. Anche un flacone più grande può viaggiare in cabina se vi serve durante il viaggio: nell'Unione europea i farmaci sono esclusi dal limite dei 100 ml, anche quelli senza ricetta. Stati Uniti e Canada lo ammettono se lo dichiarate ai controlli. L'ultima parola spetta sempre agli addetti alla sicurezza.",
    "carryOnConditions": [
      "Se il flacone supera i 100 ml, segnalatelo ai controlli e presentatelo a parte",
      "Il Regno Unito chiede la prova della prescrizione oltre i 100 ml, Singapore una lettera del medico"
    ],
    "checkedReason": "In stiva lo sciroppo per la tosse è ammesso anche in flacone grande. È la soluzione più semplice se non vi serve durante il volo.",
    "checkedConditions": [
      "Chiudete bene il tappo e mettete il flacone in un sacchetto a tenuta, nel caso perda"
    ],
    "travelTips": [
      "Tenete lo sciroppo nel flacone originale con l'etichetta: ai controlli si capisce subito di che cosa si tratta."
    ]
  }
};
