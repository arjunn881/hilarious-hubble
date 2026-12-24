/**
 * French (fr) item prose written natively for French-speaking travellers (France, Belgium, Switzerland, Québec), not translated.
 * Merged over ./fr.ts field by field in ./index.ts; titles and meta stay in ./fr.ts.
 * Sources: douane.gouv.fr (10-12-2026), Service-Public (12-03-2026), Connexion France (30-01-2026), Airinfo (13-07-2026),
 * Selectra (25-08-2026, Air France conditions), Clubic (19-01-2026), Ulysse (18-02-2026). Checked 2026-12-19.
 */
import type { ProseOverlay } from '../index';

export const frNative: ProseOverlay = {
  "gaming-console": {
    "whatIsThis": "Les consoles portables comme la Nintendo Switch ou le Steam Deck ont une batterie lithium intégrée. Les consoles de salon (PlayStation, Xbox) n'en ont pas.",
    "carryOnReason": "Une console peut aller en cabine. Les appareils à batterie lithium voyagent de préférence avec vous, là où l'équipage peut intervenir s'ils chauffent.",
    "checkedReason": "Une console peut aller en soute s'il est complètement éteint et bien protégé, mais la cabine reste préférable (chocs, vols). Les batteries de rechange et les batteries externes sont interdites en soute.",
    "carryOnConditions": [
      "Batteries de rechange et batteries externes uniquement en cabine",
      "Au contrôle, on peut vous demander de le sortir dans un bac séparé"
    ],
    "checkedConditions": [
      "Éteignez-le complètement, pas en veille",
      "Aucune batterie seule dans la valise"
    ],
    "travelTips": [
      "Vous pouvez jouer à la Switch pendant le vol, mais pas la recharger avec une batterie externe sur Air France.",
      "Une PlayStation ou une Xbox peut voyager en soute dans sa boîte d'origine ou bien calée ; les manettes à batterie, plutôt en cabine.",
      "Depuis 2026, les règles se sont durcies pour les batteries externes : Air France en autorise 2 au maximum par passager, jusqu'à 100 Wh sans formalité (100 à 160 Wh avec accord préalable, et plus du tout à partir du 1er janvier 2027 selon l'IATA), interdit de les utiliser ou de les recharger à bord et de les ranger dans les coffres à bagages ; elles doivent rester à portée de main. En soute, jamais."
    ],
    "faq": [
      {
        "question": "Peut-on prendre une Nintendo Switch dans l'avion ?",
        "answer": "Oui, en bagage cabine. Ce qui est interdit, c'est de la recharger à bord avec une batterie externe."
      },
      {
        "question": "Peut-on mettre une PS5 en soute ?",
        "answer": "Oui, elle n'a pas de batterie. Protégez-la bien et gardez les manettes avec vous."
      }
    ]
  },
  "bluetooth-speaker": {
    "whatIsThis": "Les enceintes Bluetooth portables ont une batterie lithium intégrée. C'est un appareil électronique, pas une batterie externe.",
    "carryOnReason": "Une enceinte Bluetooth peut aller en cabine. Les appareils à batterie lithium voyagent de préférence avec vous, là où l'équipage peut intervenir s'ils chauffent.",
    "checkedReason": "En soute, uniquement éteinte et protégée pour ne pas s'allumer. Comme elle a une batterie intégrée, nous conseillons de la garder en cabine.",
    "carryOnConditions": [
      "Batteries de rechange et batteries externes uniquement en cabine",
      "Au contrôle, on peut vous demander de le sortir dans un bac séparé"
    ],
    "checkedConditions": [
      "Éteignez-le complètement, pas en veille",
      "Aucune batterie seule dans la valise"
    ],
    "travelTips": [
      "À bord, pas question de diffuser de la musique à voix haute.",
      "Si l'enceinte sert aussi à recharger le téléphone, certains contrôles peuvent la traiter comme une batterie externe.",
      "Depuis 2026, les règles se sont durcies pour les batteries externes : Air France en autorise 2 au maximum par passager, jusqu'à 100 Wh sans formalité (100 à 160 Wh avec accord préalable, et plus du tout à partir du 1er janvier 2027 selon l'IATA), interdit de les utiliser ou de les recharger à bord et de les ranger dans les coffres à bagages ; elles doivent rester à portée de main. En soute, jamais."
    ],
    "faq": [
      {
        "question": "Une enceinte Bluetooth est-elle autorisée en cabine ?",
        "answer": "Oui, et c'est le meilleur endroit puisqu'elle a une batterie."
      },
      {
        "question": "Et en soute ?",
        "answer": "Seulement éteinte et protégée contre une mise en marche accidentelle. Nous conseillons la cabine."
      }
    ]
  },
  "smartwatch": {
    "whatIsThis": "Les montres connectées ont une toute petite batterie lithium ; elles passent en cabine comme en soute.",
    "carryOnReason": "Une montre connectée peut aller en cabine. Les appareils à batterie lithium voyagent de préférence avec vous, là où l'équipage peut intervenir s'ils chauffent.",
    "checkedReason": "Une montre connectée peut aller en soute s'il est complètement éteint et bien protégé, mais la cabine reste préférable (chocs, vols). Les batteries de rechange et les batteries externes sont interdites en soute.",
    "carryOnConditions": [
      "Batteries de rechange et batteries externes uniquement en cabine",
      "Au contrôle, on peut vous demander de le sortir dans un bac séparé"
    ],
    "checkedConditions": [
      "Éteignez-le complètement, pas en veille",
      "Aucune batterie seule dans la valise"
    ],
    "travelTips": [
      "Retirez-la au contrôle si on vous le demande : le portique peut sonner.",
      "Le chargeur de la montre peut aller en soute, il n'a pas de batterie.",
      "Depuis 2026, les règles se sont durcies pour les batteries externes : Air France en autorise 2 au maximum par passager, jusqu'à 100 Wh sans formalité (100 à 160 Wh avec accord préalable, et plus du tout à partir du 1er janvier 2027 selon l'IATA), interdit de les utiliser ou de les recharger à bord et de les ranger dans les coffres à bagages ; elles doivent rester à portée de main. En soute, jamais."
    ],
    "faq": [
      {
        "question": "Peut-on garder son Apple Watch dans l'avion ?",
        "answer": "Oui. Passez-la en mode avion si l'équipage le demande."
      }
    ]
  },
  "airtag": {
    "whatIsThis": "Les AirTag et autres traceurs fonctionnent avec une pile bouton (CR2032), pas avec une batterie lithium-ion.",
    "carryOnReason": "Un AirTag peut aller en cabine. Les appareils à batterie lithium voyagent de préférence avec vous, là où l'équipage peut intervenir s'ils chauffent.",
    "checkedReason": "Oui, en soute aussi : la pile bouton n'est pas concernée par l'interdiction des batteries lithium en soute.",
    "carryOnConditions": [
      "Batteries de rechange et batteries externes uniquement en cabine",
      "Au contrôle, on peut vous demander de le sortir dans un bac séparé"
    ],
    "checkedConditions": [
      "Éteignez-le complètement, pas en veille",
      "Aucune batterie seule dans la valise"
    ],
    "travelTips": [
      "Ils sont faits pour aller dans la valise en soute : vous voyez où elle se trouve si elle est perdue.",
      "Avec « Partager la position d'un objet », vous pouvez envoyer à la compagnie un lien vers la position de la valise égarée.",
      "Depuis 2026, les règles se sont durcies pour les batteries externes : Air France en autorise 2 au maximum par passager, jusqu'à 100 Wh sans formalité (100 à 160 Wh avec accord préalable, et plus du tout à partir du 1er janvier 2027 selon l'IATA), interdit de les utiliser ou de les recharger à bord et de les ranger dans les coffres à bagages ; elles doivent rester à portée de main. En soute, jamais."
    ],
    "faq": [
      {
        "question": "Peut-on mettre un AirTag dans une valise en soute ?",
        "answer": "Oui. La pile bouton est autorisée en soute ; Lufthansa l'a confirmé en 2022 après avis de l'autorité allemande."
      }
    ]
  },
  "e-reader": {
    "whatIsThis": "Les liseuses (Kindle, Kobo, PocketBook) ont une petite batterie lithium intégrée, comme une tablette.",
    "carryOnReason": "Une liseuse peut aller en cabine. Les appareils à batterie lithium voyagent de préférence avec vous, là où l'équipage peut intervenir s'ils chauffent.",
    "checkedReason": "Une liseuse peut aller en soute s'il est complètement éteint et bien protégé, mais la cabine reste préférable (chocs, vols). Les batteries de rechange et les batteries externes sont interdites en soute.",
    "carryOnConditions": [
      "Batteries de rechange et batteries externes uniquement en cabine",
      "Au contrôle, on peut vous demander de le sortir dans un bac séparé"
    ],
    "checkedConditions": [
      "Éteignez-le complètement, pas en veille",
      "Aucune batterie seule dans la valise"
    ],
    "travelTips": [
      "Elles sont autorisées pendant tout le vol, décollage compris, en mode avion.",
      "Une housse rigide évite l'écran fissuré dans un sac plein.",
      "Depuis 2026, les règles se sont durcies pour les batteries externes : Air France en autorise 2 au maximum par passager, jusqu'à 100 Wh sans formalité (100 à 160 Wh avec accord préalable, et plus du tout à partir du 1er janvier 2027 selon l'IATA), interdit de les utiliser ou de les recharger à bord et de les ranger dans les coffres à bagages ; elles doivent rester à portée de main. En soute, jamais."
    ],
    "faq": [
      {
        "question": "Peut-on lire sur sa liseuse pendant le décollage ?",
        "answer": "Oui, en mode avion, sauf consigne contraire de l'équipage."
      }
    ]
  },
  "kindle": {
    "whatIsThis": "Le Kindle a une batterie lithium intégrée de faible capacité.",
    "carryOnReason": "Un Kindle peut aller en cabine. Les appareils à batterie lithium voyagent de préférence avec vous, là où l'équipage peut intervenir s'ils chauffent.",
    "checkedReason": "Un Kindle peut aller en soute s'il est complètement éteint et bien protégé, mais la cabine reste préférable (chocs, vols). Les batteries de rechange et les batteries externes sont interdites en soute.",
    "carryOnConditions": [
      "Batteries de rechange et batteries externes uniquement en cabine",
      "Au contrôle, on peut vous demander de le sortir dans un bac séparé"
    ],
    "checkedConditions": [
      "Éteignez-le complètement, pas en veille",
      "Aucune batterie seule dans la valise"
    ],
    "travelTips": [
      "Téléchargez vos livres avant de partir : le Wi-Fi à bord est souvent payant.",
      "Au contrôle, il reste en général dans le sac, sauf demande.",
      "Depuis 2026, les règles se sont durcies pour les batteries externes : Air France en autorise 2 au maximum par passager, jusqu'à 100 Wh sans formalité (100 à 160 Wh avec accord préalable, et plus du tout à partir du 1er janvier 2027 selon l'IATA), interdit de les utiliser ou de les recharger à bord et de les ranger dans les coffres à bagages ; elles doivent rester à portée de main. En soute, jamais."
    ],
    "faq": [
      {
        "question": "Le Kindle doit-il sortir du sac au contrôle ?",
        "answer": "En général non, contrairement à l'ordinateur portable dans les postes classiques."
      }
    ]
  },
  "airpods": {
    "whatIsThis": "Les écouteurs sans fil et leur boîtier de charge ont de petites batteries lithium.",
    "carryOnReason": "Des AirPods peut aller en cabine. Les appareils à batterie lithium voyagent de préférence avec vous, là où l'équipage peut intervenir s'ils chauffent.",
    "checkedReason": "Des AirPods peut aller en soute s'il est complètement éteint et bien protégé, mais la cabine reste préférable (chocs, vols). Les batteries de rechange et les batteries externes sont interdites en soute.",
    "carryOnConditions": [
      "Batteries de rechange et batteries externes uniquement en cabine",
      "Au contrôle, on peut vous demander de le sortir dans un bac séparé"
    ],
    "checkedConditions": [
      "Éteignez-le complètement, pas en veille",
      "Aucune batterie seule dans la valise"
    ],
    "travelTips": [
      "Gardez-les en cabine : ils se perdent facilement en soute.",
      "Un adaptateur jack permet d'utiliser l'écran de divertissement avec des écouteurs Bluetooth si l'avion n'a pas de Bluetooth.",
      "Depuis 2026, les règles se sont durcies pour les batteries externes : Air France en autorise 2 au maximum par passager, jusqu'à 100 Wh sans formalité (100 à 160 Wh avec accord préalable, et plus du tout à partir du 1er janvier 2027 selon l'IATA), interdit de les utiliser ou de les recharger à bord et de les ranger dans les coffres à bagages ; elles doivent rester à portée de main. En soute, jamais."
    ],
    "faq": [
      {
        "question": "Le boîtier des AirPods compte-t-il comme une batterie externe ?",
        "answer": "Non, c'est le boîtier d'un appareil, pas une batterie externe."
      }
    ]
  },
  "heating-pad": {
    "whatIsThis": "Les coussins chauffants électriques se branchent sur le secteur ; les modèles sans fil ont une batterie lithium, et les chaufferettes jetables chauffent par réaction chimique.",
    "carryOnReason": "Les coussins à brancher et les chaufferettes jetables passent en cabine. Les modèles à batterie aussi, en cabine de préférence.",
    "checkedReason": "Les coussins à brancher vont en soute sans souci. Pour les modèles à batterie, retirez la batterie et gardez-la en cabine.",
    "travelTips": [
      "En France, la tension est de 230 V ; au Canada, de 120 V : un coussin prévu uniquement pour 230 V chauffera mal là-bas.",
      "Les bouillottes doivent être vides au contrôle."
    ],
    "faq": [
      {
        "question": "Peut-on prendre une bouillotte dans l'avion ?",
        "answer": "Oui, vide. Remplissez-la après le contrôle ou à bord en demandant de l'eau chaude."
      }
    ]
  },
  "extension-cord": {
    "whatIsThis": "Rallonges et multiprises sont de simples accessoires électriques, sauf si elles intègrent une batterie.",
    "carryOnReason": "Elles passent en cabine. Une multiprise à batterie intégrée compte comme une batterie externe (2 maximum chez Air France).",
    "checkedReason": "En soute aussi, sauf les modèles à batterie, interdits en soute.",
    "travelTips": [
      "France et Belgique : prises de type C/E, 230 V. Suisse : type J. Canada, États-Unis : type A/B, 120 V.",
      "Une petite multiprise avec ports USB est l'idéal pour un hôtel avec peu de prises."
    ],
    "faq": [
      {
        "question": "Une multiprise est-elle autorisée en avion ?",
        "answer": "Oui, en cabine et en soute, tant qu'elle n'a pas de batterie intégrée."
      }
    ]
  },
  "electric-kettle": {
    "whatIsThis": "Les bouilloires de voyage sont des appareils électriques sans batterie.",
    "carryOnReason": "Elles passent en cabine si elles sont vides et rentrent dans le bagage.",
    "checkedReason": "En soute aussi, vides et bien calées.",
    "travelTips": [
      "Vérifiez la tension : une bouilloire européenne en 230 V ne fonctionne pas correctement au Canada ou aux États-Unis (120 V).",
      "Pour le thé ou les nouilles instantanées en voyage, une bouilloire pliable prend très peu de place."
    ],
    "faq": [
      {
        "question": "Peut-on emporter une bouilloire en cabine ?",
        "answer": "Oui, vide. Mais elle prend vite toute la place d'un petit bagage cabine."
      }
    ]
  },
  "hair-clippers": {
    "whatIsThis": "Les tondeuses électriques ont des lames protégées et une batterie ou un câble.",
    "carryOnReason": "Elles sont autorisées en cabine. Les lames de rasoir détachées, elles, sont interdites.",
    "checkedReason": "En soute aussi ; verrouillez-les ou retirez la batterie si possible.",
    "travelTips": [
      "Les ciseaux de coiffeur à lame de plus de 6 cm doivent aller en soute.",
      "Selon la liste de l'UE, les couteaux et ciseaux dont la lame dépasse 6 cm sont interdits en cabine, comme les cutters et les lames de rasoir, quelle que soit leur taille. Le personnel de sûreté a le dernier mot."
    ],
    "faq": [
      {
        "question": "Peut-on prendre une tondeuse à barbe en cabine ?",
        "answer": "Oui. Seules les lames de rasoir détachées sont interdites."
      }
    ]
  },
  "dry-shampoo": {
    "whatIsThis": "Le shampoing sec en spray est un aérosol cosmétique ; il existe aussi en poudre.",
    "carryOnReason": "En cabine, l'aérosol suit la règle des liquides : 100 ml maximum, dans le sachet. En 2026, la règle des 100 ml reste la norme dans les aéroports français : contenants de 100 ml maximum, dans un sachet transparent refermable d'un litre. Roissy-CDG et Orly ont déjà des scanners 3D, mais la DGAC n'a pas levé la limite. D'autres aéroports européens, comme Rome-Fiumicino, Milan-Linate, Dublin, Munich ou Francfort, acceptent jusqu'à 2 litres aux postes équipés.",
    "checkedReason": "En soute, les aérosols cosmétiques sont admis avec une limite de quantité totale par passager ; demandez la limite exacte à votre compagnie.",
    "travelTips": [
      "Le shampoing sec en poudre ne compte pas comme liquide.",
      "Bouchon bien en place pour éviter qu'il ne se vide dans la valise."
    ],
    "faq": [
      {
        "question": "Le shampoing sec est-il autorisé en cabine ?",
        "answer": "Oui, en flacon de 100 ml maximum dans le sachet de liquides. En poudre, sans limite."
      }
    ],
    "carryOnConditions": [
      "Contenants de 100 ml maximum, dans un sachet transparent d'un litre, un par passager",
      "C'est la contenance indiquée sur l'emballage qui compte, pas ce qui reste dedans",
      "Médicaments et aliments pour bébé peuvent dépasser 100 ml s'ils sont nécessaires pendant le voyage"
    ]
  },
  "ice-pack": {
    "whatIsThis": "Les packs de froid (pains de glace, gels réfrigérants) servent à garder au frais médicaments, lait maternel ou aliments.",
    "carryOnReason": "En cabine, un pack de gel compte comme liquide, sauf s'il sert à conserver des médicaments ou du lait pour bébé ; complètement congelé, il passe en général. En 2026, la règle des 100 ml reste la norme dans les aéroports français : contenants de 100 ml maximum, dans un sachet transparent refermable d'un litre. Roissy-CDG et Orly ont déjà des scanners 3D, mais la DGAC n'a pas levé la limite. D'autres aéroports européens, comme Rome-Fiumicino, Milan-Linate, Dublin, Munich ou Francfort, acceptent jusqu'à 2 litres aux postes équipés.",
    "checkedReason": "En soute, sans problème.",
    "travelTips": [
      "Pour l'insuline ou le lait maternel, signalez le pack au contrôle : il est accepté.",
      "La carboglace (glace sèche) n'est autorisée qu'en petite quantité et avec l'accord de la compagnie."
    ],
    "faq": [
      {
        "question": "Peut-on prendre un pain de glace dans l'avion ?",
        "answer": "Oui pour des médicaments ou du lait infantile. Sinon, en cabine il doit rester dans la règle des liquides ou être totalement congelé."
      }
    ]
  },
  "chocolate": {
    "whatIsThis": "Le chocolat en tablette ou en bonbons est un aliment solide ; la pâte à tartiner, elle, compte comme liquide.",
    "carryOnReason": "Tablettes, bonbons et pralines passent sans limite en cabine. La pâte à tartiner, seulement en pot de 100 ml maximum.",
    "checkedReason": "En soute aussi ; en été, il risque de fondre.",
    "travelTips": [
      "Le chocolat belge ou suisse est un cadeau parfait : dans l'UE, aucune limite pour un usage personnel.",
      "Depuis la Suisse (hors UE), il compte dans la franchise de 430 euros."
    ],
    "faq": [
      {
        "question": "Peut-on prendre du chocolat dans l'avion ?",
        "answer": "Oui, sans limite en tablettes. La pâte à tartiner, en pot de 100 ml maximum en cabine."
      }
    ]
  },
  "candy": {
    "whatIsThis": "Bonbons, sucettes, chewing-gums et nougats sont des aliments solides.",
    "carryOnReason": "Ils passent sans restriction en cabine.",
    "checkedReason": "En soute aussi.",
    "travelTips": [
      "Un chewing-gum ou un bonbon au décollage aide à déboucher les oreilles.",
      "Les confiseries maison sans étiquette peuvent poser question à la douane du pays d'arrivée."
    ],
    "faq": [
      {
        "question": "Peut-on prendre des bonbons en cabine ?",
        "answer": "Oui, sans limite."
      },
      {
        "question": "Et le caramel au beurre salé en pot ?",
        "answer": "Il compte comme liquide : 100 ml maximum en cabine."
      }
    ]
  },
  "cookies": {
    "whatIsThis": "Biscuits, gâteaux secs et madeleines sont des aliments solides.",
    "carryOnReason": "Ils passent sans limite en cabine.",
    "checkedReason": "En soute aussi, dans une boîte pour éviter les miettes.",
    "travelTips": [
      "Les biscuits du commerce dans leur emballage d'origine passent facilement les douanes.",
      "Les gâteaux à la crème sont à éviter : la crème compte comme liquide et se conserve mal."
    ],
    "faq": [
      {
        "question": "Peut-on emporter des biscuits dans l'avion ?",
        "answer": "Oui, en cabine comme en soute."
      }
    ]
  },
  "chips": {
    "whatIsThis": "Les chips et biscuits apéritifs sont des aliments solides.",
    "carryOnReason": "Ils passent sans limite en cabine.",
    "checkedReason": "En soute aussi ; le paquet peut gonfler avec l'altitude, c'est normal.",
    "travelTips": [
      "Les sauces d'accompagnement (guacamole, houmous) comptent comme liquides : 100 ml maximum en cabine.",
      "Utile sur les vols où le repas n'est pas compris, comme chez easyJet ou Transavia."
    ],
    "faq": [
      {
        "question": "Peut-on prendre des chips en cabine ?",
        "answer": "Oui, sans limite."
      }
    ]
  },
  "protein-bar": {
    "whatIsThis": "Les barres protéinées et barres de céréales sont des aliments solides.",
    "carryOnReason": "Elles passent sans limite en cabine.",
    "checkedReason": "En soute aussi.",
    "travelTips": [
      "Les gels énergétiques comptent comme liquides : 100 ml maximum en cabine.",
      "Pratique pour un marathon à l'étranger : barres en cabine, poudre et bidons vides dans le sac."
    ],
    "faq": [
      {
        "question": "Peut-on prendre des barres protéinées dans l'avion ?",
        "answer": "Oui, en cabine comme en soute."
      }
    ]
  },
  "nuts": {
    "whatIsThis": "Les fruits secs à coque (amandes, noix, noisettes, cacahuètes) sont des aliments solides.",
    "carryOnReason": "Ils passent sans limite en cabine.",
    "checkedReason": "En soute aussi.",
    "travelTips": [
      "Signalez une allergie sévère aux cacahuètes à la compagnie à l'avance : certaines prévoient des mesures à bord.",
      "Les fruits secs grillés et emballés passent les douanes plus facilement que les noix fraîches en coque."
    ],
    "faq": [
      {
        "question": "Les cacahuètes sont-elles autorisées en avion ?",
        "answer": "Oui, sauf consigne particulière à bord en cas de passager allergique."
      }
    ]
  },
  "sandwich": {
    "whatIsThis": "Un sandwich est un aliment solide, même avec du beurre ou de la sauce à l'intérieur.",
    "carryOnReason": "Il passe en cabine sans problème.",
    "checkedReason": "En soute, déconseillé : il se conserve mal.",
    "travelTips": [
      "Mangez les sandwichs au jambon ou au fromage avant d'atterrir hors UE : la viande et les produits laitiers sont souvent interdits à l'arrivée.",
      "Au retour en France depuis un pays hors UE, les viandes, charcuteries, le lait et les produits laitiers venant d'un pays hors ue sont interdits pour les voyageurs, sauf quelques exceptions (par exemple le lait infantile)."
    ],
    "faq": [
      {
        "question": "Peut-on passer le contrôle avec un sandwich ?",
        "answer": "Oui, c'est un aliment solide."
      }
    ]
  },
  "fruit": {
    "whatIsThis": "Les fruits frais passent le contrôle de sûreté comme n'importe quel en-cas, mais pas toujours la douane.",
    "carryOnReason": "Ils sont autorisés en cabine.",
    "checkedReason": "En soute aussi.",
    "travelTips": [
      "Pour entrer dans l'UE avec des fruits, légumes, plantes ou graines venant d'un pays hors UE, il faut un certificat phytosanitaire, ce qu'aucun voyageur n'a en pratique. Seuls les bananes, ananas, noix de coco, dattes et durians sont exemptés.",
      "Au Canada et aux États-Unis, déclarez tous les fruits : la plupart sont retirés à l'arrivée."
    ],
    "faq": [
      {
        "question": "Peut-on prendre des fruits dans l'avion ?",
        "answer": "Oui pour les manger pendant le vol. Pour entrer dans l'UE depuis l'extérieur, la plupart des fruits frais sont interdits sans certificat."
      }
    ]
  },
  "bananas": {
    "whatIsThis": "Les bananes passent le contrôle comme n'importe quel en-cas et font partie des rares fruits autorisés à entrer dans l'UE depuis n'importe quel pays.",
    "carryOnReason": "Elles sont autorisées en cabine.",
    "checkedReason": "En soute aussi, mais elles s'abîment vite.",
    "travelTips": [
      "Pour entrer dans l'UE avec des fruits, légumes, plantes ou graines venant d'un pays hors UE, il faut un certificat phytosanitaire, ce qu'aucun voyageur n'a en pratique. Seuls les bananes, ananas, noix de coco, dattes et durians sont exemptés.",
      "Au retour des Antilles ou de La Réunion, renseignez-vous auprès de la douane : les règles des départements d'outre-mer sont particulières."
    ],
    "faq": [
      {
        "question": "Peut-on rapporter des bananes d'un pays hors UE ?",
        "answer": "Oui, la banane fait partie des fruits exemptés de certificat phytosanitaire."
      }
    ]
  },
  "honey": {
    "whatIsThis": "Le miel est épais mais compte comme liquide au contrôle, qu'il soit liquide ou crémeux.",
    "carryOnReason": "En cabine, seulement en pots de 100 ml maximum. En 2026, la règle des 100 ml reste la norme dans les aéroports français : contenants de 100 ml maximum, dans un sachet transparent refermable d'un litre. Roissy-CDG et Orly ont déjà des scanners 3D, mais la DGAC n'a pas levé la limite. D'autres aéroports européens, comme Rome-Fiumicino, Milan-Linate, Dublin, Munich ou Francfort, acceptent jusqu'à 2 litres aux postes équipés.",
    "checkedReason": "En soute, oui, bien emballé dans un sac au cas où le pot casse.",
    "carryOnConditions": [
      "Contenants de 100 ml maximum, dans un sachet transparent d'un litre, un par passager",
      "C'est la contenance indiquée sur l'emballage qui compte, pas ce qui reste dedans",
      "Médicaments et aliments pour bébé peuvent dépasser 100 ml s'ils sont nécessaires pendant le voyage"
    ],
    "travelTips": [
      "Les petits pots de 100 ml sont parfaits en cabine.",
      "Le miel fait partie des exceptions pour les voyageurs : jusqu'à 2 kg peuvent entrer dans l'UE depuis un pays hors UE."
    ],
    "faq": [
      {
        "question": "Peut-on prendre du miel en cabine ?",
        "answer": "Seulement en pots de 100 ml maximum, dans le sachet de liquides. Les grands pots vont en soute."
      }
    ]
  },
  "olive-oil": {
    "whatIsThis": "L'huile d'olive est un liquide et suit la règle des 100 ml en cabine.",
    "carryOnReason": "En cabine, seulement des flacons de 100 ml maximum. En 2026, la règle des 100 ml reste la norme dans les aéroports français : contenants de 100 ml maximum, dans un sachet transparent refermable d'un litre. Roissy-CDG et Orly ont déjà des scanners 3D, mais la DGAC n'a pas levé la limite. D'autres aéroports européens, comme Rome-Fiumicino, Milan-Linate, Dublin, Munich ou Francfort, acceptent jusqu'à 2 litres aux postes équipés.",
    "checkedReason": "En soute, oui : bouteille fermée, dans un sac de congélation et entourée de vêtements.",
    "carryOnConditions": [
      "Contenants de 100 ml maximum, dans un sachet transparent d'un litre, un par passager",
      "C'est la contenance indiquée sur l'emballage qui compte, pas ce qui reste dedans",
      "Médicaments et aliments pour bébé peuvent dépasser 100 ml s'ils sont nécessaires pendant le voyage"
    ],
    "travelTips": [
      "Rapporter de l'huile d'Italie, d'Espagne ou de Grèce en France : aucune limite pour un usage personnel.",
      "En bidon métallique, elle voyage mieux qu'en verre.",
      "Achetée au duty free, dans son sac scellé avec le ticket, elle peut monter à bord."
    ],
    "faq": [
      {
        "question": "Peut-on prendre de l'huile d'olive dans l'avion ?",
        "answer": "En cabine jusqu'à 100 ml ; en soute, de grandes bouteilles bien protégées."
      }
    ]
  },
  "coffee-beans": {
    "whatIsThis": "Le café en grains ou moulu est un aliment solide.",
    "carryOnReason": "Il passe sans limite en cabine ; un gros paquet de poudre peut être contrôlé à part.",
    "checkedReason": "En soute aussi.",
    "travelTips": [
      "Le café en paquet compte dans la franchise de 430 euros au retour d'un pays hors UE.",
      "Café liquide ou en canette : règle des 100 ml en cabine."
    ],
    "faq": [
      {
        "question": "Peut-on rapporter du café en grains ?",
        "answer": "Oui, en cabine comme en soute. Hors UE, il entre dans la franchise de 430 euros."
      }
    ]
  },
  "tea-bags": {
    "whatIsThis": "Le thé en sachets ou en vrac est un aliment sec.",
    "carryOnReason": "Il passe sans limite en cabine.",
    "checkedReason": "En soute aussi.",
    "travelTips": [
      "Les tisanes de plantes séchées passent en général ; les plantes fraîches, non.",
      "Pour le thé matcha en poudre, gardez l'emballage d'origine pour éviter les questions au contrôle."
    ],
    "faq": [
      {
        "question": "Peut-on prendre du thé dans l'avion ?",
        "answer": "Oui, en sachets ou en vrac, en cabine comme en soute."
      }
    ]
  },
  "spices": {
    "whatIsThis": "Les épices sèches (poivre, curry, paprika, safran) sont des produits solides.",
    "carryOnReason": "Elles passent en cabine ; une grande quantité de poudre peut être contrôlée à part.",
    "checkedReason": "En soute, dans des pots bien fermés.",
    "travelTips": [
      "Le safran et la vanille rapportés hors UE comptent dans la franchise de 430 euros.",
      "Les pâtes d'épices et les sauces comptent comme liquides : 100 ml maximum en cabine."
    ],
    "faq": [
      {
        "question": "Peut-on rapporter des épices du Maroc ?",
        "answer": "Oui, les épices sèches pour un usage personnel. Elles comptent dans la franchise de 430 euros."
      }
    ]
  },
  "instant-noodles": {
    "whatIsThis": "Les nouilles instantanées sont un aliment sec ; seuls les sachets d'assaisonnement liquides posent question.",
    "carryOnReason": "Elles passent en cabine. Les sachets d'huile ou de sauce sont très petits et passent en général.",
    "checkedReason": "En soute aussi.",
    "travelTips": [
      "Pour en préparer à bord, demandez de l'eau chaude à l'équipage sur les vols long-courriers.",
      "Certaines nouilles contiennent des arômes à base de viande : hors UE, la douane peut les retirer à l'arrivée."
    ],
    "faq": [
      {
        "question": "Peut-on prendre des nouilles instantanées dans l'avion ?",
        "answer": "Oui, en cabine comme en soute."
      }
    ]
  },
  "beef-jerky": {
    "whatIsThis": "Le bœuf séché (jerky) est un aliment solide à base de viande.",
    "carryOnReason": "Il passe le contrôle de sûreté en cabine.",
    "checkedReason": "En soute aussi.",
    "travelTips": [
      "Le problème est la douane : Les viandes, charcuteries, le lait et les produits laitiers venant d'un pays hors UE sont interdits pour les voyageurs, sauf quelques exceptions (par exemple le lait infantile).",
      "Rapporté des États-Unis ou du Canada vers la France, le jerky est donc à manger avant l'arrivée."
    ],
    "faq": [
      {
        "question": "Peut-on rapporter du beef jerky des États-Unis ?",
        "answer": "Non vers la France : la viande venant d'un pays hors UE est interdite pour les voyageurs."
      }
    ]
  },
  "canned-food": {
    "whatIsThis": "Les conserves (pâté, cassoulet, foie gras, thon) contiennent souvent du liquide ou de la sauce.",
    "carryOnReason": "En cabine, une conserve avec sauce ou jus est traitée comme un liquide : 100 ml maximum. En 2026, la règle des 100 ml reste la norme dans les aéroports français : contenants de 100 ml maximum, dans un sachet transparent refermable d'un litre. Roissy-CDG et Orly ont déjà des scanners 3D, mais la DGAC n'a pas levé la limite. D'autres aéroports européens, comme Rome-Fiumicino, Milan-Linate, Dublin, Munich ou Francfort, acceptent jusqu'à 2 litres aux postes équipés.",
    "checkedReason": "En soute, oui ; c'est la meilleure solution pour les conserves.",
    "travelTips": [
      "Le foie gras en conserve est souvent retiré au contrôle en cabine : mettez-le en soute.",
      "À l'arrivée hors UE (États-Unis, Canada), déclarez les conserves de viande."
    ],
    "faq": [
      {
        "question": "Peut-on prendre du foie gras en cabine ?",
        "answer": "Seulement en petite boîte de 100 g maximum. Les grandes boîtes vont en soute."
      }
    ],
    "carryOnConditions": [
      "Contenants de 100 ml maximum, dans un sachet transparent d'un litre, un par passager",
      "C'est la contenance indiquée sur l'emballage qui compte, pas ce qui reste dedans",
      "Médicaments et aliments pour bébé peuvent dépasser 100 ml s'ils sont nécessaires pendant le voyage"
    ]
  },
  "cat-food": {
    "whatIsThis": "Les croquettes sont sèches ; la pâtée en boîte ou en sachet contient de la sauce.",
    "carryOnReason": "Les croquettes passent en cabine. La pâtée suit la règle des 100 ml.",
    "checkedReason": "En soute, sans problème.",
    "travelTips": [
      "Pour entrer dans l'UE, les aliments pour animaux à base de viande venant d'un pays hors UE sont très encadrés : mieux vaut en acheter sur place.",
      "Air France accepte les petits chats et chiens en cabine dans un sac de transport, avec des limites de poids."
    ],
    "faq": [
      {
        "question": "Peut-on prendre de la pâtée pour chat en cabine ?",
        "answer": "Seulement en portions de 100 ml maximum."
      }
    ]
  },
  "dog-food": {
    "whatIsThis": "Les croquettes pour chien sont sèches ; la pâtée contient de la sauce.",
    "carryOnReason": "Les croquettes passent en cabine. La pâtée suit la règle des 100 ml.",
    "checkedReason": "En soute, sans problème.",
    "travelTips": [
      "Pour un long séjour, choisissez une marque vendue aussi dans le pays de destination.",
      "Hors UE, les friandises à base de viande peuvent être refusées à l'arrivée."
    ],
    "faq": [
      {
        "question": "Peut-on emporter des croquettes dans l'avion ?",
        "answer": "Oui, en cabine et en soute."
      }
    ]
  },
  "melatonin": {
    "whatIsThis": "La mélatonine est vendue en France comme complément alimentaire à faible dose ; au-delà, c'est un médicament sur ordonnance.",
    "carryOnReason": "Les comprimés et gommes passent en cabine sans limite. La mélatonine en gouttes ou en spray suit la règle des liquides, sauf si c'est un médicament nécessaire pendant le voyage.",
    "checkedReason": "En soute aussi, mais gardez-la plutôt en cabine avec vos autres médicaments.",
    "travelTips": [
      "Les compléments vendus en France sont dosés à moins de 2 mg ; la mélatonine à 5 ou 10 mg achetée aux États-Unis n'est pas vendue comme complément ici.",
      "Au Royaume-Uni, elle est sur ordonnance ; au Japon et à Singapour, c'est un médicament : gardez l'emballage d'origine et l'ordonnance."
    ],
    "faq": [
      {
        "question": "Peut-on prendre de la mélatonine dans l'avion ?",
        "answer": "Oui. Gardez-la dans son emballage d'origine, surtout si vous allez au Royaume-Uni, au Japon ou à Singapour."
      },
      {
        "question": "Quand la prendre contre le décalage horaire ?",
        "answer": "À l'heure du coucher du pays d'arrivée, pendant quelques soirs."
      }
    ]
  },
  "mug": {
    "whatIsThis": "Les mugs et tasses sont des objets du quotidien sans restriction.",
    "carryOnReason": "Ils passent en cabine, vides. Une gourde ou un mug isotherme doit être vide au contrôle.",
    "checkedReason": "En soute aussi, bien emballés dans des vêtements.",
    "travelTips": [
      "Les mugs souvenirs en céramique cassent facilement en soute : gardez-les en cabine.",
      "Remplissez votre gourde aux fontaines après le contrôle."
    ],
    "faq": [
      {
        "question": "Peut-on passer le contrôle avec un mug isotherme ?",
        "answer": "Oui, s'il est vide."
      }
    ]
  },
  "candles": {
    "whatIsThis": "Les bougies en cire solide sont autorisées ; les bougies en gel comptent comme gel.",
    "carryOnReason": "Les bougies en cire passent en cabine. Les bougies en gel, seulement en 100 ml maximum, et pas du tout au départ des États-Unis.",
    "checkedReason": "En soute aussi.",
    "travelTips": [
      "Les bougies parfumées en pot de verre se calent dans des vêtements.",
      "Les allumettes ou briquets en plus sont limités : un seul par personne, sur soi."
    ],
    "faq": [
      {
        "question": "Peut-on prendre une bougie Diptyque en cabine ?",
        "answer": "Oui, une bougie en cire solide. Protégez le verre."
      }
    ]
  },
  "picture-frame": {
    "whatIsThis": "Les cadres photo ne sont soumis à aucune restriction de sûreté.",
    "carryOnReason": "Ils passent en cabine s'ils rentrent dans le bagage.",
    "checkedReason": "En soute aussi, avec le verre protégé.",
    "travelTips": [
      "Un cadre avec verre voyage mieux en cabine.",
      "Les cadres numériques à batterie : en cabine de préférence."
    ],
    "faq": [
      {
        "question": "Peut-on prendre un cadre en verre dans l'avion ?",
        "answer": "Oui. Protégez le verre et gardez-le en cabine si possible."
      }
    ]
  },
  "snow-globe": {
    "whatIsThis": "Les boules à neige contiennent un liquide.",
    "carryOnReason": "En cabine, seulement si le liquide fait moins de 100 ml, en pratique une boule de la taille d'une balle de tennis maximum, et elle doit entrer dans le sachet de liquides. En 2026, la règle des 100 ml reste la norme dans les aéroports français : contenants de 100 ml maximum, dans un sachet transparent refermable d'un litre. Roissy-CDG et Orly ont déjà des scanners 3D, mais la DGAC n'a pas levé la limite. D'autres aéroports européens, comme Rome-Fiumicino, Milan-Linate, Dublin, Munich ou Francfort, acceptent jusqu'à 2 litres aux postes équipés.",
    "checkedReason": "En soute, sans limite, bien emballée.",
    "travelTips": [
      "Les boules à neige des marchés de Noël de Strasbourg ou de Colmar : grandes en soute, petites dans le sachet.",
      "La TSA applique la même idée aux États-Unis."
    ],
    "faq": [
      {
        "question": "Peut-on prendre une boule à neige en cabine ?",
        "answer": "Seulement une petite, de 100 ml de liquide maximum, dans le sachet transparent."
      }
    ],
    "carryOnConditions": [
      "Contenants de 100 ml maximum, dans un sachet transparent d'un litre, un par passager",
      "C'est la contenance indiquée sur l'emballage qui compte, pas ce qui reste dedans",
      "Médicaments et aliments pour bébé peuvent dépasser 100 ml s'ils sont nécessaires pendant le voyage"
    ]
  },
  "jewelry": {
    "whatIsThis": "Les bijoux sont des objets de valeur sans restriction de sûreté.",
    "carryOnReason": "Ils sont autorisés en cabine, et c'est là qu'ils doivent voyager.",
    "checkedReason": "En soute, possible mais fortement déconseillé : les compagnies limitent leur responsabilité pour les objets de valeur.",
    "travelTips": [
      "Les bijoux de valeur achetés hors UE comptent dans la franchise de 430 euros au retour.",
      "Bagues et bracelets métalliques peuvent faire sonner le portique : mettez-les dans le bac."
    ],
    "faq": [
      {
        "question": "Faut-il déclarer ses bijoux à la douane ?",
        "answer": "Vos bijoux personnels, non. Ceux achetés hors UE au-delà de 430 euros, oui."
      }
    ]
  },
  "corkscrew": {
    "whatIsThis": "Les tire-bouchons de sommelier ont souvent une petite lame pour couper la capsule.",
    "carryOnReason": "Avec lame, mieux vaut ne pas le prendre en cabine : Selon la liste de l'UE, les couteaux et ciseaux dont la lame dépasse 6 cm sont interdits en cabine, comme les cutters et les lames de rasoir, quelle que soit leur taille. Le personnel de sûreté a le dernier mot. Les tire-bouchons sans lame sont en général acceptés.",
    "checkedReason": "En soute, tous les tire-bouchons.",
    "travelTips": [
      "Si vous rapportez du vin, mettez la bouteille et le tire-bouchon ensemble en soute.",
      "Aux États-Unis, la TSA interdit aussi en cabine les tire-bouchons à lame."
    ],
    "faq": [
      {
        "question": "Peut-on prendre un tire-bouchon en cabine ?",
        "answer": "Sans lame, en général oui. Avec lame, en soute."
      }
    ]
  },
  "high-heels": {
    "whatIsThis": "Les chaussures à talons sont des chaussures comme les autres.",
    "carryOnReason": "Elles passent en cabine.",
    "checkedReason": "En soute aussi.",
    "travelTips": [
      "Les talons aiguilles en métal peuvent être examinés au scanner, sans être interdits.",
      "Avec 12 kg en cabine chez Air France, une paire de plus se glisse facilement."
    ],
    "faq": [
      {
        "question": "Les talons aiguilles sont-ils autorisés en cabine ?",
        "answer": "Oui."
      }
    ]
  },
  "cough-syrup": {
    "carryOnReason": "Les flacons de 100 ml maximum vont dans le sachet de liquides d'un litre. Un flacon plus grand peut aussi passer en cabine si vous en avez besoin pendant le voyage : dans l'Union européenne, les médicaments échappent à la limite de 100 ml, même sans ordonnance. Au Canada, l'ACSTA accepte le sirop contre la toux de plus de 100 ml sans document, à condition de le déclarer, et les États-Unis l'acceptent aussi en quantité raisonnable. L'agent de sûreté a toujours le dernier mot.",
    "carryOnConditions": [
      "Au-delà de 100 ml, signalez le flacon à l'agent et présentez-le à part",
      "Le Royaume-Uni demande une preuve de prescription au-delà de 100 ml, et Singapour une lettre du médecin"
    ],
    "checkedReason": "En soute, le sirop contre la toux est autorisé, même en grand flacon. C'est le plus simple si vous n'en avez pas besoin pendant le vol.",
    "checkedConditions": [
      "Fermez bien le bouchon et glissez le flacon dans un sachet étanche en cas de fuite"
    ],
    "travelTips": [
      "Gardez le sirop dans son flacon d'origine, avec l'étiquette : l'agent voit tout de suite de quoi il s'agit."
    ]
  }
};
