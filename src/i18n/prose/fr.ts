/**
 * French (fr) item prose — slug → translated regulatory copy.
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

export const fr: ProseOverlay = {
  'power-bank': {
    seoTitle: 'Batterie externe en avion : Cabine uniquement (2026)',
    seoDescription: "INTERDITE en soute. Autorisée uniquement en bagage cabine jusqu'à 100 Wh (160 Wh avec accord compagnie, en 2026 seulement). Vérifiez les règles DGAC, TSA et IATA 2026.",
    description: 'Réglementation DGAC, TSA et IATA 2026 pour transporter une batterie externe (power bank) au lithium en bagage cabine et capacité maximale en Wh.',
    carryOnReason: 'Autorisée exclusivement en bagage cabine ou sous le siège jusqu’à 100 Wh par unité (entre 101 et 160 Wh sur accord préalable de la compagnie, et plus du tout à partir du 1er janvier 2027 selon l’IATA).',
    checkedReason: 'Strictement INTERDITE en bagage en soute en raison des risques d’incendie thermique liés aux batteries lithium-ion.',
    faq: [
      {
        question: 'Peut-on mettre une batterie externe (power bank) en bagage en soute ?',
        answer: 'Non. Les batteries externes au lithium sont formellement interdites en soute par la réglementation internationale (IATA, DGAC, TSA). Vous devez impérativement les transporter dans votre bagage cabine ou sac sous le siège.',
      },
      {
        question: 'Quelle capacité maximale (mAh / Wh) de batterie externe est autorisée en avion ?',
        answer: 'La limite standard sans autorisation est de 100 Wh (environ 27 000 mAh à 3,7 V). De 101 à 160 Wh, l’accord préalable de la compagnie est exigé (max 2 unités) ; au-delà de 160 Wh, le transport est interdit. À partir du 1er janvier 2027, l’IATA n’accepte plus les batteries externes de plus de 100 Wh, même avec accord.',
      },
      {
        question: 'Combien de batteries externes peut-on emporter en cabine ?',
        answer: 'Deux au maximum. C’est la limite internationale depuis mars 2026 et la compagnie ne peut pas en autoriser davantage. Les Wh doivent être lisibles et les prises protégées.',
      },
      {
        question: 'Peut-on recharger son téléphone avec un power bank pendant le vol ?',
        answer: 'Cela dépend de la compagnie. Air France et le groupe Lufthansa l’interdisent, d’autres le tolèrent encore. Recharger la batterie externe elle-même à bord est interdit partout. Gardez-la sous le siège, pas dans le coffre.',
      },
    ],
  },
  cigarettes: {
    seoTitle: 'Cigarettes et vapoteuse en avion : Règles cabine (2026)',
    seoDescription: 'Cigarettes autorisées en cabine et soute. Les vapoteuses et e-cigarettes sont strictement interdites en soute et doivent voyager en cabine (règles 2026).',
    description: 'Règles de sûreté aérienne et franchises douanières pour emporter cigarettes classiques, tabac, cigarettes électroniques et briquet en avion.',
    carryOnReason: 'Les cigarettes classiques sont acceptées en bagage cabine. Les vapoteuses et e-cigarettes doivent voyager UNIQUEMENT en cabine ou sur vous.',
    checkedReason: 'Les cartouches et paquets de cigarettes peuvent être enregistrés en soute, mais les vapoteuses et briquets tempête sont interdits en soute.',
    faq: [
      {
        question: 'Peut-on prendre des cigarettes en bagage cabine et en bagage en soute ?',
        answer: 'Oui, les cigarettes traditionnelles en paquet ou cartouche sont autorisées tant en cabine qu’en soute. À l’inverse, les cigarettes électroniques contenant une batterie lithium-ion doivent voyager uniquement en cabine.',
      },
      {
        question: 'Combien de cartouches de cigarettes peut-on rapporter à la douane ?',
        answer: 'La plupart des destinations autorisent 200 cigarettes (1 cartouche) par passager majeur hors taxes à l’importation hors UE ; attention à Singapour où toute cigarette doit être déclarée et taxée dès le premier paquet.',
      },
      {
        question: 'Peut-on emporter un briquet avec ses cigarettes au contrôle sûreté ?',
        answer: 'Oui, un seul petit briquet standard jetable par passager est autorisé sur soi (dans la poche), jamais en soute. Les briquets tempête à flamme chalumeau sont totalement interdits.',
      },
      {
        question: 'Est-il autorisé de vapoter ou fumer aux toilettes d’un avion ?',
        answer: 'Non. Fumer et vapoter à bord des avions commerciaux (cabine et toilettes) est strictement illégal et passible d’amendes lourdes et de poursuites à l’atterrissage.',
      },
    ],
  },
  vape: {
    seoTitle: 'Vapoteuse et puff en avion : Cabine UNIQUEMENT (2026)',
    seoDescription: 'INTERDITE en soute. Transportez votre vapoteuse ou e-cigarette uniquement en cabine (batterie ≤100 Wh et e-liquide ≤100 ml) selon règles DGAC IATA 2026.',
    description: 'Règles officielles 2026 pour voyager avec une cigarette électronique, puff rechargeable ou jetable, e-liquides et interdictions douanières.',
    carryOnReason: 'Votre vapoteuse, pod ou puff doit voyager exclusivement en bagage cabine ou dans votre poche, éteinte et protégée contre un déclenchement involontaire.',
    checkedReason: 'Formellement INTERDITE en soute par la DGAC, la TSA et l’IATA en raison du risque d’embrasement des batteries lithium-ion en soute.',
    faq: [
      {
        question: 'Peut-on mettre une vapoteuse ou une puff en soute ?',
        answer: 'Non, jamais. Toute cigarette électronique, puff jetable ou batterie de vape doit impérativement voyager en cabine ou sur vous afin de prévenir les incendies de batteries au lithium en soute.',
      },
      {
        question: 'Quelle quantité d’e-liquide est autorisée en bagage cabine ?',
        answer: 'Les flacons d’e-liquide suivent la limite standard de 100 ml maximum par flacon, regroupés avec vos autres liquides dans un seul sac plastique transparent refermable d’un litre.',
      },
      {
        question: 'Peut-on recharger une cigarette électronique à bord de l’avion ?',
        answer: 'Non, les règlements aéronautiques internationaux interdisent à la fois d’utiliser et de recharger une cigarette électronique sur les prises USB des sièges ou sur power bank en vol.',
      },
      {
        question: 'Quels pays interdisent les vapoteuses à l’arrivée à l’aéroport ?',
        answer: 'Des destinations comme Singapour, la Thaïlande et l’Inde interdisent strictement l’importation ou la détention de vapoteuses, y compris en transit aéroportuaire, avec saisie et fortes amendes.',
      },
    ],
  },
  perfume: {
    seoTitle: 'Parfum en avion : Règle des 100 ml en cabine (2026)',
    seoDescription: 'Oui, le parfum est autorisé en bagage cabine en flacon de 100 ml max dans un sac plastique transparent. Les grands flacons vont en soute (règles 2026).',
    description: 'Limites exactes de contenance (100 ml / 3,4 oz) pour transporter parfum, eau de toilette et flacons duty-free en cabine et en soute.',
    carryOnReason: 'Autorisé en bagage cabine si la contenance nominale du flacon ne dépasse pas 100 ml et qu’il tient dans la pochette transparente d’un litre.',
    checkedReason: 'Les grands flacons (>100 ml) voyagent librement en soute bien calés dans les vêtements (plafond aéronautique usuel de 500 ml par flacon et 2 L au total).',
    faq: [
      {
        question: 'Peut-on emporter un flacon de parfum de 100 ml en bagage cabine ?',
        answer: 'Oui. Chaque flacon de parfum ou eau de toilette jusqu’à 100 ml inclus est autorisé en bagage cabine, à condition de tenir dans l’unique sac plastique transparent refermable d’un litre.',
      },
      {
        question: 'Un flacon de 150 ml à moitié vide passe-t-il le contrôle sûreté ?',
        answer: 'Non : les agents vérifient la capacité maximale inscrite sur le flacon et non le liquide restant à l’intérieur. Tout flacon supérieur à 100 ml doit être placé en soute.',
      },
      {
        question: 'Combien de flacons de parfum peut-on mettre en soute ?',
        answer: 'Les grands flacons sont admis en soute bien emballés, dans la limite réglementaire IATA des articles de toilette de 500 ml par flacon et 2 kg ou 2 litres cumulés par passager.',
      },
      {
        question: 'Les parfums achetés en duty-free de plus de 100 ml sont-ils acceptés en cabine ?',
        answer: 'Oui, à condition de rester scellés dans le sac sécurisé STEB remis par la boutique avec le ticket d’achat visible jusqu’à votre destination finale.',
      },
    ],
  },
  razor: {
    seoTitle: 'Rasoir et ciseaux en avion : Cabine et soute (2026)',
    seoDescription: 'Rasoirs jetables et petits ciseaux (< 6 cm) autorisés en bagage cabine. Les lames libres doivent être placées en soute selon les règles de sécurité 2026.',
    description: 'Règles de sûreté DGAC et TSA pour les rasoirs jetables, cartouches multilames, rasoirs de sûreté à lame amovible et petits ciseaux.',
    carryOnReason: 'Les rasoirs jetables et têtes scellées en plastique ainsi que les rasoirs électriques passent en cabine ; les lames libres sont refusées au contrôle.',
    checkedReason: 'Les lames de rechange à double tranchant, coupe-choux et ciseaux longs doivent impérativement être enregistrés dans un bagage en soute.',
    faq: [
      {
        question: 'Peut-on prendre un rasoir jetable ou Gilette dans son bagage cabine ?',
        answer: 'Oui. Les rasoirs jetables à tête fixe et les rasoirs à cartouche plastique scellée sont pleinement autorisés en bagage cabine par la DGAC en France et par la TSA aux États-Unis.',
      },
      {
        question: 'Les lames de rasoir de sûreté ou coupe-choux sont-ils permis en cabine ?',
        answer: 'Non. Toute lame amovible non scellée dans une cartouche et tout rasoir droit (coupe-chou) sont interdits en cabine et doivent être placés protégés en bagage en soute.',
      },
      {
        question: 'Quelle longueur maximale pour emporter des ciseaux en cabine ?',
        answer: 'La réglementation européenne limite les lames de ciseaux en cabine à moins de 6 cm à partir du pivot (contre 4 pouces soit environ 10 cm chez TSA aux États-Unis).',
      },
      {
        question: 'Peut-on mettre un rasoir électrique rechargeable en soute ?',
        answer: 'Oui s’il est complètement éteint et protégé contre toute mise en marche accidentelle, mais il est préférable de conserver les appareils à batterie lithium-ion en cabine.',
      },
    ],
  },
  scissors: {
    seoTitle: 'Ciseaux en avion : Taille autorisée en cabine (2026)',
    seoDescription: 'Oui, les petits ciseaux à lame < 6 cm (UE) ou < 4 po / 10 cm (TSA) passent en cabine. Les grands ciseaux pointus doivent voyager en soute (règles 2026).',
    description: 'Longueurs exactes de lame autorisées en bagage cabine pour ciseaux à ongles, couture ou coiffure en Europe (6 cm) et aux États-Unis (10 cm).',
    carryOnReason: 'Acceptés en bagage cabine si la lame mesure moins de 6 cm depuis l’axe central en Europe (DGAC/EASA) ou moins de 4 pouces (10 cm) au contrôle TSA.',
    checkedReason: 'Tous les ciseaux de cuisine, couture ou coiffure dépassant ces longueurs doivent voyager en bagage en soute sous étui de protection.',
    faq: [
      {
        question: 'Peut-on prendre de petits ciseaux à ongles dans son bagage cabine ?',
        answer: 'Oui, les ciseaux à ongles ou à bout rond passent en bagage cabine dès lors que la lame mesure strictement moins de 6 cm à partir du pivot central sur les vols européens.',
      },
      {
        question: 'Quelle différence entre la règle européenne (6 cm) et la règle TSA (10 cm) ?',
        answer: 'L’Union européenne applique un plafond strict de 6 cm contre 4 pouces (environ 10 cm) aux États-Unis. En cas de correspondance en Europe ou au Royaume-Uni, fiez-vous toujours aux 6 cm.',
      },
      {
        question: 'Puis-je mettre de grands ciseaux de coiffure ou couture en soute ?',
        answer: 'Oui, les ciseaux professionnels ou pointus sans limite de taille sont autorisés en bagage enregistré à condition de bien protéger les lames pour éviter toute déchirure.',
      },
      {
        question: 'Faut-il sortir ses petits ciseaux lors du contrôle rayons X ?',
        answer: 'Pas systématiquement, mais les ranger dans une trousse de toilette accessible évite un déballage complet si l’agent de sûreté souhaite mesurer la lame.',
      },
    ],
  },
  melatonin: {
    seoTitle: 'Mélatonine et médicaments en avion : Règles TSA (2026)',
    seoDescription: "Comprimés et gommes de mélatonine autorisés en cabine et soute. Les médicaments liquides de plus de 100 ml sont admis sur présentation d'ordonnance (2026).",
    description: 'Règles 2026 pour voyager avec de la mélatonine (comprimés, gélules, gommes, spray) et vos traitements médicaux en cabine et à la douane.',
    carryOnReason: 'Comprimés et gommes de mélatonine sont considérés comme solides et autorisés sans restriction en cabine ; les solutions liquides >100 ml nécessitent justification médicale.',
    checkedReason: 'La mélatonine peut être placée en soute, mais gardez vos traitements importants en bagage cabine avec boîte ou ordonnance pour éviter les pertes.',
    faq: [
      {
        question: 'Peut-on emporter de la mélatonine en comprimés ou gommes en cabine ?',
        answer: 'Oui, les comprimés, gélules et gommes à mâcher de mélatonine sont des compléments solides pleinement autorisés en bagage cabine comme en soute, hors règle des 100 ml.',
      },
      {
        question: 'Faut-il garder la boîte d’origine et une ordonnance pour la mélatonine ?',
        answer: 'Dans l’avion ce n’est pas obligatoire sur vols domestiques, mais conserver l’emballage d’origine étiqueté (et une attestation si nécessaire) facilite nettement le passage aux douanes étrangères.',
      },
      {
        question: 'Puis-je entrer au Royaume-Uni, en France ou à Singapour avec de la mélatonine ?',
        answer: 'Oui : bien que soumise à ordonnance dans certains pays comme le Royaume-Uni ou Singapour, une réserve personnelle de 1 à 3 mois maximum reste tolérée à la frontière pour les voyageurs.',
      },
      {
        question: 'Les médicaments liquides dépassant 100 ml passent-ils en bagage cabine ?',
        answer: 'Oui, les sirops, gouttes et médicaments liquides indispensables pendant le vol bénéficient d’une dérogation au-delà de 100 ml sur déclaration au contrôle accompagnée de votre ordonnance.',
      },
    ],
  },
  'coin-cell-batteries': {
    seoDescription: "Oui, les piles bouton sont autorisées en cabine. Les piles au lithium en vrac, comme la CR2032, sont interdites en soute, sauf installées dans un appareil.",
    whatIsThis: "Oui, vous pouvez prendre des piles bouton en avion, mais les piles au lithium de rechange, comme la CR2032, uniquement en cabine. En soute, elles ne sont admises que si elles sont installées dans un appareil : montre, clé de voiture ou traceur de bagage.",
    carryOnReason: "Les piles bouton sont autorisées en cabine, y compris les piles au lithium de rechange comme la CR2032 ou la CR2025. Protégez les contacts avec l’emballage d’origine, du ruban adhésif ou un petit sachet.",
    checkedReason: "Autorisées seulement si elles sont installées dans un appareil. Les piles bouton au lithium de rechange, comme la CR2032, sont interdites en soute. Les piles alcalines, comme la LR44, y sont admises.",
    faq: [
      {
        question: "Peut-on emporter des piles bouton en avion (2026) ?",
        answer: "Oui. En cabine, toutes les piles bouton courantes sont acceptées. En soute, tout dépend du type : les piles au lithium de rechange sont interdites, les alcalines sont autorisées.",
      },
      {
        question: "Peut-on mettre des piles bouton dans son bagage cabine ?",
        answer: "Oui, même en rechange. Évitez qu’elles se touchent entre elles ou qu’elles touchent des pièces ou des clés, pour prévenir un court-circuit.",
      },
      {
        question: "Peut-on mettre des piles bouton en soute ?",
        answer: "Les piles au lithium, comme la CR2032, seulement à l’intérieur d’un appareil. La FAA, l’autorité américaine de l’aviation, impose de garder les piles de rechange en cabine. Les piles alcalines, comme la LR44, peuvent voyager dans les deux bagages.",
      },
      {
        question: "Comment savoir si ma pile bouton est au lithium ?",
        answer: "Regardez son code : les modèles qui commencent par CR, comme CR2032, CR2025 ou CR2016, sont au lithium. Ceux qui commencent par LR, comme la LR44, sont alcalins.",
      },
      {
        question: "Que se passe-t-il au contrôle de sûreté avec Piles bouton ?",
        answer: "Si Piles bouton attire l'attention des agents au scanner, un contrôle manuel ou une détection de traces d'explosifs peut être effectuée. La décision finale appartient à l'agent de sûreté.",
      },
      {
        question: "Les règles pour Piles bouton changent-elles selon les pays ou compagnies ?",
        answer: "En Europe, les directives de l'EASA et de la DGAC s'appliquent pour les articles de type Électronique. Vérifiez également les règles de votre compagnie aérienne (Air France, Transavia, etc.).",
      },
    ],
  },
  'rechargeable-batteries': {
    seoDescription: "Oui, les piles rechargeables sont autorisées en cabine. Celles au lithium-ion sont interdites en soute si elles sont en vrac ; les NiMH (AA, AAA) y sont admises.",
    whatIsThis: "Oui, vous pouvez prendre des piles rechargeables en avion. Les modèles lithium-ion de rechange voyagent uniquement en cabine. Les piles NiMH et NiCd, c’est-à-dire les AA et AAA rechargeables les plus courantes, peuvent aussi aller en soute.",
    carryOnReason: "Les piles rechargeables sont autorisées en cabine, qu’elles soient lithium-ion, NiMH ou NiCd. Rangez les piles de rechange dans un étui, avec du ruban adhésif sur les contacts ou dans des sachets séparés, pour éviter un court-circuit.",
    checkedReason: "Les piles lithium-ion de rechange sont interdites en soute. Les piles NiMH et NiCd sont autorisées si leurs contacts sont protégés contre les courts-circuits.",
    faq: [
      {
        question: "Peut-on emporter des piles rechargeables en avion (2026) ?",
        answer: "Oui. C’est le type qui compte : les piles lithium-ion de rechange uniquement en cabine, les NiMH et NiCd en cabine ou en soute.",
      },
      {
        question: "Peut-on mettre des piles rechargeables dans son bagage cabine ?",
        answer: "Oui, et c’est la solution la plus simple pour toutes les piles rechargeables. Séparez les piles de rechange pour que leurs contacts ne se touchent pas.",
      },
      {
        question: "Peut-on mettre des piles rechargeables en soute ?",
        answer: "Pas les piles lithium-ion de rechange, car elles peuvent prendre feu en soute. Les NiMH et NiCd sont autorisées. Un appareil enregistré avec sa batterie au lithium doit être complètement éteint et protégé contre les chocs.",
      },
      {
        question: "Comment savoir quel type de pile rechargeable j’ai ?",
        answer: "Lisez l’étiquette : « Li-ion » désigne le lithium-ion, « NiMH » ou « Ni-MH » le nickel-hydrure métallique. Si elle est illisible, gardez la pile en cabine.",
      },
      {
        question: "Que se passe-t-il au contrôle de sûreté avec Piles rechargeables ?",
        answer: "Si Piles rechargeables attire l'attention des agents au scanner, un contrôle manuel ou une détection de traces d'explosifs peut être effectuée. La décision finale appartient à l'agent de sûreté.",
      },
      {
        question: "Les règles pour Piles rechargeables changent-elles selon les pays ou compagnies ?",
        answer: "En Europe, les directives de l'EASA et de la DGAC s'appliquent pour les articles de type Électronique. Vérifiez également les règles de votre compagnie aérienne (Air France, Transavia, etc.).",
      },
    ],
  },
};
