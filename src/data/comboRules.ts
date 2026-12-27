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

import { getPairChecked, getPairFacts } from "./comboFacts";
import { HOME_FLIGHT_RULES } from "./homeFlightRules";
import { FOOD_RULES_REVIEWED, getFoodEntryNote } from "./foodEntryRules";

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
  alcohol: ["duty-free-alcohol", "beer", "wine", "wine-bottle", "whiskey"],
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
  meatDairy: ["beef-jerky", "sandwich", "pizza", "cat-food", "dog-food", "canned-food", "baby-food", "formula", "baby-formula", "baby-milk", "instant-noodles", "raw-meat", "cheese"],
  produce: ["apples", "bananas", "fruit", "fresh-fruits", "vegetables"],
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
    screening: "Departures from Germany are screened under EU aviation-security rules (by the Federal Police at many German airports), and the EU 100 ml liquids limit is the default. Frankfurt and Munich now let liquids through in containers of up to 2 litres at security lanes with CT scanners. Other lanes and airports may still apply the EU 100 ml limit, so check before you pack a bigger bottle.",
    cabinBag: "one cabin bag up to 55 x 40 x 23 cm plus one small personal item (Economy Basic on short and medium-haul flights includes only the personal item)",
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
    cabinBag: "one cabin bag up to 55 x 35 x 25 cm plus one small bag (the cheapest Economy fares include only the small bag)",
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
    screening: "Departures from UK airports are screened under UK Department for Transport rules; Heathrow and Gatwick, its two main hubs, now accept liquids in containers of up to 2 litres, but most other airports still apply the 100 ml limit.",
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
    screening: "Ryanair flies from EU and UK airports, so departures are screened under EU or UK aviation-security rules. Dublin, its home airport, now accepts liquids in containers of up to 2 litres, but many other airports still apply the 100 ml limit.",
    cabinBag: "one small bag up to 40 x 30 x 20 cm on every fare; a 10 kg wheelie bag (55 x 40 x 20 cm) only with Priority & 2 Cabin Bags",
    cabinWeight: "10 kg (22 lb) for the paid wheelie bag; the free under-seat bag has a size limit only.",
    personalItem: "the free small bag, up to 40 x 30 x 20 cm, under the seat",
    checked: "10 kg, 20 kg or 23 kg (22, 44 or 50 lb) depending on the bag you buy",
    powerBanks: "Power banks must go in the cabin, on your person or in your under-seat bag, never in the overhead locker. Ryanair allows up to two, each 100 Wh or less. You must not recharge a power bank on board, or charge devices from one during taxi, take-off or landing.",
    powerBanksReviewed: "2026-12-24",
    pets: "Pets can't fly with Ryanair; only assistance dogs on certain routes.",
    sportsGear: "Sports equipment is booked and paid as a sports item, up to 20 kg (44 lb).",
    strollers: "Two baby items, such as a stroller and a car seat, can be checked free for each infant.",
    arrivalCustoms: "Within the EU, food and goods for personal use move freely; on UK routes, UK customs and the UK ban on meat and dairy from the EU apply.",
    cabinLimitLabel: "40 x 30 x 20 cm free bag (10 kg paid bag)",
    checkedLimitLabel: "10, 20 or 23 kg (22, 44 or 50 lb)",
    officialUrl: "https://www.ryanair.com/",
  },
  emirates: {
    slug: "emirates",
    name: "Emirates",
    hubs: "Dubai International (DXB)",
    screening: "Most Emirates journeys connect through Dubai, where transfer passengers are screened again under UAE rules, including the 100 ml liquids limit.",
    cabinBag: "one cabin bag up to 55 x 38 x 22 cm in Economy",
    cabinWeight: "7 kg (15 lb) for the Economy cabin bag.",
    personalItem: "not listed separately in Economy, where the allowance is one piece",
    checked: "set by fare, usually a weight allowance between 20 kg and 35 kg in Economy",
    powerBanks: "Since October 1, 2025 Emirates does not allow using power banks on board at all. You may carry one power bank of up to 100 Wh in the cabin, in the seat pocket or under the seat in front, not in the overhead bin.",
    powerBanksReviewed: "2026-12-24",
    pets: "Pets can't travel in the cabin; only falcons on some routes and assistance dogs.",
    sportsGear: "Sports equipment is accepted within your checked allowance if it meets size and weight limits.",
    strollers: "Emirates lets you bring one carry-cot or one fully collapsible stroller into the cabin if there is room; otherwise it is checked free. Infants under two also get their own cabin bag of up to 5 kg.",
    arrivalCustoms: "Arriving in Dubai, UAE customs rules apply; some prescription medicines need approval before you travel.",
    cabinLimitLabel: "7 kg (55 x 38 x 22 cm)",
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
    "Heathrow and Gatwick let you keep liquids of up to 2 litres each in your bag at security, but the airport you fly home from may still have a 100 ml limit."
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

/** Personal electronic devices each passenger may bring, from the airline's own page. */
const DEVICE_LIMITS: Record<string, string> = {
  delta: "Delta limits each passenger to 15 personal electronic devices.",
  ryanair: "Ryanair allows up to 15 personal electronic devices per passenger.",
  "british-airways": "British Airways allows up to 15 battery-operated devices per person for personal use.",
  "singapore-airlines": "Singapore Airlines allows up to 15 battery-powered devices per passenger, cabin and checked bags combined.",
  american: "American accepts up to two of each device for personal use.",
  lufthansa: "Lufthansa allows up to 15 devices with batteries per passenger, each up to 100 Wh, and prefers them in the cabin.",
};
const DRY_CELLS = ["aa-batteries", "aaa-batteries", "coin-cell-batteries", "rechargeable-batteries"];

/** Own belongings versus new goods, from each customs authority (checked 2026-12-27). */
const OWN_BELONGINGS: Record<string, string> = {
  usa: "US rules let visitors bring personal effects they already own duty-free, as long as they are for their own use on the trip and not a gift or for sale. Gifts are separate: visitors staying at least 72 hours can bring up to $100 worth, once every six months.",
  canada: "The CBSA counts clothing, camping and sports equipment, cameras and computers as personal goods. Visitors pay no duty on them if they declare them on arrival and take them home again.",
  uk: "If your new goods go over the limit, you pay tax and duty on their full value, not just the part above it. You can declare them online from 5 days before you arrive.",
  germany: "German Customs says travellers who live outside the EU can bring their ordinary personal effects and sports equipment without any customs formality.",
  france: "Under EU customs rules, visitors from outside the EU can bring the personal effects they need for the journey without a written declaration.",
  japan: "Japan Customs doesn't tax personal effects you use during your stay. Among new goods, any item that cost under ¥10,000 abroad is left out of the total.",
  australia: "Australia lets in clothing, footwear and grooming articles duty-free in your own baggage, except fur. Your other belongings are duty-free if you have owned and used them overseas for 12 months or are bringing them in temporarily.",
  singapore: "Your own belongings have no value cap in Singapore if you take them out again when you leave.",
};

/** Rules for entering with a dog, from each country's own authority (checked 2026-12-27). */
const DOG_ENTRY: Record<string, string> = {
  usa: "Every dog needs a CDC Dog Import Form receipt, on paper or on your phone. The form is free, and you fill in one per dog. It is the only CDC form you need if the dog has been only in rabies-free or low-risk countries for the past 6 months. A dog that has been in a high-risk country must be vaccinated against rabies and meet extra rules.",
  canada: "A pet dog needs a rabies vaccination certificate in English or French, signed by a licensed vet. Dogs under three months old don't need one, and there is no quarantine on arrival. The CBSA says assistance dogs travelling with their handler are exempt from the rabies requirement, so confirm this with the Canadian Food Inspection Agency before you fly.",
  uk: "Great Britain requires a microchip first, then a rabies vaccination at least 21 days before travel, and a pet travel document from your vet. Many dogs also need tapeworm treatment between 24 hours and 5 days before arrival. You must use an approved route; recognised assistance dogs have more routes and can fly in the cabin, but emotional support dogs usually don't count.",
  germany: "EU rules ask for a microchip, a rabies vaccination given at least 21 days before travel, and an EU animal health certificate if you come from outside the EU. Dogs from many non-EU countries also need a rabies antibody blood test. Dogs that live in the EU travel on a European pet passport.",
  france: "EU rules ask for a microchip, a rabies vaccination given at least 21 days before travel, and an EU animal health certificate if you come from outside the EU. Dogs from many non-EU countries also need a rabies antibody blood test. Dogs that live in the EU travel on a European pet passport.",
  japan: "Start at least seven months ahead. From most countries, Japan wants a microchip, two rabies vaccinations, an antibody test and then a wait of 180 days from the blood sample. You must also notify the Animal Quarantine Service at least 40 days before arrival. A few designated rabies-free regions have simpler rules.",
  australia: "Dogs need a biosecurity import permit and can only come from an approved country. The agriculture department says preparing an assistance dog can take around 6 months or more. Assistance dogs from New Zealand and Norfolk Island need no permit and no quarantine.",
  singapore: "You need a dog licence first, then an import licence that is valid for 90 days, a microchip and an inspection booked at least 5 days ahead. Vaccination, blood test and quarantine rules depend on the country you come from. Some breeds are banned, and an assistance dog must have its eligibility confirmed before you apply.",
};
const DOG_SLUGS = ["dog", "service-dog", "pet-carrier", "leash"];

const TOILETRY_SLUGS = ["perfume", "cologne", "nail-polish", "nail-polish-remover", "hair-spray", "deodorant", "dry-shampoo", "shaving-cream", "hand-sanitizer", "sunscreen", "bug-spray"];
const COSMETIC_SLUGS = ["lipstick", "mascara", "lip-balm", "lotion", "face-wash", "shampoo", "conditioner", "hair-gel", "beard-oil", "bar-soap", "shampoo-bar", "sunscreen", "nail-polish", "baby-lotion"];
const FAA_TOILETRIES = "each container can hold up to 500 ml (17 fl oz) or 0.5 kg, and all your toiletries and medicines together up to 2 litres or 2 kg. Put caps on aerosol nozzles.";

/** Hand-luggage lists of the UK government and the EU (Regulation 2015/1998). */
const UK_HAND_NO = ["hammer", "power-tools", "screwdriver", "baseball-bat", "golf-clubs", "hiking-poles", "trekking-poles"];
const UK_HAND_YES = ["tennis-racket", "fishing-rod", "knitting-needles"];
const EU_HAND_NO: Record<string, string> = {
  "baseball-bat": "EU rules name baseball and softball bats among the blunt objects banned from the cabin.",
  "power-tools": "EU rules ban drills, saws and nail guns from the cabin, cordless ones included.",
  hammer: "EU rules ban tools with a blade or shaft longer than 6 cm that could be used as a weapon from the cabin, and almost every hammer is longer than that.",
  screwdriver: "EU rules ban screwdrivers with a shaft longer than 6 cm from the cabin.",
};

function handLuggageRule(slug: string, item: string, region: "uk" | "eu"): string | undefined {
  if (region === "eu") return EU_HAND_NO[slug] && EU_HAND_NO[slug] + " Pack yours in checked baggage.";
  if (UK_HAND_NO.includes(slug)) return "GOV.UK lists this as not allowed in hand luggage at UK airports, but fine in checked baggage. That can differ from the rule you flew out under, so plan for the flight home too.";
  if (UK_HAND_YES.includes(slug)) return "GOV.UK lists " + item + " as allowed in both hand and checked luggage at UK airports. The airline's size limit still applies.";
  return undefined;
}

/** "Perfume / Cologne" and "Pillow & Travel Neck Pillow" read badly inside a sentence. */
const shortName = (item: ItemLike) => lower(item.name).split(/ \/ | & | \(/)[0];

/** Per-airline rules for single item types, from each airline's own pages (checked 2026-12-27). */
const RIDEABLES: Record<string, string> = {
  delta: "Delta doesn't accept hoverboards or any lithium-powered self-balancing device in carry-on or checked bags. It says their batteries are often above the 160 Wh limit.",
  united: "United's list of items it won't accept in any bag names hoverboards and battery-assisted e-bikes.",
  american: "American bans hoverboards, balance wheels and small electric scooters from both cabin and checked bags.",
  lufthansa: "Lufthansa bans hoverboards, e-bikes and e-scooters from checked baggage whatever the battery size, even with the battery taken out.",
  "air-france": "Air France bans hoverboards, e-scooters and e-skates from the cabin and the hold, even with the battery removed. An e-bike's battery can't travel either, even on its own.",
  "british-airways": "British Airways bans e-bikes, e-scooters, hoverboards and electric ride-on suitcases from the cabin and the hold. If you bring one to the airport, you have to pay for its storage or disposal.",
  ryanair: "Ryanair doesn't carry vehicles with lithium batteries, including hoverboards, e-scooters and e-bikes. The only exception is approved mobility aids.",
  emirates: "Emirates doesn't carry hoverboards or rideable suitcases in any bag, even if you connect from an airline that accepted them.",
  "singapore-airlines": "Singapore Airlines refuses hoverboards, mini-Segways and similar devices at check-in, whether or not the battery comes out.",
};
const SMART_BAGS: Record<string, string> = {
  delta: "Delta wants the battery to be removable. If you check the bag, take the battery out and carry it in the cabin.",
  united: "United accepts a smart bag only if the battery comes out, and you have to remove it before you check the bag or board.",
  lufthansa: "Lufthansa takes a checked smart bag only with the battery out and in your cabin bag. A battery that can't be removed must be 2.7 Wh or less, which is enough for a tracker but not a charger.",
  "british-airways": "British Airways accepts a smart bag only if you can detach the battery yourself. Up to 100 Wh can stay in the bag in the cabin; in the hold, the battery must come out and travel with you.",
  ryanair: "Ryanair wants the battery taken out before the bag goes in the hold, then kept under the seat in front or on you. A battery that can't be removed must not be over 2.7 Wh.",
  emirates: "Emirates lets the battery stay in a cabin smart bag that is fully switched off. A checked one needs its battery out, and a bag with a fixed battery is banned from both.",
  "singapore-airlines": "Singapore Airlines lets a removable battery of up to 160 Wh stay in the bag in the cabin. If you check the bag, carry the battery with you, or it will be refused at check-in.",
};
const DRY_ICE: Record<string, string> = {
  delta: "Delta accepts up to 2.5 kg (5.5 lb) in a package that lets gas escape. Label it \"Dry Ice\" with the net weight and what it is cooling. Ordinary wet ice isn't allowed.",
  united: "United accepts up to 2.5 kg (5.5 lb) per passenger in carry-on or checked bags. The container must be vented and labelled with the net weight, and there is a service charge if you check it.",
  american: "American accepts up to 2.5 kg (5.5 lb) in a carry-on if it is in a vented hard plastic or thick styrofoam container. Tell a ticket or gate agent that you have it.",
  "air-france": "Air France allows up to 2.5 kg per person for chilling perishable goods, in packaging that lets the carbon dioxide escape.",
  "british-airways": "British Airways approves up to 2.5 kg per person automatically, in cabin or checked bags. Pack a printed copy of its restricted items page with the ice, and mark a checked bag \"dry ice\" with the net weight.",
  "singapore-airlines": "Singapore Airlines allows up to 2.5 kg per person when it is used to pack perishables.",
};
const GUNS: Record<string, string> = {
  delta: "Delta takes firearms only in checked bags, securely boxed, and up to 5 kg (11 lb) of ammunition per person in its original or purpose-made packaging. Gunpowder is never allowed.",
  american: "American takes firearms only in checked bags and only if you declare them at check-in. You can check up to 5 kg (11 lb) of ammunition for sport in the maker's packaging or a purpose-made box.",
  lufthansa: "Lufthansa needs to approve sporting and hunting guns before you travel, charges a fee by route and wants you at check-in at least 120 minutes before departure. Ammunition is limited to 5 kg and goes in a separate bag from the gun.",
  "air-france": "Air France carries only sporting and hunting guns, booked in advance and with your licences to show. Ammunition is limited to 5 kg per passenger, and two people can't share one package.",
  "british-airways": "British Airways wants to hear from you before you travel, with the type, calibre and number of guns, or they won't be allowed on board. Ammunition is limited to 5 kg (11 lb) per person.",
  ryanair: "Ryanair doesn't carry firearms or ammunition at all, in the cabin or in checked bags. Toy and replica guns are banned too.",
  emirates: "Emirates must approve any firearm or ammunition at least three days before the flight, with a limit of 5 kg of ammunition per person. Bringing a gun into the UAE also needs clearance from UAE Customs and the Ministry of Defence.",
  "singapore-airlines": "Singapore Airlines bans guns and ammunition by default. Its only exception is sporting guns arranged with the airline beforehand, with up to 5 kg of ammunition in a sturdy box. Singapore itself also requires a police licence.",
};
const OWN_FOOD: Record<string, string> = {
  delta: "Delta accepts perishable food in carry-on or checked bags, but at your own risk, so it won't pay if something spoils.",
  american: "On flights to the EU, American reminds passengers that meat, cheese and other animal products can't be brought in.",
  united: "United accepts food for your own use, but not bulk quantities that look like commercial goods, and not ready-to-eat military meals (MREs).",
  "british-airways": "You can eat your own food on British Airways, but the crew can't heat it or keep it cold.",
  ryanair: "Ryanair lets you bring your own food and soft drinks on board. Hot drinks aren't allowed, for safety reasons.",
  emirates: "Emirates suggests bringing food that needs no fridge or heating. Other passengers may bring their own food too, so the cabin is never allergen-free.",
  "singapore-airlines": "Singapore Airlines lets passengers eat their own snacks and meals on board, and can't promise a nut-free cabin. Military-style ready meals (MREs) are banned from every bag.",
};
const PEANUT_SLUGS = ["nuts", "peanut-butter"];
const BAG_ONLY_FOOD = ["dog-food", "cat-food", "raw-meat", "eggs", "protein-powder", "coffee-beans", "ground-coffee", "spices"];

/** Things filed under Electronics that contain no battery. */
const NO_BATTERY: Record<string, string> = {
  "extension-cord": "An extension cord has no battery, so airline battery limits don't apply and it can go in either bag. Don't plug one into a seat socket; keep it for the hotel or the terminal.",
  "laptop-charger": "A mains laptop charger has no battery, so it can go in either bag. Carry it with the laptop, since you may want it if your checked bag is late.",
  "phone-charger": "A wall charger and cable have no battery, so they can go in either bag. A portable charger is different: it has a battery and must stay in the cabin.",
  tripod: "A tripod has no battery, so only its size matters. Folded, it has to fit inside your cabin bag; a long or heavy one is easier to check.",
  "wifi-router": "A plug-in router has no battery and can go in either bag. A pocket hotspot does have one, so keep that in your cabin bag.",
  "camera-film": "Film has no battery, but X-rays can fog it. TSA recommends keeping undeveloped film out of checked bags and asking for a hand inspection at the checkpoint. Elsewhere, staff may refuse a hand check.",
};

/** Hubs that let bigger liquid containers through (airport pages checked 2026-12-27). */
const HUB_LIQUIDS: Record<string, string> = {
  lufthansa: "Bigger bottles pass only at CT-scanner lanes, such as those at Frankfurt and Munich.",
  "british-airways": "Bigger bottles, up to 2 litres, pass at Heathrow and Gatwick, but your airport on the way home may refuse them.",
  ryanair: "Bigger bottles, up to 2 litres, pass at Dublin, but your airport on the way home may refuse them.",
};

/** Items the airline refuses although TSA rules would allow them. */
export function getAirlineBan(slug: string, airlineSlug: string): string | undefined {
  if (airlineSlug === "ryanair" && ["firearms", "ammunition"].includes(slug)) return GUNS.ryanair;
  if (airlineSlug === "air-france" && slug === "e-bike-battery") return "Air France doesn't carry e-bike batteries in any bag, even when they are taken off the bike.";
  return undefined;
}

/** Notes added on 2026-12-27 for item types that had only general text. */
function airlineExtraNotes(item: ItemLike, a: AirlineProfile): Note[] {
  const out: Note[] = [];
  const name = shortName(item);
  const us = ["delta", "united", "american"].includes(a.slug);
  if (["hoverboard", "e-bike-battery"].includes(item.slug)) out.push({ title: `Hoverboards, e-bikes and scooters on ${a.name}`, body: RIDEABLES[a.slug] });
  if (item.slug === "smart-luggage" && SMART_BAGS[a.slug]) out.push({ title: `Smart bag batteries on ${a.name}`, body: SMART_BAGS[a.slug] });
  if (a.slug === "british-airways" && item.slug === "cremated-remains") out.push({ title: "Carrying ashes on British Airways", body: "British Airways accepts ashes in hand or checked baggage as part of your allowance, and you don't need to tell it first. Bring the death certificate and cremation certificate, and put the urn in a tightly sealed, sturdy outer box. If X-ray staff can't see inside the urn, it won't be allowed through." });
  if (a.slug === "singapore-airlines" && ["knitting-needles", "sewing-kit"].includes(item.slug)) out.push({ title: "Needles and scissors on Singapore Airlines", body: "Singapore Airlines asks passengers to check scissors, embroidery, crochet and knitting needles wherever local law treats them as sharp objects. If you aren't sure about your departure airport, pack them in checked baggage." });
  if (item.slug === "dry-ice" && DRY_ICE[a.slug]) out.push({ title: `Dry ice on ${a.name}`, body: DRY_ICE[a.slug] });
  if (["firearms", "ammunition"].includes(item.slug) && GUNS[a.slug]) out.push({ title: `Guns and ammunition on ${a.name}`, body: GUNS[a.slug] });
  if (a.slug === "ryanair" && ["olive-oil", "cooking-oil"].includes(item.slug)) out.push({ title: "Ryanair's one-litre oil limit", body: "Ryanair's terms ban more than one litre of edible oil per passenger in total, olive oil included. That is stricter than most airlines, so don't pack a large tin." });
  if (a.slug === "british-airways" && PEANUT_SLUGS.includes(item.slug)) out.push({ title: "Peanuts on British Airways", body: "British Airways doesn't serve peanuts because of allergies, and it asks passengers not to bring them into the cabin. Pack them in your checked bag." });
  else if (classifyItem(item.slug, item.category).has("food") && !BAG_ONLY_FOOD.includes(item.slug) && OWN_FOOD[a.slug]) out.push({ title: `Your own food on ${a.name}`, body: OWN_FOOD[a.slug] });
  if (item.slug === "backpack") out.push({ title: `Is a backpack a personal item on ${a.name}?`, body: a.slug === "emirates"
    ? "In Economy, Emirates allows one cabin piece, so your backpack is your cabin bag: up to 55 x 38 x 22 cm and 7 kg. Pack a second small bag inside it."
    : a.slug === "ryanair"
    ? "A backpack of up to 40 x 30 x 20 cm is your free small bag and goes under the seat. A bigger one needs Priority & 2 Cabin Bags, which allows a second bag of up to 55 x 40 x 20 cm and 10 kg."
    : `It depends on the size. The second item on ${a.name} is ${a.personalItem}. A bigger backpack counts as your main cabin bag instead.` });
  if (["blanket", "pillow"].includes(item.slug)) out.push({ title: `Will ${a.name} count a ${name} as an extra bag?`, body: a.slug === "emirates"
    ? `We found no Emirates rule that gives you a ${name} on top of your allowance. Economy allows one cabin piece, so pack it inside or strap it on within 55 x 38 x 22 cm.`
    : `Staff can count a loose ${name} as an item. To be safe, fit it inside your cabin bag or your second item, which is ${a.personalItem}.` });
  if (TOILETRY_SLUGS.includes(item.slug)) out.push({ title: `How much ${name} you can check on ${a.name}`, body: us
    ? a.slug === "american"
      ? "American allows up to 70 ounces of personal care items in checked bags, with no container over 16 fl oz. Put caps on aerosol nozzles."
      : "Checked bags have a limit too. Under FAA rules, " + FAA_TOILETRIES
    : a.slug === "singapore-airlines"
    ? "Singapore Airlines limits toiletries and aerosols to 0.5 kg or 0.5 litres each, and 2 kg or 2 litres in total per passenger."
    : `On ${a.name} flights to or from the US, FAA rules also limit checked toiletries: ${FAA_TOILETRIES}` });
  if (us && item.slug === "power-tools") out.push({ title: "Power tools and their batteries", body: "TSA wants power tools in checked bags, even with the battery fitted, and protected from switching on. Spare lithium batteries do the opposite: they must go in your carry-on." });
  else if (us && item.slug === "hammer") out.push({ title: "Why a small hammer doesn't pass", body: "TSA lets many tools of 7 inches or less through in carry-on bags, but it lists hammers separately as checked baggage only." });
  else if (a.slug === "emirates" && ["hammer", "power-tools", "screwdriver"].includes(item.slug)) out.push({ title: "Tools through Dubai airport", body: item.slug === "power-tools" ? "Drills are banned from the Emirates cabin, and so are other tools longer than 6 cm. Pack them in checked baggage and carry spare lithium batteries with you." : "Emirates bans tools with a blade or shaft over 6 cm from the cabin, so pack yours in checked baggage." });
  const region = a.slug === "british-airways" ? "uk" : ["lufthansa", "air-france", "ryanair"].includes(a.slug) ? "eu" : undefined;
  const rule = region && handLuggageRule(item.slug, name, region);
  if (rule) out.push({ title: `${name.charAt(0).toUpperCase()}${name.slice(1)} at ${region === "uk" ? "UK" : "EU"} airports`, body: rule });
  if (item.slug === "duty-free-alcohol") out.push({ title: `Duty-free bottles and connections on ${a.name}`, body: us
    ? "If you connect in the US after an international flight, TSA accepts duty-free bottles over 100 ml only in the shop's sealed tamper-evident bag, with a receipt from the last 48 hours. If the bottle can't be screened, it has to be checked, so leave room in your suitcase."
    : "Keep the bottle in the shop's sealed tamper-evident bag with the receipt until your last flight. If you connect in the US, TSA also wants the purchase to be less than 48 hours old." });
  return out;
}

function countryExtraNotes(item: ItemLike, c: CountryProfile): Note[] {
  const out: Note[] = [];
  const name = shortName(item);
  if (c.slug === "japan" && COSMETIC_SLUGS.includes(item.slug)) out.push({ title: "Japan's limit on cosmetics", body: "Japan's health ministry lets travellers bring up to 24 pieces of each cosmetic item for their own use without an import certificate." });
  if (c.slug === "japan" && ["perfume", "cologne"].includes(item.slug)) out.push({ title: "Japan's duty-free limit for fragrance", body: "Japan Customs gives each adult 2 ounces of perfume duty-free, about 56 ml." });
  if (c.slug === "australia" && item.slug !== "bug-spray" && (COSMETIC_SLUGS.includes(item.slug) || TOILETRY_SLUGS.includes(item.slug))) out.push({ title: "Duty on toiletries in Australia", body: "Articles for personal hygiene and grooming are free of duty and tax in your own baggage. Perfume concentrates are the exception the Australian Border Force names." });
  if (c.slug === "usa" && TOILETRY_SLUGS.includes(item.slug)) out.push({ title: "The limit for checked toiletries", body: "On US flights, " + FAA_TOILETRIES });
  if (["guitar", "violin"].includes(item.slug) && c.slug === "canada") out.push({ title: "Rosewood, ivory and Canadian rules", body: "Canada exempts guitars made with protected wood from CITES permits when you carry them as personal effects. Instruments with elephant ivory still need permits." });
  if (["guitar", "violin"].includes(item.slug) && c.slug === "uk") out.push({ title: "Instruments with ivory or protected wood", body: "GOV.UK says instruments containing ivory or some protected timbers need a CITES certificate to cross borders. If you travel often, a musical instrument certificate covers several trips." });
  if (c.slug === "japan" && ["power-bank", "portable-charger", "battery-pack"].includes(item.slug)) out.push({ title: "Power banks on flights in Japan", body: "Since 24 April 2026, Japan's transport ministry limits passengers to two power banks of up to 160 Wh each. You can't charge them or use them to charge other devices on board, and they stay with you, not in the overhead bin. JAL and ANA lower the limit to 100 Wh from 1 January 2027." });
  const region = c.slug === "uk" ? "uk" : c.slug === "germany" || c.slug === "france" ? "eu" : undefined;
  const rule = region && handLuggageRule(item.slug, name, region);
  if (rule) out.push({ title: `${name.charAt(0).toUpperCase()}${name.slice(1)} on flights home from ${c.name}`, body: rule });
  const home = HOME_FLIGHT_RULES[c.slug]?.[item.slug];
  if (home) out.push({ title: `${name.charAt(0).toUpperCase()}${name.slice(1)} on flights home from ${c.name}`, body: home });
  return out;
}

export function getAirlineContent(item: ItemLike, airlineSlug: string): ComboContent | undefined {
  const a = AIRLINES[airlineSlug];
  if (!a) return undefined;
  const f = classifyItem(item.slug, item.category);
  const name = lower(item.name);
  const notes: Note[] = [];
  const hasPair = getPairFacts("airline", item.slug, a.slug).length > 0;

  notes.push({ title: `Security screening on ${a.name} flights`, body: a.screening });

  if (f.has("powerBank") || f.has("spareBattery")) {
    notes.push({ title: `${a.name} power bank and spare battery rules`, body: `${a.powerBanks} Spare lithium batteries follow the same idea on every airline: carry-on only, terminals taped or in their own pouch, up to 100 Wh each without approval.` });
    if (a.slug === "singapore-airlines" && DRY_CELLS.includes(item.slug)) notes.push({ title: "Spare household batteries on Singapore Airlines", body: "Singapore Airlines is stricter than TSA here: spare batteries, including dry and nickel-metal hydride cells, can't go in checked bags. Carry them in the cabin in their original packaging, or tape the terminals. The limit is 20 spares per passenger, dropping to 18 on 1 January 2027." });
  } else if (NO_BATTERY[item.slug]) {
    notes.push({ title: `Packing ${name} for ${a.name}`, body: NO_BATTERY[item.slug] });
  } else if (item.slug === "hoverboard" || item.slug === "e-bike-battery") {
    // The airline's own rule is added below; the general device advice does not fit.
  } else if (f.has("batteryDevice")) {
    notes.push({ title: `Lithium batteries in ${name} on ${a.name}`, body: `Devices with built-in batteries are best kept in your ${a.name} carry-on. If one goes in a checked bag, switch it fully off and protect it from being turned on.${DEVICE_LIMITS[a.slug] && !hasPair ? ` ${DEVICE_LIMITS[a.slug]}` : ""} If you carry a power bank to charge it: ${a.powerBanks}` });
  } else if (f.has("vape")) {
    notes.push({ title: `${a.name} rules for vapes`, body: `E-cigarettes and vapes are allowed only in the cabin or on your person, never in checked bags, and you can't use or charge them on board. ${a.powerBanks.split(".")[0]}.` });
  }

  if (f.has("heatingAppliance")) {
    notes.push({ title: "Heating appliances", body: `Cordless heated tools powered by lithium or butane cartridges are restricted. Corded ${name}s travel in either bag; let them cool and pack them in a heat-resistant pouch.` });
  }

  if (f.has("alcohol")) {
    notes.push({ title: `Alcohol on ${a.name}`, body: `In checked bags you can carry up to 5 litres per person of drinks between 24% and 70% alcohol in unopened retail packaging; above 70% is banned. In the cabin, bottles over 100 ml only pass security if bought after screening in a sealed duty-free bag. ${a.name} doesn't let you drink your own alcohol on board.` });
  } else if (f.has("liquid")) {
    notes.push({ title: `Liquids in your ${a.name} cabin bag`, body: `On ${a.name} departures, containers over 100 ml (3.4 oz) go in checked baggage unless they are medicines, baby food or bought after security. Pack all small containers in one clear, resealable 1-litre bag.${HUB_LIQUIDS[a.slug] ? ` ${HUB_LIQUIDS[a.slug]}` : ""}` });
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
      : a.slug === "emirates"
      ? "In Emirates First and Business Class, a garment bag can be your second cabin piece, up to 7 kg and no more than 20 cm thick when folded. In Economy you get one piece, so the garment bag is your carry-on."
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

  if (a.slug === "emirates" && f.has("food")) {
    notes.push({ title: "Bringing food into Dubai", body: "Dubai Customs lists cooked and home-made food among the things travellers can't bring in. The UAE government allows personal food imports but restricts some types and quantities, so carry shop-bought, sealed and labelled food in small amounts." });
  }
  if (a.slug === "emirates" && ["protein-powder", "creatine"].includes(item.slug)) {
    notes.push({ title: "Powders on Emirates", body: "On flights to, from or through the US, and from or through Australia and New Zealand, Emirates doesn't allow powders in containers of 350 ml or more in the cabin. Dubai airport takes them too, depending on where you flew from, so pack a full tub in your checked bag." });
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

  notes.push(...airlineExtraNotes(item, a));
  notes.push(...getPairFacts("airline", item.slug, a.slug));
  notes.push({ title: `Before your ${a.name} flight`, body: (AIRLINE_TIPS[a.slug] ?? []).join(" ") });
  notes.push({ title: `${a.name} bag allowance`, body: `On ${a.name} you can bring ${a.cabinBag}. ${a.cabinWeight} Checked bags: ${a.checked}.` });

  const ban = getAirlineBan(item.slug, a.slug);
  const intro = `${ban ? `${ban} ` : ""}${item.name} ${verb(item.name)} ${statusWord(item.carryOn.status)} in carry-on bags and ${statusWord(item.checkedBag.status)} in checked bags under TSA rules. Here is what changes when you fly ${a.name}, whose main hubs are ${a.hubs}.`;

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
    tobacco: "The duty-free allowance is 200 cigarettes, 50 cigars, 200 g of loose tobacco and 200 tobacco sticks. You must be at least 18, and visitors declare all tobacco to the CBSA.",
    food: "Declare all food, plant and animal products to the CBSA on arrival; undeclared items can be seized and fined.",
    meatDairy: "Meat and dairy from many countries are restricted by the CFIA, and pet food containing meat often is too. Declare it.",
    produce: "Fresh fruit and vegetables must be declared; some are refused depending on where they come from.",
    babyMilk: "Infant formula and baby food for the trip are allowed; declare them.",
    medicine: "Bring up to a 90-day supply of prescription medicine in its original labelled packaging.",
    controlledMedicine: "Prescription medicine is allowed in personal quantities with the label or a prescription. Melatonin is sold over the counter in Canada.",
    cbd: "It is illegal to bring cannabis or CBD products across the Canadian border, even though cannabis is legal inside Canada.",
    vapes: "Vapes are legal in Canada for adults. You can bring in up to 120 ml of vape liquid, spread over no more than 12 devices and containers, as your personal allowance. You must be at least 18, and visitors declare vaping products to the CBSA.",
    knives: "Most knives are legal to own, but switchblades, butterfly knives and other prohibited weapons can't be imported.",
    pepperSpray: "Pepper spray meant for use on people is a prohibited weapon in Canada; only bear spray labelled for animals is legal.",
    drones: "To fly a drone of 250 g or more in Canada, visitors need a Canadian drone pilot certificate and a special flight operations certificate (SFOC) from Transport Canada, which can take up to 30 working days.",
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
    medicine: "You can bring up to a one-month supply of prescription medicine, or two months of non-prescription medicine, without a permit; more needs a Yunyu Kakunin-sho import certificate.",
    controlledMedicine: "Stimulants such as Adderall are banned in Japan, and cold medicines with pseudoephedrine (such as Sudafed) are not allowed. Check every prescription before you fly.",
    cbd: "Any product containing THC is illegal in Japan and can lead to arrest; only THC-free CBD is allowed.",
    vapes: "Devices are allowed, but nicotine e-liquid is regulated as a medicine. Customs lets through about one month's supply for your own use, up to 120 ml of liquid.",
    knives: "Japan restricts carrying knives in public, and travellers have been arrested for pocket knives that are legal at home. The US State Department warns that a folding blade over 5.5 cm is illegal to carry.",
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
    drones: "Since January 2026 you need a Flyer ID from the CAA to fly any drone of 100 g or more, and an Operator ID as well if it has a camera or weighs 250 g or more.",
    power: "The UK uses Type G plugs at 230 V.",
    liquids: "Heathrow, Gatwick and some other UK airports now let liquids through in containers of up to 2 litres. Most UK airports still apply the 100 ml limit, so check the airport you fly from.",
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
    knives: "One-handed opening knives and fixed blades over 12 cm can't be carried in public. Since October 2024 no knife of any kind is allowed at public events or on long-distance trains.",
    pepperSpray: "Pepper spray is legal only if labelled for animal defence (Tierabwehrspray).",
    drones: "Drones of 250 g or more, or with a camera, need EU operator registration with the LBA.",
    power: "Germany uses Type C/F plugs at 230 V.",
    liquids: "Frankfurt and Munich now let liquids through in containers of up to 2 litres at security lanes with CT scanners. Other lanes and airports may still apply the EU 100 ml limit, so check before you pack a bigger bottle.",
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
    medicine: "You can bring up to three months' supply of personal medicine without a prescription; a longer course needs one.",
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
    meatDairy: "Meat, dairy and egg products must be declared. Fresh and cured meat is not allowed without a permit. Commercially canned meat and packaged dairy are only allowed if the label shows a country free of foot-and-mouth disease.",
    produce: "Fresh fruit and vegetables are not allowed and must be declared or binned before inspection.",
    babyMilk: "Commercially packaged infant formula is allowed for personal use if the label shows where it was made: up to 10 kg or 10 litres when you travel with the baby. Declare it on arrival.",
    medicine: "Bring up to three months' supply of prescription medicine with a letter or prescription.",
    controlledMedicine: "Some medicines, including melatonin for most people, are prescription-only in Australia, and controlled drugs may need a permit.",
    cbd: "CBD is a prescription-only medicine in Australia.",
    vapes: "Travellers can carry up to 2 vapes, 20 cartridges, capsules or pods, and 200 ml of vape liquid for personal use. The Australian Border Force says you don't need a prescription for that amount. Inside Australia, vapes are sold only in pharmacies, and ordering them from overseas isn't allowed.",
    knives: "Carrying a knife in public without a lawful excuse is illegal in most states.",
    pepperSpray: "Pepper spray is a prohibited import without a permit.",
    drones: "You don't need to register a drone you fly for fun in Australia. Stay below 120 m, 30 m away from people and, above 250 g, 5.5 km from controlled airports.",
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
    cash: "Report more than S$20,000 in cash online, within 72 hours before you arrive or leave.",
    alcohol: "If you've been away 48 hours or more and aren't arriving from Malaysia, you can bring up to 2 L of alcohol duty-free in set combinations.",
    tobacco: "There is no duty-free allowance; all tobacco must be declared and taxed, and packs must meet Singapore's standardised packaging rules.",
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
/** Checked 2026-12-27 against HSA, TGA/ABF and service-public.gouv.fr. */
const POUCH_BANS: Record<string, string> = {
  singapore: "Nicotine pouches are banned in Singapore: you can't bring them in, and possessing or using them is an offence.",
  australia: "Travellers can't bring nicotine pouches into Australia. Since 24 July 2026 they are seized and destroyed at the border, even with a prescription.",
  france: "France has banned importing, possessing and using nicotine pouches since 1 April 2026.",
};

const PROFILE_REVIEWED: Record<string, string> = {
  // Changed on every page of that country or airline.
  "country:uk": "2026-12-27", "country:germany": "2026-12-27", "airline:ryanair": "2026-12-27", "airline:lufthansa": "2026-12-27", "airline:air-france": "2026-12-27", "airline:british-airways": "2026-12-27", "airline:emirates": "2026-12-27",
};

/** Newest date on which the rules shown on this page were checked. */
export function getComboReviewed(kind: "airline" | "country", item: ItemLike, destSlug: string): string {
  const f = classifyItem(item.slug, item.category);
  const country = kind === "country" ? destSlug : "";
  const changed = ((country === "canada" || country === "australia") && f.has("remains")) || (country === "singapore" && item.slug === "nail-clippers") || (country === "canada" && (f.has("vape") || f.has("tobacco"))) || (country === "japan" && (f.has("vape") || f.has("knife") || f.has("medicine"))) || (country === "canada" && f.has("drone")) || (country === "germany" && f.has("knife")) || (country === "france" && f.has("medicine")) || (country === "singapore" && f.has("cash")) || (country === "australia" && f.has("drone")) || (country === "australia" && (f.has("vape") || f.has("babyMilk") || f.has("meatDairy")));
  const airlineChecked = kind === "airline" && ((f.has("batteryDevice") && !!DEVICE_LIMITS[destSlug]) || (destSlug === "singapore-airlines" && DRY_CELLS.includes(item.slug)));
  const a = AIRLINES[destSlug];
  const c = COUNTRIES[destSlug];
  const extra = kind === "airline"
    ? !!a && airlineExtraNotes(item, a).length > 0
    : !!c && (countryExtraNotes(item, c).length > 0 || DOG_SLUGS.includes(item.slug) || !!getCountryContent(item, destSlug)?.notes.some((n) => n.title.startsWith("Customs in ")));
  return [
    COMBO_RULES_REVIEWED,
    getPairChecked(kind, item.slug, destSlug),
    PROFILE_REVIEWED[`${kind}:${destSlug}`],
    changed || airlineChecked || extra ? "2026-12-27" : undefined,
    country && getFoodEntryNote(item.slug, country, "") ? FOOD_RULES_REVIEWED : undefined,
  ].filter((d): d is string => !!d).sort().pop()!;
}

export function getEntryBan(item: ItemLike, countrySlug: string): string | undefined {
  const f = classifyItem(item.slug, item.category);
  if (item.slug === "nicotine-pouches" && POUCH_BANS[countrySlug]) return POUCH_BANS[countrySlug];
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
  if (f.has("tobacco") && !getEntryBan(item, countrySlug)) notes.push({ title: `Tobacco allowance in ${Name}`, body: c.tobacco });
  if (f.has("vape")) notes.push({ title: `Vapes in ${Name}`, body: c.vapes });
  if (f.has("cbd")) notes.push({ title: `CBD in ${Name}`, body: c.cbd });
  if (f.has("controlledMedicine")) notes.push({ title: `Prescription and controlled medicines in ${Name}`, body: `${c.controlledMedicine} ${c.medicine}` });
  else if (f.has("medicine") || f.has("medicalDevice")) notes.push({ title: `Medicines in ${Name}`, body: c.medicine });
  if (f.has("supplement") && c.slug === "japan") notes.push({ title: `Vitamins and supplements in ${Name}`, body: "Japan's personal-import limits depend on how a product is classed. If yours is a medicine or quasi-drug, you can bring up to a two-month supply without an import certificate (Yunyu Kakunin-sho); prescription-only products are limited to a one-month supply. Keep them in the original labelled packaging." });
  if (f.has("supplement") && c.slug === "singapore") notes.push({ title: `Vitamins and supplements in ${Name}`, body: "Singapore's Health Sciences Authority (HSA) personal-import rules cover medicines; for food and health products it points travellers to the Singapore Food Agency (SFA). Medicines that need no approval are limited to a three-month supply with a prescription or doctor's letter, and nicotine medicines bought abroad are not allowed in." });
  if (f.has("babyMilk")) notes.push({ title: `Baby milk and food in ${Name}`, body: c.babyMilk });
  const foodNote = getPairFacts("country", item.slug, c.slug).length ? undefined : getFoodEntryNote(item.slug, c.slug, Name);
  if (foodNote) notes.push(foodNote);
  if (f.has("meatDairy") && !f.has("babyMilk") && !foodNote) notes.push({ title: `Meat and dairy in ${Name}`, body: c.meatDairy });
  if (f.has("produce") && !foodNote) notes.push({ title: `Fresh produce in ${Name}`, body: c.produce });
  if (f.has("food")) notes.push({ title: `Declaring food in ${Name}`, body: c.food });
  if (f.has("cash")) notes.push({ title: `Cash limits in ${Name}`, body: c.cash });
  if (f.has("knife") || f.has("sharp")) notes.push({ title: `Knife laws in ${Name}`, body: c.knives });
  if (f.has("candle")) notes.push({ title: `Candles at ${Name} airports`, body: `Solid wax candles are fine in either bag at ${Name} airports. ${c.slug === "usa" ? "TSA does not allow gel candles in carry-on in any size, so pack them in checked baggage." : `Gel candles count as liquids. ${c.liquids} Larger gel candles belong in checked baggage.`}` });
  else if (f.has("fire")) notes.push({ title: `Lighters and matches when flying from ${Name}`, body: c.slug === "usa"
    ? "TSA allows disposable and Zippo lighters in carry-on bags, and one book of safety matches. Torch lighters, strike-anywhere matches and lighter fluid are banned in both bags. In checked bags, lighters must be empty of fuel unless they are in a DOT-approved case."
    : `Airports in ${c.name} follow the international aviation rule: one small cigarette lighter or one book of safety matches, carried on your person, not in a bag. Torch (jet) lighters, strike-anywhere matches and lighter fluid aren't allowed in any bag. ${c.slug === "australia" ? "Customs has a separate limit of five lighters per adult." : `Lighters for personal use aren't a restricted import, so customs won't stop them.`}` });
  if (f.has("grooming")) notes.push({ title: `Grooming tools at ${Name} airports`, body: c.slug === "singapore" && item.slug === "nail-clippers" ? "Nail clippers aren't a restricted import in Singapore, but its aviation authority lists them as checked baggage only. If yours came with you in the cabin, move them to your checked bag for the flight home." : `Nail clippers, tweezers and nail files aren't restricted imports in ${c.name}. At security, small grooming tools normally pass in your carry-on, but loose razor blades and long metal files are safer in checked baggage, since officers can refuse anything they see as sharp enough to be a weapon.` });
  if (f.has("pepperSpray")) notes.push({ title: `Pepper spray in ${Name}`, body: c.pepperSpray });
  if (item.slug === "bear-spray") notes.push({ title: `Bear spray in ${Name}`, body: `Bear spray can't fly in carry-on or checked bags, so if you need it in ${c.name}, buy it after you land and leave it behind before you fly home. Local rules on pepper sprays still apply: ${c.pepperSpray}` });
  if (f.has("firearm")) notes.push({ title: `Bringing firearms and ammunition into ${Name}`, body: `${c.firearms} Airlines add their own rules: guns travel unloaded in a locked hard case in checked baggage only, declared at check-in, and ammunition must be securely boxed, usually up to 5 kg per passenger.` });
  if (f.has("fireworks")) notes.push({ title: `Fireworks and flights to ${Name}`, body: `Fireworks are explosives, so they can't go in carry-on or checked bags on any flight to or from ${c.name}. If you want them for a celebration there, buy them locally where they are legal.` });
  if (f.has("dryIce")) notes.push({ title: `Dry ice on flights to ${Name}`, body: `International aviation rules allow up to 2.5 kg (5.5 lb) of dry ice per passenger to keep perishables cold, in a package that lets the gas escape and with your airline's approval. The food it keeps cold still counts at customs: ${c.food}` });
  if (f.has("remains")) notes.push({ title: `Bringing ashes into ${Name}`, body: `Carry copies of the death certificate and the cremation certificate in your hand luggage, as officers in ${c.name} may ask to see them. Choose an urn that X-ray machines can see through, such as plastic, wood or ${c.slug === "canada" ? "cardboard" : "thin metal"}, so it can pass security screening.${c.slug === "canada" ? " For the flight home, CATSA says metal, stone and ceramic urns are the least likely to pass, amounts over 350 ml are harder to screen, and officers won't open the container." : c.slug === "australia" ? " For the flight home, ashes are exempt from Australia's powder limits." : ""}` });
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
  if ((f.has("batteryDevice") || f.has("heatingAppliance") || f.has("valuables")) && !getPairFacts("country", item.slug, c.slug).length) {
    notes.push({ title: `New ${name}: the duty-free limit`, body: `Anything new you bring counts towards your allowance on arrival. ${c.goodsAllowance} Keep the receipt in case a customs officer asks.` });
  }
  if (f.has("liquid")) notes.push({ title: `Liquids at ${Name} airports`, body: c.liquids });
  if (f.has("valuables")) notes.push({ title: `Valuables at ${Name} customs`, body: `Personal jewellery and watches you wear or use are not taxed, but new purchases above the duty-free allowance must be declared to ${c.customsAgency}.` });
  if (DOG_SLUGS.includes(item.slug)) notes.push({ title: `Bringing a dog into ${Name}`, body: DOG_ENTRY[c.slug] });
  else if (f.has("pets")) notes.push({ title: `Pets entering ${Name}`, body: `Live animals need an import permit and health certificates from the national agriculture authority before you fly; check well in advance, as some countries require quarantine.` });

  if (notes.length === 0 && !getEntryBan(item, countrySlug)) {
    notes.push({ title: `Customs in ${Name}`, body: `${item.name} for personal use ${verb(item.name) === "are" ? "aren't" : "isn't"} a restricted import in ${c.name}. ${OWN_BELONGINGS[c.slug]} ${c.goodsAllowance.replace("Visitors can bring personal belongings for their own use on the trip. ", "")}` });
  }
  notes.push(...countryExtraNotes(item, c));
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
