/**
 * Spanish (es) item prose written natively for Spanish-speaking travellers (Spain and Mexico/Latin America), not translated.
 * Merged over ./es.ts field by field in ./index.ts; titles and meta stay in ./es.ts.
 * Sources: AESA, AENA coverage (que.es 31-07-2026, Euro Weekly News 21-08-2026), Iberia, Agencia Tributaria, ANAM via Expansión (16-12-2026),
 * guía «A tu ingreso a México», AEMPS (2021). Checked 2026-12-19.
 */
import type { ProseOverlay } from '../index';

export const esNative: ProseOverlay = {
  "gaming-console": {
    "whatIsThis": "Las consolas portátiles como Nintendo Switch o Steam Deck llevan batería de litio integrada. Las de sobremesa (PlayStation, Xbox) no tienen batería.",
    "carryOnReason": "Una consola puede ir en el equipaje de mano. Los aparatos con batería de litio deben viajar en cabina, donde la tripulación puede actuar si se calientan.",
    "checkedReason": "Una consola puede ir en la maleta facturada si está totalmente apagado y bien protegido, aunque es mejor llevarlo en cabina por riesgo de golpes y robos. Las baterías sueltas y las baterías externas están prohibidas en bodega.",
    "carryOnConditions": [
      "Baterías de repuesto y baterías externas solo en cabina",
      "En el control pueden pedirte que lo saques y lo pongas en una bandeja aparte"
    ],
    "checkedConditions": [
      "Apágalo del todo, no lo dejes en reposo",
      "Nada de baterías sueltas en la maleta"
    ],
    "travelTips": [
      "Puedes jugar a la Switch durante el vuelo, pero no cargarla con una batería externa.",
      "Una PlayStation o Xbox puede ir facturada en su caja original o bien acolchada; los mandos con batería, mejor en cabina.",
      "Desde 2026 rigen normas más estrictas para las baterías externas: Iberia limita a 2 unidades por pasajero, de 100 Wh como máximo cada una, prohíbe usarlas a bordo y guardarlas en los compartimentos superiores. Las de 100 a 160 Wh necesitan aprobación de la aerolínea hasta el 31 de diciembre de 2026; desde el 1 de enero de 2027, la IATA ya no las admite. Ninguna puede ir en la maleta facturada."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar la Nintendo Switch en el avión?",
        "answer": "Sí, en el equipaje de mano. Lo que ya no se puede es cargarla a bordo con una batería externa."
      },
      {
        "question": "¿Puedo facturar una PlayStation?",
        "answer": "Sí, no tiene batería. Protégela bien y lleva los mandos en cabina."
      }
    ]
  },
  "bluetooth-speaker": {
    "whatIsThis": "Los altavoces Bluetooth portátiles llevan una batería de litio integrada. Son un aparato electrónico, no una batería externa.",
    "carryOnReason": "Un altavoz Bluetooth puede ir en el equipaje de mano. Los aparatos con batería de litio deben viajar en cabina, donde la tripulación puede actuar si se calientan.",
    "checkedReason": "En la maleta facturada solo totalmente apagado y protegido para que no se encienda. Al llevar batería integrada, recomendamos llevarlo en cabina.",
    "carryOnConditions": [
      "Baterías de repuesto y baterías externas solo en cabina",
      "En el control pueden pedirte que lo saques y lo pongas en una bandeja aparte"
    ],
    "checkedConditions": [
      "Apágalo del todo, no lo dejes en reposo",
      "Nada de baterías sueltas en la maleta"
    ],
    "travelTips": [
      "A bordo no puedes reproducir música en alto.",
      "Si el altavoz también sirve para cargar el móvil, algunos controles pueden tratarlo como batería externa.",
      "Desde 2026 rigen normas más estrictas para las baterías externas: Iberia limita a 2 unidades por pasajero, de 100 Wh como máximo cada una, prohíbe usarlas a bordo y guardarlas en los compartimentos superiores. Las de 100 a 160 Wh necesitan aprobación de la aerolínea hasta el 31 de diciembre de 2026; desde el 1 de enero de 2027, la IATA ya no las admite. Ninguna puede ir en la maleta facturada."
    ],
    "faq": [
      {
        "question": "¿Se puede llevar un altavoz Bluetooth en el equipaje de mano?",
        "answer": "Sí. Es el mejor sitio, porque lleva batería."
      },
      {
        "question": "¿Y en la maleta facturada?",
        "answer": "Solo totalmente apagado. Al llevar batería integrada, recomendamos la cabina."
      }
    ]
  },
  "smartphone": {
    "whatIsThis": "Los móviles pueden ir en cabina con cualquier aerolínea. Si llevas un segundo teléfono, mejor también contigo.",
    "carryOnReason": "El móvil puede ir en el equipaje de mano. Los aparatos con batería de litio deben viajar en cabina, donde la tripulación puede actuar si se calientan.",
    "checkedReason": "El móvil puede ir en la maleta facturada si está totalmente apagado y bien protegido, aunque es mejor llevarlo en cabina por riesgo de golpes y robos. Las baterías sueltas y las baterías externas están prohibidas en bodega.",
    "carryOnConditions": [
      "Baterías de repuesto y baterías externas solo en cabina",
      "En el control pueden pedirte que lo saques y lo pongas en una bandeja aparte"
    ],
    "checkedConditions": [
      "Apágalo del todo, no lo dejes en reposo",
      "Nada de baterías sueltas en la maleta"
    ],
    "travelTips": [
      "Ponlo en modo avión durante el despegue y el aterrizaje.",
      "Para entrar a México, la franquicia incluye hasta 3 teléfonos móviles por persona (ANAM).",
      "Desde 2026 rigen normas más estrictas para las baterías externas: Iberia limita a 2 unidades por pasajero, de 100 Wh como máximo cada una, prohíbe usarlas a bordo y guardarlas en los compartimentos superiores. Las de 100 a 160 Wh necesitan aprobación de la aerolínea hasta el 31 de diciembre de 2026; desde el 1 de enero de 2027, la IATA ya no las admite. Ninguna puede ir en la maleta facturada."
    ],
    "faq": [
      {
        "question": "¿Puedo cargar el móvil en el avión?",
        "answer": "En el puerto USB del asiento sí. Con una batería externa, Iberia lo prohíbe desde 2026."
      }
    ]
  },
  "smartwatch": {
    "whatIsThis": "Los relojes inteligentes llevan una batería de litio muy pequeña y pueden ir en cabina y en la maleta facturada.",
    "carryOnReason": "Un smartwatch puede ir en el equipaje de mano. Los aparatos con batería de litio deben viajar en cabina, donde la tripulación puede actuar si se calientan.",
    "checkedReason": "Un smartwatch puede ir en la maleta facturada si está totalmente apagado y bien protegido, aunque es mejor llevarlo en cabina por riesgo de golpes y robos. Las baterías sueltas y las baterías externas están prohibidas en bodega.",
    "carryOnConditions": [
      "Baterías de repuesto y baterías externas solo en cabina",
      "En el control pueden pedirte que lo saques y lo pongas en una bandeja aparte"
    ],
    "checkedConditions": [
      "Apágalo del todo, no lo dejes en reposo",
      "Nada de baterías sueltas en la maleta"
    ],
    "travelTips": [
      "Quítatelo en el control si te lo piden; el arco puede pitar.",
      "El cargador del reloj puede ir facturado; no tiene batería.",
      "Desde 2026 rigen normas más estrictas para las baterías externas: Iberia limita a 2 unidades por pasajero, de 100 Wh como máximo cada una, prohíbe usarlas a bordo y guardarlas en los compartimentos superiores. Las de 100 a 160 Wh necesitan aprobación de la aerolínea hasta el 31 de diciembre de 2026; desde el 1 de enero de 2027, la IATA ya no las admite. Ninguna puede ir en la maleta facturada."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar el Apple Watch puesto en el avión?",
        "answer": "Sí. Ponlo en modo avión si la tripulación lo indica."
      }
    ]
  },
  "airtag": {
    "whatIsThis": "Los AirTag y otros localizadores llevan una pila de botón (CR2032), no una batería de iones de litio.",
    "carryOnReason": "Un AirTag puede ir en el equipaje de mano. Los aparatos con batería de litio deben viajar en cabina, donde la tripulación puede actuar si se calientan.",
    "checkedReason": "Los AirTag están permitidos en la maleta facturada; para eso están pensados. La pila de botón no entra en las normas de las baterías de iones de litio.",
    "carryOnConditions": [
      "Baterías de repuesto y baterías externas solo en cabina",
      "En el control pueden pedirte que lo saques y lo pongas en una bandeja aparte"
    ],
    "checkedConditions": [
      "Apágalo del todo, no lo dejes en reposo",
      "Nada de baterías sueltas en la maleta"
    ],
    "travelTips": [
      "Pensados para ir dentro de la maleta facturada: así puedes ver dónde está si se pierde.",
      "Con «Compartir ubicación del objeto» puedes enviar a la aerolínea un enlace con la ubicación de la maleta perdida.",
      "Desde 2026 rigen normas más estrictas para las baterías externas: Iberia limita a 2 unidades por pasajero, de 100 Wh como máximo cada una, prohíbe usarlas a bordo y guardarlas en los compartimentos superiores. Las de 100 a 160 Wh necesitan aprobación de la aerolínea hasta el 31 de diciembre de 2026; desde el 1 de enero de 2027, la IATA ya no las admite. Ninguna puede ir en la maleta facturada."
    ],
    "faq": [
      {
        "question": "¿Se puede poner un AirTag en la maleta facturada?",
        "answer": "Sí. La pila de botón está permitida en bodega."
      }
    ]
  },
  "phone-charger": {
    "whatIsThis": "Los cargadores de pared y los cables no tienen batería y no plantean problemas en el control.",
    "carryOnReason": "Cargadores y cables pueden ir en el equipaje de mano.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Un cargador con batería integrada cuenta como batería externa: solo cabina y, con Iberia, máximo 2 unidades.",
      "En EE. UU. y México el enchufe es de tipo A/B; la mayoría de cargadores funcionan de 100 a 240 V.",
      "Desde 2026 rigen normas más estrictas para las baterías externas: Iberia limita a 2 unidades por pasajero, de 100 Wh como máximo cada una, prohíbe usarlas a bordo y guardarlas en los compartimentos superiores. Las de 100 a 160 Wh necesitan aprobación de la aerolínea hasta el 31 de diciembre de 2026; desde el 1 de enero de 2027, la IATA ya no las admite. Ninguna puede ir en la maleta facturada."
    ],
    "faq": [
      {
        "question": "¿Puedo facturar el cargador del móvil?",
        "answer": "Sí, si no lleva batería. Las baterías externas, nunca en bodega."
      }
    ]
  },
  "coin-cell-batteries": {
    "travelTips": [
      "Deja las pilas de repuesto en su envase o tapa los polos con cinta.",
      "Guárdalas lejos de los niños."
    ]
  },
  "heating-pad": {
    "whatIsThis": "Las almohadillas térmicas eléctricas sin batería son aparatos eléctricos normales.",
    "carryOnReason": "Pueden ir en el equipaje de mano.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Si tiene batería integrada, mejor en cabina y no la cargues con una batería externa.",
      "Una almohadilla española funciona a 230 V; en EE. UU. y México (120 V) puede no funcionar bien."
    ],
    "faq": [
      {
        "question": "¿Puedo usar la almohadilla térmica a bordo?",
        "answer": "Normalmente no: los enchufes del asiento son para aparatos pequeños. Pregunta a la tripulación."
      }
    ]
  },
  "thermometer": {
    "whatIsThis": "Los termómetros digitales no tienen ninguna restricción. Los de mercurio son la excepción.",
    "carryOnReason": "Los termómetros digitales pueden ir en cabina. Un termómetro médico de mercurio solo en cabina, uno por persona y en su funda protectora.",
    "checkedReason": "Los digitales sí; los de mercurio están prohibidos en la maleta facturada.",
    "travelTips": [
      "Si viajas con niños, un termómetro digital es la opción más cómoda.",
      "Los termómetros de infrarrojos también son digitales y no plantean problemas."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar un termómetro de mercurio en el avión?",
        "answer": "Solo uno, en cabina y en su funda. Nunca en la maleta facturada."
      }
    ]
  },
  "ice-pack": {
    "whatIsThis": "Las bolsas de hielo y de gel son sólidas cuando están congeladas, pero se convierten en líquido al descongelarse.",
    "carryOnReason": "En cabina, si pasan el control totalmente congeladas o si son para medicamentos o comida de bebé. Si están blandas, cuentan como líquido.",
    "checkedReason": "En la maleta facturada están permitidas, congeladas o no.",
    "travelTips": [
      "Para insulina u otros medicamentos, las bolsas de frío están permitidas; lleva el informe o la receta.",
      "Hielo seco: hasta 2,5 kg por persona y solo con autorización de la aerolínea."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar una bolsa de hielo en el equipaje de mano?",
        "answer": "Si está totalmente congelada o sirve para medicamentos, sí. Medio derretida cuenta como líquido."
      }
    ]
  },
  "cookies": {
    "whatIsThis": "Galletas, pastas y bizcochos son alimentos sólidos y pasan el control sin problema.",
    "carryOnReason": "Las galletas pueden ir en el equipaje de mano sin límite.",
    "checkedReason": "También en la maleta, mejor en una caja rígida.",
    "travelTips": [
      "Las cremas para untar que acompañan algunas galletas cuentan como líquido.",
      "Para entrar a México, los productos caseros o artesanales están prohibidos; las galletas envasadas de fábrica dan menos problemas.",
      "Al volver a España desde fuera de la UE, en avión puedes traer mercancías por valor de 430 euros sin pagar impuestos (150 euros los menores de 15 años), además de 200 cigarrillos y 1 litro de bebidas de más de 22 % o 2 litros de menos de 22 %, 4 litros de vino y 16 litros de cerveza (a partir de 17 años, Agencia Tributaria)."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar galletas en el avión?",
        "answer": "Sí, en cabina y en la maleta."
      },
      {
        "question": "¿Puedo llevar galletas a Estados Unidos?",
        "answer": "Sí, normalmente, pero tienes que declarar los alimentos al entrar."
      }
    ]
  },
  "chocolate-bar": {
    "whatIsThis": "Las tabletas y barritas de chocolate son alimentos sólidos.",
    "carryOnReason": "Puedes llevarlas en el equipaje de mano sin límite. Solo los rellenos líquidos y las cremas de chocolate cuentan como líquido.",
    "checkedReason": "En la maleta también, en el centro y entre ropa para que no se derrita.",
    "travelTips": [
      "Las cremas de cacao (tipo Nocilla o Nutella) solo hasta 100 ml en cabina.",
      "El chocolate comprado en el duty-free puede subir a bordo sin problema."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar chocolate en el equipaje de mano?",
        "answer": "Sí, el chocolate sólido no tiene límite."
      }
    ]
  },
  "chocolate": {
    "whatIsThis": "El chocolate sólido, los bombones y las chocolatinas pasan el control sin problema. Las cremas son otra cosa.",
    "carryOnReason": "El chocolate puede ir en cabina sin límite. Las cremas de cacao y los bombones con relleno líquido cuentan como líquido.",
    "checkedReason": "En la maleta también; en verano, mejor en el centro de la maleta.",
    "travelTips": [
      "Chocolate de Bélgica o Suiza como regalo: desde la UE no hay límite para uso personal; desde Suiza cuenta en la franquicia de 430 euros.",
      "Al volver a España desde fuera de la UE, en avión puedes traer mercancías por valor de 430 euros sin pagar impuestos (150 euros los menores de 15 años), además de 200 cigarrillos y 1 litro de bebidas de más de 22 % o 2 litros de menos de 22 %, 4 litros de vino y 16 litros de cerveza (a partir de 17 años, Agencia Tributaria)."
    ],
    "faq": [
      {
        "question": "¿Se derrite el chocolate en la bodega?",
        "answer": "La bodega está climatizada, pero en pista con calor puede ablandarse. Envuélvelo entre ropa."
      }
    ]
  },
  "candy": {
    "whatIsThis": "Caramelos, gominolas y regaliz son alimentos sólidos.",
    "carryOnReason": "Puedes llevarlos sin límite en el equipaje de mano. Siropes y cremas cuentan como líquido.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Un caramelo durante el despegue y el aterrizaje ayuda a los niños con el dolor de oídos.",
      "Para viajar a Australia o Nueva Zelanda, declara los alimentos al llegar."
    ],
    "faq": [
      {
        "question": "¿Se pueden llevar chuches en el avión?",
        "answer": "Sí, en cabina y en la maleta, sin límite."
      }
    ]
  },
  "coffee-beans": {
    "whatIsThis": "El café en grano o molido es un producto seco y pasa el control.",
    "carryOnReason": "Puedes llevarlo en el equipaje de mano. El café ya preparado cuenta como líquido.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Café de Colombia o México para traer a España: cuenta dentro de la franquicia de 430 euros.",
      "Para entrar a México desde EE. UU. o Canadá, el café para uso personal está permitido."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar café en grano en el equipaje de mano?",
        "answer": "Sí. Solo el café ya hecho está sujeto a los 100 ml."
      }
    ]
  },
  "tea-bags": {
    "whatIsThis": "Las bolsitas de té y las hojas secas son plantas desecadas y pasan el control.",
    "carryOnReason": "El té puede ir en cabina.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "El té seco no necesita certificado fitosanitario; las plantas o hierbas frescas sí.",
      "Para vuelos a EE. UU., la TSA puede revisar aparte los polvos de más de 350 ml, como el matcha."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar té en el avión?",
        "answer": "Sí, en bolsitas o a granel, en cabina y en la maleta."
      }
    ]
  },
  "spices": {
    "whatIsThis": "Las especias secas son alimentos sólidos. El problema no es el control de seguridad sino la aduana con plantas frescas y semillas.",
    "carryOnReason": "Las especias secas pueden ir en cabina. Pastas, salsas y aceites cuentan como líquido.",
    "checkedReason": "También en la maleta, bien cerradas por el olor.",
    "travelTips": [
      "Para entrar a la UE con fruta, verdura, plantas o semillas de fuera de la UE hace falta un certificado fitosanitario, algo que casi ningún viajero tiene. Solo quedan exentos los plátanos, las piñas, los cocos, los dátiles y el durián.",
      "En vuelos a EE. UU., los polvos de más de 350 ml pueden revisarse aparte."
    ],
    "faq": [
      {
        "question": "¿Puedo traer especias de mi viaje?",
        "answer": "Secas y envasadas, sí. Chiles frescos o semillas de fuera de la UE necesitan certificado fitosanitario."
      }
    ]
  },
  "honey": {
    "whatIsThis": "La miel es espesa y cuenta como líquido en el control, sea líquida o cremosa.",
    "carryOnReason": "En cabina solo frascos de hasta 100 ml. En los aeropuertos españoles sigue vigente la norma de la UE: envases de 100 ml como máximo dentro de una bolsa transparente y resellable de 1 litro. En los filtros con escáneres 3D (por ejemplo el control central de la T4 de Madrid-Barajas) puedes dejar los líquidos y el portátil en la maleta, pero el límite de 100 ml se mantiene. Otros aeropuertos europeos, como Colonia, Núremberg, Viena, Roma o Dublín, ya permiten envases de hasta 2 litros en sus filtros con escáner.",
    "checkedReason": "En la maleta facturada sí, bien envuelta en una bolsa por si se rompe.",
    "carryOnConditions": [
      "Envases de 100 ml como máximo, en una bolsa transparente de 1 litro, una por pasajero",
      "Cuenta la capacidad impresa en el envase, no lo que queda dentro",
      "Medicamentos, comida de bebé y productos dietéticos especiales pueden superar los 100 ml (AESA)"
    ],
    "travelTips": [
      "Los frascos pequeños de hasta 100 ml son el regalo perfecto para el equipaje de mano.",
      "España prohíbe introducir carne, productos cárnicos, leche y productos lácteos procedentes de fuera de la UE, salvo las excepciones para consumo personal que recoge la Agencia Tributaria."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar miel en el equipaje de mano?",
        "answer": "Solo hasta 100 ml por frasco, dentro de la bolsa de líquidos. Los frascos grandes, en la maleta."
      }
    ]
  },
  "olive-oil": {
    "whatIsThis": "El aceite de oliva es un líquido y en cabina sigue la norma de los 100 ml.",
    "carryOnReason": "En cabina solo botellas de hasta 100 ml. En los aeropuertos españoles sigue vigente la norma de la UE: envases de 100 ml como máximo dentro de una bolsa transparente y resellable de 1 litro. En los filtros con escáneres 3D (por ejemplo el control central de la T4 de Madrid-Barajas) puedes dejar los líquidos y el portátil en la maleta, pero el límite de 100 ml se mantiene. Otros aeropuertos europeos, como Colonia, Núremberg, Viena, Roma o Dublín, ya permiten envases de hasta 2 litros en sus filtros con escáner.",
    "checkedReason": "En la maleta facturada sí: botella cerrada, dentro de una bolsa de congelación y envuelta en ropa.",
    "carryOnConditions": [
      "Envases de 100 ml como máximo, en una bolsa transparente de 1 litro, una por pasajero",
      "Cuenta la capacidad impresa en el envase, no lo que queda dentro",
      "Medicamentos, comida de bebé y productos dietéticos especiales pueden superar los 100 ml (AESA)"
    ],
    "travelTips": [
      "Llevar aceite de España a otro país de la UE no tiene límite para uso personal.",
      "Para llevarlo a EE. UU. o México, mejor en lata, que no se rompe.",
      "Lo comprado en el duty-free, en su bolsa precintada, puede ir a bordo."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar aceite de oliva en el avión?",
        "answer": "En cabina hasta 100 ml; en la maleta facturada, botellas grandes bien protegidas."
      }
    ]
  },
  "apples": {
    "whatIsThis": "Las manzanas son fruta fresca: pasan el control de seguridad, pero no siempre la aduana.",
    "carryOnReason": "Pueden ir en el equipaje de mano como tentempié.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Para entrar a la UE con fruta, verdura, plantas o semillas de fuera de la UE hace falta un certificado fitosanitario, algo que casi ningún viajero tiene. Solo quedan exentos los plátanos, las piñas, los cocos, los dátiles y el durián.",
      "México prohíbe ingresar fruta y verdura frescas, quesos frescos, plantas, flores, tierra y productos caseros o artesanales; la app «Que T traes» de SENASICA indica qué alimentos puedes traer.",
      "En EE. UU., Australia o Nueva Zelanda hay que declarar la fruta; lo normal es que la retiren."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar manzanas en el avión?",
        "answer": "Sí, para comer en el vuelo. Para entrar a la UE desde fuera, o a México, la fruta fresca no está permitida sin certificado."
      }
    ]
  },
  "bananas": {
    "whatIsThis": "Los plátanos pasan el control como cualquier tentempié y son de las pocas frutas que pueden entrar a la UE desde cualquier país.",
    "carryOnReason": "Pueden ir en cabina.",
    "checkedReason": "También en la maleta, aunque se ponen negros rápido.",
    "travelTips": [
      "Para entrar a la UE con fruta, verdura, plantas o semillas de fuera de la UE hace falta un certificado fitosanitario, algo que casi ningún viajero tiene. Solo quedan exentos los plátanos, las piñas, los cocos, los dátiles y el durián.",
      "México prohíbe ingresar fruta y verdura frescas, quesos frescos, plantas, flores, tierra y productos caseros o artesanales; la app «Que T traes» de SENASICA indica qué alimentos puedes traer."
    ],
    "faq": [
      {
        "question": "¿Puedo traer plátanos de fuera de la UE?",
        "answer": "Sí. Los plátanos están exentos del certificado fitosanitario de la UE."
      }
    ]
  },
  "canned-food": {
    "whatIsThis": "Las latas de conserva suelen llevar líquido o salsa, así que en el control cuentan como líquido.",
    "carryOnReason": "En cabina, solo latas de hasta 100 ml si llevan líquido o salsa.",
    "checkedReason": "En la maleta facturada, sí.",
    "travelTips": [
      "España prohíbe introducir carne, productos cárnicos, leche y productos lácteos procedentes de fuera de la UE, salvo las excepciones para consumo personal que recoge la Agencia Tributaria.",
      "Las conservas de pescado (atún, mejillones) son un regalo típico desde España; van mejor facturadas."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar latas de conserva en el equipaje de mano?",
        "answer": "Solo hasta 100 ml si llevan líquido o salsa. Las demás, a la maleta."
      }
    ],
    "carryOnConditions": [
      "Envases de 100 ml como máximo, en una bolsa transparente de 1 litro, una por pasajero",
      "Cuenta la capacidad impresa en el envase, no lo que queda dentro"
    ]
  },
  "protein-powder": {
    "whatIsThis": "La proteína en polvo es sólida. En España no hay límite para polvos; en vuelos a EE. UU. la TSA revisa aparte envases de más de 350 ml.",
    "carryOnReason": "Puedes llevarla en el equipaje de mano.",
    "checkedReason": "En la maleta facturada, en cualquier cantidad.",
    "travelTips": [
      "Lleva dosis individuales y un shaker vacío; mezcla con agua después del control.",
      "El batido ya preparado cuenta como líquido.",
      "En Japón o Singapur, algunos suplementos pueden considerarse medicamento."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar proteína en polvo en el avión?",
        "answer": "Sí. En vuelos a EE. UU., los botes grandes pueden revisarse aparte."
      }
    ]
  },
  "melatonin": {
    "whatIsThis": "En España, la melatonina en dosis de medicamento no puede venderse como complemento: la AEMPS retiró en 2021 un complemento de 3 mg porque esa dosis la convierte en medicamento (el medicamento autorizado tiene 2 mg).",
    "carryOnReason": "Las pastillas y gominolas de melatonina pueden ir en cabina. Las gotas y los sprays siguen la norma de los 100 ml, salvo como medicamento que necesitas en el viaje.",
    "checkedReason": "También en la maleta, aunque es mejor llevarla contigo.",
    "travelTips": [
      "En Japón la melatonina es un medicamento: solo una cantidad pequeña para uso propio (como referencia, un mes).",
      "En Corea del Sur requiere receta y desde julio de 2026 se bloquean productos del extranjero.",
      "En Singapur necesita receta; lleva una copia.",
      "Llévala en su envase original."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar melatonina en el avión?",
        "answer": "Sí. El problema puede estar en el país de destino, como Japón, Corea del Sur o Singapur."
      },
      {
        "question": "¿Ayuda la melatonina con el jet lag?",
        "answer": "Mucha gente la usa para ello. Consulta la dosis y el momento con tu médico o farmacéutico."
      }
    ]
  },
  "dry-shampoo": {
    "whatIsThis": "El champú en seco existe en spray (aerosol) y en polvo. El spray cuenta como líquido; el polvo, no.",
    "carryOnReason": "El spray, en cabina solo hasta 100 ml. En los aeropuertos españoles sigue vigente la norma de la UE: envases de 100 ml como máximo dentro de una bolsa transparente y resellable de 1 litro. En los filtros con escáneres 3D (por ejemplo el control central de la T4 de Madrid-Barajas) puedes dejar los líquidos y el portátil en la maleta, pero el límite de 100 ml se mantiene. Otros aeropuertos europeos, como Colonia, Núremberg, Viena, Roma o Dublín, ya permiten envases de hasta 2 litros en sus filtros con escáner.",
    "checkedReason": "En la maleta sí. Los aerosoles de cosmética admiten hasta 0,5 litros por envase y 2 litros en total por persona (IATA).",
    "carryOnConditions": [
      "Envases de 100 ml como máximo, en una bolsa transparente de 1 litro, una por pasajero",
      "Cuenta la capacidad impresa en el envase, no lo que queda dentro",
      "Medicamentos, comida de bebé y productos dietéticos especiales pueden superar los 100 ml (AESA)"
    ],
    "travelTips": [
      "El champú en seco en polvo es la opción más cómoda para el equipaje de mano.",
      "Pon el tapón al spray para que no se dispare en la maleta."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar champú en seco en el equipaje de mano?",
        "answer": "En spray, hasta 100 ml en la bolsa de líquidos. En polvo, sin límite."
      }
    ]
  },
  "shaving-cream": {
    "whatIsThis": "La espuma, el gel y la crema de afeitar cuentan como líquidos.",
    "carryOnReason": "En cabina solo envases de hasta 100 ml. En los aeropuertos españoles sigue vigente la norma de la UE: envases de 100 ml como máximo dentro de una bolsa transparente y resellable de 1 litro. En los filtros con escáneres 3D (por ejemplo el control central de la T4 de Madrid-Barajas) puedes dejar los líquidos y el portátil en la maleta, pero el límite de 100 ml se mantiene. Otros aeropuertos europeos, como Colonia, Núremberg, Viena, Roma o Dublín, ya permiten envases de hasta 2 litros en sus filtros con escáner.",
    "checkedReason": "En la maleta facturada, tamaño normal sin problema.",
    "carryOnConditions": [
      "Envases de 100 ml como máximo, en una bolsa transparente de 1 litro, una por pasajero",
      "Cuenta la capacidad impresa en el envase, no lo que queda dentro",
      "Medicamentos, comida de bebé y productos dietéticos especiales pueden superar los 100 ml (AESA)"
    ],
    "travelTips": [
      "Las cuchillas de afeitar sueltas están prohibidas en cabina; las maquinillas de cartucho, no.",
      "Un aceite de afeitar ocupa menos en la bolsa."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar espuma de afeitar en el avión?",
        "answer": "En cabina, hasta 100 ml. El bote grande, en la maleta."
      }
    ]
  },
  "aerosol-insect-repellent": {
    "whatIsThis": "Los repelentes en aerosol son líquidos a presión.",
    "carryOnReason": "En cabina solo hasta 100 ml. En los aeropuertos españoles sigue vigente la norma de la UE: envases de 100 ml como máximo dentro de una bolsa transparente y resellable de 1 litro. En los filtros con escáneres 3D (por ejemplo el control central de la T4 de Madrid-Barajas) puedes dejar los líquidos y el portátil en la maleta, pero el límite de 100 ml se mantiene. Otros aeropuertos europeos, como Colonia, Núremberg, Viena, Roma o Dublín, ya permiten envases de hasta 2 litros en sus filtros con escáner.",
    "checkedReason": "En la maleta facturada, con el tapón puesto para evitar que se dispare. Los aerosoles de cosmética y aseo admiten hasta 0,5 litros por envase y 2 litros en total (IATA).",
    "carryOnConditions": [
      "Envases de 100 ml como máximo, en una bolsa transparente de 1 litro, una por pasajero",
      "Cuenta la capacidad impresa en el envase, no lo que queda dentro",
      "Medicamentos, comida de bebé y productos dietéticos especiales pueden superar los 100 ml (AESA)"
    ],
    "travelTips": [
      "Para viajes a zonas con mosquitos (Caribe, México, Sudeste Asiático), compra el repelente grande en destino.",
      "Las toallitas y las barras repelentes no cuentan como líquido."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar repelente de mosquitos en el equipaje de mano?",
        "answer": "Sí, hasta 100 ml en la bolsa de líquidos."
      }
    ]
  },
  "hair-clippers": {
    "whatIsThis": "Las cortapelos y recortadoras de barba tienen cabezales protegidos y no cuentan como objeto cortante.",
    "carryOnReason": "Pueden ir en el equipaje de mano. Según AESA, tijeras, cuchillos y objetos punzantes están prohibidos en el equipaje de mano y deben ir en bodega. La lista de la UE fija el límite en hojas de más de 6 cm, pero el personal de seguridad tiene la última palabra.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Activa el bloqueo de viaje para que no se encienda en la maleta.",
      "Las cuchillas sueltas, siempre en la maleta facturada."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar la maquinilla de cortar pelo en cabina?",
        "answer": "Sí, las eléctricas están permitidas."
      }
    ]
  },
  "mug": {
    "whatIsThis": "Las tazas de cerámica, los vasos de viaje y los termos vacíos son objetos normales.",
    "carryOnReason": "Pueden ir en el equipaje de mano. Vacíos: el café o el té dentro cuentan como líquido.",
    "checkedReason": "También en la maleta, bien envueltos.",
    "travelTips": [
      "Una taza de recuerdo frágil viaja más segura en cabina.",
      "Un termo vacío se puede llenar después del control."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar una taza en el equipaje de mano?",
        "answer": "Sí, vacía."
      }
    ]
  },
  "glass-bottle": {
    "whatIsThis": "Las botellas de cristal vacías no plantean problemas; llenas, cuentan como líquido.",
    "carryOnReason": "Vacías pueden ir en cabina. Llenas, solo hasta 100 ml.",
    "checkedReason": "En la maleta facturada, bien protegidas con ropa o fundas para botellas.",
    "travelTips": [
      "El vino o el licor comprado en el duty-free, en su bolsa precintada, puede ir a bordo.",
      "Al volver a España desde fuera de la UE, en avión puedes traer mercancías por valor de 430 euros sin pagar impuestos (150 euros los menores de 15 años), además de 200 cigarrillos y 1 litro de bebidas de más de 22 % o 2 litros de menos de 22 %, 4 litros de vino y 16 litros de cerveza (a partir de 17 años, Agencia Tributaria).",
      "Al llegar a México en avión, la franquicia es de 500 dólares por persona; el alcohol y el tabaco no cuentan dentro de ella. Los mayores de 18 años pueden traer hasta 3 litros de bebidas alcohólicas y hasta 20 cajetillas de cigarros, 25 puros o 200 g de tabaco (Expansión con datos de la ANAM, diciembre de 2026)."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar una botella de vino en el equipaje de mano?",
        "answer": "Solo si la compras después del control o en el duty-free. Si no, va en la maleta."
      }
    ]
  },
  "watch": {
    "whatIsThis": "Los relojes, sean analógicos, digitales o inteligentes, pueden ir en cabina.",
    "carryOnReason": "Pueden ir en el equipaje de mano y es lo recomendable.",
    "checkedReason": "También en la maleta, aunque no es buena idea por su valor.",
    "travelTips": [
      "Un reloj caro comprado fuera de la UE cuenta dentro de la franquicia de 430 euros.",
      "En el control puede que tengas que quitártelo."
    ],
    "faq": [
      {
        "question": "¿Hay que quitarse el reloj en el control?",
        "answer": "A veces. Ponlo en la bandeja para ir más rápido."
      }
    ]
  },
  "jewelry": {
    "whatIsThis": "Las joyas, los relojes y los metales preciosos pueden ir en cabina. Lo valioso, siempre contigo.",
    "carryOnReason": "Pueden ir en el equipaje de mano y es lo recomendable.",
    "checkedReason": "En la maleta facturada están permitidas, pero la responsabilidad de la aerolínea es limitada.",
    "travelTips": [
      "Al volver a España desde fuera de la UE, en avión puedes traer mercancías por valor de 430 euros sin pagar impuestos (150 euros los menores de 15 años), además de 200 cigarrillos y 1 litro de bebidas de más de 22 % o 2 litros de menos de 22 %, 4 litros de vino y 16 litros de cerveza (a partir de 17 años, Agencia Tributaria).",
      "Al llegar a México en avión, la franquicia es de 500 dólares por persona; el alcohol y el tabaco no cuentan dentro de ella. Los mayores de 18 años pueden traer hasta 3 litros de bebidas alcohólicas y hasta 20 cajetillas de cigarros, 25 puros o 200 g de tabaco (Expansión con datos de la ANAM, diciembre de 2026).",
      "Las joyas de oro compradas fuera, por ejemplo en Turquía o Dubái, cuentan dentro de la franquicia."
    ],
    "faq": [
      {
        "question": "¿Tengo que declarar joyas al volver a España?",
        "answer": "Si su valor, sumado a tus otras compras, supera los 430 euros, sí."
      }
    ]
  },
  "costume-jewelry": {
    "whatIsThis": "La bisutería es de poco valor y no tiene ninguna restricción.",
    "carryOnReason": "Puede ir en el equipaje de mano.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Las piezas metálicas grandes pueden hacer pitar el arco; quítatelas antes del control.",
      "Un organizador de bisutería evita que se enrede."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar bisutería en la maleta?",
        "answer": "Sí, sin restricciones."
      }
    ]
  },
  "shoes": {
    "whatIsThis": "Los zapatos no son objetos prohibidos.",
    "carryOnReason": "Pueden ir en el equipaje de mano.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Ponte los zapatos más pesados para volar.",
      "En EE. UU., la TSA eliminó en julio de 2025 la obligación general de quitarse los zapatos."
    ],
    "faq": [
      {
        "question": "¿Cuentan los zapatos en el peso del equipaje de mano?",
        "answer": "Sí. Con Iberia el límite es de 10 kg en turista."
      }
    ]
  },
  "high-heels": {
    "whatIsThis": "Los zapatos de tacón no son objetos prohibidos.",
    "carryOnReason": "Pueden ir en el equipaje de mano.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Los tacones metálicos pueden hacer pitar el arco.",
      "En una evacuación hay que quitárselos para no dañar el tobogán."
    ],
    "faq": [
      {
        "question": "¿Puedo volar con tacones?",
        "answer": "Sí, aunque con calzado cómodo el vuelo se hace más llevadero."
      }
    ]
  },
  "belt": {
    "whatIsThis": "Los cinturones no tienen ninguna restricción.",
    "carryOnReason": "Pueden ir en el equipaje de mano.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Las hebillas metálicas grandes hacen pitar el arco; quítatelo en el control para ir más rápido.",
      "Un cinturón con hebilla de plástico evita tener que quitártelo."
    ],
    "faq": [
      {
        "question": "¿Tengo que quitarme el cinturón en el control?",
        "answer": "Si tiene hebilla metálica, normalmente sí."
      }
    ]
  },
  "umbrella": {
    "whatIsThis": "Los paraguas son objetos de uso diario.",
    "carryOnReason": "El paraguas plegable puede ir en el equipaje de mano.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Un paraguas largo con punta metálica puede ser revisado; el plegable da menos problemas.",
      "Muchas aerolíneas no lo cuentan como pieza aparte si va dentro del bolso."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar un paraguas en el avión?",
        "answer": "Sí, sobre todo uno plegable."
      }
    ]
  },
  "lock": {
    "whatIsThis": "Los candados de combinación y de llave pueden ir en cualquier equipaje.",
    "carryOnReason": "Pueden ir en el equipaje de mano.",
    "checkedReason": "En la maleta facturada sí; para vuelos a EE. UU., mejor un candado TSA.",
    "travelTips": [
      "La TSA puede abrir maletas en vuelos a EE. UU. y rompe los candados que no son TSA.",
      "Un AirTag en la maleta ayuda más contra la pérdida que un candado."
    ],
    "faq": [
      {
        "question": "¿Necesito candado TSA para volar a Estados Unidos?",
        "answer": "Es recomendable; si no, pueden romperte el candado para revisar la maleta."
      }
    ]
  },
  "picture-frame": {
    "whatIsThis": "Los marcos de fotos pueden ir en cualquier equipaje; solo el cristal puede romperse.",
    "carryOnReason": "Pueden ir en el equipaje de mano.",
    "checkedReason": "También en la maleta, con un cartón delante del cristal.",
    "travelTips": [
      "Pega cinta en cruz sobre el cristal para que no se astille si se rompe.",
      "Los marcos grandes pueden superar las medidas del equipaje de mano."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar un marco con cristal en cabina?",
        "answer": "Sí, bien envuelto es más seguro que en la maleta."
      }
    ]
  },
  "snow-globe": {
    "whatIsThis": "Las bolas de nieve llevan líquido y en el control cuentan como líquido.",
    "carryOnReason": "En cabina solo si contienen 100 ml o menos y caben en la bolsa de líquidos. En los aeropuertos españoles sigue vigente la norma de la UE: envases de 100 ml como máximo dentro de una bolsa transparente y resellable de 1 litro. En los filtros con escáneres 3D (por ejemplo el control central de la T4 de Madrid-Barajas) puedes dejar los líquidos y el portátil en la maleta, pero el límite de 100 ml se mantiene. Otros aeropuertos europeos, como Colonia, Núremberg, Viena, Roma o Dublín, ya permiten envases de hasta 2 litros en sus filtros con escáner.",
    "checkedReason": "En la maleta facturada sí, bien protegida.",
    "carryOnConditions": [
      "Envases de 100 ml como máximo, en una bolsa transparente de 1 litro, una por pasajero",
      "Cuenta la capacidad impresa en el envase, no lo que queda dentro",
      "Medicamentos, comida de bebé y productos dietéticos especiales pueden superar los 100 ml (AESA)"
    ],
    "travelTips": [
      "Las bolas grandes de recuerdo, a la maleta.",
      "Casi nunca indican la capacidad: si es dudosa, el control puede considerarla demasiado grande."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar una bola de nieve en el equipaje de mano?",
        "answer": "Solo las pequeñas, de hasta 100 ml, dentro de la bolsa de 1 litro."
      }
    ]
  },
  "pocket-knife": {
    "whatIsThis": "Las navajas, las multiherramientas con hoja y los cuchillos plegables son objetos cortantes.",
    "carryOnReason": "Las navajas están prohibidas en el equipaje de mano. Según AESA, tijeras, cuchillos y objetos punzantes están prohibidos en el equipaje de mano y deben ir en bodega. La lista de la UE fija el límite en hojas de más de 6 cm, pero el personal de seguridad tiene la última palabra. En vuelos a EE. UU. la TSA prohíbe cualquier hoja salvo cuchillos de mantequilla de punta redonda.",
    "checkedReason": "En la maleta facturada sí, con la hoja protegida.",
    "travelTips": [
      "Si llevas la navaja en el bolso por costumbre, revísalo antes de ir al aeropuerto.",
      "Pregunta en el control si puedes dejarla en el coche o a un acompañante; si no, te la retiran."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar una navaja pequeña en el avión?",
        "answer": "En cabina, no lo recomendamos: AESA prohíbe cuchillos y objetos punzantes. Facturada, sí."
      }
    ]
  },
  "corkscrew": {
    "whatIsThis": "Los sacacorchos de camarero suelen llevar una pequeña cuchilla para cortar la cápsula.",
    "carryOnReason": "Con cuchilla, no deberías llevarlo en cabina: Según AESA, tijeras, cuchillos y objetos punzantes están prohibidos en el equipaje de mano y deben ir en bodega. La lista de la UE fija el límite en hojas de más de 6 cm, pero el personal de seguridad tiene la última palabra. Los sacacorchos sin hoja suelen aceptarse.",
    "checkedReason": "En la maleta facturada, cualquier sacacorchos.",
    "travelTips": [
      "Si traes vino de viaje, factura la botella y el sacacorchos juntos.",
      "La TSA prohíbe en EE. UU. los sacacorchos con hoja."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar un sacacorchos en el equipaje de mano?",
        "answer": "Sin hoja, normalmente sí. Con hoja, a la maleta."
      }
    ]
  },
  "trekking-poles": {
    "whatIsThis": "Los bastones de trekking tienen puntas metálicas y suelen considerarse objetos punzantes.",
    "carryOnReason": "En cabina, en general no: el aeropuerto BER de Berlín, por ejemplo, prohíbe bastones de esquí, de marcha y de senderismo en el equipaje de mano. En EE. UU. la TSA solo admite los de punta roma.",
    "checkedReason": "En la maleta facturada sí, plegados y con protectores en las puntas.",
    "travelTips": [
      "En Japón, los bastones de montaña tampoco pueden ir en cabina.",
      "Las maletas de trekking largas pueden facturarse como equipaje especial."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar bastones de trekking en el avión?",
        "answer": "Lo más seguro es facturarlos. En cabina suelen rechazarse."
      }
    ]
  },
  "dumbbells": {
    "whatIsThis": "Las mancuernas son objetos contundentes y pesados.",
    "carryOnReason": "En cabina no: pueden usarse como objeto contundente y superan rápido el límite de peso (Iberia 10 kg).",
    "checkedReason": "En la maleta facturada sí, aunque puede haber cargo por sobrepeso.",
    "travelTips": [
      "Las bandas elásticas, una comba o pesas de agua rellenables pesan casi nada y no dan problemas.",
      "Dos mancuernas de 5 kg ya ocupan todo el peso del equipaje de mano."
    ],
    "faq": [
      {
        "question": "¿Puedo llevar mancuernas en el equipaje de mano?",
        "answer": "No. Factúralas o usa bandas elásticas."
      }
    ]
  },
  "sleeping-bag": {
    "whatIsThis": "Los sacos de dormir son ropa de cama y no tienen restricciones.",
    "carryOnReason": "Pueden ir en el equipaje de mano si caben en las medidas de la aerolínea.",
    "checkedReason": "También en la maleta facturada.",
    "travelTips": [
      "Comprímelo en una bolsa de compresión para que quepa en la maleta de cabina.",
      "Las piquetas de la tienda van mejor facturadas; los cartuchos de gas no pueden viajar."
    ],
    "faq": [
      {
        "question": "¿Cuenta el saco de dormir como equipaje de mano?",
        "answer": "Si va aparte, sí. Mejor dentro de la mochila o la maleta."
      }
    ]
  },
  "cough-syrup": {
    "carryOnReason": "Los frascos de hasta 100 ml van en la bolsa de líquidos de 1 litro. Un frasco más grande también puede ir en el equipaje de mano si lo necesitas durante el viaje: en la Unión Europea los medicamentos quedan fuera del límite de 100 ml, aunque sean sin receta. En Estados Unidos y Canadá también se admite si lo declaras en el control. La última palabra la tiene siempre el personal de seguridad.",
    "carryOnConditions": [
      "Si el frasco pasa de 100 ml, avisa en el control y sácalo para que lo revisen aparte",
      "El Reino Unido pide un justificante de que te lo han recetado cuando supera los 100 ml, y Singapur, una carta del médico"
    ],
    "checkedReason": "En la maleta facturada puedes llevar jarabe para la tos, también en frasco grande. Es lo más cómodo si no lo vas a necesitar durante el vuelo.",
    "checkedConditions": [
      "Cierra bien el tapón y mete el frasco en una bolsa hermética por si gotea"
    ],
    "travelTips": [
      "Lleva el jarabe en su frasco original, con la etiqueta a la vista: en el control se entiende al momento qué es."
    ]
  }
};
