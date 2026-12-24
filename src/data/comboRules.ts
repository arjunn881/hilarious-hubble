/**
 * Airline- and country-specific rules for the item × airline and item × country
 * pages. Each page combines the item's own TSA verdict with the facts below that
 * actually apply to that item (power banks on Emirates, meat at Australian
 * biosecurity, plug type in Japan…), so every combination says something the
 * main item page doesn't.
 *
 * Facts were checked against airline, customs and aviation-authority guidance
 * in December 2026. Rules change: update `COMBO_RULES_REVIEWED` when you
 * re-verify, and scripts/build-combo-dates.mjs dates each page by when its own rules last changed.
 */

import { getPairFacts } from "./comboFacts";

export const COMBO_RULES_REVIEWED = "2026-12-11";

// ── Item classification ───────────────────────────────────────────────────────

type Flag =
  | "powerBank" | "spareBattery" | "batteryDevice" | "heatingAppliance" | "vape" | "tobacco"
  | "fire" | "alcohol" | "liquid" | "aerosol" | "sharp" | "blunt" | "sports" | "food"
  | "meatDairy" | "produce" | "plantProduct" | "medicine" | "controlledMedicine" | "cbd"
  | "medicalDevice" | "baby" | "babyMilk" | "pets" | "cash" | "documents" | "valuables"
  | "pepperSpray" | "drone" | "knife" | "grooming" | "candle"
  | "instrument" | "garment" | "fragile" | "footwear" | "umbrella"
  | "livePlant" | "natureSouvenir" | "outdoorGear" | "wooden"
  | "firearm" | "fireworks" | "dryIce" | "remains" | "supplement";

const SETS: Partial<Record<Flag, string[]>> = {
  powerBank: ["power-bank", "portable-charger", "battery-pack"],
  spareBattery: ["aa-batteries", "aaa-batteries", "camera-batteries", "camera-battery", "coin-cell-batteries", "lithium-batteries", "rechargeable-batteries"],
  heatingAppliance: ["curling-iron", "hair-straightener", "hair-dryer", "electric-kettle", "heating-pad"],
  vape: ["e-cigarette", "vape", "vape-juice"],
  supplement: ["vitamins", "creatine", "protein-powder"],
  tobacco: ["cigarettes", "cigars", "hookah", "nicotine-pouches", "tobacco"],
  batteryDevice: ["beard-trimmer", "electric-razor"],
  fire: ["lighter", "torch-lighter", "matches", "matchbox", "fire-starter", "camping-stove", "propane-canister", "candles", "lighter-fluid"],
  candle: ["candles"],
  instrument: ["guitar", "violin"],
  garment: ["suit", "wedding-dress"],
  fragile: ["picture-frame", "mug"],
  footwear: ["shoes", "high-heels", "boots", "sneakers"],
  umbrella: ["umbrella"],
  livePlant: ["plants", "seeds"],
  firearm: ["firearms", "ammunition"],
  fireworks: ["fireworks"],
  dryIce: ["dry-ice"],
  remains: ["cremated-remains"],
  natureSouvenir: ["seashells", "sand"],
  outdoorGear: ["boots", "shoes", "sneakers", "tent", "sleeping-bag", "bicycle", "fishing-rod", "golf-clubs", "golf-balls", "hiking-poles", "trekking-poles", "ski-equipment", "snowboard", "ice-skates", "hockey-stick", "tennis-racket", "pickleball-paddle", "skateboard"],
  wooden: ["picture-frame", "guitar", "violin", "baseball-bat", "knitting-needles", "hockey-stick"],
  grooming: ["nail-clippers", "tweezers", "nail-file", "disposable-razor"],
  alcohol: ["beer", "wine", "wine-bottle", "whiskey"],
  liquid: [
    "shampoo", "conditioner", "lotion", "mouthwash", "perfume", "cologne", "hair-gel", "hair-spray", "face-wash",
    "toothpaste", "shaving-cream", "nail-polish", "beard-oil", "dry-shampoo", "baby-lotion", "contact-lens-solution",
    "eye-drops", "cough-syrup", "liquid-medicine", "honey", "hot-sauce", "peanut-butter", "energy-drink", "mascara",
    "cbd-oil", "insulin", "bug-spray", "breast-milk", "baby-milk", "baby-wipes", "deodorant",
    "makeup", "nail-polish-remover", "vape-juice",
  ],
  aerosol: ["hair-spray", "aerosol-insect-repellent", "bug-spray", "dry-shampoo", "shaving-cream", "pepper-spray"],
  sharp: [
    "knife", "pocket-knife", "swiss-army-knife", "utility-knife", "box-cutter", "multi-tool", "scissors", "razor",
    "razor-blades", "safety-razor", "straight-razor", "corkscrew", "screwdriver", "tent-pegs", "tent-stakes",
  ],
  knife: ["knife", "pocket-knife", "swiss-army-knife", "utility-knife", "multi-tool"],
  blunt: ["hammer", "baseball-bat", "dumbbells", "bowling-ball", "hiking-poles", "trekking-poles", "skateboard"],
  sports: ["baseball-bat", "bicycle", "bicycle-helmet", "bowling-ball", "dumbbells", "fishing-rod", "golf-clubs", "hiking-poles", "jump-rope", "skateboard", "tennis-racket", "trekking-poles", "yoga-mat", "sleeping-bag"],
  meatDairy: ["beef-jerky", "sandwich", "pizza", "cat-food", "dog-food", "canned-food", "baby-food", "formula", "baby-formula", "baby-milk", "chocolate", "chocolate-bar", "instant-noodles"],
  produce: ["apples", "bananas", "fruit", "fresh-fruits"],
  plantProduct: ["nuts", "coffee-beans", "spices", "tea-bags"],
  controlledMedicine: ["prescription-medicine", "prescription-pills", "melatonin", "cough-syrup"],
  cbd: ["cbd-oil"],
  medicalDevice: ["inhaler", "epipen", "insulin", "insulin-syringes", "syringes", "thermometer", "face-mask", "contact-lenses", "first-aid-kit", "ice-pack"],
  babyMilk: ["formula", "baby-formula", "baby-milk", "breast-milk", "baby-food"],
  pets: ["fish", "pet-carrier", "leash", "pet-medication", "dog-food", "cat-food", "dog"],
  cash: ["cash", "gift-cards"],
  documents: ["passport", "drivers-license", "boarding-pass", "travel-insurance"],
  valuables: ["gold-ring", "diamond-necklace", "costume-jewelry", "jewelry", "metal-watch", "watch", "smartwatch"],
  pepperSpray: ["pepper-spray"],
  drone: ["drone"],
};

const CATEGORY_FLAGS: Record<string, Flag[]> = {
  Electronics: ["batteryDevice"],
  Food: ["food"],
  Liquids: ["liquid"],
  Medicine: ["medicine"],
  Health: ["medicine"],
  Baby: ["baby"],
  Sports: ["sports"],
  Jewelry: ["valuables"],
};

export function classifyItem(slug: string, category: string): Set<Flag> {
  const flags = new Set<Flag>(CATEGORY_FLAGS[category] ?? []);
  for (const [flag, slugs] of Object.entries(SETS) as [Flag, string[]][]) {
    if (slugs.includes(slug)) flags.add(flag);
  }
  if (flags.has("powerBank") || flags.has("spareBattery") || flags.has("vape")) flags.delete("batteryDevice");
  if (flags.has("alcohol")) flags.add("liquid");
  if (flags.has("meatDairy") || flags.has("produce") || flags.has("plantProduct")) flags.add("food");
  if (flags.has("controlledMedicine") || flags.has("cbd")) flags.add("medicine");
  return flags;
}

// ── Airlines ─────────────────────────────────────────────────────────────────

export interface AirlineProfile {
  slug: string;
  name: string;
  /** Main hubs, used to explain which security and customs rules apply. */
  hubs: string;
  /** Who screens bags on most of this airline's departures. */
  screening: string;
  cabinBag: string;
  cabinWeight: string;
  personalItem: string;
  checked: string;
  powerBanks: string;
  /** Date `powerBanks` was last checked, when later than COMBO_RULES_REVIEWED. */
  powerBanksReviewed?: string;
  pets: string;
  sportsGear: string;
  strollers: string;
  /** Customs rules most passengers meet at the end of the trip. */
  arrivalCustoms: string;
  /** Short label for the cabin-limit card on the page. */
  cabinLimitLabel: string;
  checkedLimitLabel: string;
  officialUrl: string;
}

