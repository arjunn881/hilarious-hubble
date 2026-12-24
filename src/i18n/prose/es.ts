/**
 * Spanish (es) item prose — slug → translated regulatory copy.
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

export const es: ProseOverlay = {
  'power-bank': {
    seoTitle: 'Batería externa (Power Bank) en el avión: Reglas (2026)',
    seoDescription: 'PROHIBIDA en equipaje facturado. Se permite en equipaje de mano hasta 100 Wh (hasta 160 Wh con permiso de aerolínea, solo en 2026). Consulta las reglas TSA y IATA 2026.',
    description: 'Normativa TSA, FAA e IATA 2026 para llevar baterías externas (power banks) de litio en equipaje de mano, capacidad en Wh y prohibición en bodega.',
    carryOnReason: 'Permitida exclusivamente en el equipaje de mano o junto al asiento hasta 100 Wh por unidad (entre 101 y 160 Wh requiere aprobación de la aerolínea, y desde el 1 de enero de 2027 la IATA ya no lo admite).',
    checkedReason: 'Estrictamente PROHIBIDA en el equipaje facturado (bodega) por riesgo de incendio térmico de las baterías de ion-litio.',
    faq: [
      {
        question: '¿Puedo llevar una batería externa (power bank) en el equipaje facturado?',
        answer: 'No. Las baterías externas y cargadores portátiles de ion-litio están terminantemente prohibidos en el equipaje facturado por seguridad aérea (FAA, TSA e IATA). Deben viajar siempre en tu equipaje de mano o mochila personal.',
      },
      {
        question: '¿Cuántos mAh o Wh de power bank se permiten en el avión en 2026?',
        answer: 'Sin permiso especial se permiten baterías externas de hasta 100 Wh (aproximadamente 27.000 mAh a 3,7 V). Unidades entre 101 Wh y 160 Wh exigen autorización previa de la aerolínea (máximo 2 unidades), y más de 160 Wh están prohibidas. Desde el 1 de enero de 2027, las normas de la IATA ya no admiten baterías externas de más de 100 Wh.',
      },
      {
        question: '¿Cuántos power banks se pueden subir al avión por persona?',
        answer: 'La mayoría de aerolíneas permiten hasta 2 baterías portátiles de reserva para uso personal, siempre con la capacidad en Wh impresa de forma legible y con sus terminales protegidos frente a cortocircuitos.',
      },
      {
        question: '¿Se puede usar la batería externa durante el vuelo?',
        answer: 'Varias aerolíneas internacionales prohíben ahora cargar el móvil o recargar el power bank dentro de los compartimentos superiores durante el vuelo. Mantenlo bajo el asiento o en el bolsillo delantero del asiento.',
      },
    ],
  },
  cigarettes: {
    seoTitle: 'Cigarrillos y vaper en el avión: Cabina y bodega (2026)',
    seoDescription: 'Cigarrillos permitidos en equipaje de mano y facturado. Los vapers y cigarrillos electrónicos van SOLO en cabina (nunca en bodega) según normas 2026.',
    description: 'Reglas aeroportuarias para viajar con cajetillas de cigarrillos, tabaco de liar, vapers y encendedores en vuelos nacionales e internacionales.',
    carryOnReason: 'Los cigarrillos tradicionales pueden ir en cabina sin límite doméstico TSA. Los vapers y e-cigarrillos con batería de litio van SOLO en equipaje de mano.',
    checkedReason: 'Las cajetillas y cartones de cigarrillos de tabaco pueden facturarse en bodega. Los vapers y mecheros de soplete están prohibidos en equipaje facturado.',
    faq: [
      {
        question: '¿Se pueden llevar cigarrillos en el equipaje de mano y en la maleta facturada?',
        answer: 'Sí, los cigarrillos convencionales de tabaco están permitidos tanto en el equipaje de mano como en la maleta facturada. En cambio, los cigarrillos electrónicos y vapers solo pueden viajar en cabina por llevar batería de litio.',
      },
      {
        question: '¿Cuántos cartones de cigarrillos se pueden pasar por aduana internacional?',
        answer: 'Aunque la TSA no limita cajetillas en vuelos internos de EE. UU., la mayoría de países fijan una franquicia aduanera de 200 cigarrillos (1 cartón) por viajero adulto sin pagar aranceles; Singapur exige declarar desde la primera cajetilla.',
      },
      {
        question: '¿Puedo llevar un mechero junto con los cigarrillos en el avión?',
        answer: 'Sí, normalmente se permite un encendedor desechable o tipo Zippo estándar en cabina o bolsillo. Los mecheros de llama soplete (llama azul) están prohibidos tanto en cabina como en bodega.',
      },
      {
        question: '¿Está permitido fumar o vapear en el baño del avión?',
        answer: 'No. Fumar o usar vapers en cualquier zona de la cabina o los baños está estrictamente prohibido por ley federal e internacional y conlleva multas severas.',
      },
    ],
  },
  vape: {
    seoTitle: 'Vaper y cigarrillo electrónico: SOLO en cabina (2026)',
    seoDescription: 'PROHIBIDO en equipaje facturado. Lleva tu vaper o e-cigarrillo SOLO en el equipaje de mano (líquidos ≤100 ml y batería ≤100 Wh) según normas IATA 2026.',
    description: 'Normas 2026 para llevar vapers desechables, pods, cigarrillos electrónicos y e-líquidos en cabina y advertencias aduaneras por país.',
    carryOnReason: 'Debes llevar el vaper o pod exclusivamente en tu equipaje de mano o bolsillo con el botón bloqueado para evitar activación accidental.',
    checkedReason: 'Terminantemente PROHIBIDO en equipaje facturado debido al riesgo de incendio de las baterías de litio en la bodega de carga.',
    faq: [
      {
        question: '¿Dónde debo guardar el vaper en el avión: en cabina o en la maleta facturada?',
        answer: 'Obligatoriamente en el equipaje de mano o encima (en el bolsillo). La normativa FAA e IATA prohíbe facturar cualquier vaper o cigarrillo electrónico en bodega para evitar incendios por baterías de litio.',
      },
      {
        question: '¿Cuántos ml de e-líquido para vaper se permiten en el equipaje de mano?',
        answer: 'Los botes de e-líquido y recargas líquidas siguen la regla TSA/UE de 100 ml (3.4 oz) máximo por envase dentro de una única bolsa transparente con cierre de 1 litro.',
      },
      {
        question: '¿Se puede llevar el vaper cargado con batería recargable en la mochila?',
        answer: 'Sí, pero debes proteger los contactos frente a encendido accidental, no cargarlo en los enchufes del avión y mantener las baterías de repuesto dentro de estuches plásticos aislantes.',
      },
      {
        question: '¿En qué países está prohibido entrar con vapers en el aeropuerto?',
        answer: 'Países como Singapur, Tailandia, India y varios destinos de Oriente Medio prohíben estrictamente la entrada y posesión de vapers incluso en tránsito, con multas elevadas y confiscación inmediata.',
      },
    ],
  },
  perfume: {
    seoTitle: 'Perfume en el avión: Límites de 100 ml en cabina (2026)',
    seoDescription: 'Sí, puedes llevar perfume en equipaje de mano en envases de hasta 100 ml (3.4 oz) dentro de una bolsa transparente. Frascos mayores van en bodega (2026).',
    description: 'Límites de volumen (100 ml / 3,4 oz) para perfumes, colonias y aguas de tocador en equipaje de mano, maleta facturada y compras duty-free.',
    carryOnReason: 'Se permiten frascos de perfume y colonia de 100 ml (3,4 oz) o menos por envase dentro de una bolsa transparente con cierre de 1 litro (regla 3-1-1).',
    checkedReason: 'Puedes transportar frascos grandes (>100 ml) en equipaje facturado bien protegidos; el máximo por frasco de aseo suele ser 500 ml (y 2 litros en total).',
    faq: [
      {
        question: '¿Puedo llevar un perfume de 100 ml en el equipaje de mano?',
        answer: 'Sí. El límite máximo permitido en cabina es de 100 ml (3,4 oz) según la capacidad impresa en el frasco, y debe caber junto al resto de líquidos en una única bolsa transparente de 1 litro.',
      },
      {
        question: '¿Qué pasa si llevo un frasco grande casi vacío en cabina?',
        answer: 'En la seguridad del aeropuerto cuenta el tamaño impreso del envase y no la cantidad restante de perfume dentro. Un frasco de 150 ml medio vacío será retenido en el control.',
      },
      {
        question: '¿Cuántos perfumes grandes puedo llevar en la maleta facturada?',
        answer: 'En equipaje facturado no aplica el límite de 100 ml, aunque las normas de aseo IATA limitan envases individuales de perfumería y aerosoles a 500 ml cada uno (máximo 2 litros totales por pasajero).',
      },
      {
        question: '¿Puedo llevar en cabina perfumes comprados en el Duty-Free del aeropuerto?',
        answer: 'Sí, incluso si superan los 100 ml, siempre que permanezcan sellados en la bolsa de seguridad transparente (STEB) con el recibo de compra visible si tienes vuelos de conexión.',
      },
    ],
  },
  razor: {
    seoTitle: 'Cuchillas de afeitar y tijeras en el avión: Reglas (2026)',
    seoDescription: 'Maquinillas desechables y tijeras de menos de 6 cm (4 in TSA) pasan en cabina. Hojas sueltas deben ir en equipaje facturado según normativa aérea 2026.',
    description: 'Normas TSA y europeas para viajar con maquinillas desechables, cartuchos intercambiables, cuchillas clásicas sueltas y tijeras pequeñas.',
    carryOnReason: 'Las maquinillas desechables de plástico, cabezales de cartucho sellado y afeitadoras eléctricas pasan en cabina; hojas sueltas y navajas van prohibidas.',
    checkedReason: 'Hojas metálicas de repuesto de doble filo, navajas clásicas de barbero y tijeras con hoja larga están permitidas bien envueltas en bodega.',
    faq: [
      {
        question: '¿Se pueden llevar maquinillas de afeitar desechables en el equipaje de mano?',
        answer: 'Sí. Tanto en vuelos EE. UU. (TSA) como en aeropuertos europeos (UE/AENA), las maquinillas desechables y de cartucho multilama con la hoja fijada en plástico pueden viajar en el equipaje de mano sin restricciones.',
      },
      {
        question: '¿Puedo pasar por seguridad cuchillas metálicas sueltas de maquinilla clásica?',
        answer: 'No. Las hojas de doble filo extraíbles y las navajas de hoja abierta están prohibidas en cabina y deben empacarse dentro de tu maleta facturada en bodega (sí puede subir el mango vacío en cabina).',
      },
      {
        question: '¿Qué tamaño de tijeras está permitido en el equipaje de mano?',
        answer: 'En Europa y España la hoja debe medir menos de 6 cm desde el eje, mientras en vuelos EE. UU. (TSA) el límite es de menos de 4 pulgadas (unos 10 cm).',
      },
      {
        question: '¿Pueden ir las afeitadoras eléctricas con batería en el equipaje facturado?',
        answer: 'Aunque se permiten apagadas en bodega, las autoridades de aviación recomiendan transportar afeitadoras recargables de ion-litio preferiblemente dentro del equipaje de mano.',
      },
    ],
  },
  scissors: {
    seoTitle: 'Tijeras en el avión: Tamaño permitido en cabina (2026)',
    seoDescription: 'Sí, tijeras pequeñas (hoja < 6 cm en UE y < 4 in / 10 cm en TSA EE. UU.) pasan en equipaje de mano. Tijeras grandes y afiladas deben viajar en bodega 2026.',
    description: 'Límites exactos de longitud para tijeras de uñas, costura o peluquería en equipaje de mano (TSA 4 pulgadas vs UE 6 cm) y maleta facturada.',
    carryOnReason: 'Permitidas en cabina si miden menos de 4 pulgadas (10 cm) desde el pivote en control TSA EE. UU., o menos de 6 cm de hoja en controles de la Unión Europea.',
    checkedReason: 'Tijeras grandes de costura, cocina o peluquería que superen los límites de cabina pueden viajar en equipaje facturado con sus puntas protegidas.',
    faq: [
      {
        question: '¿Puedo llevar tijeras pequeñas o de manicura en el equipaje de mano?',
        answer: 'Sí, las tijeras de manicura o costura pasan en cabina siempre que la longitud de la hoja medida desde el eje central sea inferior a 6 cm en Europa (AENA/DGAC) o menor de 4 pulgadas (10 cm) en controles TSA.',
      },
      {
        question: '¿Por qué difiere el límite de tijeras entre EE. UU. y Europa?',
        answer: 'La normativa estadounidense TSA permite hojas hasta 4 pulgadas (~10 cm), mientras los aeropuertos europeos bajo normas UE aplican un máximo más estricto de 6 cm. En vuelos con conexión conviene respetar los 6 cm.',
      },
      {
        question: '¿Se pueden facturar tijeras de peluquería o cocina en bodega?',
        answer: 'Sí, cualquier tijera metálica grande o afilada está permitida en el equipaje facturado siempre que lleve funda protectora en las puntas para no perforar la maleta ni dañar al personal de carga.',
      },
      {
        question: '¿Debo sacar las tijeras pequeñas en el control de rayos X?',
        answer: 'No suele ser obligatorio sacarlas por separado, aunque llevarlas visibles en un estuche de aseo facilita la inspección rápida si el agente solicita medir la longitud de la hoja.',
      },
    ],
  },
  melatonin: {
    seoTitle: 'Melatonina y medicamentos en el avión: Normativa (2026)',
    seoDescription: 'Pastillas y gomitas de melatonina permitidas en cabina y bodega sin límite TSA. Los medicamentos líquidos superan los 100 ml con declaración médica (2026).',
    description: 'Normas 2026 para transportar melatonina en comprimidos, gomitas o gotas y medicamentos con receta en cabina, bodega y aduanas del extranjero.',
    carryOnReason: 'Las tabletas y gomitas de melatonina son suplementos sólidos permitidos en cabina sin límite TSA. Los medicamentos líquidos necesarios superan 100 ml al declararlos.',
    checkedReason: 'Puedes facturar melatonina y medicamentos sólidos, pero se recomienda llevar siempre cualquier medicación esencial en cabina junto a su envase original.',
    faq: [
      {
        question: '¿Puedo llevar melatonina en el avión en pastillero o bolsa zip?',
        answer: 'Para vuelos internos en EE. UU., la TSA permite llevar melatonina en pastillero diario o bolsa transparente. En viajes internacionales conviene conservar el bote original con etiqueta para evitar consultas aduaneras.',
      },
      {
        question: '¿Las gomitas de melatonina cuentan como líquido o gel en seguridad?',
        answer: 'No: las gomitas, cápsulas y comprimidos de melatonina son suplementos sólidos y no aplican a la regla de los 100 ml. Solo las gotas o sprays líquidos de melatonina cuentan como líquido en cabina.',
      },
      {
        question: '¿Puedo viajar con melatonina a Reino Unido, Francia, Japón o Singapur?',
        answer: 'Sí, los viajeros internacionales pueden llevar un suministro personal (generalmente de 1 a 3 meses según país) claramente etiquetado para uso propio al entrar en Reino Unido, Unión Europea, Japón o Singapur.',
      },
      {
        question: '¿Los medicamentos líquidos y jarabes superan el límite de 100 ml en cabina?',
        answer: 'Sí: cualquier medicamento líquido necesario durante el vuelo puede superar los 100 ml en equipaje de mano siempre que lo declares al agente de seguridad antes de pasar el escáner.',
      },
    ],
  },
  'coin-cell-batteries': {
    seoDescription: "Sí, las pilas de botón van en el equipaje de mano. Las de litio sueltas, como la CR2032, no pueden ir en bodega; dentro de un reloj o una llave, sí.",
    whatIsThis: "Sí, puedes llevar pilas de botón en el avión, pero las de litio sueltas, como la CR2032, solo en el equipaje de mano. En la maleta facturada se admiten únicamente si están instaladas en un aparato, como un reloj, la llave del coche o un localizador de equipaje.",
    carryOnReason: "Las pilas de botón están permitidas en cabina, también las de litio sueltas como la CR2032 o la CR2025. Protege los contactos con el envase original, cinta adhesiva o una bolsita.",
    checkedReason: "Solo si están instaladas en un aparato. Las pilas de botón de litio sueltas, como la CR2032, no pueden ir en la maleta facturada. Las alcalinas, como la LR44, sí.",
    faq: [
      {
        question: "¿Se pueden llevar pilas de botón en el avión (2026)?",
        answer: "Sí. En cabina se admiten todas las pilas de botón habituales. En bodega depende del tipo: las de litio sueltas están prohibidas y las alcalinas están permitidas.",
      },
      {
        question: "¿Se pueden llevar pilas de botón en la maleta de mano?",
        answer: "Sí, incluso sueltas como repuesto. Evita que se toquen entre sí o con monedas y llaves para que no haya un cortocircuito.",
      },
      {
        question: "¿Se pueden facturar pilas de botón en la maleta?",
        answer: "Las de litio, como la CR2032, solo dentro de un aparato. La FAA, la autoridad de aviación de Estados Unidos, exige llevar las sueltas en cabina. Las alcalinas, como la LR44, pueden ir en cualquiera de las dos maletas.",
      },
      {
        question: "¿Cómo sé si mi pila de botón es de litio?",
        answer: "Mira el código: las que empiezan por CR, como CR2032, CR2025 o CR2016, son de litio. Las que empiezan por LR, como la LR44, son alcalinas.",
      },
      {
        question: "¿Qué sucede en el control de seguridad con Pilas de botón?",
        answer: "Al pasar por el escáner de rayos X, el agente puede apartar su equipaje para una inspección visual. Coopere siempre con el personal de seguridad aeroportuaria.",
      },
      {
        question: "¿Varían las normas de Pilas de botón según la aerolínea o el país?",
        answer: "Aunque la TSA y EASA establecen estándares generales para Electrónica, cada aerolínea (como Iberia o Vueling) y las aduanas de destino pueden aplicar límites de peso y franquicia propios.",
      },
    ],
  },
  'rechargeable-batteries': {
    seoDescription: "Sí, las pilas recargables van en el equipaje de mano. Las de ion de litio sueltas no pueden ir en bodega; las NiMH (AA, AAA) se admiten en ambos equipajes.",
    whatIsThis: "Sí, puedes llevar pilas recargables en el avión. Las de ion de litio sueltas van solo en el equipaje de mano. Las de NiMH y NiCd, es decir, las AA y AAA recargables más comunes, también pueden ir en la maleta facturada.",
    carryOnReason: "Las pilas recargables están permitidas en cabina, tanto las de ion de litio como las de NiMH y NiCd. Lleva las sueltas en un estuche, con cinta en los contactos o en bolsitas separadas para evitar cortocircuitos.",
    checkedReason: "Las pilas de ion de litio sueltas están prohibidas en bodega. Las de NiMH y NiCd están permitidas si los contactos van protegidos contra cortocircuitos.",
    faq: [
      {
        question: "¿Se pueden llevar pilas recargables en el avión (2026)?",
        answer: "Sí. Lo que cuenta es el tipo: las de ion de litio sueltas, solo en cabina; las de NiMH y NiCd, en cabina o en bodega.",
      },
      {
        question: "¿Se pueden llevar pilas recargables en la maleta de mano?",
        answer: "Sí, y es la opción más sencilla para cualquier pila recargable. Guarda las sueltas por separado para que los contactos no se toquen.",
      },
      {
        question: "¿Se pueden facturar pilas recargables en la maleta?",
        answer: "Las de ion de litio sueltas no, porque pueden incendiarse en la bodega. Las de NiMH y NiCd sí. Si facturas un aparato con batería de litio instalada, debe ir completamente apagado y protegido contra golpes.",
      },
      {
        question: "¿Cómo sé qué tipo de pila recargable tengo?",
        answer: "Lee la etiqueta: «Li-ion» indica ion de litio y «NiMH» o «Ni-MH», níquel-hidruro metálico. Si no se lee, llévala en cabina.",
      },
      {
        question: "¿Qué sucede en el control de seguridad con Pilas recargables?",
        answer: "Al pasar por el escáner de rayos X, el agente puede apartar su equipaje para una inspección visual. Coopere siempre con el personal de seguridad aeroportuaria.",
      },
      {
        question: "¿Varían las normas de Pilas recargables según la aerolínea o el país?",
        answer: "Aunque la TSA y EASA establecen estándares generales para Electrónica, cada aerolínea (como Iberia o Vueling) y las aduanas de destino pueden aplicar límites de peso y franquicia propios.",
      },
    ],
  },
};
