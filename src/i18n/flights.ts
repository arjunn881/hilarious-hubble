import type { Lang } from "./config";

export interface AirlineComparisonRow {
  slug: string;
  name: string;
  regionTag: string;
  personalItem: string;
  carryOn: string;
  feeRisk: string;
  feeTone: "low" | "medium" | "high";
}

export interface FlightsFaqItem {
  q: string;
  a: string;
}

export interface FlightsPartnerCopy {
  kiwiDesc: string;
  kiwiCta: string;
  lastMinTitle: string;
  lastMinDesc: string;
  lastMinCta: string;
  countryTitle: string;
  countryDesc: string;
  countryCta: string;
  tripDesc: string;
  tripCta: string;
  storageBadge: string;
  storageTitle: string;
  storageDesc: string;
  storageCta: string;
  taxiBadge: string;
  taxiTitle: string;
  taxiDesc: string;
  taxiCta: string;
  klookBadge: string;
  klookTitle: string;
  klookDesc: string;
  klookCta: string;
  esimBadge: string;
  esimTitle: string;
  esimDesc: string;
  esimCta: string;
  insBadge: string;
  insTitle: string;
  insDesc: string;
  insCta: string;
  airhelpBadge: string;
  airhelpTitle: string;
  airhelpDesc: string;
  airhelpCta: string;
  tripHotelBadge: string;
  tripHotelTitle: string;
  tripHotelDesc: string;
  tripHotelCta: string;
}

export interface FlightsDictionary {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  crumbLabel: string;
  heroBadge: string;
  geoVerifiedBadge: string;
  h1: string;
  intro: string;
  widgetSkeletonText: string;
  offlineTitle: string;
  offlineBody: string;
  offlineTableBtn: string;
  offlineChecklistBtn: string;
  compareTableHeading: string;
  compareTableSub: string;
  thAirline: string;
  thPersonalItem: string;
  thCarryOn: string;
  thFeeRisk: string;
  thAction: string;
  compareFaresCta: string;
  sec1Heading: string;
  sec1Sub: string;
  sec2Heading: string;
  sec2Sub: string;
  sec3Heading: string;
  sec3Sub: string;
  eeatHeading: string;
  eeat1Title: string;
  eeat1Body: string;
  eeat2Title: string;
  eeat2Body: string;
  eeat3Title: string;
  eeat3Body: string;
  faqHeading: string;
  faqSub: string;
  airlinesHubHeading: string;
  airlinesHubSub: string;
  destinationsHubHeading: string;
  destinationsHubSub: string;
  airlineRows: AirlineComparisonRow[];
  partners: FlightsPartnerCopy;
  faqs: FlightsFaqItem[];
  widgetUi: {
    searchTitle: string;
    departureLabel: string;
    departurePlaceholder: string;
    destinationLabel: string;
    destinationPlaceholder: string;
    returnLabel: string;
    noReturnPlaceholder: string;
    passengersLabel: string;
    passengerSingular: string;
    passengerPlural: string;
    searchBtn: string;
    showHotels: string;
    compareFlightsPill: string;
  };
}

const CARRIER_DIMS = {
  delta: { name: "Delta Air Lines", tag: "US · SkyTeam", personal: "Under seat (45×35×20 cm)", carryOn: "56×35×23 cm (22×14×9 in)" },
  united: { name: "United Airlines", tag: "US · Star Alliance", personal: "43×25×22 cm (17×10×9 in)", carryOn: "56×35×23 cm (22×14×9 in)" },
  american: { name: "American Airlines", tag: "US · oneworld", personal: "45×35×20 cm (18×14×8 in)", carryOn: "56×35×23 cm (22×14×9 in)" },
  ryanair: { name: "Ryanair", tag: "EU · Ultra-Low-Cost", personal: "40×30×20 cm (Free)", carryOn: "55×40×20 cm, 10 kg (Priority)" },
  vueling: { name: "Vueling", tag: "ES · Low-Cost", personal: "40×20×30 cm (Free)", carryOn: "55×40×20 cm, 10 kg (Paid/TimeFlex)" },
  iberia: { name: "Iberia", tag: "ES · oneworld", personal: "40×30×15 cm", carryOn: "56×40×25 cm, 10 kg" },
  "air-france": { name: "Air France", tag: "FR · SkyTeam", personal: "40×30×15 cm", carryOn: "55×35×25 cm (12 kg combined)" },
  lufthansa: { name: "Lufthansa", tag: "DE · Star Alliance", personal: "40×30×10 cm", carryOn: "55×40×23 cm, 8 kg" },
  latam: { name: "LATAM Airlines", tag: "LATAM · South America", personal: "45×35×20 cm", carryOn: "55×35×25 cm, 10–12 kg" },
  ana: { name: "ANA (All Nippon)", tag: "JP · Star Alliance", personal: "Fits under seat", carryOn: "55×40×25 cm, 10 kg" },
  jal: { name: "JAL (Japan Airlines)", tag: "JP · oneworld", personal: "Fits under seat", carryOn: "55×40×25 cm, 10 kg" },
  "korean-air": { name: "Korean Air", tag: "KR · SkyTeam", personal: "40×30×15 cm", carryOn: "55×40×20 cm, 10 kg" },
  "ita-airways": { name: "ITA Airways", tag: "IT · SkyTeam", personal: "45×36×20 cm", carryOn: "55×35×25 cm, 8 kg" },
  emirates: { name: "Emirates", tag: "AE · Global Long-Haul", personal: "1 cabin piece (Economy)", carryOn: "55×38×20 cm, 7 kg (Economy)" },
} as const;