export const AIRLINES: Record<string, AirlineProfile> = {
  delta: {
    slug: "delta",
    name: "Delta Air Lines",
    hubs: "Atlanta (ATL), Detroit, Minneapolis–St. Paul, Salt Lake City, New York-JFK and Los Angeles",
    screening: "TSA screens every Delta departure from a US airport, so the TSA rules on this page apply at the checkpoint.",
    cabinBag: "one carry-on up to 22 x 14 x 9 in (56 x 35 x 23 cm) plus one personal item",
    cabinWeight: "Delta publishes no carry-on weight limit on most routes; the bag just has to fit the sizer and the bin.",
    personalItem: "a purse, laptop bag or small backpack that fits under the seat in front of you",
    checked: "50 lb (23 kg) per bag in Main Cabin; heavier bags pay overweight fees",
    powerBanks: "Power banks must travel in the cabin, never in checked bags. Delta allows up to two per person, each 100 Wh or less with no exceptions. Keep them under the seat in front of you or in the seatback pocket, not in the overhead bin. Don't recharge them on board, and don't charge devices from them during taxi, take-off or landing.",
    powerBanksReviewed: "2026-12-24",
    pets: "Small cats and dogs can fly in the cabin in an approved carrier for a fee on most Delta flights.",
    sportsGear: "Golf bags, skis and similar sports gear count as a standard checked bag; oversize and overweight fees can apply.",
    strollers: "Strollers and car seats can be checked at the gate or ticket counter free of charge.",
    arrivalCustoms: "On international trips into the US, CBP customs rules apply when you land.",
    cabinLimitLabel: "22 x 14 x 9 in (no published weight limit)",
    checkedLimitLabel: "23 kg (50 lb)",
    officialUrl: "https://www.delta.com/us/en/baggage/overview",
  },
  united: {
    slug: "united",
    name: "United Airlines",
    hubs: "Chicago O'Hare, Denver, Houston, Newark, San Francisco, Washington-Dulles and Los Angeles",
    screening: "TSA screens United departures from US airports, so the TSA rules on this page apply at the checkpoint.",
    cabinBag: "one carry-on up to 22 x 14 x 9 in (56 x 35 x 23 cm) plus one personal item (Basic Economy is personal item only on most routes)",
    cabinWeight: "United publishes no carry-on weight limit on most routes.",
    personalItem: "up to 17 x 10 x 9 in (43 x 25 x 22 cm), stowed under the seat",
    checked: "50 lb (23 kg) per bag in economy",
    powerBanks: "Power banks go in your carry-on only. Keep them within reach, not in the overhead bin. United has allowed up to two larger batteries of 100 to 160 Wh with its approval, and nothing over 160 Wh. From January 1, 2027, IATA airline rules no longer allow power banks over 100 Wh, so bring a smaller one. On international trips, plan on no more than two power banks and no recharging them on board.",
    powerBanksReviewed: "2026-12-24",
    pets: "Small cats and dogs can travel in the cabin in a carrier for a fee on most United flights.",
    sportsGear: "Most sports equipment is accepted as a standard checked bag; oversize and overweight fees can apply.",
    strollers: "Strollers and car seats can be checked free at the ticket counter or gate.",
    arrivalCustoms: "On international trips into the US, CBP customs rules apply when you land.",
    cabinLimitLabel: "22 x 14 x 9 in (no published weight limit)",
    checkedLimitLabel: "23 kg (50 lb)",
    officialUrl: "https://www.united.com/en/us/fly/baggage.html",
  },
  american: {
    slug: "american",
    name: "American Airlines",
    hubs: "Dallas–Fort Worth, Charlotte, Chicago O'Hare, Miami, Philadelphia, Phoenix and New York",
    screening: "TSA screens American Airlines departures from US airports, so the TSA rules on this page apply at the checkpoint.",
    cabinBag: "one carry-on up to 22 x 14 x 9 in (56 x 36 x 23 cm) plus one personal item",
    cabinWeight: "American publishes no carry-on weight limit on most routes.",
    personalItem: "up to 18 x 14 x 8 in (45 x 35 x 20 cm), stowed under the seat",
    checked: "50 lb (23 kg) per bag in economy",
    powerBanks: "Power banks travel in your carry-on only. American allows two per passenger, each 100 Wh or less. Keep them within reach and visible while in use, never in the overhead bin, and don't recharge them from the seat power outlet.",
    powerBanksReviewed: "2026-12-24",
    pets: "Small cats and dogs can travel in the cabin in a carrier for a fee on most American flights.",
    sportsGear: "Most sports equipment counts as a standard checked bag; oversize and overweight fees can apply.",
    strollers: "Strollers and car seats can be checked free at the counter or gate.",
    arrivalCustoms: "On international trips into the US, CBP customs rules apply when you land.",
    cabinLimitLabel: "22 x 14 x 9 in (no published weight limit)",
    checkedLimitLabel: "23 kg (50 lb)",
    officialUrl: "https://www.aa.com/i18n/travel-info/baggage/baggage.jsp",
  },
  lufthansa: {
    slug: "lufthansa",
    name: "Lufthansa",
    hubs: "Frankfurt (FRA) and Munich (MUC)",
    screening: "Departures from Germany are screened under EU aviation-security rules (by the Federal Police at many German airports), so liquids follow the EU 100 ml rule.",
    cabinBag: "one cabin bag up to 55 x 40 x 23 cm plus one small personal item",
    cabinWeight: "8 kg (17.6 lb) for the cabin bag in Economy.",
    personalItem: "up to 40 x 30 x 15 cm",
    checked: "23 kg (50 lb) per bag in Economy, depending on fare",
    powerBanks: "Since January 15, 2026 the Lufthansa Group does not allow using or charging power banks on board. You may carry up to two under 100 Wh, kept on you, in the seat pocket or under the seat, not in the overhead bin.",
    pets: "Cats and dogs up to 8 kg including the carrier can travel in the cabin for a fee.",
    sportsGear: "Sports equipment is booked as special baggage, and a fee may apply depending on route and fare.",
    strollers: "A fully collapsible stroller can usually be taken to the aircraft door free of charge.",
    arrivalCustoms: "Flying into Germany from outside the EU, German customs (Zoll) applies EU allowances and the EU ban on meat and dairy from non-EU countries.",
    cabinLimitLabel: "8 kg (55 x 40 x 23 cm)",
    checkedLimitLabel: "23 kg (50 lb)",
    officialUrl: "https://www.lufthansa.com/us/en/baggage-overview",
  },
  "air-france": {
    slug: "air-france",
    name: "Air France",
    hubs: "Paris-Charles de Gaulle (CDG)",
    screening: "Departures from France are screened under EU aviation-security rules, so liquids follow the EU 100 ml rule.",
    cabinBag: "one cabin bag up to 55 x 35 x 25 cm plus one accessory",
    cabinWeight: "12 kg (26 lb) in total for the cabin bag and accessory in Economy.",
    personalItem: "an accessory such as a handbag or laptop bag, up to 40 x 30 x 15 cm",
    checked: "23 kg (50 lb) per bag in Economy, depending on fare",
    powerBanks: "Air France does not allow using or recharging power banks during the flight. Carry them in the cabin, never in checked bags, and keep them with you and within reach, not in the overhead bin. Plan on no more than two per person; 100 to 160 Wh needs Air France's approval before the trip until December 31, 2026; from January 1, 2027, IATA airline rules no longer allow power banks over 100 Wh.",
    powerBanksReviewed: "2026-12-24",
    pets: "Cats and dogs up to 8 kg including the carrier can travel in the cabin for a fee on most routes.",
    sportsGear: "Sports equipment can count toward your checked allowance or be charged as extra baggage, depending on the item and fare.",
    strollers: "A stroller can be checked free of charge, usually at the aircraft door.",
    arrivalCustoms: "Flying into France from outside the EU, French customs (Douane) applies EU allowances and the EU ban on meat and dairy from non-EU countries.",
    cabinLimitLabel: "12 kg total (55 x 35 x 25 cm)",
    checkedLimitLabel: "23 kg (50 lb)",
    officialUrl: "https://www.airfrance.us/information/bagages",
  },
  "british-airways": {
    slug: "british-airways",
    name: "British Airways",
    hubs: "London Heathrow (LHR) and London Gatwick (LGW)",
    screening: "Departures from UK airports are screened under UK Department for Transport rules; most UK airports apply the 100 ml liquids limit.",
    cabinBag: "one cabin bag up to 56 x 45 x 25 cm plus one smaller handbag or laptop bag",
    cabinWeight: "Each cabin item can weigh up to 23 kg (51 lb), but you must be able to lift it into the locker yourself.",
    personalItem: "up to 40 x 30 x 15 cm",
    checked: "23 kg (51 lb) per bag in Economy, depending on fare",
    powerBanks: "Power banks must be in your hand baggage, not your checked bag. British Airways allows up to two per person, each 100 Wh or less with the capacity printed on it. Keep them in the seat pocket or in a bag under the seat in front, not in the overhead locker, and don't recharge them from the seat power.",
    powerBanksReviewed: "2026-12-24",
    pets: "Pets can't travel in the cabin; only recognised assistance dogs fly with you.",
    sportsGear: "Most sports equipment counts as one item of your checked allowance if it is within weight and size limits.",
    strollers: "A pushchair can be taken to the aircraft door and checked free of charge.",
    arrivalCustoms: "Flying into the UK, Border Force and HMRC apply UK allowances, including the ban on most personal imports of meat and dairy.",
    cabinLimitLabel: "23 kg (56 x 45 x 25 cm)",
    checkedLimitLabel: "23 kg (51 lb)",
    officialUrl: "https://www.britishairways.com/en-gb/information/baggage-essentials",
  },
  ryanair: {
    slug: "ryanair",
    name: "Ryanair",
    hubs: "Dublin, London Stansted and more than 90 other European bases",
    screening: "Ryanair flies from EU and UK airports, so departures are screened under EU or UK aviation-security rules; liquids follow the 100 ml limit at most airports.",
    cabinBag: "one small bag up to 40 x 30 x 20 cm on every fare; a 10 kg wheelie bag (55 x 40 x 20 cm) only with Priority & 2 Cabin Bags",
    cabinWeight: "10 kg (22 lb) for the paid wheelie bag; the free under-seat bag has a size limit only.",
    personalItem: "the free small bag, up to 40 x 30 x 20 cm, under the seat",
    checked: "10 kg or 20 kg (22 or 44 lb) depending on the bag you buy",
    powerBanks: "Power banks must go in the cabin, on your person or in your under-seat bag, never in the overhead locker. Ryanair allows up to two, each 100 Wh or less. You must not recharge a power bank on board, or charge devices from one during taxi, take-off or landing.",
    powerBanksReviewed: "2026-12-24",
    pets: "Pets can't fly with Ryanair; only assistance dogs on certain routes.",
    sportsGear: "Sports equipment is booked and paid as a sports item, up to 20 kg (44 lb).",
    strollers: "Two baby items, such as a stroller and a car seat, can be checked free for each infant.",
    arrivalCustoms: "Within the EU, food and goods for personal use move freely; on UK routes, UK customs and the UK ban on meat and dairy from the EU apply.",
    cabinLimitLabel: "40 x 30 x 20 cm free bag (10 kg paid bag)",
    checkedLimitLabel: "10 or 20 kg (22 or 44 lb)",
    officialUrl: "https://www.ryanair.com/",
  },
  emirates: {
    slug: "emirates",
    name: "Emirates",
    hubs: "Dubai International (DXB)",
    screening: "Most Emirates journeys connect through Dubai, where transfer passengers are screened again under UAE rules, including the 100 ml liquids limit.",
    cabinBag: "one cabin bag up to 55 x 38 x 20 cm in Economy",
    cabinWeight: "7 kg (15 lb) for the Economy cabin bag.",
    personalItem: "a small item such as a handbag or laptop bag",
    checked: "set by fare, usually a weight allowance between 20 kg and 35 kg in Economy",
    powerBanks: "Since October 1, 2025 Emirates does not allow using power banks on board at all. You may carry one power bank of up to 100 Wh in the cabin, in the seat pocket or under the seat in front, not in the overhead bin.",
    powerBanksReviewed: "2026-12-24",
    pets: "Pets can't travel in the cabin; only falcons on some routes and assistance dogs.",
    sportsGear: "Sports equipment is accepted within your checked allowance if it meets size and weight limits.",
    strollers: "A fully collapsible stroller can usually be used to the aircraft door and is checked free.",
    arrivalCustoms: "Arriving in Dubai, UAE customs rules apply; some prescription medicines need approval before you travel.",
    cabinLimitLabel: "7 kg (55 x 38 x 20 cm)",
    checkedLimitLabel: "20–35 kg (by fare)",
    officialUrl: "https://www.emirates.com/us/english/before-you-fly/baggage/",
  },
  "singapore-airlines": {
    slug: "singapore-airlines",
    name: "Singapore Airlines",
    hubs: "Singapore Changi (SIN)",
    screening: "At Singapore Changi, security screening happens at the gate, including for transfer passengers, and liquids follow the 100 ml limit.",
    cabinBag: "one cabin bag up to 115 cm in total (length + width + height) in Economy",
    cabinWeight: "7 kg (15 lb) in Economy.",
    personalItem: "a small item such as a handbag or laptop bag",
    checked: "set by fare, usually a weight allowance of 25 kg to 35 kg in Economy",
    powerBanks: "Since April 1, 2025 Singapore Airlines does not allow charging power banks from the seat USB port or using them to charge devices during the flight. You may carry up to two in the cabin, in the seat pocket or under the seat in front, not in the overhead compartment. Over 100 Wh needs approval first until December 31, 2026; from January 1, 2027, IATA airline rules no longer allow it.",
    powerBanksReviewed: "2026-12-24",
    pets: "Pets can't travel in the cabin; only assistance dogs.",
    sportsGear: "Sports equipment such as golf bags is generally accepted within your checked allowance.",
    strollers: "A collapsible stroller can usually be checked free at the gate.",
    arrivalCustoms: "Arriving in Singapore, ICA and Singapore Customs rules apply, including bans on e-cigarettes and chewing gum.",
    cabinLimitLabel: "7 kg (115 cm total)",
    checkedLimitLabel: "25–35 kg (by fare)",
    officialUrl: "https://www.singaporeair.com/en_UK/us/travel-info/baggage/",
  },
};


/** Practical, airline-specific tips shown on every item × airline page. */
export const AIRLINE_TIPS: Record<string, string[]> = {
  "delta": [
    "Check in from 24 hours before departure in the Fly Delta app, which also shows your bag allowance for the exact fare.",
    "Delta Basic Economy still includes a full-size carry-on, so you don't need to downsize to a personal item.",
    "On full flights, gate agents may ask you to check your carry-on at the gate; keep batteries, medicines and valuables in your personal item so you can pull them out."
  ],
  "united": [
    "Check in from 24 hours before departure in the United app; it shows whether your fare includes a full-size carry-on.",
    "Basic Economy on most United routes allows only a personal item, and a carry-on brought to the gate is charged a fee plus a gate handling charge.",
    "If your carry-on is gate-checked, take out power banks and spare lithium batteries first, since they can't travel in the hold."
  ],
  "american": [
    "Check in from 24 hours before departure in the American Airlines app.",
    "All American fares, including Basic Economy, include one carry-on and one personal item.",
    "If your carry-on is gate-checked, take out power banks and spare lithium batteries first, since they can't travel in the hold."
  ],
  "lufthansa": [
    "Online check-in opens 23 hours before departure.",
    "Economy Light fares include hand baggage only, so anything that has to go in the hold needs a fare with a checked bag or a paid extra bag.",
    "Lufthansa staff may weigh cabin bags at the gate; an 8 kg bag is the limit in Economy."
  ],
  "air-france": [
    "Online check-in opens 30 hours before departure.",
    "Light fares include cabin baggage only; items that must travel in the hold need a fare with a checked bag or a paid extra bag.",
    "The 12 kg Economy cabin limit covers your cabin bag and your accessory together."
  ],
  "british-airways": [
    "Online check-in opens 24 hours before departure.",
    "Basic fares include hand baggage only, so items that must go in the hold need a paid bag or a different fare.",
    "At Heathrow and Gatwick, liquids still need to fit the 100 ml rule in a single clear bag, even at the new scanners."
  ],
  "ryanair": [
    "Online check-in is free from 24 hours before departure (or earlier if you paid for a seat); checking in at the airport costs a fee.",
    "Ryanair checks bag size at the gate, and a bag that doesn't fit the 40 x 30 x 20 cm sizer is charged a gate bag fee and put in the hold.",
    "Because gate bags go in the hold, keep power banks, spare batteries and medicines in a bag you are sure will stay with you."
  ],
  "emirates": [
    "Online check-in opens 48 hours before departure.",
    "In Dubai, transfer passengers pass through security again, so anything bought before your first flight must still meet the 100 ml rule unless it's in a sealed duty-free bag.",
    "Economy checked allowances on Emirates depend on your fare, so check your booking before packing heavy items."
  ],
  "singapore-airlines": [
    "Online check-in opens 48 hours before departure.",
    "At Changi, security screening happens at the boarding gate, so arrive at the gate early and keep liquids and laptops easy to reach.",
    "Checked allowances on Singapore Airlines depend on fare and route; confirm yours in your booking before packing heavy items."
  ]
};

/** Arrival tips shown on every item × country page. */
export const ARRIVAL_TIPS: Record<string, string[]> = {
  "canada": [
    "Visa-exempt visitors flying to Canada need an eTA before boarding.",
    "Declare goods on the primary inspection kiosk or eGate, or ahead of time with the Advance Declaration in the ArriveCAN app at participating airports."
  ],
  "japan": [
    "Fill in the customs declaration on Visit Japan Web before landing to get a QR code for the customs e-gates.",
    "Animal and plant quarantine counters are before customs in the arrivals hall; take any food you are unsure about there."
  ],
  "uk": [
    "Visa-exempt visitors to the UK, including US and EU travellers, need an Electronic Travel Authorisation (ETA) before they fly.",
    "Use the green 'nothing to declare' channel only if every item is within your allowances; otherwise use the red channel or declare online."
  ],
  "germany": [
    "Non-EU travellers are registered in the EU Entry/Exit System (EES) at the border, with fingerprints and a photo on the first entry.",
    "Use the green channel only if everything is within your allowances; otherwise go to the red channel to declare."
  ],
  "france": [
    "Non-EU travellers are registered in the EU Entry/Exit System (EES) at the border, with fingerprints and a photo on the first entry.",
    "Use the green channel only if everything is within your allowances; otherwise go to the red channel to declare."
  ],
  "usa": [
    "Visa Waiver travellers need an approved ESTA before flying to the US.",
    "The free Mobile Passport Control app can speed up CBP inspection at many US airports."
  ],
  "australia": [
    "You must fill in the Incoming Passenger Card and answer the food, plant and animal questions honestly; declaring an item is never penalised, even if it is then taken.",
    "Eligible passport holders can use SmartGates, but declared goods are still inspected by biosecurity officers."
  ],
  "singapore": [
    "Submit the SG Arrival Card online within three days before you arrive.",
    "Goods over your duty-free allowance, including any tobacco, must be declared and taxed using the Customs@SG app or at the red channel."
  ]
};

export interface Note {
  title: string;
  body: string;
}

export interface ComboContent {
  intro: string;
  facts: Array<{ label: string; value: string }>;
  notes: Note[];
  faqs: Array<{ q: string; a: string }>;
}

interface ItemLike {
  slug: string;
  name: string;
  category: string;
  carryOn: { status: string };
  checkedBag: { status: string };
}

const lower = (s: string) => s.toLowerCase();
/** "is" / "are" for item names like "Bananas" vs "Laptop Computer". */
const verb = (name: string) => {
  const n = name.trim().toLowerCase().replace(/\s*\(.*\)$/, "");
  return /(ies|[^su]s)$/.test(n) ? "are" : "is";
};
const possessive = (name: string) => (name.endsWith("s") ? `${name}'` : `${name}'s`);
const statusWord = (s: string) =>
  s === "ALLOWED" ? "allowed" : s === "NOT_ALLOWED" ? "not allowed" : "allowed with restrictions";

/** Airline rules for small instruments, from each airline's own baggage pages (checked 17 Dec 2026). */
const INSTRUMENT_RULES: Record<string, string> = {
  delta: "Delta accepts guitars and smaller instruments like violins as your free carry-on item if they fit in the overhead bin or another approved space, based on space on board; otherwise they can be checked at the gate. Larger instruments can be checked or travel on a full-fare seat you buy for them.",
  united: "Under US law, United must let a small instrument travel as your carry-on if it fits in the overhead bin or under the seat and there is space when you board, so board early. Larger instruments can be checked or travel on a seat you buy.",
  american: "American accepts a small instrument as a carry-on item on a first come, first served basis if it fits in the overhead bin or under the seat. If it doesn't fit, you can buy an extra seat next to yours at the adult fare (not in an exit row).",
  lufthansa: "Lufthansa lets small instruments travel in the cabin only as part of your carry-on allowance, up to 125 cm in total (height + width + length) and 8 kg. Larger instruments need a seat of their own or go in the hold.",
  "air-france": "On Air France a small instrument travels in the cabin as part of your cabin baggage allowance if it fits its size and weight limits. Larger instruments need a seat of their own or go in the hold; check Air France's musical instrument rules before you book.",
  "british-airways": "British Airways allows violins, violas and small wind instruments in cases up to 80 x 45 x 25 cm in the cabin, as part of (not in addition to) your hand baggage allowance. Guitars can't go in the cabin as hand baggage: check them in a hard case or book them a seat, at least 48 hours before the flight.",
  ryanair: "Ryanair carries musical equipment in the cabin only within your cabin bag allowance. If it doesn't fit, buy an extra seat for it (booked under the name EXTRA ITEM SEAT) or check it for a fee.",
  emirates: "Emirates accepts instruments as checked baggage, as cabin baggage within its cabin limits, or on a seat you pay for. There is no extra free allowance for instruments.",
  "singapore-airlines": "Singapore Airlines counts a small instrument such as a violin as cabin baggage within your normal allowance if the case is at most 115 cm in total (length + width + height) and 7 kg. Full-size guitars go in the hold unless you buy an extra seat for them.",
};

/**
 * Airline rules for medicines and medical equipment, from each airline's own
 * medical / accessibility pages and, for US airlines, the US DOT rules in
 * 14 CFR 382.121 and 382.133 (checked 19 Dec 2026). United's own pages could
 * not be read, so United rests on the DOT rules that bind every US airline.
 */
const MED_US_DOT = "Under US Department of Transportation rules (14 CFR 382.121), US airlines must not count assistive devices toward your carry-on limit. That covers canes, crutches, walkers, folding wheelchairs, prescription medicines and the devices needed to give them, such as syringes and auto-injectors, as long as they fit in the overhead bin, under the seat or another approved space.";

interface MedicalRules {
  /** Medicines in general (tablets, liquids, inhalers). */
  medication: string;
  /** Syringes, insulin, insulin pumps, EpiPens and other injectables. */
  injectable: string;
  /** CPAP / BiPAP machines and portable oxygen concentrators. */
  breathing: string;
  /** Crutches, canes and wheelchairs. */
  mobility: string;
}