export const flightsI18n: Record<Lang, FlightsDictionary> = {
  en: {
    metaTitle: "Compare Cheap Flights & Airline Baggage Fees (2026) | BringOnPlane",
    metaDescription: "Compare cheap flights across 800+ airlines with live 2026 carry-on size limits, Basic Economy fee risks, Kiwi virtual interlining tips, and eSIM/transfer tools.",
    keywords: "compare cheap flights, airline baggage fees 2026, carry on size comparison, kiwi virtual interlining baggage, basic economy carry on rules, cheap airline tickets",
    crumbLabel: "Book Flights",
    heroBadge: "Flight Booking & Baggage Safety Hub",
    geoVerifiedBadge: "Last Verified: December 2026 · TSA · FAA · IATA · EASA",
    h1: "Search, Compare & Book Cheap Flights With Baggage Clarity",
    intro: "Compare live ticket fares across 800+ global and low-cost carriers, verify exact carry-on dimensions before paying for Basic Economy, and check power bank or TSA ID rules before takeoff.",
    widgetSkeletonText: "Loading live multi-airline fare finder…",
    offlineTitle: "You are offline — Baggage tables & saved checklist ready",
    offlineBody: "Live fare search requires Wi-Fi or mobile data, but your 2026 Airline Carry-On Comparison Table below and Saved Packing Checklist remain 100% functional in Airplane Mode. Live search resumes automatically when back online.",
    offlineTableBtn: "View Carry-On Table",
    offlineChecklistBtn: "Open Offline Checklist",
    compareTableHeading: "2026 Pre-Booking Airline Carry-On & Fee Risk Comparison",
    compareTableSub: "Check overhead bag traps and strict low-cost sizers before locking in a ticket.",
    thAirline: "Airline",
    thPersonalItem: "Personal Item Size",
    thCarryOn: "Carry-On Allowance",
    thFeeRisk: "Basic Economy Fee Risk",
    thAction: "Live Fares",
    compareFaresCta: "Compare Fares →",
    sec1Heading: "Airline Ticket Comparison & Exclusive Deals",
    sec1Sub: "Multi-carrier combinations, last-minute 72h drops, and international route search.",
    sec2Heading: "Airport Storage & Ground Transfers",
    sec2Sub: "Store oversized gear near terminals, pre-book fixed-fare taxis, and grab rail passes.",
    sec3Heading: "Travel Protection & Mobile Connectivity",
    sec3Sub: "Land with active mobile data, medical coverage, and automated delay compensation.",
    eeatHeading: "Pre-Booking Baggage & Security Checks (2026)",
    eeat1Title: "1. Basic Economy vs Main Cabin Carry-On Rights",
    eeat1Body: "Ultra-low-cost airlines (Ryanair, Frontier, Vueling, Wizz Air, and Spirit until it closed in May 2026) and transatlantic Basic Economy fares on select carriers restrict free bags to an under-seat personal item. Upgrading early online is usually 40–65% cheaper than paying at the boarding gate.",
    eeat2Title: "2. Lithium Power Banks & ICAO 2-Unit Limit",
    eeat2Body: "All FAA, IATA, and EASA airlines ban loose lithium batteries and power banks in checked bags. Carry them strictly in your cabin bag (under 100Wh free; international 2026 rules limit passengers to max 2 personal power banks without in-flight recharging).",
    eeat3Title: "3. Kiwi.com Virtual Interlining Baggage Transfers",
    eeat3Body: "Split-ticket itineraries connect non-partner airlines for lower fares. Unless labeled as carrier through-checked, collect your checked suitcase at the layover baggage carousel, clear customs if international, and re-check before security.",
    faqHeading: "Flight Booking & Baggage FAQs (2026)",
    faqSub: "Direct answers citing 2026 TSA, FAA, IATA, and EU 261 passenger standards.",
    airlinesHubHeading: "Airline Baggage Limits & Ticket Pages (25 Carriers)",
    airlinesHubSub: "Select any airline to inspect exact cabin sizer dimensions, battery rules, and live ticket search.",
    destinationsHubHeading: "Popular Destination Flight & Customs Hubs (15 Cities)",
    destinationsHubSub: "Explore arrival customs alerts, airport transfers, and cheap flights to top international hubs.",
    airlineRows: [
      { slug: "delta", name: CARRIER_DIMS.delta.name, regionTag: CARRIER_DIMS.delta.tag, personalItem: CARRIER_DIMS.delta.personal, carryOn: CARRIER_DIMS.delta.carryOn, feeRisk: "Low — Basic Economy includes free overhead carry-on on most routes", feeTone: "low" },
      { slug: "united", name: CARRIER_DIMS.united.name, regionTag: CARRIER_DIMS.united.tag, personalItem: CARRIER_DIMS.united.personal, carryOn: CARRIER_DIMS.united.carryOn, feeRisk: "High — US Domestic Basic Economy excludes overhead roller bags ($35–$65 gate penalty)", feeTone: "high" },
      { slug: "american", name: CARRIER_DIMS.american.name, regionTag: CARRIER_DIMS.american.tag, personalItem: CARRIER_DIMS.american.personal, carryOn: CARRIER_DIMS.american.carryOn, feeRisk: "Low — Overhead carry-on included across Basic Economy fares", feeTone: "low" },
      { slug: "ryanair", name: CARRIER_DIMS.ryanair.name, regionTag: CARRIER_DIMS.ryanair.tag, personalItem: CARRIER_DIMS.ryanair.personal, carryOn: CARRIER_DIMS.ryanair.carryOn, feeRisk: "High — Requires Priority upgrade; €46–€70 sizer penalty at gate", feeTone: "high" },
      { slug: "vueling", name: CARRIER_DIMS.vueling.name, regionTag: CARRIER_DIMS.vueling.tag, personalItem: CARRIER_DIMS.vueling.personal, carryOn: CARRIER_DIMS.vueling.carryOn, feeRisk: "High — Basic fare includes under-seat bag only", feeTone: "high" },
      { slug: "iberia", name: CARRIER_DIMS.iberia.name, regionTag: CARRIER_DIMS.iberia.tag, personalItem: CARRIER_DIMS.iberia.personal, carryOn: CARRIER_DIMS.iberia.carryOn, feeRisk: "Low — Overhead bag included; full flights may gate-check rollers free", feeTone: "low" },
      { slug: "air-france", name: CARRIER_DIMS["air-france"].name, regionTag: CARRIER_DIMS["air-france"].tag, personalItem: CARRIER_DIMS["air-france"].personal, carryOn: CARRIER_DIMS["air-france"].carryOn, feeRisk: "Medium — Combined weight checked at 12 kg (26.4 lbs)", feeTone: "medium" },
      { slug: "lufthansa", name: CARRIER_DIMS.lufthansa.name, regionTag: CARRIER_DIMS.lufthansa.tag, personalItem: CARRIER_DIMS.lufthansa.personal, carryOn: CARRIER_DIMS.lufthansa.carryOn, feeRisk: "Medium — Strict 8 kg scale check at Frankfurt and Munich hubs", feeTone: "medium" },
      { slug: "latam", name: CARRIER_DIMS.latam.name, regionTag: CARRIER_DIMS.latam.tag, personalItem: CARRIER_DIMS.latam.personal, carryOn: CARRIER_DIMS.latam.carryOn, feeRisk: "Medium — Basic fares in South America exclude 10 kg overhead cabin bag", feeTone: "medium" },
      { slug: "ana", name: CARRIER_DIMS.ana.name, regionTag: CARRIER_DIMS.ana.tag, personalItem: CARRIER_DIMS.ana.personal, carryOn: CARRIER_DIMS.ana.carryOn, feeRisk: "Low — Overhead 10 kg cabin bag included on international & domestic", feeTone: "low" },
      { slug: "jal", name: CARRIER_DIMS.jal.name, regionTag: CARRIER_DIMS.jal.tag, personalItem: CARRIER_DIMS.jal.personal, carryOn: CARRIER_DIMS.jal.carryOn, feeRisk: "Low — Overhead 10 kg carry-on included free", feeTone: "low" },
      { slug: "korean-air", name: CARRIER_DIMS["korean-air"].name, regionTag: CARRIER_DIMS["korean-air"].tag, personalItem: CARRIER_DIMS["korean-air"].personal, carryOn: CARRIER_DIMS["korean-air"].carryOn, feeRisk: "Medium — Strictly enforces 10 kg combined Economy cabin limit", feeTone: "medium" },
      { slug: "ita-airways", name: CARRIER_DIMS["ita-airways"].name, regionTag: CARRIER_DIMS["ita-airways"].tag, personalItem: CARRIER_DIMS["ita-airways"].personal, carryOn: CARRIER_DIMS["ita-airways"].carryOn, feeRisk: "Low — Overhead 8 kg bag included on Economy Light fares", feeTone: "low" },
      { slug: "emirates", name: CARRIER_DIMS.emirates.name, regionTag: CARRIER_DIMS.emirates.tag, personalItem: CARRIER_DIMS.emirates.personal, carryOn: CARRIER_DIMS.emirates.carryOn, feeRisk: "Medium — Single 7 kg cabin bag limit in Economy weighed at check-in", feeTone: "medium" },
    ],
    partners: {
      kiwiDesc: "Virtual interlining uncovers hidden multi-airline connecting fares that traditional search engines miss.",
      kiwiCta: "Search on Kiwi.com",
      lastMinTitle: "Last-Minute Flights",
      lastMinDesc: "Departing within 72 hours? Unlock distressed inventory and spontaneous discounted cabin seats.",
      lastMinCta: "Check 72h Deals",
      countryTitle: "Country to Country",
      countryDesc: "Explore open border routes between any two countries with flexible airport radius filtering.",
      countryCta: "Explore Routes",
      tripDesc: "Instant ticketing across Asia, Europe, and full-service carriers with bundled checked bag options.",
      tripCta: "Search on Trip.com",
      storageBadge: "500+ Cities",
      storageTitle: "Radical Storage",
      storageDesc: "Store heavy suitcases or prohibited carry-on gear safely near airport terminals and downtown rail hubs.",
      storageCta: "Book Luggage Storage",
      taxiBadge: "100+ Countries",
      taxiTitle: "Kiwitaxi Airport Transfers",
      taxiDesc: "Fixed-fare private airport pickup with name-sign meet & greet at arrivals and zero surge fees.",
      taxiCta: "Pre-Book Airport Taxi",
      klookBadge: "Trains & Metro",
      klookTitle: "Klook Rail Passes",
      klookDesc: "Reserve airport express trains, metro cards, and high-speed rail passes before clearing arrivals.",
      klookCta: "Get Airport Train Passes",
      esimBadge: "160+ Countries",
      esimTitle: "Yesim Travel eSIM",
      esimDesc: "Install prepaid international cellular data on your phone before takeoff for instant landing connectivity.",
      esimCta: "Activate Travel eSIM",
      insBadge: "Instant Policy",
      insTitle: "Klook Travel Insurance",
      insDesc: "Emergency medical coverage, delayed baggage protection, and trip cancellation insurance.",
      insCta: "Get Travel Insurance",
      airhelpBadge: "Up to $650 / €600",
      airhelpTitle: "AirHelp Flight Compensation",
      airhelpDesc: "Verify EU 261 or international delay and denied-boarding claims in 2 minutes at no upfront cost.",
      airhelpCta: "Check Delay Claim",
      tripHotelBadge: "Hotels & Stays",
      tripHotelTitle: "Trip.com Airport & City Hotels",
      tripHotelDesc: "Book verified airport-adjacent rooms and downtown stays across the US, UK, Europe, and Asia with free cancellation options.",
      tripHotelCta: "Compare Hotel Stays",
    },
    faqs: [
      {
        q: "Does Basic Economy include a carry-on bag in 2026?",
        a: "It depends on the airline: Delta, American Airlines, Iberia, and ITA Airways include a free overhead carry-on on Basic Economy, whereas United Airlines (domestic), Ryanair, Vueling, and Frontier (and Spirit, until it closed in May 2026) allow only a small under-seat personal item unless you buy an upgrade."
      },
      {
        q: "How do baggage transfers work on Kiwi.com virtual interlining split tickets?",
        a: "On Kiwi.com self-transfer (virtual interlining) itineraries connecting separate airlines, checked luggage is rarely transferred automatically. You must exit to the arrivals baggage carousel, collect your suitcase, clear customs if crossing borders, and re-check it at the second carrier's desk before security."
      },
      {
        q: "Can I bring a power bank or lithium battery on budget airlines?",
        a: "Yes, power banks under 100Wh (~27,000 mAh) are allowed in cabin bags only on all FAA, EASA, and IATA airlines—including Ryanair, Frontier, and Vueling (and Spirit, until it closed in May 2026)—and strictly banned from checked luggage. Effective 2026 ICAO/IATA guidance caps personal power banks on international flights at 2 units."
      },
      {
        q: "What are the 2026 US REAL ID and $45 TSA ConfirmID rules for domestic/connecting flights?",
        a: "At US TSA checkpoints, every adult passenger needs a REAL ID-compliant state license, valid passport, or approved ID. Passengers arriving without compliant ID can use the optional TSA ConfirmID identity-verification pathway for a $45 fee (effective Feb 2026), which adds extra checkpoint screening time."
      },
      {
        q: "How can I claim flight delay compensation under EU 261 or US rules?",
        a: "If your flight departed from an EU/UK airport—or landed in the EU on an EU carrier—and arrived 3+ hours late due to airline-controllable causes, EU 261 mandates €250–€600 compensation. For US flights, significant delays or cancellations entitle you to a full cash refund under US DOT rules if you decline rebooking."
      }
    ],
    widgetUi: {
      searchTitle: "Search Flights",
      departureLabel: "Departure",
      departurePlaceholder: "Departure city or airport",
      destinationLabel: "Destination",
      destinationPlaceholder: "Destination city or airport",
      returnLabel: "Return",
      noReturnPlaceholder: "One way",
      passengersLabel: "Passengers",
      passengerSingular: "1 passenger",
      passengerPlural: "{n} passengers",
      searchBtn: "Compare Flights",
      showHotels: "Show hotels",
      compareFlightsPill: "Compare flights",
    },
  },
  es: {
    metaTitle: "Comparar Vuelos Baratos y Equipaje de Mano (2026) | BringOnPlane",
    metaDescription: "Compara vuelos baratos en 800+ aerolíneas con reglas 2026 de equipaje de mano, riesgo de cargos en tarifa básica, Kiwi interlining y eSIM.",
    keywords: "comparar vuelos baratos, equipaje de mano aerolineas 2026, tarifas basicas ryanair vueling iberia, vuelos con equipaje incluido",
    crumbLabel: "Vuelos Baratos",
    heroBadge: "Buscador de Vuelos y Seguridad de Equipaje",
    geoVerifiedBadge: "Verificado: Diciembre 2026 · TSA · FAA · IATA · EASA",
    h1: "Busca y Compara Vuelos Baratos con Reglas de Equipaje Claras",
    intro: "Compara tarifas reales en más de 800 aerolíneas, revisa las medidas exactas de cabina antes de comprar una tarifa básica y evita recargos sorpresa en la puerta de embarque.",
    widgetSkeletonText: "Cargando buscador multi-aerolínea en tiempo real…",
    offlineTitle: "Sin conexión — Tu tabla de equipaje y lista siguen disponibles",
    offlineBody: "La búsqueda de precios en directo requiere internet, pero nuestra tabla comparativa de equipaje 2026 y tu lista de equipaje guardada funcionan al 100 % en modo avión. El buscador volverá automáticamente al reconectarte.",
    offlineTableBtn: "Ver tabla de cabina",
    offlineChecklistBtn: "Abrir lista offline",
    compareTableHeading: "Comparativa 2026 de Equipaje de Mano y Riesgo de Recargos",
    compareTableSub: "Verifica el tamaño del bolso personal y las políticas de maleta en cabina antes de reservar.",
    thAirline: "Aerolínea",
    thPersonalItem: "Artículo personal",
    thCarryOn: "Equipaje de mano",
    thFeeRisk: "Riesgo tarifa básica",
    thAction: "Tarifas",
    compareFaresCta: "Comparar →",
    sec1Heading: "Comparadores de Vuelos y Ofertas de Última Hora",
    sec1Sub: "Combinaciones multi-aerolínea, vuelos en 72h y rutas internacionales.",
    sec2Heading: "Consigna de Equipaje y Traslados al Aeropuerto",
    sec2Sub: "Guarda tus maletas cerca de la terminal o reserva traslados privados sin sorpresas.",
    sec3Heading: "Seguro de Viaje, eSIM y Compensación de Vuelos",
    sec3Sub: "Conéctate al aterrizar y protege tus derechos ante retrasos o pérdida de maleta.",
    eeatHeading: "Comprobaciones Clave Antes de Comprar Billetes (2026)",
    eeat1Title: "1. Tarifa Básica vs Maleta en Cabina",
    eeat1Body: "Aerolíneas de bajo coste como Ryanair, Vueling o Wizz Air y tarifas básicas domésticas en EE. UU. (United) solo incluyen gratis un bolso bajo el asiento. Añadir maleta de cabina online ahorra hasta un 60 % frente al pago en puerta.",
    eeat2Title: "2. Baterías Externas y Normativa ICAO 2026",
    eeat2Body: "Las baterías de litio y power banks están prohibidos en el equipaje facturado en todo el mundo. Llévalos siempre en cabina (hasta 100Wh; máximo 2 baterías externas en vuelos internacionales 2026 sin cargarlas a bordo).",
    eeat3Title: "3. Conexiones Virtual Interlining en Kiwi.com",
    eeat3Body: "En billetes separados de distintas aerolíneas, el equipaje facturado no suele transferirse automáticamente. Recoge tu maleta en cintas de llegada, pasa aduana si aplica y vuelve a facturar en el mostrador siguiente.",
    faqHeading: "Preguntas Frecuentes sobre Vuelos y Equipaje (2026)",
    faqSub: "Respuestas directas verificadas según normativa TSA, FAA, IATA y EU 261.",
    airlinesHubHeading: "Guías de Equipaje y Billetes por Aerolínea (25 Líneas)",
    airlinesHubSub: "Consulta dimensiones exactas en cm y pulgadas, política de baterías y ofertas por aerolínea.",
    destinationsHubHeading: "Destinos Populares, Aduanas y Vuelos Baratos (15 Ciudades)",
    destinationsHubSub: "Descubre alertas aduaneras locales y compara tarifas hacia los principales aeropuertos.",
    airlineRows: [
      { slug: "delta", name: CARRIER_DIMS.delta.name, regionTag: CARRIER_DIMS.delta.tag, personalItem: "Bajo el asiento (45×35×20 cm)", carryOn: CARRIER_DIMS.delta.carryOn, feeRisk: "Bajo — Tarifa Basic incluye maleta de cabina", feeTone: "low" },
      { slug: "united", name: CARRIER_DIMS.united.name, regionTag: CARRIER_DIMS.united.tag, personalItem: CARRIER_DIMS.united.personal, carryOn: CARRIER_DIMS.united.carryOn, feeRisk: "Alto — Basic Economy doméstica EE. UU. no incluye trolley", feeTone: "high" },
      { slug: "american", name: CARRIER_DIMS.american.name, regionTag: CARRIER_DIMS.american.tag, personalItem: CARRIER_DIMS.american.personal, carryOn: CARRIER_DIMS.american.carryOn, feeRisk: "Bajo — Maleta de cabina incluida sin cargo extra", feeTone: "low" },
      { slug: "ryanair", name: CARRIER_DIMS.ryanair.name, regionTag: CARRIER_DIMS.ryanair.tag, personalItem: "40×30×20 cm (Gratis)", carryOn: "55×40×20 cm, 10 kg (Priority)", feeRisk: "Alto — Exige Priority; multas de 46–70 € en puerta", feeTone: "high" },
      { slug: "vueling", name: CARRIER_DIMS.vueling.name, regionTag: CARRIER_DIMS.vueling.tag, personalItem: "40×20×30 cm (Gratis)", carryOn: "55×40×20 cm, 10 kg (Pago)", feeRisk: "Alto — Tarifa Basic solo permite mochila bajo asiento", feeTone: "high" },
      { slug: "iberia", name: CARRIER_DIMS.iberia.name, regionTag: CARRIER_DIMS.iberia.tag, personalItem: CARRIER_DIMS.iberia.personal, carryOn: CARRIER_DIMS.iberia.carryOn, feeRisk: "Bajo — Equipaje de mano 10 kg incluido en tarifa Básica", feeTone: "low" },
      { slug: "air-france", name: CARRIER_DIMS["air-france"].name, regionTag: CARRIER_DIMS["air-france"].tag, personalItem: CARRIER_DIMS["air-france"].personal, carryOn: "55×35×25 cm (12 kg total)", feeRisk: "Medio — Peso combinado cabina + bolso limitado a 12 kg", feeTone: "medium" },
      { slug: "lufthansa", name: CARRIER_DIMS.lufthansa.name, regionTag: CARRIER_DIMS.lufthansa.tag, personalItem: CARRIER_DIMS.lufthansa.personal, carryOn: CARRIER_DIMS.lufthansa.carryOn, feeRisk: "Medio — Control estricto de 8 kg en Frankfurt y Múnich", feeTone: "medium" },
      { slug: "latam", name: CARRIER_DIMS.latam.name, regionTag: CARRIER_DIMS.latam.tag, personalItem: CARRIER_DIMS.latam.personal, carryOn: CARRIER_DIMS.latam.carryOn, feeRisk: "Medio — Tarifa Basic regional excluye bolso superior de 10 kg", feeTone: "medium" },
      { slug: "ana", name: CARRIER_DIMS.ana.name, regionTag: CARRIER_DIMS.ana.tag, personalItem: "Bajo el asiento", carryOn: CARRIER_DIMS.ana.carryOn, feeRisk: "Bajo — Cabina de 10 kg incluida gratis", feeTone: "low" },
      { slug: "jal", name: CARRIER_DIMS.jal.name, regionTag: CARRIER_DIMS.jal.tag, personalItem: "Bajo el asiento", carryOn: CARRIER_DIMS.jal.carryOn, feeRisk: "Bajo — Cabina de 10 kg incluida gratis", feeTone: "low" },
      { slug: "korean-air", name: CARRIER_DIMS["korean-air"].name, regionTag: CARRIER_DIMS["korean-air"].tag, personalItem: CARRIER_DIMS["korean-air"].personal, carryOn: CARRIER_DIMS["korean-air"].carryOn, feeRisk: "Medio — Límite combinado de 10 kg en clase Turista", feeTone: "medium" },
      { slug: "ita-airways", name: CARRIER_DIMS["ita-airways"].name, regionTag: CARRIER_DIMS["ita-airways"].tag, personalItem: CARRIER_DIMS["ita-airways"].personal, carryOn: CARRIER_DIMS["ita-airways"].carryOn, feeRisk: "Bajo — Incluye pieza de 8 kg en Economy Light", feeTone: "low" },
      { slug: "emirates", name: CARRIER_DIMS.emirates.name, regionTag: CARRIER_DIMS.emirates.tag, personalItem: "Solo 1 pieza (Economy)", carryOn: CARRIER_DIMS.emirates.carryOn, feeRisk: "Medio — Límite estricto de 7 kg pesados en mostrador", feeTone: "medium" },
    ],
    partners: {
      kiwiDesc: "La interlínea virtual descubre combinaciones baratas entre aerolíneas que no suelen colaborar.",
      kiwiCta: "Buscar en Kiwi.com",
      lastMinTitle: "Vuelos de Última Hora",
      lastMinDesc: "¿Vuelas en las próximas 72 horas? Encuentra asientos rebajados de última hora.",
      lastMinCta: "Ver Ofertas 72h",
      countryTitle: "País a País",
      countryDesc: "Explora rutas internacionales flexibles entre aeropuertos cercanos de dos países.",
      countryCta: "Explorar Rutas",
      tripDesc: "Confirmación inmediata en aerolíneas de Europa, América y Asia con opciones de maleta facturada.",
      tripCta: "Buscar en Trip.com",
      storageBadge: "500+ Ciudades",
      storageTitle: "Consigna Radical Storage",
      storageDesc: "Guarda maletas grandes o artículos no permitidos en cabina cerca del aeropuerto o estación.",
      storageCta: "Reservar Consigna",
      taxiBadge: "100+ Países",
      taxiTitle: "Traslados Kiwitaxi",
      taxiDesc: "Conductor privado con cartel a tu llegada y tarifa fija cerrada sin recargos por tráfico.",
      taxiCta: "Reservar Taxi Privado",
      klookBadge: "Trenes y Pases",
      klookTitle: "Billetes de Tren Klook",
      klookDesc: "Evita colas comprando expresos al aeropuerto y pases de metro antes de despegar.",
      klookCta: "Ver Trenes Aeropuerto",
      esimBadge: "160+ Países",
      esimTitle: "eSIM Internacional Yesim",
      esimDesc: "Activa datos móviles en tu smartphone antes del vuelo para tener internet al aterrizar.",
      esimCta: "Activar eSIM Viaje",
      insBadge: "Póliza Online",
      insTitle: "Seguro de Viaje Klook",
      insDesc: "Cobertura médica internacional, pérdida de equipaje y protección por cancelación.",
      insCta: "Cotizar Seguro",
      airhelpBadge: "Hasta 600 €",
      airhelpTitle: "Compensación AirHelp",
      airhelpDesc: "Comprueba gratis en 2 minutos si tu retraso de +3 horas tiene derecho a indemnización EU 261.",
      airhelpCta: "Reclamar Vuelo",
      tripHotelBadge: "Hoteles y Estancias",
      tripHotelTitle: "Hoteles Cerca del Aeropuerto Trip.com",
      tripHotelDesc: "Reserva hoteles junto al aeropuerto o en el centro en EE. UU., Europa, Reino Unido y Asia con cancelación flexible.",
      tripHotelCta: "Ver Hoteles en Trip.com",
    },
    faqs: [
      {
        q: "¿La tarifa Basic Economy incluye maleta de mano en 2026?",
        a: "Depende de la aerolínea: Iberia, Delta, American Airlines e ITA Airways incluyen maleta en el compartimento superior en tarifa básica, mientras que Ryanair, Vueling, United (doméstico EE. UU.), Frontier (y Spirit, hasta su cierre en mayo de 2026) solo permiten gratis un bolso bajo el asiento."
      },
      {
        q: "¿Cómo funciona el equipaje en conexiones virtual interlining de Kiwi.com?",
        a: "En escalas con billetes separados (self-transfer), las aerolíneas no transfieren automáticamente tu equipaje facturado. Debes salir por llegadas, recoger la maleta de la cinta, pasar aduana si cambias de país y facturarla otra vez para el segundo vuelo."
      },
      {
        q: "¿Se pueden llevar power banks o baterías de litio en aerolíneas low cost?",
        a: "Sí, están permitidos exclusivamente en equipaje de mano (hasta 100Wh) en Ryanair, Vueling y cualquier aerolínea IATA, pero siempre prohibidos en bodega. Bajo normas ICAO/IATA 2026 internacionales el límite personal es de 2 power banks."
      },
      {
        q: "¿Qué exigen las reglas US REAL ID y TSA ConfirmID de 45 $ en 2026?",
        a: "Para volar dentro de EE. UU. se requiere licencia REAL ID o pasaporte vigente. Si llegas sin identificación compatible al control de TSA, existe la verificación alternativa ConfirmID por 45 $ (en vigor desde febrero de 2026) con control adicional."
      },
      {
        q: "¿Cómo reclamar indemnización por retraso bajo EU 261 o EE. UU.?",
        a: "Si tu vuelo sale de la UE o Reino Unido (o llega a la UE con aerolínea europea) y sufre un retraso de 3 o más horas atribuible a la compañía, EU 261 otorga entre 250 € y 600 €. En EE. UU., el DOT garantiza reembolso íntegro en cancelaciones si rechazas reubicación."
      }
    ],
    widgetUi: {
      searchTitle: "Buscar Vuelos",
      departureLabel: "Origen",
      departurePlaceholder: "Ciudad o aeropuerto de salida",
      destinationLabel: "Destino",
      destinationPlaceholder: "Ciudad o aeropuerto de destino",
      returnLabel: "Vuelta",
      noReturnPlaceholder: "Solo ida",
      passengersLabel: "Pasajeros",
      passengerSingular: "1 pasajero",
      passengerPlural: "{n} pasajeros",
      searchBtn: "Comparar Vuelos",
      showHotels: "Ver hoteles",
      compareFlightsPill: "Comparar vuelos",
    },
  },
  ja: {
    metaTitle: "格安航空券の比較と機内持ち込み手荷物ルール (2026) | BringOnPlane",
    metaDescription: "800社以上の格安航空券を比較し、ANA・JAL・LCCの2026年機内持ち込みサイズ規定、ベーシックエコノミーの追加料金リスク、モバイルバッテリー規則をすぐ確認。",
    keywords: "格安航空券 比較, 機内持ち込み 手荷物 サイズ 2026, ANA JAL モバイルバッテリー, LCC 受託手荷物 料金, Kiwi 乗り継ぎ 荷物",
    crumbLabel: "航空券比較",
    heroBadge: "航空券比較・手荷物ルールハブ",
    geoVerifiedBadge: "最終確認: 2026年12月 · TSA · FAA · IATA · EASA",
    h1: "機内持ち込み規定を確認しながら格安航空券を比較・予約",
    intro: "800社以上の航空会社から最安値運賃を検索し、LCCやベーシックエコノミーの持ち込みサイズ上限やモバイルバッテリー規定を予約前にチェックできます。",
    widgetSkeletonText: "航空券比較フォームを読み込み中…",
    offlineTitle: "オフラインモード — 手荷物比較表とチェックリストは利用可能",
    offlineBody: "リアルタイム運賃検索には通信が必要ですが、下の2026年航空会社手荷物比較表と保存済みパッキングリストは機内モードのまま利用できます。オンライン復帰時に検索フォームが自動で再読み込みされます。",
    offlineTableBtn: "手荷物比較表を見る",
    offlineChecklistBtn: "オフラインリストを開く",
    compareTableHeading: "2026年 予約前チェック：主要航空会社の機内持ち込み手荷物比較表",
    compareTableSub: "LCCのサイズ違反料金や最安運賃の受託制限を発券前に確認しましょう。",
    thAirline: "航空会社",
    thPersonalItem: "身の回り品サイズ",
    thCarryOn: "機内持ち込み上限",
    thFeeRisk: "最安運賃での追加料金リスク",
    thAction: "運賃比較",
    compareFaresCta: "最安値を見る →",
    sec1Heading: "マルチエアライン航空券検索・直前割引",
    sec1Sub: "複数社の組み合わせ運賃、72時間以内の直前割引、国際線ルート検索。",
    sec2Heading: "空港手荷物預かり・送迎・鉄道パス",
    sec2Sub: "規制対象アイテムの一時預け、定額空港送迎タクシー、空港特急パスの事前手配。",
    sec3Heading: "海外旅行保険・eSIM・遅延補償サポート",
    sec3Sub: "到着直後から使えるデータ通信、医療補償、フライト遅延の補償請求確認。",
    eeatHeading: "航空券予約前に確認すべき3つの手荷物ルール（2026年版）",
    eeat1Title: "1. ベーシックエコノミーとLCCの持ち込み制限",
    eeat1Body: "ライアンエアーやユナイテッド航空（米国内最安運賃）、LCC各社では無料枠が座席下バッグ1個のみの場合があります。搭乗ゲートでの超過料金は事前追加より大幅に高額です。",
    eeat2Title: "2. モバイルバッテリー・リチウム電池の2026年国際規定",
    eeat2Body: "モバイルバッテリーや予備リチウム電池は全世界で預け荷物（受託手荷物）禁止です。必ず機内持ち込み（100Wh以下、国際線は個人あたり最大2個まで・機内充電不可）にしてください。",
    eeat3Title: "3. Kiwi.com 乗り継ぎ（自己乗り継ぎ）の荷物受け取り",
    eeat3Body: "別切り航空券を組み合わせるバーチャル・インターライニングでは、受託手荷物が自動スルーされないのが一般的です。乗継空港で一度荷物を受け取り、入国・税関審査後に再チェックインが必要です。",
    faqHeading: "航空券予約・手荷物に関するよくある質問（2026年）",
    faqSub: "TSA・FAA・IATAおよびEU 261旅客権利に基づく公式ガイド。",
    airlinesHubHeading: "航空会社別 手荷物制限＆航空券ガイド（全25社）",
    airlinesHubSub: "各社の詳細な機内持ち込みサイズ（cm・インチ）とリチウム電池ルールを確認。",
    destinationsHubHeading: "人気渡航先 空港・税関ルール＆格安航空券（全15都市）",
    destinationsHubSub: "入国時の医薬品・食品持込注意点と空港送迎・eSIM情報を確認。",
    airlineRows: [
      { slug: "delta", name: CARRIER_DIMS.delta.name, regionTag: CARRIER_DIMS.delta.tag, personalItem: "座席下収容 (45×35×20 cm)", carryOn: CARRIER_DIMS.delta.carryOn, feeRisk: "低 — Basic運賃でも頭上棚バッグ無料が中心", feeTone: "low" },
      { slug: "united", name: CARRIER_DIMS.united.name, regionTag: CARRIER_DIMS.united.tag, personalItem: CARRIER_DIMS.united.personal, carryOn: CARRIER_DIMS.united.carryOn, feeRisk: "高 — 米国内Basic運賃は大型機内持込不可（ゲート罰金 $35–$65）", feeTone: "high" },
      { slug: "american", name: CARRIER_DIMS.american.name, regionTag: CARRIER_DIMS.american.tag, personalItem: CARRIER_DIMS.american.personal, carryOn: CARRIER_DIMS.american.carryOn, feeRisk: "低 — Basic運賃でも標準キャリーバッグ持込可", feeTone: "low" },
      { slug: "ryanair", name: CARRIER_DIMS.ryanair.name, regionTag: CARRIER_DIMS.ryanair.tag, personalItem: "40×30×20 cm (無料)", carryOn: "55×40×20 cm, 10 kg (優先搭乗)", feeRisk: "高 — Priority未購入時のサイズ超過 €46–€70", feeTone: "high" },
      { slug: "vueling", name: CARRIER_DIMS.vueling.name, regionTag: CARRIER_DIMS.vueling.tag, personalItem: "40×20×30 cm (無料)", carryOn: "55×40×20 cm, 10 kg (有料)", feeRisk: "高 — Basic運賃は座席下バッグのみ無料", feeTone: "high" },
      { slug: "iberia", name: CARRIER_DIMS.iberia.name, regionTag: CARRIER_DIMS.iberia.tag, personalItem: CARRIER_DIMS.iberia.personal, carryOn: CARRIER_DIMS.iberia.carryOn, feeRisk: "低 — 10 kgの機内持ち込みが含まれます", feeTone: "low" },
      { slug: "air-france", name: CARRIER_DIMS["air-france"].name, regionTag: CARRIER_DIMS["air-france"].tag, personalItem: CARRIER_DIMS["air-france"].personal, carryOn: "55×35×25 cm (合計12 kg)", feeRisk: "中 — キャリーと身の回り品合計12 kg厳守", feeTone: "medium" },
      { slug: "lufthansa", name: CARRIER_DIMS.lufthansa.name, regionTag: CARRIER_DIMS.lufthansa.tag, personalItem: CARRIER_DIMS.lufthansa.personal, carryOn: CARRIER_DIMS.lufthansa.carryOn, feeRisk: "中 — フランクフルト・ミュンヘンで8 kg計量あり", feeTone: "medium" },
      { slug: "latam", name: CARRIER_DIMS.latam.name, regionTag: CARRIER_DIMS.latam.tag, personalItem: CARRIER_DIMS.latam.personal, carryOn: CARRIER_DIMS.latam.carryOn, feeRisk: "中 — 南米Basic運賃では10 kgキャリーが有料の場合あり", feeTone: "medium" },
      { slug: "ana", name: CARRIER_DIMS.ana.name, regionTag: CARRIER_DIMS.ana.tag, personalItem: "座席下収容", carryOn: CARRIER_DIMS.ana.carryOn, feeRisk: "低 — 10 kgまで機内持ち込み無料", feeTone: "low" },
      { slug: "jal", name: CARRIER_DIMS.jal.name, regionTag: CARRIER_DIMS.jal.tag, personalItem: "座席下収容", carryOn: CARRIER_DIMS.jal.carryOn, feeRisk: "低 — 10 kgまで機内持ち込み無料", feeTone: "low" },
      { slug: "korean-air", name: CARRIER_DIMS["korean-air"].name, regionTag: CARRIER_DIMS["korean-air"].tag, personalItem: CARRIER_DIMS["korean-air"].personal, carryOn: CARRIER_DIMS["korean-air"].carryOn, feeRisk: "中 — エコノミー合計10 kg制限を確認", feeTone: "medium" },
      { slug: "ita-airways", name: CARRIER_DIMS["ita-airways"].name, regionTag: CARRIER_DIMS["ita-airways"].tag, personalItem: CARRIER_DIMS["ita-airways"].personal, carryOn: CARRIER_DIMS["ita-airways"].carryOn, feeRisk: "低 — Economy Lightでも8 kg持ち込み可", feeTone: "low" },
      { slug: "emirates", name: CARRIER_DIMS.emirates.name, regionTag: CARRIER_DIMS.emirates.tag, personalItem: "エコノミーは1個のみ (合計7 kg)", carryOn: CARRIER_DIMS.emirates.carryOn, feeRisk: "中 — エコノミー7 kg制限でカウンター計量あり", feeTone: "medium" },
    ],
    partners: {
      kiwiDesc: "通常の予約サイトに出ない複数航空会社の乗り継ぎ格安ルートを自動検索します。",
      kiwiCta: "Kiwi.comで検索",
      lastMinTitle: "72時間以内の直前割引",
      lastMinDesc: "急な出張や旅行に。直前72時間以内の空席割引チケットをすぐ検索。",
      lastMinCta: "直前運賃を見る",
      countryTitle: "国別ルート探索",
      countryDesc: "出発国と目的国を選び、近隣空港も含めた最安フライトを比較できます。",
      countryCta: "ルートを探す",
      tripDesc: "日本・アジア・欧州の主要キャリアとLCCを日本語決済でスムーズに予約できます。",
      tripCta: "Trip.comで検索",
      storageBadge: "世界500都市+",
      storageTitle: "Radical Storage 荷物預かり",
      storageDesc: "機内持ち込み不可の大型荷物やスーツケースを空港周辺や駅前店舗に安全に一時保管。",
      storageCta: "荷物預かりを予約",
      taxiBadge: "100カ国以上",
      taxiTitle: "Kiwitaxi 空港送迎",
      taxiDesc: "到着ロビーでネームボードお迎え付きの事前定額タクシー。深夜到着や大荷物でも安心。",
      taxiCta: "定額送迎を予約",
      klookBadge: "鉄道・空港特急",
      klookTitle: "Klook 空港鉄道・パス",
      klookDesc: "空港エクスプレス乗車券やICパスを事前購入して到着後の券売機行列をスキップ。",
      klookCta: "鉄道チケットを見る",
      esimBadge: "160カ国対応",
      esimTitle: "Yesim トラベルeSIM",
      esimDesc: "搭乗前にスマホへインストールするだけで着陸直後からローミング不要の高速通信が可能。",
      esimCta: "eSIMを購入",
      insBadge: "即時発行",
      insTitle: "Klook 海外旅行保険",
      insDesc: "海外での急な病気・ケガ、受託手荷物遅延、航空機遅延トラブルに備える旅行保険。",
      insCta: "旅行保険を確認",
      airhelpBadge: "最大 €600",
      airhelpTitle: "AirHelp 遅延補償チェック",
      airhelpDesc: "欧州・国際線での3時間以上の遅延や欠航に対し、EU 261補償対象かを2分で無料診断。",
      airhelpCta: "補償対象を診断",
      tripHotelBadge: "ホテル・空港宿泊",
      tripHotelTitle: "Trip.com 空港・都市ホテル予約",
      tripHotelDesc: "日本・アメリカ・欧州・アジアの主要空港周辺や都心のホテルを無料キャンセル付きプランで比較予約。",
      tripHotelCta: "Trip.comでホテルを見る",
    },
    faqs: [
      {
        q: "2026年のベーシックエコノミー運賃には機内持ち込みスーツケースが含まれますか？",
        a: "航空会社により異なります。ANA、JAL、デルタ、アメリカン航空、イベリア航空などは通常機内持ち込み（頭上棚）を含みますが、ライアンエアー、ブエリング、ユナイテッド航空（米国内Basic）は座席下の小型バッグのみ無料です。"
      },
      {
        q: "Kiwi.comの自己乗り継ぎ（Virtual Interlining）では預け荷物はどうなりますか？",
        a: "提携外キャリアを組み合わせる自己乗り継ぎ便では、預け荷物は自動転送されません。乗り継ぎ空港で一度ターンテーブルから荷物を受け取り、必要に応じて入国・税関審査を経た上で次の便のカウンターで再預けが必要です。"
      },
      {
        q: "LCCや海外便にモバイルバッテリー（パワーバンク）は持ち込めますか？",
        a: "100Wh以下（約27,000mAh）のモバイルバッテリーはすべての航空会社で機内持ち込み可能です（預け入れは厳禁）。2026年のICAO/IATA指針により国際線では1人最大2個・機内での充電禁止が徹底されています。"
      },
      {
        q: "2026年米国国内線・乗り継ぎのREAL IDおよび45ドルTSA ConfirmIDルールとは？",
        a: "米国のTSA保安検査ではREAL ID対応免許証またはパスポートが必要です。2026年2月以降、適合IDを持たない乗客が代替本人確認「TSA ConfirmID」を利用する場合は45ドルの手数料と追加審査時間がかかります。"
      },
      {
        q: "EU 261や米国規定に基づくフライト遅延補償はどのように請求できますか？",
        a: "EU/英国発の便（またはEU航空会社のEU着便）で航空会社都合により3時間以上遅延した場合、EU 261により250〜600ユーロの補償対象となります。米国発着の大幅遅延・欠航では振替を断った場合DOT規定により全額現金返金対象です。"
      }
    ],
    widgetUi: {
      searchTitle: "航空券を検索",
      departureLabel: "出発地",
      departurePlaceholder: "出発都市または空港 (例: 東京 HND)",
      destinationLabel: "目的地",
      destinationPlaceholder: "到着都市または空港 (例: ロンドン LHR)",
      returnLabel: "復路日",
      noReturnPlaceholder: "片道",
      passengersLabel: "人数",
      passengerSingular: "大人 1名",
      passengerPlural: "{n}名",
      searchBtn: "最安値を比較",
      showHotels: "ホテルも表示",
      compareFlightsPill: "航空券を比較",
    },
  },
  fr: {
    metaTitle: "Comparer Vols Pas Chers et Bagages Cabine (2026) | BringOnPlane",
    metaDescription: "Comparez les vols sur 800+ compagnies avec dimensions bagage cabine 2026 (Air France, Ryanair, Lufthansa), frais cachés, batteries lithium et eSIM.",
    keywords: "comparer vols pas chers, bagage cabine dimensions 2026, air france 12 kg cabine, ryanair frais bagage, batterie externe avion",
    crumbLabel: "Comparer Vols",
    heroBadge: "Comparateur de Vols & Sécurité Bagages",
    geoVerifiedBadge: "Vérifié : Décembre 2026 · TSA · FAA · IATA · EASA",
    h1: "Comparez les Vols Pas Chers et les Règles Bagages avant de Réserver",
    intro: "Trouvez les meilleurs billets sur plus de 800 compagnies, vérifiez la taille exacte du bagage cabine pour éviter les frais de porte d'embarquement et préparez vos batteries lithium.",
    widgetSkeletonText: "Chargement du comparateur de vols multi-compagnies…",
    offlineTitle: "Hors ligne — Tableau des bagages et checklist disponibles",
    offlineBody: "La recherche de tarifs en direct nécessite internet, mais le tableau comparatif 2026 ci-dessous et votre checklist enregistrée restent 100 % accessibles en mode avion.",
    offlineTableBtn: "Voir tableau cabine",
    offlineChecklistBtn: "Ouvrir ma checklist",
    compareTableHeading: "Comparatif 2026 : Bagages Cabine et Risque de Supplément",
    compareTableSub: "Vérifiez si le tarif de base inclut un bagage cabine en coffre ou seulement un sac sous le siège.",
    thAirline: "Compagnie",
    thPersonalItem: "Accessoire personnel",
    thCarryOn: "Bagage cabine",
    thFeeRisk: "Risque tarif de base",
    thAction: "Tarifs",
    compareFaresCta: "Comparer →",
    sec1Heading: "Comparateur de Billets d'Avion et Offres Express",
    sec1Sub: "Combinaisons multi-compagnies, départs sous 72h et vols internationaux.",
    sec2Heading: "Consignes Bagages et Transferts Aéroport",
    sec2Sub: "Déposez vos bagages encombrants près du terminal ou réservez votre taxi à prix fixe.",
    sec3Heading: "Assurance Voyage, eSIM et Indemnisation Vol",
    sec3Sub: "Données mobiles dès l'atterrissage, assurance santé et réclamation EU 261.",
    eeatHeading: "Vérifications Essentielles avant l'Achat du Billet (2026)",
    eeat1Title: "1. Tarif Basic vs Bagage Cabine Inclus",
    eeat1Body: "Sur Ryanair, Vueling, easyJet, Wizz Air ou United (vols intérieurs US), le tarif de base n'inclut qu'un petit sac sous le siège. Ajouter une valise cabine dès la réservation coûte bien moins cher qu'en porte d'embarquement.",
    eeat2Title: "2. Batteries Externes & Limite Internationale ICAO 2026",
    eeat2Body: "Les batteries au lithium et power banks sont strictement interdits en soute dans le monde entier. Gardez-les en cabine (≤ 100Wh ; plafond 2026 de 2 unités sur les vols internationaux sans recharge à bord).",
    eeat3Title: "3. Escales Virtuelles (Virtual Interlining) sur Kiwi.com",
    eeat3Body: "Sur les billets combinant deux compagnies sans accord, le bagage en soute n'est pas transféré automatiquement. Récupérez votre valise au tapis bagages et réenregistrez-la pour le second vol.",
    faqHeading: "FAQ Vol, Bagages et Indemnisation (2026)",
    faqSub: "Réponses directes alignées sur les standards EASA, IATA, TSA et EU 261.",
    airlinesHubHeading: "Règles Bagages & Billets par Compagnie (25 Transporteurs)",
    airlinesHubSub: "Dimensions exactes, franchises accessoire personnel et politiques batteries.",
    destinationsHubHeading: "Aéroports Populaires, Douanes & Vols Pas Chers (15 Villes)",
    destinationsHubSub: "Rappels douaniers à l'arrivée, eSIM et liaisons aéroport-centre.",
    airlineRows: [
      { slug: "delta", name: CARRIER_DIMS.delta.name, regionTag: CARRIER_DIMS.delta.tag, personalItem: "Sous le siège (45×35×20 cm)", carryOn: CARRIER_DIMS.delta.carryOn, feeRisk: "Faible — Valise cabine incluse en Basic Economy", feeTone: "low" },
      { slug: "united", name: CARRIER_DIMS.united.name, regionTag: CARRIER_DIMS.united.tag, personalItem: CARRIER_DIMS.united.personal, carryOn: CARRIER_DIMS.united.carryOn, feeRisk: "Élevé — Basic US domestique sans valise en coffre (35–65 $)", feeTone: "high" },
      { slug: "american", name: CARRIER_DIMS.american.name, regionTag: CARRIER_DIMS.american.tag, personalItem: CARRIER_DIMS.american.personal, carryOn: CARRIER_DIMS.american.carryOn, feeRisk: "Faible — Valise cabine gratuite même en Basic Economy", feeTone: "low" },
      { slug: "ryanair", name: CARRIER_DIMS.ryanair.name, regionTag: CARRIER_DIMS.ryanair.tag, personalItem: "40×30×20 cm (Gratuit)", carryOn: "55×40×20 cm, 10 kg (Priorité)", feeRisk: "Élevé — Option Priorité requise ; 46–70 € en porte", feeTone: "high" },
      { slug: "vueling", name: CARRIER_DIMS.vueling.name, regionTag: CARRIER_DIMS.vueling.tag, personalItem: "40×20×30 cm (Gratuit)", carryOn: "55×40×20 cm, 10 kg (Payant)", feeRisk: "Élevé — Tarif Basic limité au sac sous le siège", feeTone: "high" },
      { slug: "iberia", name: CARRIER_DIMS.iberia.name, regionTag: CARRIER_DIMS.iberia.tag, personalItem: CARRIER_DIMS.iberia.personal, carryOn: CARRIER_DIMS.iberia.carryOn, feeRisk: "Faible — Bagage cabine 10 kg inclus", feeTone: "low" },
      { slug: "air-france", name: CARRIER_DIMS["air-france"].name, regionTag: CARRIER_DIMS["air-france"].tag, personalItem: CARRIER_DIMS["air-france"].personal, carryOn: "55×35×25 cm (12 kg combinés)", feeRisk: "Moyen — Poids total cabine + accessoire limité à 12 kg", feeTone: "medium" },
      { slug: "lufthansa", name: CARRIER_DIMS.lufthansa.name, regionTag: CARRIER_DIMS.lufthansa.tag, personalItem: CARRIER_DIMS.lufthansa.personal, carryOn: CARRIER_DIMS.lufthansa.carryOn, feeRisk: "Moyen — Pesée fréquente à 8 kg à Francfort et Munich", feeTone: "medium" },
      { slug: "latam", name: CARRIER_DIMS.latam.name, regionTag: CARRIER_DIMS.latam.tag, personalItem: CARRIER_DIMS.latam.personal, carryOn: CARRIER_DIMS.latam.carryOn, feeRisk: "Moyen — Tarif Basic Amérique du Sud exclut parfois les 10 kg", feeTone: "medium" },
      { slug: "ana", name: CARRIER_DIMS.ana.name, regionTag: CARRIER_DIMS.ana.tag, personalItem: "Sous le siège", carryOn: CARRIER_DIMS.ana.carryOn, feeRisk: "Faible — 10 kg inclus gratuitement", feeTone: "low" },
      { slug: "jal", name: CARRIER_DIMS.jal.name, regionTag: CARRIER_DIMS.jal.tag, personalItem: "Sous le siège", carryOn: CARRIER_DIMS.jal.carryOn, feeRisk: "Faible — 10 kg inclus gratuitement", feeTone: "low" },
      { slug: "korean-air", name: CARRIER_DIMS["korean-air"].name, regionTag: CARRIER_DIMS["korean-air"].tag, personalItem: CARRIER_DIMS["korean-air"].personal, carryOn: CARRIER_DIMS["korean-air"].carryOn, feeRisk: "Moyen — Poids combiné cabine de 10 kg en Éco", feeTone: "medium" },
      { slug: "ita-airways", name: CARRIER_DIMS["ita-airways"].name, regionTag: CARRIER_DIMS["ita-airways"].tag, personalItem: CARRIER_DIMS["ita-airways"].personal, carryOn: CARRIER_DIMS["ita-airways"].carryOn, feeRisk: "Faible — Valise 8 kg incluse en Economy Light", feeTone: "low" },
      { slug: "emirates", name: CARRIER_DIMS.emirates.name, regionTag: CARRIER_DIMS.emirates.tag, personalItem: "1 seule pièce (Éco)", carryOn: CARRIER_DIMS.emirates.carryOn, feeRisk: "Moyen — Limite stricte de 7 kg en classe Économique", feeTone: "medium" },
    ],
    partners: {
      kiwiDesc: "L'interligne virtuelle déniche des correspondances économiques invisibles sur les moteurs classiques.",
      kiwiCta: "Chercher sur Kiwi.com",
      lastMinTitle: "Vols Dernière Minute",
      lastMinDesc: "Départ sous 72 heures ? Repérez les sièges invendus à tarif réduit.",
      lastMinCta: "Voir les offres 72h",
      countryTitle: "Pays à Pays",
      countryDesc: "Explorez les meilleures combinaisons entre aéroports de deux pays.",
      countryCta: "Explorer les routes",
      tripDesc: "Réservation instantanée sur les compagnies d'Europe, d'Amérique et d'Asie.",
      tripCta: "Chercher sur Trip.com",
      storageBadge: "500+ Villes",
      storageTitle: "Consigne Radical Storage",
      storageDesc: "Stockez vos valises ou objets refusés en cabine près des terminaux et gares.",
      storageCta: "Réserver une consigne",
      taxiBadge: "100+ Pays",
      taxiTitle: "Transfert Kiwitaxi",
      taxiDesc: "Chauffeur privé avec accueil pancarte et tarif fixe connu d'avance.",
      taxiCta: "Réserver un taxi",
      klookBadge: "Trains Express",
      klookTitle: "Billets de Train Klook",
      klookDesc: "Réservez navettes ferroviaires et pass métro avant d'atterrir.",
      klookCta: "Voir billets trains",
      esimBadge: "160+ Pays",
      esimTitle: "eSIM Voyage Yesim",
      esimDesc: "Activez un forfait 4G/5G eSIM sans carte SIM physique ni frais d'itinérance.",
      esimCta: "Activer une eSIM",
      insBadge: "Police Rapide",
      insTitle: "Assurance Voyage Klook",
      insDesc: "Protection médicale, retard de bagages et annulation internationale.",
      insCta: "Voir l'assurance",
      airhelpBadge: "Jusqu'à 600 €",
      airhelpTitle: "Indemnisation AirHelp",
      airhelpDesc: "Vérifiez gratuitement en 2 minutes votre droit à indemnisation EU 261 jusqu'à 600 €.",
      airhelpCta: "Tester mon vol",
      tripHotelBadge: "Hôtels & Séjours",
      tripHotelTitle: "Hôtels Aéroport & Centre Trip.com",
      tripHotelDesc: "Réservez des hôtels proches des terminaux ou en centre-ville aux États-Unis, au Royaume-Uni, en Europe et en Asie.",
      tripHotelCta: "Voir les hôtels Trip.com",
    },
    faqs: [
      {
        q: "Le tarif Basic Economy inclut-il un bagage cabine en 2026 ?",
        a: "Cela dépend de la compagnie : Air France, Delta, American Airlines, Iberia et ITA Airways incluent un bagage en coffre, tandis que Ryanair, Vueling, easyJet et United (US domestique Basic) n'incluent qu'un petit sac sous le siège."
      },
      {
        q: "Comment fonctionnent les bagages avec le virtual interlining de Kiwi.com ?",
        a: "Sur les trajets en correspondance autonome (self-transfer), les bagages enregistrés ne suivent pas d'un vol à l'autre. Vous devez récupérer votre valise en zone d'arrivée, passer la douane si nécessaire puis la réenregistrer."
      },
      {
        q: "Peut-on emporter une batterie externe (power bank) sur les vols low-cost ?",
        a: "Oui, les power banks de moins de 100Wh sont autorisés uniquement en cabine sur Ryanair, Vueling et toute compagnie IATA, et strictement interdits en soute (plafond 2026 de 2 batteries sur les vols internationaux)."
      },
      {
        q: "Quelles sont les règles US REAL ID et TSA ConfirmID à 45 $ en 2026 ?",
        a: "Pour les vols intérieurs aux États-Unis, il faut un permis REAL ID ou un passeport valide. Sans pièce conforme, la vérification TSA ConfirmID est facturée 45 $ depuis février 2026 et allonge le contrôle."
      },
      {
        q: "Comment réclamer une indemnisation EU 261 ou US DOT en cas de retard ?",
        a: "Pour tout vol au départ de l'UE/Royaume-Uni (ou arrivant en UE sur compagnie européenne) avec plus de 3 heures de retard imputable au transporteur, EU 261 prévoit 250 € à 600 €. Aux États-Unis, le DOT impose un remboursement intégral en cas d'annulation refusée."
      }
    ],
    widgetUi: {
      searchTitle: "Rechercher un Vol",
      departureLabel: "Départ",
      departurePlaceholder: "Ville ou aéroport de départ",
      destinationLabel: "Destination",
      destinationPlaceholder: "Ville ou aéroport d'arrivée",
      returnLabel: "Retour",
      noReturnPlaceholder: "Aller simple",
      passengersLabel: "Passagers",
      passengerSingular: "1 passager",
      passengerPlural: "{n} passagers",
      searchBtn: "Comparer les Vols",
      showHotels: "Afficher hôtels",
      compareFlightsPill: "Comparer les vols",
    },
  },
  de: {
    metaTitle: "Günstige Flüge & Handgepäck-Regeln Vergleichen (2026) | BringOnPlane",
    metaDescription: "Vergleiche Flüge bei 800+ Airlines inkl. 2026 Handgepäck-Maßen (Lufthansa 8 kg, Ryanair, Eurowings), Basic-Economy-Gebühren, Powerbank-Regeln & EU261.",
    keywords: "günstige flüge vergleichen, handgepäck regeln 2026, lufthansa 8 kg handgepäck, ryanair tasche maße, powerbank flugzeug",
    crumbLabel: "Flüge buchen",
    heroBadge: "Flugvergleich & Handgepäck-Sicherheit",
    geoVerifiedBadge: "Geprüft: Dezember 2026 · TSA · FAA · IATA · EASA",
    h1: "Günstige Flüge Suchen & Handgepäck-Regeln Vorab Vergleichen",
    intro: "Vergleiche Flugpreise von über 800 Airlines, prüfe exakte Kabinenmaße und Gewichtsgrenzen vor der Basic-Buchung und vermeide teure Gate-Nachzahlungen.",
    widgetSkeletonText: "Live-Flugsuche über 800+ Airlines wird geladen…",
    offlineTitle: "Offline-Modus — Handgepäck-Tabelle & Checkliste aktiv",
    offlineBody: "Für aktuelle Flugpreise wird Internet benötigt, aber unsere Handgepäck-Vergleichstabelle 2026 unten und deine gespeicherte Packliste bleiben im Flugmodus vollständig nutzbar.",
    offlineTableBtn: "Zur Gepäcktabelle",
    offlineChecklistBtn: "Offline-Checkliste",
    compareTableHeading: "2026 Handgepäck- & Gebührenrisiko-Vergleich vor Buchung",
    compareTableSub: "Prüfe Maße für den persönlichen Gegenstand, Kabinengewicht und Gate-Risiko.",
    thAirline: "Airline",
    thPersonalItem: "Persönlicher Gegenstand",
    thCarryOn: "Handgepäck-Limit",
    thFeeRisk: "Basic-Gebührenrisiko",
    thAction: "Preise",
    compareFaresCta: "Preise prüfen →",
    sec1Heading: "Flugpreisvergleich & Last-Minute-Deals",
    sec1Sub: "Kombinationstarife über Kiwi.com, 72h-Restplätze und Länder-Routen.",
    sec2Heading: "Gepäckaufbewahrung & Flughafentransfers",
    sec2Sub: "Koffer sicher am Bahnhof/Flughafen verstauen oder Taxi zum Festpreis buchen.",
    sec3Heading: "Reiseschutz, eSIM & Fluggastrechte",
    sec3Sub: "Sofort mobiles Internet nach Landung, Auslandsschutz und EU-261-Prüfung.",
    eeatHeading: "Wichtige Gepäck-Checks vor der Flugbuchung (2026)",
    eeat1Title: "1. Basic Economy vs. Kabinenkoffer inklusive",
    eeat1Body: "Billigflieger wie Ryanair, Wizz Air, Vueling oder United Basic (USA-Inland) erlauben kostenlos nur eine kleine Tasche unter dem Vordersitz. Online nachbuchen spart meist 50 % gegenüber dem Gate.",
    eeat2Title: "2. Powerbanks & 2026 ICAO-2-Stück-Grenze",
    eeat2Body: "Lithium-Akkus und Powerbanks sind weltweit im Aufgabegepäck verboten. Transportiere sie ausschließlich im Handgepäck (≤ 100Wh, ab 2026 international max. 2 Powerbanks, kein Laden an Bord).",
    eeat3Title: "3. Gepäcktransfer bei Kiwi.com Virtual Interlining",
    eeat3Body: "Bei getrennten Tickets ohne Airline-Partnerschaft wird Aufgabegepäck nicht durchgecheckt. Koffer am Gepäckband abholen, durch den Zoll gehen und am zweiten Schalter neu einchecken.",
    faqHeading: "Häufige Fragen zu Flügen & Handgepäck (2026)",
    faqSub: "Direkte Antworten nach aktuellen EASA-, IATA-, TSA- und EU-261-Standards.",
    airlinesHubHeading: "Handgepäck- & Ticket-Ratgeber nach Airline (25 Airlines)",
    airlinesHubSub: "Alle Maße in cm/Zoll, 100Wh-Akku-Hinweise und direkte Flugsuche.",
    destinationsHubHeading: "Top-Reiseziele: Zollhinweise & Günstige Flüge (15 Städte)",
    destinationsHubSub: "Wichtige Einreisebestimmungen, Flughafentransfers und lokale Tarife.",
    airlineRows: [
      { slug: "delta", name: CARRIER_DIMS.delta.name, regionTag: CARRIER_DIMS.delta.tag, personalItem: "Unter Vordersitz (45×35×20 cm)", carryOn: CARRIER_DIMS.delta.carryOn, feeRisk: "Niedrig — Basic Economy enthält meist Handgepäckkoffer", feeTone: "low" },
      { slug: "united", name: CARRIER_DIMS.united.name, regionTag: CARRIER_DIMS.united.tag, personalItem: CARRIER_DIMS.united.personal, carryOn: CARRIER_DIMS.united.carryOn, feeRisk: "Hoch — US Basic Economy schließt Trolley aus (35–65 $ Gate)", feeTone: "high" },
      { slug: "american", name: CARRIER_DIMS.american.name, regionTag: CARRIER_DIMS.american.tag, personalItem: CARRIER_DIMS.american.personal, carryOn: CARRIER_DIMS.american.carryOn, feeRisk: "Niedrig — Kabinenkoffer im Basic-Tarif inklusive", feeTone: "low" },
      { slug: "ryanair", name: CARRIER_DIMS.ryanair.name, regionTag: CARRIER_DIMS.ryanair.tag, personalItem: "40×30×20 cm (Gratis)", carryOn: "55×40×20 cm, 10 kg (Priority)", feeRisk: "Hoch — Priority nötig; 46–70 € Gate-Strafe bei Übergröße", feeTone: "high" },
      { slug: "vueling", name: CARRIER_DIMS.vueling.name, regionTag: CARRIER_DIMS.vueling.tag, personalItem: "40×20×30 cm (Gratis)", carryOn: "55×40×20 cm, 10 kg (Aufpreis)", feeRisk: "Hoch — Im Basic-Tarif nur Tasche unter dem Sitz", feeTone: "high" },
      { slug: "iberia", name: CARRIER_DIMS.iberia.name, regionTag: CARRIER_DIMS.iberia.tag, personalItem: CARRIER_DIMS.iberia.personal, carryOn: CARRIER_DIMS.iberia.carryOn, feeRisk: "Niedrig — 10 kg Kabinenkoffer enthalten", feeTone: "low" },
      { slug: "air-france", name: CARRIER_DIMS["air-france"].name, regionTag: CARRIER_DIMS["air-france"].tag, personalItem: CARRIER_DIMS["air-france"].personal, carryOn: "55×35×25 cm (12 kg gesamt)", feeRisk: "Mittel — Gesamtgewicht beider Gepäckstücke max. 12 kg", feeTone: "medium" },
      { slug: "lufthansa", name: CARRIER_DIMS.lufthansa.name, regionTag: CARRIER_DIMS.lufthansa.tag, personalItem: CARRIER_DIMS.lufthansa.personal, carryOn: CARRIER_DIMS.lufthansa.carryOn, feeRisk: "Mittel — Strenge 8-kg-Kontrollen in FRA und MUC", feeTone: "medium" },
      { slug: "latam", name: CARRIER_DIMS.latam.name, regionTag: CARRIER_DIMS.latam.tag, personalItem: CARRIER_DIMS.latam.personal, carryOn: CARRIER_DIMS.latam.carryOn, feeRisk: "Mittel — Südamerika-Basic-Tarif ohne 10-kg-Trolley", feeTone: "medium" },
      { slug: "ana", name: CARRIER_DIMS.ana.name, regionTag: CARRIER_DIMS.ana.tag, personalItem: "Unter Vordersitz", carryOn: CARRIER_DIMS.ana.carryOn, feeRisk: "Niedrig — 10 kg Kabinengepäck kostenlos", feeTone: "low" },
      { slug: "jal", name: CARRIER_DIMS.jal.name, regionTag: CARRIER_DIMS.jal.tag, personalItem: "Unter Vordersitz", carryOn: CARRIER_DIMS.jal.carryOn, feeRisk: "Niedrig — 10 kg Kabinengepäck kostenlos", feeTone: "low" },
      { slug: "korean-air", name: CARRIER_DIMS["korean-air"].name, regionTag: CARRIER_DIMS["korean-air"].tag, personalItem: CARRIER_DIMS["korean-air"].personal, carryOn: CARRIER_DIMS["korean-air"].carryOn, feeRisk: "Mittel — 10 kg Gesamtgewicht in Economy beachten", feeTone: "medium" },
      { slug: "ita-airways", name: CARRIER_DIMS["ita-airways"].name, regionTag: CARRIER_DIMS["ita-airways"].tag, personalItem: CARRIER_DIMS["ita-airways"].personal, carryOn: CARRIER_DIMS["ita-airways"].carryOn, feeRisk: "Niedrig — 8 kg Kabinenkoffer im Economy Light inklusive", feeTone: "low" },
      { slug: "emirates", name: CARRIER_DIMS.emirates.name, regionTag: CARRIER_DIMS.emirates.tag, personalItem: "Nur 1 Stück (Economy)", carryOn: CARRIER_DIMS.emirates.carryOn, feeRisk: "Mittel — Strenges 7-kg-Limit in Economy", feeTone: "medium" },
    ],
    partners: {
      kiwiDesc: "Virtuelles Interlining kombiniert günstige Flüge verschiedener Airlines zu einer Route.",
      kiwiCta: "Bei Kiwi.com suchen",
      lastMinTitle: "Last-Minute-Flüge",
      lastMinDesc: "Abflug in unter 72 Stunden? Finde stark reduzierte Restplätze weltweit.",
      lastMinCta: "72h-Deals prüfen",
      countryTitle: "Land-zu-Land-Suche",
      countryDesc: "Vergleiche flexible Flugrouten zwischen zwei Ländern inkl. Nachbarflughäfen.",
      countryCta: "Routen entdecken",
      tripDesc: "Direkte Buchung für Europa, Asien und globale Linienflüge mit Gepäckoptionen.",
      tripCta: "Bei Trip.com suchen",
      storageBadge: "500+ Städte",
      storageTitle: "Radical Storage",
      storageDesc: "Koffer sicher nahe Flughafen oder Hauptbahnhof lagern, wenn die Tasche nicht in die Kabine darf.",
      storageCta: "Schließfach buchen",
      taxiBadge: "100+ Länder",
      taxiTitle: "Kiwitaxi Flughafentransfer",
      taxiDesc: "Privater Abholservice mit Namensschild am Terminal zum garantierten Festpreis.",
      taxiCta: "Transfer buchen",
      klookBadge: "Bahn & Express",
      klookTitle: "Klook Bahntickets",
      klookDesc: "Flughafen-Expresszüge und Nahverkehrspässe vor Abflug digital sichern.",
      klookCta: "Zugtickets ansehen",
      esimBadge: "160+ Länder",
      esimTitle: "Yesim Reise-eSIM",
      esimDesc: "Mobiles Datenpaket vor dem Start aktivieren und sofort nach der Landung online sein.",
      esimCta: "eSIM aktivieren",
      insBadge: "Sofortschutz",
      insTitle: "Klook Reiseversicherung",
      insDesc: "Auslandskrankenschutz, Gepäckverlustschutz und Stornoversicherung.",
      insCta: "Schutz prüfen",
      airhelpBadge: "Bis zu 600 €",
      airhelpTitle: "AirHelp Entschädigung",
      airhelpDesc: "Kostenlos in 2 Minuten prüfen, ob dir bis zu 600 € nach EU 261 zustehen.",
      airhelpCta: "Anspruch prüfen",
      tripHotelBadge: "Hotels & Aufenthalte",
      tripHotelTitle: "Trip.com Flughafen- & Stadthotels",
      tripHotelDesc: "Flughafenhotels und geprüfte Unterkünfte in Deutschland, den USA, Großbritannien, Europa und Asien flexibel buchen.",
      tripHotelCta: "Hotels auf Trip.com prüfen",
    },
    faqs: [
      {
        q: "Enthält Basic Economy 2026 einen Kabinenkoffer?",
        a: "Je nach Airline unterschiedlich: Lufthansa, Delta, American Airlines, Iberia und ITA Airways inkludieren Handgepäck für das Gepäckfach. Ryanair, Vueling, Wizz Air und United (US-Inland) erlauben gratis nur eine Tasche unter dem Sitz."
      },
      {
        q: "Wie läuft der Gepäcktransfer bei Kiwi.com Virtual Interlining ab?",
        a: "Bei getrennten Einzeltickets wird Aufgabegepäck in der Regel nicht durchgecheckt. Du musst deinen Koffer am Umsteigeflughafen vom Band holen, ggf. durch den Zoll bringen und beim nächsten Schalter neu einchecken."
      },
      {
        q: "Darf eine Powerbank auf Billigfliegern mit ins Flugzeug?",
        a: "Ja, Powerbanks unter 100Wh sind bei Ryanair, EasyJet & Co. im Handgepäck erlaubt, im Aufgabegepäck jedoch streng verboten. Ab 2026 begrenzen ICAO/IATA internationale Flüge auf maximal 2 Powerbanks pro Person."
      },
      {
        q: "Was gilt 2026 für US REAL ID & 45 $ TSA ConfirmID auf US-Flügen?",
        a: "Für US-Inlandsflüge ist eine REAL-ID-konforme US-Lizenz oder ein Reisepass Pflicht. Wer ohne konformes Dokument reist, kann gegen 45 $ Gebühr (seit Feb. 2026) die alternative TSA-ConfirmID-Prüfung mit längerer Wartezeit nutzen."
      },
      {
        q: "Wie beantrage ich Entschädigung bei Verspätung nach EU 261 oder US-Recht?",
        a: "Ab 3 Stunden Ankunftsverspätung bei EU-/UK-Abflügen (oder EU-Airline bei Einreise) stehen dir 250–600 € nach EU 261 zu, sofern kein außergewöhnlicher Umstand vorliegt. In den USA besteht bei erheblichen Störungen Anspruch auf volle Erstattung."
      }
    ],
    widgetUi: {
      searchTitle: "Flüge suchen",
      departureLabel: "Abflug",
      departurePlaceholder: "Abflugort oder Flughafen",
      destinationLabel: "Zielort",
      destinationPlaceholder: "Zielstadt oder Flughafen",
      returnLabel: "Rückflug",
      noReturnPlaceholder: "Nur Hinflug",
      passengersLabel: "Reisende",
      passengerSingular: "1 Reisender",
      passengerPlural: "{n} Reisende",
      searchBtn: "Flüge vergleichen",
      showHotels: "Hotels anzeigen",
      compareFlightsPill: "Flüge vergleichen",
    },
  },
  pt: {
    metaTitle: "Comparar Voos Baratos e Bagagem de Mão (2026) | BringOnPlane",
    metaDescription: "Compare voos em 800+ companhias com medidas 2026 de bagagem de mão (LATAM, Air France, Ryanair), risco de taxas, power banks e eSIM.",
    keywords: "comparar voos baratos, bagagem de mao medidas 2026, latam bagagem de mao, kiwi conexoes bagagem, power bank aviao",
    crumbLabel: "Passagens Aéreas",
    heroBadge: "Central de Passagens e Segurança de Bagagem",
    geoVerifiedBadge: "Verificado: Dezembro 2026 · TSA · FAA · IATA · ANAC",
    h1: "Pesquise e Compare Voos Baratos com Regras de Bagagem Claras",
    intro: "Compare tarifas em mais de 800 companhias, confira o limite de bagagem de mão e item pessoal antes de escolher a tarifa Light/Basic e evite multas no portão de embarque.",
    widgetSkeletonText: "Carregando buscador de passagens em tempo real…",
    offlineTitle: "Modo Offline — Tabela de bagagem e checklist disponíveis",
    offlineBody: "A pesquisa de preços ao vivo exige internet, mas a tabela comparativa 2026 abaixo e o seu checklist salvo funcionam 100% em Modo Avião. O buscador recarrega ao reconectar.",
    offlineTableBtn: "Ver tabela de cabine",
    offlineChecklistBtn: "Abrir checklist offline",
    compareTableHeading: "Comparativo 2026 de Bagagem de Mão e Risco de Taxa na Tarifa Básica",
    compareTableSub: "Veja dimensões do item pessoal e risco de cobrança antes de emitir sua passagem.",
    thAirline: "Companhia",
    thPersonalItem: "Item Pessoal",
    thCarryOn: "Mala de Mão",
    thFeeRisk: "Risco Tarifa Light / Basic",
    thAction: "Preços",
    compareFaresCta: "Comparar →",
    sec1Heading: "Comparadores de Voos e Ofertas de Última Hora",
    sec1Sub: "Conexões entre companhias diferentes, voos em 72h e rotas internacionais.",
    sec2Heading: "Guarda-Volumes e Traslados de Aeroporto",
    sec2Sub: "Guarde malas extras perto do aeroporto ou reserve táxi privado com preço fixo.",
    sec3Heading: "Seguro Viagem, eSIM e Indenização de Voo",
    sec3Sub: "Internet móvel ao pousar, seguro médico e checagem de compensação por atraso.",
    eeatHeading: "Checagens Obrigatórias Antes de Comprar Passagens (2026)",
    eeat1Title: "1. Tarifa Light / Basic vs Mala de Cabine Grátis",
    eeat1Body: "Na LATAM (tarifas Basic regionais), Ryanair, Vueling e United (EUA), apenas a mochila sob o assento é gratuita. Adicionar mala no site custa menos da metade do valor cobrado no portão.",
    eeat2Title: "2. Power Banks e Baterias de Lítio em Voos Internacionais",
    eeat2Body: "Carregadores portáteis (power banks) nunca podem ir na mala despachada. Leve na bagagem de mão (até 100Wh livre; limite internacional ICAO 2026 de 2 unidades sem recarregar no voo).",
    eeat3Title: "3. Bagagem em Conexões Kiwi.com Virtual Interlining",
    eeat3Body: "Em bilhetes separados, as companhias não transferem malas automaticamente. Retire a bagagem na esteira durante a conexão e despache novamente para o próximo trecho.",
    faqHeading: "Perguntas Frequentes sobre Voos e Bagagem (2026)",
    faqSub: "Respostas diretas baseadas nas normas IATA, TSA, FAA e EU 261.",
    airlinesHubHeading: "Regras de Bagagem e Passagens por Companhia (25 Empresas)",
    airlinesHubSub: "Consulte medidas exatas em cm e polegadas, baterias e links de pesquisa.",
    destinationsHubHeading: "Destinos Populares: Alfândega e Voos Baratos (15 Cidades)",
    destinationsHubSub: "Alertas alfandegários, eSIM internacional e passagens econômicas.",
    airlineRows: [
      { slug: "delta", name: CARRIER_DIMS.delta.name, regionTag: CARRIER_DIMS.delta.tag, personalItem: "Sob o assento (45×35×20 cm)", carryOn: CARRIER_DIMS.delta.carryOn, feeRisk: "Baixo — Basic Economy inclui mala de mão na maioria das rotas", feeTone: "low" },
      { slug: "united", name: CARRIER_DIMS.united.name, regionTag: CARRIER_DIMS.united.tag, personalItem: CARRIER_DIMS.united.personal, carryOn: CARRIER_DIMS.united.carryOn, feeRisk: "Alto — Basic Economy nos EUA exclui mala de rodinha (US$ 35–65)", feeTone: "high" },
      { slug: "american", name: CARRIER_DIMS.american.name, regionTag: CARRIER_DIMS.american.tag, personalItem: CARRIER_DIMS.american.personal, carryOn: CARRIER_DIMS.american.carryOn, feeRisk: "Baixo — Mala de mão de cabine incluída sem taxa extra", feeTone: "low" },
      { slug: "ryanair", name: CARRIER_DIMS.ryanair.name, regionTag: CARRIER_DIMS.ryanair.tag, personalItem: "40×30×20 cm (Grátis)", carryOn: "55×40×20 cm, 10 kg (Priority)", feeRisk: "Alto — Exige Priority; multa €46–€70 no portão", feeTone: "high" },
      { slug: "vueling", name: CARRIER_DIMS.vueling.name, regionTag: CARRIER_DIMS.vueling.tag, personalItem: "40×20×30 cm (Grátis)", carryOn: "55×40×20 cm, 10 kg (Pago)", feeRisk: "Alto — Tarifa Basic dá direito apenas à bolsa sob o assento", feeTone: "high" },
      { slug: "iberia", name: CARRIER_DIMS.iberia.name, regionTag: CARRIER_DIMS.iberia.tag, personalItem: CARRIER_DIMS.iberia.personal, carryOn: CARRIER_DIMS.iberia.carryOn, feeRisk: "Baixo — Mala de 10 kg incluída na tarifa Básica", feeTone: "low" },
      { slug: "air-france", name: CARRIER_DIMS["air-france"].name, regionTag: CARRIER_DIMS["air-france"].tag, personalItem: CARRIER_DIMS["air-france"].personal, carryOn: "55×35×25 cm (12 kg total)", feeRisk: "Médio — Soma da mala + bolsa não pode passar de 12 kg", feeTone: "medium" },
      { slug: "lufthansa", name: CARRIER_DIMS.lufthansa.name, regionTag: CARRIER_DIMS.lufthansa.tag, personalItem: CARRIER_DIMS.lufthansa.personal, carryOn: CARRIER_DIMS.lufthansa.carryOn, feeRisk: "Médio — Pesagem rígida de 8 kg em Frankfurt e Munique", feeTone: "medium" },
      { slug: "latam", name: CARRIER_DIMS.latam.name, regionTag: CARRIER_DIMS.latam.tag, personalItem: CARRIER_DIMS.latam.personal, carryOn: CARRIER_DIMS.latam.carryOn, feeRisk: "Médio — Tarifas Basic selecionadas excluem mala de 10 kg no bagageiro", feeTone: "medium" },
      { slug: "ana", name: CARRIER_DIMS.ana.name, regionTag: CARRIER_DIMS.ana.tag, personalItem: "Sob o assento", carryOn: CARRIER_DIMS.ana.carryOn, feeRisk: "Baixo — Mala de 10 kg inclusa gratuitamente", feeTone: "low" },
      { slug: "jal", name: CARRIER_DIMS.jal.name, regionTag: CARRIER_DIMS.jal.tag, personalItem: "Sob o assento", carryOn: CARRIER_DIMS.jal.carryOn, feeRisk: "Baixo — Mala de 10 kg inclusa gratuitamente", feeTone: "low" },
      { slug: "korean-air", name: CARRIER_DIMS["korean-air"].name, regionTag: CARRIER_DIMS["korean-air"].tag, personalItem: CARRIER_DIMS["korean-air"].personal, carryOn: CARRIER_DIMS["korean-air"].carryOn, feeRisk: "Médio — Limite combinado de 10 kg em Econômica", feeTone: "medium" },
      { slug: "ita-airways", name: CARRIER_DIMS["ita-airways"].name, regionTag: CARRIER_DIMS["ita-airways"].tag, personalItem: CARRIER_DIMS["ita-airways"].personal, carryOn: CARRIER_DIMS["ita-airways"].carryOn, feeRisk: "Baixo — Mala de 8 kg inclusa no Economy Light", feeTone: "low" },
      { slug: "emirates", name: CARRIER_DIMS.emirates.name, regionTag: CARRIER_DIMS.emirates.tag, personalItem: "Apenas 1 volume (Econômica)", carryOn: CARRIER_DIMS.emirates.carryOn, feeRisk: "Médio — Limite rigoroso de 7 kg em Econômica", feeTone: "medium" },
    ],
    partners: {
      kiwiDesc: "A interline virtual combina passagens de companhias independentes para tarifas mais baixas.",
      kiwiCta: "Buscar no Kiwi.com",
      lastMinTitle: "Voos de Última Hora",
      lastMinDesc: "Embarque nas próximas 72 horas? Veja assentos com desconto imediato.",
      lastMinCta: "Ver Ofertas 72h",
      countryTitle: "País para País",
      countryDesc: "Explore conexões flexíveis entre dois países comparando aeroportos próximos.",
      countryCta: "Explorar Rotas",
      tripDesc: "Emissão rápida em companhias das Américas, Europa e Ásia.",
      tripCta: "Buscar no Trip.com",
      storageBadge: "500+ Cidades",
      storageTitle: "Guarda-Volumes Radical Storage",
      storageDesc: "Guarde malas pesadas ou itens bloqueados na cabine próximo a terminais e estações.",
      storageCta: "Reservar Guarda-Volumes",
      taxiBadge: "100+ Países",
      taxiTitle: "Traslado Kiwitaxi",
      taxiDesc: "Motorista privado no desembarque com placa com seu nome e valor fixo.",
      taxiCta: "Reservar Táxi",
      klookBadge: "Trens e Metrô",
      klookTitle: "Passes de Trem Klook",
      klookDesc: "Garanta expressos do aeroporto e passes ferroviários sem filas.",
      klookCta: "Ver Passes de Trem",
      esimBadge: "160+ Países",
      esimTitle: "eSIM Internacional Yesim",
      esimDesc: "Instale internet móvel internacional no celular antes do embarque.",
      esimCta: "Ativar eSIM Viagem",
      insBadge: "Apólice Digital",
      insTitle: "Seguro Viagem Klook",
      insDesc: "Assistência médica internacional, extravio de bagagem e cancelamento.",
      insCta: "Ver Seguro Viagem",
      airhelpBadge: "Até €600",
      airhelpTitle: "Indenização AirHelp",
      airhelpDesc: "Descubra gratuitamente se o atraso de +3h dá direito a até €600 pela regra EU 261.",
      airhelpCta: "Checar Indenização",
      tripHotelBadge: "Hotéis e Estadias",
      tripHotelTitle: "Hotéis e Estadias Trip.com",
      tripHotelDesc: "Compare hotéis próximos ao aeroporto ou no centro nos EUA, Europa, Reino Unido e Ásia com cancelamento grátis.",
      tripHotelCta: "Ver Hotéis no Trip.com",
    },
    faqs: [
      {
        q: "A tarifa Basic Economy inclui mala de mão em 2026?",
        a: "Varia conforme a companhia: Delta, American Airlines, Iberia e ITA Airways incluem mala no bagageiro superior. Já Ryanair, Vueling, United (doméstico EUA) e tarifas Basic selecionadas da LATAM permitem gratuitamente apenas a mochila sob o assento."
      },
      {
        q: "Como funciona a bagagem em conexões Virtual Interlining da Kiwi.com?",
        a: "Em bilhetes separados (self-transfer), as malas despachadas não são transferidas automaticamente. Retire a bagagem na esteira da escala, passe pela alfândega se for viagem internacional e faça novo despacho antes do segundo voo."
      },
      {
        q: "Posso levar power bank ou bateria de lítio em companhias low-cost?",
        a: "Sim, baterias externas até 100Wh são permitidas exclusivamente na bagagem de mão (inclusive Ryanair e Vueling) e proibidas no despacho. Regras internacionais ICAO 2026 limitam a 2 unidades por passageiro."
      },
      {
        q: "O que exige a regra US REAL ID e TSA ConfirmID (US$ 45) nos EUA em 2026?",
        a: "Passageiros adultos em voos domésticos nos EUA precisam de carteira REAL ID ou passaporte válido. Sem documento compatível, o caminho alternativo TSA ConfirmID cobra US$ 45 (desde fev. 2026) com inspeção adicional."
      },
      {
        q: "Como pedir indenização por atraso pela norma EU 261 ou EUA?",
        a: "Voos saindo da UE/Reino Unido (ou chegando à UE por companhia europeia) com atraso de 3+ horas por falha operacional pagam €250–€600 pela EU 261. Nos EUA, o DOT garante reembolso integral caso recuse remarcação em cancelamentos."
      }
    ],
    widgetUi: {
      searchTitle: "Buscar Passagens",
      departureLabel: "Origem",
      departurePlaceholder: "Cidade ou aeroporto de partida",
      destinationLabel: "Destino",
      destinationPlaceholder: "Cidade ou aeroporto de chegada",
      returnLabel: "Volta",
      noReturnPlaceholder: "Somente ida",
      passengersLabel: "Passageiros",
      passengerSingular: "1 passageiro",
      passengerPlural: "{n} passageiros",
      searchBtn: "Comparar Voos",
      showHotels: "Mostrar hotéis",
      compareFlightsPill: "Comparar voos",
    },
  },
  ko: {
    metaTitle: "저가 항공권 비교 및 기내 반입 수하물 규정 (2026) | BringOnPlane",
    metaDescription: "800개 이상 항공사의 최저가 항공권 비교 및 대한항공·LCC 2026 기내 수하물 크기·무게, 보조배터리 반입 규정, Kiwi 환승 수하물 안내를 확인하세요.",
    keywords: "저가 항공권 비교, 기내 반입 수하물 규정 2026, 대한항공 기내 수하물, 보조배터리 비행기, 키위닷컴 환승 수하물",
    crumbLabel: "항공권 비교",
    heroBadge: "항공권 비교 · 수하물 안전 허브",
    geoVerifiedBadge: "최종 확인: 2026년 12월 · TSA · FAA · IATA · EASA",
    h1: "기내 수하물 규정을 확인하며 최저가 항공권 비교·예약",
    intro: "800여 항공사의 실시간 운임을 비교하고, 베이직 이코노미·LCC 예약 전 개인 휴대품 크기, 기내 수하물 무게, 보조배터리 규정을 한눈에 점검하세요.",
    widgetSkeletonText: "실시간 다중 항공사 항공권 검색기를 불러오는 중…",
    offlineTitle: "오프라인 상태 — 수하물 비교표 및 체크리스트 사용 가능",
    offlineBody: "실시간 운임 조회는 인터넷 연결이 필요하지만, 아래 2026 항공사 기내 수하물 비교표와 저장된 짐 싸기 체크리스트는 비행기 모드에서도 100% 작동합니다.",
    offlineTableBtn: "기내 수하물 표 보기",
    offlineChecklistBtn: "오프라인 체크리스트",
    compareTableHeading: "2026 예매 전 주요 항공사 기내 수하물 및 추가 요금 리스크 비교",
    compareTableSub: "탑승구 추가 수하물 요금을 막기 위해 무료 개인 휴대품과 선반 수하물 기준을 먼저 확인하세요.",
    thAirline: "항공사",
    thPersonalItem: "개인 휴대품 규격",
    thCarryOn: "기내 반입 허용량",
    thFeeRisk: "저가/베이직 운임 주의",
    thAction: "운임 비교",
    compareFaresCta: "요금 비교 →",
    sec1Heading: "항공권 최저가 비교 및 직전 특가",
    sec1Sub: "이종 항공사 결합 환승(Virtual Interlining), 72시간 내 출발 특가 및 국가별 탐색.",
    sec2Heading: "공항 수하물 보관 · 픽업 차량 · 철도 패스",
    sec2Sub: "기내 반입 불가 물품 보관, 정액제 공항 택시 사전 예약, 공항철도 티켓.",
    sec3Heading: "해외 eSIM · 여행자 보험 · 지연 보상 조회",
    sec3Sub: "착륙 즉시 모바일 데이터 사용, 의료·수하물 보험, 항공편 지연 보상 확인.",
    eeatHeading: "항공권 예매 전 필수 수하물 안전 체크 (2026)",
    eeat1Title: "1. 베이직 이코노미 & LCC 기내 캐리어 포함 여부",
    eeat1Body: "라이언에어, 부엘링, 유나이티드 항공(미국 국내선 Basic) 등은 좌석 밑 작은 가방 1개만 무료입니다. 예매 단계에서 수하물을 미리 추가하면 탑승구 현장 결제보다 최대 60% 저렴합니다.",
    eeat2Title: "2. 보조배터리·리튬 배터리 2026 국제 반입 규정",
    eeat2Body: "모든 항공사에서 보조배터리와 여분 리튬 배터리는 위탁 수하물 반입이 엄격히 금지됩니다. 100Wh 이하 제품만 기내에 직접 소지하세요(2026 ICAO 국제선 최대 2개·기내 충전 금지).",
    eeat3Title: "3. Kiwi.com 결합 항공권(Self-transfer) 수하물 환승",
    eeat3Body: "제휴되지 않은 항공사를 묶은 별도 티켓 여정에서는 위탁 수하물이 자동 연결되지 않습니다. 경유 공항 수하물 수취대에서 가방을 찾아 입국·세관 통과 후 다시 수속해야 합니다.",
    faqHeading: "항공권 예매 · 기내 수하물 자주 묻는 질문 (2026)",
    faqSub: "TSA·FAA·IATA·EU 261 공식 기준에 기반한 핵심 답변.",
    airlinesHubHeading: "항공사별 기내 수하물 규정 & 항공권 페이지 (25개사)",
    airlinesHubSub: "항공사를 선택해 정확한 cm·인치 규격, 보조배터리 규정 및 운임을 확인하세요.",
    destinationsHubHeading: "인기 취항지 공항 세관 주의사항 & 특가 항공권 (15개 도시)",
    destinationsHubSub: "국가별 의약품·식품 반입 규정 및 현지 공항 교통 정보를 확인하세요.",
    airlineRows: [
      { slug: "delta", name: CARRIER_DIMS.delta.name, regionTag: CARRIER_DIMS.delta.tag, personalItem: "좌석 밑 수납 (45×35×20 cm)", carryOn: CARRIER_DIMS.delta.carryOn, feeRisk: "낮음 — Basic 운임에도 대부분 기내 캐리어 포함", feeTone: "low" },
      { slug: "united", name: CARRIER_DIMS.united.name, regionTag: CARRIER_DIMS.united.tag, personalItem: CARRIER_DIMS.united.personal, carryOn: CARRIER_DIMS.united.carryOn, feeRisk: "높음 — 미국 국내 Basic은 기내 캐리어 불포함 ($35–$65 게이트 수수료)", feeTone: "high" },
      { slug: "american", name: CARRIER_DIMS.american.name, regionTag: CARRIER_DIMS.american.tag, personalItem: CARRIER_DIMS.american.personal, carryOn: CARRIER_DIMS.american.carryOn, feeRisk: "낮음 — Basic 운임도 기내 캐리어 무료 포함", feeTone: "low" },
      { slug: "ryanair", name: CARRIER_DIMS.ryanair.name, regionTag: CARRIER_DIMS.ryanair.tag, personalItem: "40×30×20 cm (무료)", carryOn: "55×40×20 cm, 10 kg (Priority)", feeRisk: "높음 — Priority 미선택 시 게이트에서 €46–€70 부과", feeTone: "high" },
      { slug: "vueling", name: CARRIER_DIMS.vueling.name, regionTag: CARRIER_DIMS.vueling.tag, personalItem: "40×20×30 cm (무료)", carryOn: "55×40×20 cm, 10 kg (유료)", feeRisk: "높음 — Basic 운임은 좌석 밑 가방만 무료", feeTone: "high" },
      { slug: "iberia", name: CARRIER_DIMS.iberia.name, regionTag: CARRIER_DIMS.iberia.tag, personalItem: CARRIER_DIMS.iberia.personal, carryOn: CARRIER_DIMS.iberia.carryOn, feeRisk: "낮음 — 10 kg 기내 수하물 기본 포함", feeTone: "low" },
      { slug: "air-france", name: CARRIER_DIMS["air-france"].name, regionTag: CARRIER_DIMS["air-france"].tag, personalItem: CARRIER_DIMS["air-france"].personal, carryOn: "55×35×25 cm (합산 12 kg)", feeRisk: "보통 — 캐리어 + 개인 가방 합산 12 kg 준수 필요", feeTone: "medium" },
      { slug: "lufthansa", name: CARRIER_DIMS.lufthansa.name, regionTag: CARRIER_DIMS.lufthansa.tag, personalItem: CARRIER_DIMS.lufthansa.personal, carryOn: CARRIER_DIMS.lufthansa.carryOn, feeRisk: "보통 — 프랑크푸르트·뮌헨에서 8 kg 무게 검사 잦음", feeTone: "medium" },
      { slug: "latam", name: CARRIER_DIMS.latam.name, regionTag: CARRIER_DIMS.latam.tag, personalItem: CARRIER_DIMS.latam.personal, carryOn: CARRIER_DIMS.latam.carryOn, feeRisk: "보통 — 남미 Basic 운임은 10 kg 선반 가방 제외 가능", feeTone: "medium" },
      { slug: "ana", name: CARRIER_DIMS.ana.name, regionTag: CARRIER_DIMS.ana.tag, personalItem: "좌석 밑 수납", carryOn: CARRIER_DIMS.ana.carryOn, feeRisk: "낮음 — 10 kg 기내 수하물 무료 포함", feeTone: "low" },
      { slug: "jal", name: CARRIER_DIMS.jal.name, regionTag: CARRIER_DIMS.jal.tag, personalItem: "좌석 밑 수납", carryOn: CARRIER_DIMS.jal.carryOn, feeRisk: "낮음 — 10 kg 기내 수하물 무료 포함", feeTone: "low" },
      { slug: "korean-air", name: CARRIER_DIMS["korean-air"].name, regionTag: CARRIER_DIMS["korean-air"].tag, personalItem: CARRIER_DIMS["korean-air"].personal, carryOn: CARRIER_DIMS["korean-air"].carryOn, feeRisk: "보통 — 일반석 휴대품 합산 10 kg 제한 준수", feeTone: "medium" },
      { slug: "ita-airways", name: CARRIER_DIMS["ita-airways"].name, regionTag: CARRIER_DIMS["ita-airways"].tag, personalItem: CARRIER_DIMS["ita-airways"].personal, carryOn: CARRIER_DIMS["ita-airways"].carryOn, feeRisk: "낮음 — Economy Light에도 8 kg 포함", feeTone: "low" },
      { slug: "emirates", name: CARRIER_DIMS.emirates.name, regionTag: CARRIER_DIMS.emirates.tag, personalItem: "일반석 1개 총합 허용", carryOn: CARRIER_DIMS.emirates.carryOn, feeRisk: "보통 — 일반석 7 kg 1개 엄격 적용", feeTone: "medium" },
    ],
    partners: {
      kiwiDesc: "제휴 없는 항공사까지 조합해 숨겨진 최저가 연결 항공권을 찾아줍니다.",
      kiwiCta: "Kiwi.com에서 검색",
      lastMinTitle: "72시간 출발 임박 특가",
      lastMinDesc: "긴급 출장·여행을 위한 72시간 이내 출발 항공권 할인 좌석을 확인하세요.",
      lastMinCta: "임박 특가 보기",
      countryTitle: "국가 간 노선 탐색",
      countryDesc: "출발·도착 국가와 인근 공항 반경까지 비교해 유연한 최저가 여정을 찾습니다.",
      countryCta: "노선 탐색하기",
      tripDesc: "아시아·유럽·미주 항공권을 한국어 결제와 빠른 전자항공권으로 간편 예약.",
      tripCta: "Trip.com에서 검색",
      storageBadge: "500+ 도시",
      storageTitle: "Radical Storage 짐 보관",
      storageDesc: "기내 반입이 어려운 대형 캐리어나 제한 물품을 공항·역 주변 매장에 안전하게 맡기세요.",
      storageCta: "짐 보관 예약",
      taxiBadge: "100+ 국가",
      taxiTitle: "Kiwitaxi 공항 픽업",
      taxiDesc: "입국장 피켓 미팅과 사전 확정 정액 요금으로 심야 도착에도 안전하게 이동하세요.",
      taxiCta: "공항 택시 예약",
      klookBadge: "공항철도 · 패스",
      klookTitle: "Klook 철도·교통 패스",
      klookDesc: "공항 리무진·특급 열차·메트로 패스를 미리 구매해 현장 발권 대기 시간을 줄이세요.",
      klookCta: "교통 패스 보기",
      esimBadge: "160+ 국가",
      esimTitle: "Yesim 해외 여행 eSIM",
      esimDesc: "유심 교체 없이 출국 전 휴대폰에 설치해 도착 즉시 빠른 데이터를 이용하세요.",
      esimCta: "eSIM 활성화",
      insBadge: "즉시 가입",
      insTitle: "Klook 해외여행보험",
      insDesc: "해외 응급 의료비, 수하물 지연·분실, 항공편 취소 보장을 한 번에 준비하세요.",
      insCta: "여행자 보험 보기",
      airhelpBadge: "최대 €600",
      airhelpTitle: "AirHelp 지연 보상 조회",
      airhelpDesc: "유럽·국제선 3시간 이상 지연 또는 결항 시 EU 261 보상금 대상 여부를 2분 만에 무료 확인.",
      airhelpCta: "보상금 조회",
      tripHotelBadge: "호텔 · 공항 숙소",
      tripHotelTitle: "Trip.com 공항 · 도심 호텔 예약",
      tripHotelDesc: "미국·일본·유럽·한국 주요 공항 인근 호텔과 도심 숙소를 무료 취소 옵션과 회원 특가로 바로 비교하세요.",
      tripHotelCta: "Trip.com 호텔 보기",
    },
    faqs: [
      {
        q: "2026년 베이직 이코노미 운임에도 기내 캐리어가 포함되나요?",
        a: "항공사마다 다릅니다. 대한항공·델타·아메리칸항공·이베리아·ITA항공은 베이직에도 선반용 기내 캐리어를 포함하지만, 라이언에어·부엘링·유나이티드(미국 국내 Basic)는 좌석 밑 작은 가방 1개만 무료입니다."
      },
      {
        q: "Kiwi.com 자가 환승(Virtual Interlining) 시 위탁 수하물은 어떻게 처리되나요?",
        a: "별개 항공사 티켓을 조합한 자가 환승 항공권은 수하물이 최종 목적지까지 자동 연결되지 않습니다. 환승 공항 컨베이어 벨트에서 짐을 찾아 입국·세관을 통과한 뒤 다음 항공사 카운터에서 다시 부쳐야 합니다."
      },
      {
        q: "저가항공(LCC)에서도 보조배터리·리튬 배터리를 가져갈 수 있나요?",
        a: "네, 100Wh(약 27,000mAh) 이하 보조배터리는 모든 항공사 기내 반입이 가능하지만 위탁 수하물은 절대 금지입니다. 2026 ICAO/IATA 지침상 국제선 1인 최대 2개까지 기내 소지 가능하며 기내 충전은 금지됩니다."
      },
      {
        q: "2026년 미국 국내선·환승 REAL ID 및 $45 TSA ConfirmID 규정이란 무엇인가요?",
        a: "미국 TSA 보안검색 통과 시 REAL ID 운전면허증이나 유효한 여권이 필수입니다. 2026년 2월부터 적격 신분증이 없는 승객은 45달러 수수료의 선택형 TSA ConfirmID 확인 절차를 거쳐야 하며 추가 대기 시간이 걸립니다."
      },
      {
        q: "EU 261 또는 미국 항공 규정에 따른 항공편 지연 보상은 어떻게 받나요?",
        a: "EU/영국 출발편(또는 유럽 항공사 EU 도착편)이 항공사 귀책으로 3시간 이상 연착되면 EU 261에 따라 250~600유로 보상이 가능합니다. 미국에서는 대폭 지연·결항 시 대체편을 거절하면 DOT 규정상 전액 현금 환불됩니다."
      }
    ],
    widgetUi: {
      searchTitle: "항공권 검색",
      departureLabel: "출발지",
      departurePlaceholder: "출발 도시 또는 공항 (예: 서울 ICN)",
      destinationLabel: "도착지",
      destinationPlaceholder: "도착 도시 또는 공항 (예: 도쿄 HND)",
      returnLabel: "귀국일",
      noReturnPlaceholder: "편도",
      passengersLabel: "인원",
      passengerSingular: "승객 1명",
      passengerPlural: "{n}명",
      searchBtn: "최저가 비교",
      showHotels: "호텔 포함",
      compareFlightsPill: "항공권 비교",
    },
  },
  it: {
    metaTitle: "Confronta Voli Economici e Bagaglio a Mano (2026) | BringOnPlane",
    metaDescription: "Confronta voli su 800+ compagnie con limiti bagaglio a mano 2026 (ITA Airways, Ryanair, Wizz Air), rischi tariffe light, power bank ed eSIM.",
    keywords: "confronta voli economici, bagaglio a mano dimensioni 2026, ita airways bagaglio, ryanair dimensioni borsa, power bank aereo",
    crumbLabel: "Cerca Voli",
    heroBadge: "Hub Voli Economici e Sicurezza Bagagli",
    geoVerifiedBadge: "Verificato: Dicembre 2026 · TSA · FAA · IATA · EASA",
    h1: "Cerca e Confronta Voli Economici con Regole Bagaglio Chiare",
    intro: "Trova le tariffe migliori su oltre 800 compagnie aeree, controlla dimensioni del bagaglio a mano ed articolo personale prima di acquistare tariffe Light e viaggia senza penali al gate.",
    widgetSkeletonText: "Caricamento motore ricerca voli multi-compagnia…",
    offlineTitle: "Modalità Offline — Tabella bagagli e checklist disponibili",
    offlineBody: "La ricerca tariffe live richiede connessione dati, ma la tabella comparativa 2026 qui sotto e la tua checklist salvata restano utilizzabili al 100% in modalità aereo.",
    offlineTableBtn: "Vai alla tabella",
    offlineChecklistBtn: "Apri checklist offline",
    compareTableHeading: "Confronto 2026: Bagaglio a Mano e Rischio Costi Extra",
    compareTableSub: "Controlla borsa sotto il sedile, peso in cabina e rischi prima del pagamento.",
    thAirline: "Compagnia",
    thPersonalItem: "Articolo personale",
    thCarryOn: "Bagaglio a mano",
    thFeeRisk: "Rischio tariffa Base",
    thAction: "Prezzi",
    compareFaresCta: "Confronta →",
    sec1Heading: "Comparazione Voli e Offerte Last-Minute",
    sec1Sub: "Combinazioni multi-vettore, partenze entro 72 ore e ricerche per nazione.",
    sec2Heading: "Deposito Bagagli e Trasferimenti Aeroporto",
    sec2Sub: "Deposita bagagli extra vicino ai terminal o prenota un transfer a tariffa fissa.",
    sec3Heading: "Protezione Viaggio, eSIM e Rimborso Volo",
    sec3Sub: "Dati mobili all'arrivo, copertura sanitaria e verifica indennizzo EU 261.",
    eeatHeading: "Controlli Bagaglio Prima di Prenotare Biglietti (2026)",
    eeat1Title: "1. Tariffa Basic vs Trolley in Cappelliera Incluso",
    eeat1Body: "Su Ryanair, Vueling, Wizz Air o United Basic (voli interni USA) è inclusa gratis solo una borsa sotto il sedile. Aggiungere il trolley online costa molto meno rispetto al gate.",
    eeat2Title: "2. Power Bank e Batterie al Litio (Norme 2026)",
    eeat2Body: "Power bank e batterie al litio sono vietati in stiva su tutte le compagnie. Portali in cabina (≤ 100Wh; massimo 2 power bank sui voli internazionali 2026 senza ricarica a bordo).",
    eeat3Title: "3. Bagagli su Connessioni Virtual Interlining Kiwi.com",
    eeat3Body: "Su itinerari con biglietti separati (self-transfer), il bagaglio registrato non viene trasferito automaticamente: ritira la valigia al nastro, supera la dogana e ripeti il check-in.",
    faqHeading: "FAQ Voli Economici e Bagaglio a Mano (2026)",
    faqSub: "Risposte dirette aggiornate alle linee guida EASA, IATA, TSA e EU 261.",
    airlinesHubHeading: "Guide Bagaglio e Voli per Compagnia (25 Vettori)",
    airlinesHubSub: "Dimensioni esatte in cm/pollici, batterie ammesse e ricerca tariffe.",
    destinationsHubHeading: "Mete Principali: Regole Doganali e Voli Economici (15 Città)",
    destinationsHubSub: "Avvisi doganali all'arrivo, eSIM viaggio e collegamenti aeroportuali.",
    airlineRows: [
      { slug: "delta", name: CARRIER_DIMS.delta.name, regionTag: CARRIER_DIMS.delta.tag, personalItem: "Sotto il sedile (45×35×20 cm)", carryOn: CARRIER_DIMS.delta.carryOn, feeRisk: "Basso — Basic Economy include trolley in cabina", feeTone: "low" },
      { slug: "united", name: CARRIER_DIMS.united.name, regionTag: CARRIER_DIMS.united.tag, personalItem: CARRIER_DIMS.united.personal, carryOn: CARRIER_DIMS.united.carryOn, feeRisk: "Alto — Basic domestica USA esclude trolley (penale $35–$65)", feeTone: "high" },
      { slug: "american", name: CARRIER_DIMS.american.name, regionTag: CARRIER_DIMS.american.tag, personalItem: CARRIER_DIMS.american.personal, carryOn: CARRIER_DIMS.american.carryOn, feeRisk: "Basso — Trolley in cabina gratuito in Basic Economy", feeTone: "low" },
      { slug: "ryanair", name: CARRIER_DIMS.ryanair.name, regionTag: CARRIER_DIMS.ryanair.tag, personalItem: "40×30×20 cm (Gratis)", carryOn: "55×40×20 cm, 10 kg (Priorità)", feeRisk: "Alto — Richiede Priorità; multa €46–€70 al gate", feeTone: "high" },
      { slug: "vueling", name: CARRIER_DIMS.vueling.name, regionTag: CARRIER_DIMS.vueling.tag, personalItem: "40×20×30 cm (Gratis)", carryOn: "55×40×20 cm, 10 kg (A pagamento)", feeRisk: "Alto — Tariffa Basic include solo zaino sotto sedile", feeTone: "high" },
      { slug: "iberia", name: CARRIER_DIMS.iberia.name, regionTag: CARRIER_DIMS.iberia.tag, personalItem: CARRIER_DIMS.iberia.personal, carryOn: CARRIER_DIMS.iberia.carryOn, feeRisk: "Basso — Trolley da 10 kg incluso", feeTone: "low" },
      { slug: "air-france", name: CARRIER_DIMS["air-france"].name, regionTag: CARRIER_DIMS["air-france"].tag, personalItem: CARRIER_DIMS["air-france"].personal, carryOn: "55×35×25 cm (12 kg totali)", feeRisk: "Medio — Peso combinato bagaglio + borsa max 12 kg", feeTone: "medium" },
      { slug: "lufthansa", name: CARRIER_DIMS.lufthansa.name, regionTag: CARRIER_DIMS.lufthansa.tag, personalItem: CARRIER_DIMS.lufthansa.personal, carryOn: CARRIER_DIMS.lufthansa.carryOn, feeRisk: "Medio — Controlli peso a 8 kg a Francoforte e Monaco", feeTone: "medium" },
      { slug: "latam", name: CARRIER_DIMS.latam.name, regionTag: CARRIER_DIMS.latam.tag, personalItem: CARRIER_DIMS.latam.personal, carryOn: CARRIER_DIMS.latam.carryOn, feeRisk: "Medio — Tariffa Basic Sud America esclude trolley 10 kg", feeTone: "medium" },
      { slug: "ana", name: CARRIER_DIMS.ana.name, regionTag: CARRIER_DIMS.ana.tag, personalItem: "Sotto il sedile", carryOn: CARRIER_DIMS.ana.carryOn, feeRisk: "Basso — Trolley 10 kg incluso gratis", feeTone: "low" },
      { slug: "jal", name: CARRIER_DIMS.jal.name, regionTag: CARRIER_DIMS.jal.tag, personalItem: "Sotto il sedile", carryOn: CARRIER_DIMS.jal.carryOn, feeRisk: "Basso — Trolley 10 kg incluso gratis", feeTone: "low" },
      { slug: "korean-air", name: CARRIER_DIMS["korean-air"].name, regionTag: CARRIER_DIMS["korean-air"].tag, personalItem: CARRIER_DIMS["korean-air"].personal, carryOn: CARRIER_DIMS["korean-air"].carryOn, feeRisk: "Medio — Limite combinato 10 kg in Economy", feeTone: "medium" },
      { slug: "ita-airways", name: CARRIER_DIMS["ita-airways"].name, regionTag: CARRIER_DIMS["ita-airways"].tag, personalItem: CARRIER_DIMS["ita-airways"].personal, carryOn: CARRIER_DIMS["ita-airways"].carryOn, feeRisk: "Basso — Trolley 8 kg incluso nella Economy Light", feeTone: "low" },
      { slug: "emirates", name: CARRIER_DIMS.emirates.name, regionTag: CARRIER_DIMS.emirates.tag, personalItem: "1 solo collo (Economy)", carryOn: CARRIER_DIMS.emirates.carryOn, feeRisk: "Medio — Limite rigido 7 kg pesato al check-in", feeTone: "medium" },
    ],
    partners: {
      kiwiDesc: "Il virtual interlining combina tratte di compagnie diverse per trovare tariffe nascoste.",
      kiwiCta: "Cerca su Kiwi.com",
      lastMinTitle: "Voli Last-Minute",
      lastMinDesc: "Partenza entro 72 ore? Trova posti last-minute scontati.",
      lastMinCta: "Offerte entro 72h",
      countryTitle: "Da Paese a Paese",
      countryDesc: "Esplora collegamenti flessibili tra nazioni confrontando aeroporti vicini.",
      countryCta: "Esplora Rotte",
      tripDesc: "Biglietteria rapida su compagnie internazionali europee, americane e asiatiche.",
      tripCta: "Cerca su Trip.com",
      storageBadge: "500+ Città",
      storageTitle: "Deposito Radical Storage",
      storageDesc: "Deposita valigie ingombranti o oggetti vietati in cabina vicino agli aeroporti.",
      storageCta: "Prenota Deposito",
      taxiBadge: "100+ Paesi",
      taxiTitle: "Transfer Kiwitaxi",
      taxiDesc: "Autista privato agli arrivi con cartello nominativo e tariffa fissa garantita.",
      taxiCta: "Prenota Taxi",
      klookBadge: "Treni e Pass",
      klookTitle: "Pass Treni Klook",
      klookDesc: "Acquista in anticipo biglietti per treni aeroportuali ed express ferroviari.",
      klookCta: "Vedi Treni Aeroporto",
      esimBadge: "160+ Paesi",
      esimTitle: "eSIM Viaggio Yesim",
      esimDesc: "Attiva dati mobili sullo smartphone prima della partenza senza costi di roaming.",
      esimCta: "Attiva eSIM",
      insBadge: "Polizza Immediata",
      insTitle: "Assicurazione Klook",
      insDesc: "Copertura medica internazionale, smarrimento bagagli e annullamento viaggio.",
      insCta: "Vedi Polizza",
      airhelpBadge: "Fino a 600 €",
      airhelpTitle: "Indennizzo AirHelp",
      airhelpDesc: "Verifica gratis in 2 minuti se il ritardo oltre 3 ore dà diritto a rimborso EU 261.",
      airhelpCta: "Verifica Rimborso",
      tripHotelBadge: "Hotel & Soggiorni",
      tripHotelTitle: "Hotel Aeroporto e Centro Trip.com",
      tripHotelDesc: "Prenota hotel vicino ai terminal o in centro negli USA, Regno Unito, Italia, Europa e Asia con cancellazione flessibile.",
      tripHotelCta: "Cerca Hotel su Trip.com",
    },
    faqs: [
      {
        q: "La tariffa Basic Economy include il bagaglio a mano nel 2026?",
        a: "Dipende dalla compagnia: ITA Airways, Delta, American Airlines e Iberia includono il trolley in cappelliera nella tariffa base, mentre Ryanair, Vueling, Wizz Air e United (nazionali USA) offrono gratis solo una borsa sotto il sedile."
      },
      {
        q: "Come funziona il trasferimento bagagli con Virtual Interlining su Kiwi.com?",
        a: "Sui biglietti combinati separati (self-transfer), i bagagli da stiva non vengono trasferiti automaticamente al secondo volo. Ritira la valigia al nastro arrivi, supera la dogana se necessario e ripeti il check-in."
      },
      {
        q: "Posso portare power bank o batterie al litio sulle compagnie low-cost?",
        a: "Sì, i power bank sotto i 100Wh vanno esclusivamente nel bagaglio a mano su Ryanair, Vueling e tutte le compagnie IATA, mai in stiva (limite internazionale ICAO 2026 di max 2 unità a persona)."
      },
      {
        q: "Cosa prevedono le regole US REAL ID e TSA ConfirmID da 45 $ nel 2026?",
        a: "Negli aeroporti USA occorre patente REAL ID o passaporto valido per i voli interni. Chi arriva senza documento idoneo può usare dal febbraio 2026 la verifica alternativa TSA ConfirmID da 45 $ con controlli aggiuntivi."
      },
      {
        q: "Come richiedere il rimborso per ritardo volo secondo EU 261 o norme USA?",
        a: "Per voli in partenza da UE/Regno Unito (o in arrivo in UE con vettore europeo) con ritardo superiore a 3 ore imputabile alla compagnia, il regolamento EU 261 riconosce 250–600 €. Negli USA il DOT garantisce rimborso completo se rinunci alla riprotezione."
      }
    ],
    widgetUi: {
      searchTitle: "Cerca Voli",
      departureLabel: "Partenza",
      departurePlaceholder: "Città o aeroporto di partenza",
      destinationLabel: "Destinazione",
      destinationPlaceholder: "Città o aeroporto di arrivo",
      returnLabel: "Ritorno",
      noReturnPlaceholder: "Solo andata",
      passengersLabel: "Passeggeri",
      passengerSingular: "1 passeggero",
      passengerPlural: "{n} passeggeri",
      searchBtn: "Confronta Voli",
      showHotels: "Mostra hotel",
      compareFlightsPill: "Confronta voli",
    },
  },
};