const MEDICAL_RULES: Record<string, MedicalRules> = {
  delta: {
    medication: "Delta asks you to carry medication in your carry-on, not your checked bag, and lets you carry medications in a separate bag. Delta says assistive devices are not counted as any part of your carry-on allowance, but they must fit in an FAA-approved storage space.",
    injectable: "Delta allows syringes in your carry-on as long as you also carry the medication they are for, with its prescription label. If you used needles on board, tell the flight attendants so they can give you a sharps container. Insulated coolers for medicine go under the seat in front of you.",
    breathing: "To use a CPAP or BiPAP on a Delta flight you need your own battery with 150% of the flight time, whether or not you plan to use it the whole way; you don't need it if you won't use the machine in flight. Some models need the manufacturer's \"RTCA DO-160 Section 21 Cat H\" label. A portable oxygen concentrator needs approval at least 48 hours before domestic and 72 hours before international flights, must fit under the seat in front, and can't be used in exit-row or bulkhead seats. Delta's seat power is not meant for medical devices, and POC batteries can't be charged in flight.",
    mobility: "Delta doesn't count assistive devices such as crutches, canes and folding wheelchairs toward your carry-on allowance. They must fit an FAA-approved storage space, and wheelchairs have priority for onboard stowage.",
  },
  united: {
    medication: MED_US_DOT,
    injectable: `${MED_US_DOT} Keep insulin and other injectables in your carry-on so they don't freeze in the hold.`,
    breathing: "US DOT rules (14 CFR 382.133) let you bring a CPAP or portable oxygen concentrator that carries a manufacturer's label saying it meets FAA requirements (or is one of the FAA-listed concentrator models). The airline may ask you to give notice up to 48 hours before departure, bring fully charged batteries for at least 150% of the flight time and check in up to one hour early; a concentrator also needs a doctor's statement at the airport.",
    mobility: MED_US_DOT,
  },
  american: {
    medication: "American says mobility and medical devices don't count toward carry-on limits; if space is short, or the device isn't needed during the flight, it may have to be checked. Keep prescription medicine in your carry-on in its original packaging.",
    injectable: `${MED_US_DOT} Keep insulin and other injectables in your carry-on so they don't freeze in the hold.`,
    breathing: "American lets you store a CPAP in the cabin without it counting toward your carry-on limits. A portable oxygen concentrator must carry a manufacturer's label saying it meets FAA acceptance criteria, is checked at the gate, and needs batteries for at least 150% of the flight plus connection time, including unexpected delays. It must fit under the seat in front of you for taxi, take-off and landing, and can't be used in exit-row or bulkhead seats. American says not to depend on a power outlet.",
    mobility: "American doesn't count mobility and medical devices toward your carry-on limits. Canes, walkers and other collapsible assistive devices can be stowed in the cabin; if space is limited or the device doesn't fit, it may need to be checked.",
  },
  lufthansa: {
    medication: "Lufthansa recommends carrying a medical certificate for your medicines and keeping them in your carry-on.",
    injectable: "Lufthansa lets you take syringes on board if you need them, and recommends a medical certificate. Pack insulin in your carry-on so it doesn't freeze in the hold: Lufthansa says it is stored at +2 to +8 °C and can travel for up to 24 hours unchilled.",
    breathing: "Lufthansa lets you bring a CPAP on board in addition to your standard carry-on without registering it, or instead of your personal item. To use it in flight, register it in advance with Lufthansa's Medical Operation Centre; it may only run on battery power, with the humidifier off. A portable oxygen concentrator must be an approved model, and the Medical Operation Centre has to confirm it before you fly.",
    mobility: "Lufthansa lets you take your own foldable wheelchair with you. Under EU Regulation 1107/2006, airlines must carry up to two pieces of mobility equipment, such as a wheelchair and crutches, for each passenger with reduced mobility, in addition to medical equipment and at no extra charge, given 48 hours' notice and space on board.",
  },
  "air-france": {
    medication: "Keep medicines in your Air France cabin bag in their original packaging, with the prescription.",
    injectable: "Carry insulin, syringes and auto-injectors in your Air France cabin bag with a prescription or doctor's letter, so the medicine doesn't freeze in the hold and you can show security what it is for.",
    breathing: "Air France's list of regulated items says personal medical devices that run only on external power, including some sleep apnoea machines and oxygen concentrators, can go in the cabin or the hold but can't be used on board. If you need to use a battery-powered CPAP or concentrator in flight, contact Air France's medical service before you book.",
    mobility: "Under EU Regulation 1107/2006, airlines must carry up to two pieces of mobility equipment, such as a wheelchair and crutches, for each passenger with reduced mobility, in addition to medical equipment and at no extra charge, given 48 hours' notice and space on board. Tell Air France about your mobility aids when you book.",
  },
  "british-airways": {
    medication: "British Airways says a bag holding only medical supplies can travel in addition to your free baggage allowance if you carry a letter from a medical professional. Keep insulin and other medicines in your hand baggage in their original packaging with a prescription or doctor's letter.",
    injectable: "British Airways lets you take EpiPens and hypodermic needles in your hand baggage with a doctor's note or prescription, or in checked baggage. Carry insulin in hand baggage in its original packaging, and hand used sharps to the crew for their sharps box.",
    breathing: "British Airways lets you carry a CPAP in the cabin as an extra piece of hand baggage free of charge, and you don't need medical clearance to use it on board. In-seat power, where fitted, gives up to 75 watts and needs a DC adapter, so BA recommends bringing a dry-cell battery. A portable oxygen concentrator must be FAA-approved and counts as part of your hand baggage; using one in flight needs medical clearance (the form is due at least 7 days before short-haul flights) and batteries for 150% of your whole travel time.",
    mobility: "Under UK rules, you can bring up to two mobility items, such as a wheelchair and crutches, free of charge. British Airways also carries medical equipment with no limit on weight or number of items, though some need its permission to go on board.",
  },
  ryanair: {
    medication: "Ryanair lets you carry tablets, capsules, liquid medicines, inhalers, EpiPens and diabetic supplies in your cabin bag without a baggage waiver letter. Other medical supplies carried in addition to your normal bags need a medical equipment baggage waiver letter, and only items on the letter travel free.",
    injectable: "Ryanair allows syringes in the cabin if you need them for medical reasons and carry a doctor's letter. EpiPens and diabetic supplies can go in your cabin bag without a waiver letter.",
    breathing: "A CPAP or BiPAP can go in your Ryanair cabin without notice if it fits in your cabin bag; to carry it in addition to your bag allowance, you need a waiver letter from Ryanair's Assisted Travel team. A portable oxygen concentrator needs Ryanair's prior approval and a Medical Equipment Approval & Baggage Waiver, shown at bag drop or the gate, plus enough charged batteries for the whole flight, as they can't be charged on board.",
    mobility: "Under EU Regulation 1107/2006, airlines must carry up to two pieces of mobility equipment, such as a wheelchair and crutches, for each passenger with reduced mobility, in addition to medical equipment and at no extra charge, given 48 hours' notice and space on board. Tell Ryanair's Assisted Travel team when you book.",
  },
  emirates: {
    medication: "Emirates asks you to carry medication in your cabin baggage. Personal medication can't go in the galley chillers, so bring temperature-sensitive medicine in a medically approved insulated pouch; crew can give you ice.",
    injectable: "Carry insulin, syringes and EpiPens in your Emirates cabin bag with a prescription or doctor's letter. Personal medication can't go in the galley chillers, so use a medically approved insulated pouch; crew can give you ice.",
    breathing: "Emirates says a CPAP doesn't count toward your baggage limit if it is within the size and weight limits, and you can use it at any time except taxi, take-off and landing (not in an exit-row seat). Bring enough fully charged batteries for the journey. A portable oxygen concentrator must be an approved model; bring a signed doctor's statement to check-in and batteries for the whole trip. Spare lithium batteries over 100 Wh need Emirates' approval.",
    mobility: "Emirates lists a fully collapsible wheelchair, braces and crutches among extra baggage that passengers with disabilities can check free of charge.",
  },
  "singapore-airlines": {
    medication: "Singapore Airlines asks you to keep medication in your hand luggage, not your checked bag, with a letter or prescription from your doctor describing your condition and medicines.",
    injectable: "Singapore Airlines requires a prescription or a note from a registered physician to carry syringes or hypodermic needles on board. Keep insulin in your hand luggage, and don't leave used syringes in the seat pocket.",
    breathing: "Singapore Airlines says all CPAP models can be used on board, if the machine fits under the seat in front of you. An FAA-approved portable oxygen concentrator can be used too. For either, bring a gel or dry battery for at least 150% of the flight time (15 hours for a 10-hour flight), contact the airline at least 48 hours before you fly with a medical certificate, and check in 2 to 3 hours early. Bulkhead and exit-row seats aren't available, and your own oxygen bottle isn't allowed.",
    mobility: "Singapore Airlines lets you carry one extra item free of charge on top of your cabin allowance, which can be a walking stick, a pair of crutches or other prosthetic devices you depend on.",
  },
};

const MEDICATION_SLUGS = ["ibuprofen", "acetaminophen", "melatonin", "prescription-pills", "prescription-medicine", "liquid-medicine", "cough-syrup", "nasal-spray", "eye-drops", "pill-organizer", "inhaler"];
const INJECTABLE_SLUGS = ["insulin", "insulin-syringes", "syringes", "epipen", "ozempic", "insulin-pump"];
const BREATHING_SLUGS = ["cpap-machine", "portable-oxygen-concentrator"];
const MOBILITY_SLUGS = ["crutches", "wheelchair"];

/** Airline-specific medical notes for one item, or none. */
function airlineMedicalNotes(slug: string, a: AirlineProfile): Note[] {
  const r = MEDICAL_RULES[a.slug];
  if (!r) return [];
  if (BREATHING_SLUGS.includes(slug)) return [{ title: `CPAP and oxygen concentrators on ${a.name}`, body: r.breathing }];
  if (INJECTABLE_SLUGS.includes(slug)) return [{ title: `Insulin, syringes and injectables on ${a.name}`, body: r.injectable }];
  if (MOBILITY_SLUGS.includes(slug)) return [{ title: `Mobility aids on ${a.name}`, body: r.mobility }];
  if (MEDICATION_SLUGS.includes(slug)) return [{ title: `Carrying medicine on ${a.name}`, body: r.medication }];
  return [];
}

/**
 * Airlines that accept Apple's Find My "Share Item Location" links for delayed
 * bags: Apple newsroom (Nov 2024) and the January 2026 list of 36 airlines.
 * Ryanair and Emirates were not on that list (checked 19 Dec 2026).
 */
const SHARE_ITEM_LOCATION = new Set(["delta", "united", "american", "lufthansa", "air-france", "british-airways", "singapore-airlines"]);
const TRACKER_SLUGS = ["airtag"];

function trackerNote(a: AirlineProfile): Note {
  const how = "In the Find My app (iOS 18.2 or later), create a Share Item Location link and give it to the baggage desk; the airline's baggage team sees a live map, and the link stops when you get the bag back or after seven days.";
  return SHARE_ITEM_LOCATION.has(a.slug)
    ? { title: `Using an AirTag to find a delayed ${a.name} bag`, body: `${a.name} is one of the airlines that accept Apple's Share Item Location links for delayed bags. ${how}` }
    : { title: `Using an AirTag to find a delayed ${a.name} bag`, body: `${a.name} was not on the January 2026 list of airlines that accept Apple's Share Item Location links, so if a bag goes missing, give the baggage desk the location Find My shows you, with a screenshot and its time, when you file the report.` };
}

/** Airline-specific guidance for one item. */
export { possessive };

export function getAirlineContent(item: ItemLike, airlineSlug: string): ComboContent | undefined {
  const a = AIRLINES[airlineSlug];
  if (!a) return undefined;
  const f = classifyItem(item.slug, item.category);
  const name = lower(item.name);
  const notes: Note[] = [];

  notes.push({ title: `Security screening on ${a.name} flights`, body: a.screening });

  if (f.has("powerBank") || f.has("spareBattery")) {
    notes.push({ title: `${a.name} power bank and spare battery rules`, body: `${a.powerBanks} Spare lithium batteries follow the same idea on every airline: carry-on only, terminals taped or in their own pouch, up to 100 Wh each without approval.` });
  } else if (f.has("batteryDevice")) {
    notes.push({ title: `Lithium batteries in ${name} on ${a.name}`, body: `Devices with built-in batteries are best kept in your ${a.name} carry-on. If one goes in a checked bag, switch it fully off and protect it from being turned on. If you carry a power bank to charge it: ${a.powerBanks}` });
  } else if (f.has("vape")) {
    notes.push({ title: `${a.name} rules for vapes`, body: `E-cigarettes and vapes are allowed only in the cabin or on your person, never in checked bags, and you can't use or charge them on board. ${a.powerBanks.split(".")[0]}.` });
  }

  if (f.has("heatingAppliance")) {
    notes.push({ title: "Heating appliances", body: `Cordless heated tools powered by lithium or butane cartridges are restricted. Corded ${name}s travel in either bag; let them cool and pack them in a heat-resistant pouch.` });
  }

  if (f.has("alcohol")) {
    notes.push({ title: `Alcohol on ${a.name}`, body: `In checked bags you can carry up to 5 litres per person of drinks between 24% and 70% alcohol in unopened retail packaging; above 70% is banned. In the cabin, bottles over 100 ml only pass security if bought after screening in a sealed duty-free bag. ${a.name} doesn't let you drink your own alcohol on board.` });
  } else if (f.has("liquid")) {
    notes.push({ title: `Liquids in your ${a.name} cabin bag`, body: `On ${a.name} departures, containers over 100 ml (3.4 oz) go in checked baggage unless they are medicines, baby food or bought after security. Pack all small containers in one clear, resealable 1-litre bag.` });
  }

  if (f.has("candle")) {
    notes.push({ title: `Candles on ${a.name}`, body: `Solid wax candles can go in your ${a.name} cabin bag or checked bag. TSA does not allow gel candles in carry-on in any size, so on flights from the US they go in checked baggage. Never light a candle on board.` });
  } else if (f.has("fire")) {
    notes.push({ title: `Lighters and matches on ${a.name}`, body: `International rules allow one small cigarette lighter or one book of safety matches, carried on your person, not in a bag. Torch (jet) lighters, strike-anywhere matches and fuel canisters are not allowed on ${a.name} in any bag.` });
  }
  if (f.has("tobacco")) {
    notes.push({ title: `Smoking products on ${a.name}`, body: `Smoking and nicotine use other than pouches or gum aren't allowed on any ${a.name} flight. Duty-free tobacco limits depend on where you land: ${a.arrivalCustoms}` });
  }

  if (f.has("sharp")) {
    notes.push({ title: `Sharp items on ${a.name}`, body: `On US departures TSA bans knives and loose razor blades of any length in carry-on bags, while tools under 7 inches are allowed. Most airports outside the US ban blades over 6 cm in the cabin. Anything not allowed goes in checked baggage, sheathed or wrapped. The rules of your departure airport decide, not ${a.name}'s own policy.` });
  }

  if (f.has("instrument") && INSTRUMENT_RULES[a.slug]) {
    notes.push({ title: `Musical instruments on ${a.name}`, body: `${INSTRUMENT_RULES[a.slug]} Use a hard case, and loosen guitar strings slightly before a checked flight.` });
  }
  if (f.has("garment")) {
    notes.push({ title: `Suits and garment bags on ${a.name}`, body: a.slug === "lufthansa"
      ? "Lufthansa counts a folding garment bag (up to 57 x 54 x 15 cm and 8 kg) as your carry-on bag, not as an extra item. Jackets and coats can hang on the hook of the seat in front."
      : `A garment bag usually counts as your ${a.name} carry-on bag, not as an extra item, so it has to fit your cabin allowance (${a.cabinBag}). Economy cabins rarely have a closet to hang clothes, so fold the garment bag in half or roll delicate fabrics, and ask the crew about hanging space only in premium cabins.` });
  }
  if (f.has("umbrella")) {
    notes.push({ title: `Umbrellas on ${a.name}`, body: a.slug === "delta"
      ? "Delta lists a jacket and/or umbrella as free items you can carry on in addition to your carry-on and personal item. Umbrellas are also allowed through TSA screening."
      : `Umbrellas are allowed through security. To be sure a folding umbrella doesn't count as an extra piece on ${a.name}, pack it inside your cabin bag or personal item. Long golf umbrellas are safer in checked baggage.` });
  }
  if (f.has("fragile")) {
    notes.push({ title: `Fragile items on ${a.name}`, body: `Airlines generally limit their liability for fragile items such as glass and ceramics in checked bags, so carry them in your ${a.name} cabin bag, wrapped in clothing. Frames with glass should have the glass taped or protected with cardboard.` });
  }
  if (f.has("footwear")) {
    notes.push({ title: `Packing shoes for ${a.name}`, body: `Shoes you pack count toward your ${a.name} allowance (${a.cabinBag}). Wear your bulkiest pair, such as boots, on the plane, and put packed shoes in a bag to keep dirt off your clothes.` });
  }

  if (f.has("grooming")) {
    notes.push({ title: `Grooming tools on ${a.name}`, body: `Nail clippers, tweezers, nail files and disposable or cartridge razors are allowed in the cabin at most airports ${a.name} flies from, and under TSA rules on US departures. Loose razor blades are not allowed in the cabin, and officers can refuse any tool they consider sharp enough to be a weapon, so pack long metal files or clippers with a fold-out blade in your checked bag.` });
  }

  if (f.has("sports")) {
    notes.push({ title: `${a.name} sports equipment`, body: a.sportsGear });
  }

  if (f.has("food")) {
    notes.push({ title: "Food and customs", body: `Solid food is fine at security on ${a.name} departures; soft foods like dips, jams and spreads count as liquids. What matters more is where you land. ${a.arrivalCustoms}` });
  }

  notes.push(...airlineMedicalNotes(item.slug, a));
  if (TRACKER_SLUGS.includes(item.slug)) notes.push(trackerNote(a));
  if (f.has("medicine") || f.has("medicalDevice")) {
    notes.push({ title: `Medicines and medical devices on ${a.name}`, body: `Keep medicines in your ${a.name} cabin bag in original packaging with a copy of the prescription. Medically needed liquids over 100 ml are allowed after you declare them at screening. ${a.arrivalCustoms}` });
  }

  if (f.has("baby") || f.has("babyMilk")) {
    notes.push({ title: `Flying ${a.name} with a baby`, body: `${a.strollers} Baby milk, formula and baby food for the journey are exempt from the 100 ml limit in reasonable quantities.` });
  }

  if (f.has("pets")) {
    notes.push({ title: `Pets on ${a.name}`, body: a.pets });
  }

  if (f.has("valuables") || f.has("cash") || f.has("documents")) {
    notes.push({ title: "Keep it in your cabin bag", body: `${a.name}, like most airlines, limits its liability for valuables, cash and documents in checked bags, so carry them with you.` });
  }

  if (f.has("pepperSpray")) {
    notes.push({ title: "Self-defence sprays", body: `Pepper spray is never allowed in the cabin. TSA allows one 4 oz (118 ml) canister with a safety lock in checked bags on US flights, but it is illegal to carry in the UK, Singapore and several other countries ${a.name} flies to.` });
  }
  if (f.has("drone")) {
    notes.push({ title: `Drones on ${a.name}`, body: `Carry the drone and all its spare batteries in the cabin; spare batteries can't go in checked bags. Check the drone rules of the country you're flying to before you use it there.` });
  }

  notes.push(...getPairFacts("airline", item.slug, a.slug));
  notes.push({ title: `Before your ${a.name} flight`, body: (AIRLINE_TIPS[a.slug] ?? []).join(" ") });
  notes.push({ title: `${a.name} bag allowance`, body: `On ${a.name} you can bring ${a.cabinBag}. ${a.cabinWeight} Checked bags: ${a.checked}.` });

  const intro = `${item.name} ${verb(item.name)} ${statusWord(item.carryOn.status)} in carry-on bags and ${statusWord(item.checkedBag.status)} in checked bags under TSA rules. Here is what changes when you fly ${a.name}, whose main hubs are ${a.hubs}.`;

  const facts = [
    { label: "Carry-on", value: statusWord(item.carryOn.status) },
    { label: "Checked bag", value: statusWord(item.checkedBag.status) },
    { label: "Cabin bag size", value: a.cabinBag },
    { label: "Cabin weight", value: a.cabinWeight },
    { label: "Checked allowance", value: a.checked },
  ];

  const specific = notes.filter((n) => !n.title.endsWith("bag allowance") && !n.title.startsWith("Security screening") && !n.title.startsWith("Before your"));
  const faqs = specific.slice(0, 2).map((n) => ({ q: `What should I know about ${n.title.charAt(0).toLowerCase()}${n.title.slice(1)} when packing ${name}?`, a: n.body }));

  return { intro, facts, notes, faqs };
}

// ── Countries ────────────────────────────────────────────────────────────────

export interface CountryProfile {
  slug: string;
  name: string;
  customsAgency: string;
  screeningAuthority: string;
  cash: string;
  alcohol: string;
  tobacco: string;
  food: string;
  meatDairy: string;
  produce: string;
  babyMilk: string;
  medicine: string;
  controlledMedicine: string;
  cbd: string;
  vapes: string;
  knives: string;
  pepperSpray: string;
  drones: string;
  power: string;
  liquids: string;
  /** Duty-free (or tax-relief) allowance for general goods bought abroad. */
  goodsAllowance: string;
  /** Rules for bringing live plants and seeds in. */
  plants: string;
  /** What a visitor needs to bring a personal firearm or ammunition in. */
  firearms: string;
  /** Passport validity and travel authorisation for visitors. */
  passport: string;
  /** What a visiting driver needs, when verified; empty = generic text. */
  driving: string;
  officialUrl: string;
}

export const COUNTRIES: Record<string, CountryProfile> = {
  canada: {
    slug: "canada",
    name: "Canada",
    customsAgency: "Canada Border Services Agency (CBSA)",
    screeningAuthority: "CATSA",
    cash: "Report CAD 10,000 or more in cash or monetary instruments to the CBSA.",
    alcohol: "Visitors and returning residents can bring 1.5 L of wine, or 1.14 L of spirits, or 8.5 L of beer duty-free, if you meet the age rules of the province you land in.",
    tobacco: "The duty-free allowance is 200 cigarettes and 50 cigars, plus a small amount of loose tobacco.",
    food: "Declare all food, plant and animal products to the CBSA on arrival; undeclared items can be seized and fined.",
    meatDairy: "Meat and dairy from many countries are restricted by the CFIA, and pet food containing meat often is too. Declare it.",
    produce: "Fresh fruit and vegetables must be declared; some are refused depending on where they come from.",
    babyMilk: "Infant formula and baby food for the trip are allowed; declare them.",
    medicine: "Bring up to a 90-day supply of prescription medicine in its original labelled packaging.",
    controlledMedicine: "Prescription medicine is allowed in personal quantities with the label or a prescription. Melatonin is sold over the counter in Canada.",
    cbd: "It is illegal to bring cannabis or CBD products across the Canadian border, even though cannabis is legal inside Canada.",
    vapes: "Vapes and e-liquids are legal in Canada for adults.",
    knives: "Most knives are legal to own, but switchblades, butterfly knives and other prohibited weapons can't be imported.",
    pepperSpray: "Pepper spray meant for use on people is a prohibited weapon in Canada; only bear spray labelled for animals is legal.",
    drones: "Drones from 250 g must be registered with Transport Canada, and pilots need a drone pilot certificate.",
    power: "Canada uses Type A/B plugs at 120 V, 60 Hz, the same as the US.",
    liquids: "CATSA applies the 100 ml (3.4 oz) liquids limit in carry-on bags.",
    goodsAllowance: "Visitors can bring personal belongings for their own use on the trip. Canadian residents returning after more than 24 hours can claim goods worth up to CAN$200, and after more than 48 hours up to CAN$800; the two exemptions cannot be combined.",
    plants: "Plants, seeds and soil must be declared to the CBSA on arrival. Depending on where they come from, many need a phytosanitary certificate or an import permit from the Canadian Food Inspection Agency, and items without the right papers are refused.",
    firearms: "Visitors must be 18 or older and fill in the Non-Resident Firearms Declaration (RCMP 5589) before arriving. A CBSA officer must witness your signature at the border; the signed form then works as a temporary licence for 60 days, and the fee is CAN$25.",
    passport: "You need a valid passport, and visitors from eTA countries flying in also need an approved eTA before they can board.",
    driving: "",
    officialUrl: "https://www.cbsa-asfc.gc.ca/travel-voyage/",
  },
  japan: {
    slug: "japan",
    name: "Japan",
    customsAgency: "Japan Customs",
    screeningAuthority: "airport security under Ministry of Land, Infrastructure, Transport and Tourism rules",
    cash: "Declare cash and monetary instruments worth more than ¥1,000,000 to Japan Customs.",
    alcohol: "Adults can bring 3 bottles (760 ml each) of alcohol duty-free.",
    tobacco: "The duty-free allowance is 200 cigarettes or 50 cigars.",
    food: "Food must be declared; animal and plant quarantine checks are strict.",
    meatDairy: "Meat products, including beef jerky, sausages and meat in pet food, can't be brought into Japan without an export inspection certificate, which travellers almost never have.",
    produce: "Fresh fruit and vegetables must pass plant quarantine, and many kinds are refused.",
    babyMilk: "Formula and baby food for personal use are allowed.",
    medicine: "You can bring up to a one-month supply of prescription medicine without a permit; more needs a Yunyu Kakunin-sho import certificate.",
    controlledMedicine: "Stimulants such as Adderall are banned in Japan, and cold medicines with pseudoephedrine (such as Sudafed) are not allowed. Check every prescription before you fly.",
    cbd: "Any product containing THC is illegal in Japan and can lead to arrest; only THC-free CBD is allowed.",
    vapes: "Devices are allowed, but nicotine e-liquid is regulated as a medicine, so bring only a small personal supply.",
    knives: "Carrying a blade longer than 6 cm in public without a legitimate reason is illegal in Japan.",
    pepperSpray: "Carrying pepper spray without a legitimate reason can lead to arrest under the Minor Offenses Act.",
    drones: "Drones of 100 g or more must be registered in Japan before flying, and many areas need flight permission.",
    power: "Japan uses Type A/B plugs at 100 V, so check that chargers and hair tools accept 100–240 V.",
    liquids: "Japanese airports apply the 100 ml liquids limit on international flights.",
    goodsAllowance: "Apart from alcohol, tobacco and perfume, goods you bought abroad are duty-free when their total overseas market value is under ¥200,000.",
    plants: "Plants and seeds must be shown at the plant quarantine counter before customs. Many need an export inspection certificate from the country of origin, and plants with soil attached are not allowed.",
    firearms: "Under Japan's Firearms and Swords Possession Control Law, possessing a gun needs a permit from the Prefectural Public Safety Commission, so don't bring a firearm or ammunition unless that permit is arranged before you travel.",
    passport: "Carry the passport you will travel on and keep it with you in Japan. Visit Japan Web lets you prepare your arrival forms before you land.",
    driving: "Visitors without a Japanese licence need either an International Driving Permit issued under the 1949 Geneva Convention, or, for licences from a few places such as Germany, France, Switzerland, Belgium, Monaco and Taiwan, their licence plus an official Japanese translation. Either is valid for up to one year from your entry into Japan, and only while your own licence is valid.",
    officialUrl: "https://www.customs.go.jp/english/",
  },
  uk: {
    slug: "uk",
    name: "the United Kingdom",
    customsAgency: "HMRC and Border Force",
    screeningAuthority: "Department for Transport (DfT) rules",
    cash: "Declare £10,000 or more in cash when entering or leaving the UK.",
    alcohol: "From outside Great Britain you can bring 42 L of beer and 18 L of still wine, plus either 4 L of spirits or 9 L of sparkling or fortified wine.",
    tobacco: "The allowance is 200 cigarettes, or 100 cigarillos, or 50 cigars, or 250 g of tobacco.",
    food: "Food from outside the UK is checked at the border, and banned items are seized.",
    meatDairy: "You can't bring most meat or dairy products into Great Britain for personal use, including from the EU since April 2025.",
    produce: "Most fruit and vegetables from the EU are allowed; from other countries many need a certificate.",
    babyMilk: "Up to 2 kg of infant formula, baby food or special medical food is allowed if it doesn't need refrigeration.",
    medicine: "Carry prescription medicine in original packaging with your prescription.",
    controlledMedicine: "Controlled drugs need a personal licence for more than three months' supply. Melatonin is prescription-only in the UK.",
    cbd: "CBD products are legal only if they contain no more than trace THC; cannabis oil with THC is illegal.",
    vapes: "Vapes are legal; the UK banned the sale of disposable vapes in June 2025.",
    knives: "Only non-locking folding knives with a blade under 3 in (7.62 cm) can be carried in public without a good reason.",
    pepperSpray: "Pepper spray is a prohibited weapon in the UK; bringing it in is illegal.",
    drones: "Drones of 100 g or more need a Flyer ID and Operator ID from the CAA.",
    power: "The UK uses Type G plugs at 230 V.",
    liquids: "Most UK airports apply the 100 ml liquids limit, even those with new scanners.",
    goodsAllowance: "Arriving in Great Britain, you can bring other goods worth up to £390 (£270 if you arrive by private plane or boat) on top of your alcohol and tobacco allowances, without paying tax or duty.",
    plants: "Most plants and seeds from outside Great Britain need a phytosanitary certificate, and items without one are seized at the border.",
    firearms: "Visitors need a UK visitor's firearm permit, which a UK sponsor applies for through their local police force before you travel.",
    passport: "Your passport should be valid for the whole of your stay, and you must have your visa or ETA (electronic travel authorisation) before you travel to the UK.",
    driving: "",
    officialUrl: "https://www.gov.uk/bringing-goods-into-uk-personal-use",
  },
  germany: {
    slug: "germany",
    name: "Germany",
    customsAgency: "German Customs (Zoll)",
    screeningAuthority: "the Federal Police (Bundespolizei) at many airports",
    cash: "Declare €10,000 or more when entering or leaving the EU.",
    alcohol: "From outside the EU: 1 L of spirits over 22% (or 2 L under 22%), plus 4 L of still wine and 16 L of beer.",
    tobacco: "From outside the EU: 200 cigarettes, or 100 cigarillos, or 50 cigars, or 250 g of tobacco.",
    food: "Food from outside the EU is checked by Zoll.",
    meatDairy: "Meat and dairy from outside the EU can't be brought in, with small exceptions such as powdered infant milk.",
    produce: "Fresh fruit and vegetables from outside the EU need a phytosanitary certificate, except bananas, pineapples, coconuts, dates and durians.",
    babyMilk: "Up to 2 kg of infant milk, baby food or special medical food is allowed from outside the EU.",
    medicine: "Bring up to three months' supply of personal medicine.",
    controlledMedicine: "Narcotic or psychotropic medicines need a Schengen certificate (Article 75) for trips of up to 30 days within Schengen.",
    cbd: "Bringing cannabis or THC products across the German border is still illegal despite the 2024 partial legalisation.",
    vapes: "Vapes and e-liquids are legal for adults.",
    knives: "One-handed opening knives and fixed blades over 12 cm can't be carried in public.",
    pepperSpray: "Pepper spray is legal only if labelled for animal defence (Tierabwehrspray).",
    drones: "Drones of 250 g or more, or with a camera, need EU operator registration with the LBA.",
    power: "Germany uses Type C/F plugs at 230 V.",
    liquids: "German airports apply the EU 100 ml liquids limit.",
    goodsAllowance: "Travellers arriving by air from outside the EU can bring other goods worth up to €430 without paying duty or import VAT; a lower limit can apply to children.",
    plants: "Plants and seeds from outside the EU need a phytosanitary certificate; only a few fruits (bananas, pineapples, coconuts, dates and durians) are exempt.",
    firearms: "You always need a specific licence to bring firearms or ammunition into Germany. Visitors from outside the EU apply to the local weapons authority where they will stay; EU residents use the European firearms passport.",
    passport: "Visitors from outside the EU need a passport valid for at least 3 months after the date they intend to leave the EU, issued within the last 10 years.",
    driving: "",
    officialUrl: "https://www.zoll.de/EN/",
  },
  france: {
    slug: "france",
    name: "France",
    customsAgency: "French Customs (Douane)",
    screeningAuthority: "DGAC rules and airport security staff",
    cash: "Declare €10,000 or more when entering or leaving the EU.",
    alcohol: "From outside the EU: 1 L of spirits over 22% (or 2 L under 22%), plus 4 L of still wine and 16 L of beer.",
    tobacco: "From outside the EU: 200 cigarettes, or 100 cigarillos, or 50 cigars, or 250 g of tobacco.",
    food: "Food from outside the EU is checked by the Douane.",
    meatDairy: "Meat and dairy from outside the EU can't be brought in, with small exceptions such as powdered infant milk.",
    produce: "Fresh fruit and vegetables from outside the EU need a phytosanitary certificate, except bananas, pineapples, coconuts, dates and durians.",
    babyMilk: "Up to 2 kg of infant milk, baby food or special medical food is allowed from outside the EU.",
    medicine: "Bring up to three months' supply of personal medicine with the prescription.",
    controlledMedicine: "Narcotic or psychotropic medicines need a Schengen certificate (Article 75) for trips of up to 30 days within Schengen.",
    cbd: "CBD products are legal in France only if they contain no more than 0.3% THC.",
    vapes: "Vapes are legal; France banned the sale of disposable vapes in February 2025.",
    knives: "Carrying a knife in public without a legitimate reason is prohibited.",
    pepperSpray: "Carrying pepper spray in public without a legitimate reason is prohibited.",
    drones: "Drones of 250 g or more, or with a camera, need EU operator registration.",
    power: "France uses Type C/E plugs at 230 V.",
    liquids: "French airports apply the EU 100 ml liquids limit.",
    goodsAllowance: "Travellers arriving by air from outside the EU can bring other goods worth up to €430 without paying duty or import VAT; a lower limit can apply to children.",
    plants: "Plants and seeds from outside the EU need a phytosanitary certificate; only a few fruits (bananas, pineapples, coconuts, dates and durians) are exempt.",
    firearms: "Visitors from outside the EU need an import authorisation (AIMG). Hunters and sport shooters can be exempt under conditions, for example up to two hunting guns and 100 cartridges per gun with a hunt invitation. Either way, declare the weapons at the first EU customs office you reach.",
    passport: "Visitors from outside the EU need a passport valid for at least 3 months after the date they intend to leave the EU, issued within the last 10 years.",
    driving: "",
    officialUrl: "https://www.douane.gouv.fr/",
  },
  usa: {
    slug: "usa",
    name: "the United States",
    customsAgency: "U.S. Customs and Border Protection (CBP)",
    screeningAuthority: "TSA",
    cash: "Report more than US$10,000 in cash or monetary instruments to CBP (FinCEN Form 105).",
    alcohol: "Adults 21 and over can bring 1 L of alcohol duty-free.",
    tobacco: "The duty-free allowance is 200 cigarettes and 100 cigars.",
    food: "Declare all food on your CBP form; undeclared agricultural items can bring fines.",
    meatDairy: "Meat from many countries is prohibited by USDA rules, including most jerky and meat in pet food.",
    produce: "Most fresh fruit and vegetables from abroad are prohibited or need inspection.",
    babyMilk: "Formula, breast milk and baby food are allowed; declare them.",
    medicine: "Bring up to a 90-day supply of medicine in original containers with the prescription.",
    controlledMedicine: "Controlled substances need a valid prescription in your name. Melatonin is sold over the counter.",
    cbd: "Hemp-derived CBD with no more than 0.3% THC is legal under federal law; marijuana is not.",
    vapes: "Vapes are legal for adults 21 and over.",
    knives: "Knife carry laws vary by state.",
    pepperSpray: "TSA allows one 4 oz (118 ml) canister with a safety lock in checked bags only; state laws vary.",
    drones: "Drones over 250 g must be registered with the FAA.",
    power: "The US uses Type A/B plugs at 120 V.",
    liquids: "TSA applies the 3-1-1 rule: 3.4 oz (100 ml) containers in one quart-size bag.",
    goodsAllowance: "Returning US residents and visitors each have a personal duty-free exemption for goods acquired abroad. List everything you bought on your CBP declaration and the officer applies the exemption.",
    plants: "All plants and seeds must be declared to CBP. Many need a USDA import permit or a phytosanitary certificate, and soil is not allowed, so undeclared or unpermitted plants are seized.",
    firearms: "Visitors on non-immigrant status generally need an approved ATF Form 6NIA import permit before bringing firearms or ammunition into the US, and must declare them to CBP on arrival.",
    passport: "Visa Waiver travellers need an e-passport valid for at least 6 months after their planned departure from the US (some countries are exempt from the 6-month rule by agreement) and an approved ESTA before boarding.",
    driving: "",
    officialUrl: "https://www.cbp.gov/travel",
  },
  australia: {
    slug: "australia",
    name: "Australia",
    customsAgency: "Australian Border Force (ABF) and biosecurity officers",
    screeningAuthority: "airport security under Home Affairs rules",
    cash: "Declare AUD 10,000 or more in cash.",
    alcohol: "Adults can bring 2.25 L of alcohol duty-free.",
    tobacco: "The allowance is only 25 cigarettes or 25 g of tobacco, plus one open packet.",
    food: "You must declare ALL food, plant and animal items on your Incoming Passenger Card; failing to declare can mean on-the-spot fines or visa cancellation.",
    meatDairy: "Most meat, dairy and egg products are not allowed in, and must be declared.",
    produce: "Fresh fruit and vegetables are not allowed and must be declared or binned before inspection.",
    babyMilk: "Infant formula is allowed but must be declared.",
    medicine: "Bring up to three months' supply of prescription medicine with a letter or prescription.",
    controlledMedicine: "Some medicines, including melatonin for most people, are prescription-only in Australia, and controlled drugs may need a permit.",
    cbd: "CBD is a prescription-only medicine in Australia.",
    vapes: "Nicotine vapes need a prescription. Travellers may bring up to 2 vapes, 20 cartridges and 200 ml of liquid for personal use.",
    knives: "Carrying a knife in public without a lawful excuse is illegal in most states.",
    pepperSpray: "Pepper spray is a prohibited import without a permit.",
    drones: "Follow CASA drone rules; commercial use needs registration.",
    power: "Australia uses Type I plugs at 230 V.",
    liquids: "Australian airports apply the 100 ml liquids limit on international flights.",
    goodsAllowance: "General goods worth up to AUD 900 per adult and AUD 450 per child are duty-free, and families on the same flight can pool their limits. Go over the limit and duty is charged on all your general goods, not just the excess.",
    plants: "Australia asks travellers not to carry any plants or seeds, and any you do bring must be declared on the Incoming Passenger Card. Biosecurity officers inspect them, and many need an import permit.",
    firearms: "Firearms and ammunition are controlled imports in Australia and need permits arranged before you travel. Declare them on the Incoming Passenger Card.",
    passport: "Visitors need a visa or electronic travel authority linked to their passport before they fly to Australia, and should carry that same passport.",
    driving: "",
    officialUrl: "https://www.abf.gov.au/entering-and-leaving-australia",
  },
  singapore: {
    slug: "singapore",
    name: "Singapore",
    customsAgency: "Singapore Customs and ICA",
    screeningAuthority: "gate screening at Changi Airport",
    cash: "Report more than SGD 20,000 in cash.",
    alcohol: "If you've been away 48 hours or more and aren't arriving from Malaysia, you can bring up to 2 L of alcohol duty-free in set combinations.",
    tobacco: "There is no duty-free allowance; all tobacco must be declared and taxed, and cigarettes must carry the SDPC mark.",
    food: "Meat, eggs and some produce need an SFA licence or must be within personal limits; declare them.",
    meatDairy: "Meat and meat products need to come from approved sources; small personal amounts must still be declared.",
    produce: "Fresh fruit and vegetables for personal use are generally allowed in small quantities.",
    babyMilk: "Infant formula and baby food for personal use are allowed.",
    medicine: "Bring up to three months' supply of prescription medicine.",
    controlledMedicine: "Psychotropic and controlled medicines need HSA approval before you travel.",
    cbd: "CBD and all cannabis products are illegal in Singapore, with severe penalties.",
    vapes: "Possessing or using e-cigarettes and vapes is illegal in Singapore, including at the airport. Leave them at home.",
    knives: "Carrying a knife in public without a lawful purpose is an offence.",
    pepperSpray: "Pepper spray is illegal without a licence.",
    drones: "Drones over 250 g must be registered with CAAS.",
    power: "Singapore uses Type G plugs at 230 V.",
    liquids: "Changi applies the 100 ml liquids limit at the gate.",
    goodsAllowance: "Singapore has GST import relief rather than a duty-free goods allowance: new goods worth up to S$500 are relieved if you were away 2 days or more, or S$100 if less. It applies to visitors and residents alike.",
    plants: "Plants and seeds need an import permit from the National Parks Board (NParks) and a phytosanitary certificate, so declare them on arrival.",
    firearms: "Arms and ammunition need a licence from the Singapore Police Force before they can be brought into Singapore.",
    passport: "Submit the SG Arrival Card online through ICA, free of charge, within three days before you arrive, using the passport you will travel on.",
    driving: "",
    officialUrl: "https://www.customs.gov.sg/individuals/",
  },
};

/** Country-specific guidance for one item. */
/**
 * Items that are allowed on the plane but illegal to bring into a country.
 * The page must lead with this, not with the TSA "allowed" verdict.
 * Sources: Singapore Customs prohibited goods list (e-cigarettes, chewing gum other than
 * dental/medicinal), Singapore and Canada CBD rules in COUNTRIES above.
 */
export function getEntryBan(item: ItemLike, countrySlug: string): string | undefined {
  const f = classifyItem(item.slug, item.category);
  if (countrySlug === "singapore") {
    if (f.has("vape")) return "Vapes, e-cigarettes and their liquids are banned in Singapore: you can't bring them in, and possessing or using one is an offence.";
    if (f.has("cbd")) return "CBD and all cannabis products are illegal in Singapore, with severe penalties.";
    if (item.slug === "gum") return "Singapore bans bringing in chewing gum, except dental and medicinal gum.";
  }
  if (countrySlug === "canada" && f.has("cbd")) return "You can't bring cannabis or CBD products across the Canadian border, even though cannabis is legal inside Canada.";
  return undefined;
}

export function getCountryContent(item: ItemLike, countrySlug: string): ComboContent | undefined {
  const c = COUNTRIES[countrySlug];
  if (!c) return undefined;
  const f = classifyItem(item.slug, item.category);
  const name = lower(item.name);
  // Titles use the name mid-sentence ("Arriving in the United States"), so keep "the" lowercase.
  const Name = c.name;
  const notes: Note[] = [];

  if (f.has("alcohol")) notes.push({ title: `Alcohol allowance in ${Name}`, body: c.alcohol });
  if (f.has("tobacco")) notes.push({ title: `Tobacco allowance in ${Name}`, body: c.tobacco });
  if (f.has("vape")) notes.push({ title: `Vapes in ${Name}`, body: c.vapes });
  if (f.has("cbd")) notes.push({ title: `CBD in ${Name}`, body: c.cbd });
  if (f.has("controlledMedicine")) notes.push({ title: `Prescription and controlled medicines in ${Name}`, body: `${c.controlledMedicine} ${c.medicine}` });
  else if (f.has("medicine") || f.has("medicalDevice")) notes.push({ title: `Medicines in ${Name}`, body: c.medicine });
  if (f.has("supplement") && c.slug === "japan") notes.push({ title: `Vitamins and supplements in ${Name}`, body: "Japan's personal-import limits depend on how a product is classed. If yours is a medicine or quasi-drug, you can bring up to a two-month supply without an import certificate (Yunyu Kakunin-sho); prescription-only products are limited to a one-month supply. Keep them in the original labelled packaging." });
  if (f.has("supplement") && c.slug === "singapore") notes.push({ title: `Vitamins and supplements in ${Name}`, body: "Singapore's Health Sciences Authority (HSA) personal-import rules cover medicines; for food and health products it points travellers to the Singapore Food Agency (SFA). Medicines that need no approval are limited to a three-month supply with a prescription or doctor's letter, and nicotine medicines bought abroad are not allowed in." });
  if (f.has("babyMilk")) notes.push({ title: `Baby milk and food in ${Name}`, body: c.babyMilk });
  if (f.has("meatDairy") && !f.has("babyMilk")) notes.push({ title: `Meat and dairy in ${Name}`, body: c.meatDairy });
  if (f.has("produce")) notes.push({ title: `Fresh produce in ${Name}`, body: c.produce });
  if (f.has("food")) notes.push({ title: `Declaring food in ${Name}`, body: c.food });
  if (f.has("cash")) notes.push({ title: `Cash limits in ${Name}`, body: c.cash });
  if (f.has("knife") || f.has("sharp")) notes.push({ title: `Knife laws in ${Name}`, body: c.knives });
  if (f.has("candle")) notes.push({ title: `Candles at ${Name} airports`, body: `Solid wax candles are fine in either bag at ${Name} airports. ${c.slug === "usa" ? "TSA does not allow gel candles in carry-on in any size, so pack them in checked baggage." : `Gel candles count as liquids. ${c.liquids} Larger gel candles belong in checked baggage.`}` });
  else if (f.has("fire")) notes.push({ title: `Lighters and matches when flying from ${Name}`, body: c.slug === "usa"
    ? "TSA allows disposable and Zippo lighters in carry-on bags, and one book of safety matches. Torch lighters, strike-anywhere matches and lighter fluid are banned in both bags. In checked bags, lighters must be empty of fuel unless they are in a DOT-approved case."
    : `Airports in ${c.name} follow the international aviation rule: one small cigarette lighter or one book of safety matches, carried on your person, not in a bag. Torch (jet) lighters, strike-anywhere matches and lighter fluid aren't allowed in any bag. Lighters for personal use aren't a restricted import, so customs won't stop them.` });
  if (f.has("grooming")) notes.push({ title: `Grooming tools at ${Name} airports`, body: `Nail clippers, tweezers and nail files aren't restricted imports in ${c.name}. At security, small grooming tools normally pass in your carry-on, but loose razor blades and long metal files are safer in checked baggage, since officers can refuse anything they see as sharp enough to be a weapon.` });
  if (f.has("pepperSpray")) notes.push({ title: `Pepper spray in ${Name}`, body: c.pepperSpray });
  if (item.slug === "bear-spray") notes.push({ title: `Bear spray in ${Name}`, body: `Bear spray can't fly in carry-on or checked bags, so if you need it in ${c.name}, buy it after you land and leave it behind before you fly home. Local rules on pepper sprays still apply: ${c.pepperSpray}` });
  if (f.has("firearm")) notes.push({ title: `Bringing firearms and ammunition into ${Name}`, body: `${c.firearms} Airlines add their own rules: guns travel unloaded in a locked hard case in checked baggage only, declared at check-in, and ammunition must be securely boxed, usually up to 5 kg per passenger.` });
  if (f.has("fireworks")) notes.push({ title: `Fireworks and flights to ${Name}`, body: `Fireworks are explosives, so they can't go in carry-on or checked bags on any flight to or from ${c.name}. If you want them for a celebration there, buy them locally where they are legal.` });
  if (f.has("dryIce")) notes.push({ title: `Dry ice on flights to ${Name}`, body: `International aviation rules allow up to 2.5 kg (5.5 lb) of dry ice per passenger to keep perishables cold, in a package that lets the gas escape and with your airline's approval. The food it keeps cold still counts at customs: ${c.food}` });
  if (f.has("remains")) notes.push({ title: `Bringing ashes into ${Name}`, body: `Carry copies of the death certificate and the cremation certificate in your hand luggage, as officers in ${c.name} may ask to see them. Choose an urn that X-ray machines can see through, such as plastic, wood or thin metal, so it can pass security screening.` });
  if (f.has("documents")) notes.push({ title: `Entry documents for ${Name}`, body: `${c.passport} Keep your passport and other travel documents in your carry-on, never in checked baggage.` });
  if (item.slug === "drivers-license") notes.push({ title: `Driving in ${Name} as a visitor`, body: c.driving || `Bring your full driving licence, and check before you go whether ${c.name} or your car hire company also wants an International Driving Permit alongside it.` });
  if (f.has("livePlant")) notes.push({ title: `Plants and seeds entering ${Name}`, body: c.plants });
  if (f.has("natureSouvenir")) notes.push({ title: `Shells and sand entering ${Name}`, body: c.slug === "australia"
    ? "Australia's Incoming Passenger Card asks about animal products and soil, so declare shells and sand and let a biosecurity officer inspect them. Coral and the shells of protected species such as giant clams and queen conch also need CITES permits."
    : `Coral and the shells of protected species such as giant clams and queen conch need CITES permits to enter ${c.name}. Clean, ordinary shells for personal use are usually fine, but declare them if the arrival form asks about animal products; sand and soil count as agricultural risk items in many countries.` });
  if (c.slug === "australia" && f.has("outdoorGear")) notes.push({ title: "Footwear and outdoor gear at Australian biosecurity", body: "Australia asks travellers to make sure footwear, sporting and recreational equipment is dry and clean, free from soil, seeds and grass. Clean it before you pack." });
  if (c.slug === "australia" && f.has("wooden")) notes.push({ title: "Wooden items at Australian biosecurity", body: "Australia asks travellers to declare plant material, including wooden articles. If yours is made of wood, answer yes to that question on the Incoming Passenger Card so a biosecurity officer can check it." });
  if (f.has("drone")) notes.push({ title: `Drone rules in ${Name}`, body: c.drones });
  if (f.has("batteryDevice") || f.has("powerBank") || f.has("heatingAppliance") || f.has("spareBattery")) {
    notes.push({ title: `Plugs and voltage in ${Name}`, body: `${c.power}${f.has("heatingAppliance") ? ` Single-voltage ${name}s can overheat or underperform, so check the label before you pack.` : ""}` });
  }
  if (f.has("liquid")) notes.push({ title: `Liquids at ${Name} airports`, body: c.liquids });
  if (f.has("valuables")) notes.push({ title: `Valuables at ${Name} customs`, body: `Personal jewellery and watches you wear or use are not taxed, but new purchases above the duty-free allowance must be declared to ${c.customsAgency}.` });
  if (f.has("pets")) notes.push({ title: `Pets entering ${Name}`, body: `Live animals need an import permit and health certificates from the national agriculture authority before you fly; check well in advance, as some countries require quarantine.` });

  if (notes.length === 0) {
    notes.push({ title: `Customs in ${Name}`, body: `${item.name} for personal use ${verb(item.name) === "are" ? "aren't" : "isn't"} a restricted import in ${c.name}. Declare anything you bought abroad above your duty-free allowance to ${c.customsAgency}. ${c.goodsAllowance}` });
  }
  notes.push(...getPairFacts("country", item.slug, c.slug));
  notes.push({ title: `Arriving in ${Name}`, body: (ARRIVAL_TIPS[c.slug] ?? []).join(" ") });
  notes.push({ title: `Who checks your bags in ${Name}`, body: `Departure screening follows ${c.screeningAuthority}; on arrival, customs is handled by ${c.customsAgency}. ${c.liquids}` });

  const intro = `${item.name} ${verb(item.name)} ${statusWord(item.carryOn.status)} in carry-on bags and ${statusWord(item.checkedBag.status)} in checked bags under TSA rules. Flying to ${c.name} adds ${c.customsAgency} rules on arrival; here is what applies to ${name}.`;

  const facts = [
    { label: "Carry-on", value: statusWord(item.carryOn.status) },
    { label: "Checked bag", value: statusWord(item.checkedBag.status) },
    { label: "Customs agency", value: c.customsAgency },
    { label: "Cash declaration", value: c.cash },
  ];

  const faqs = notes.slice(0, 2).map((n) => ({ q: `What should I know about ${n.title.charAt(0).toLowerCase()}${n.title.slice(1)} when bringing ${name}?`, a: n.body }));
  return { intro, facts, notes, faqs };
}
