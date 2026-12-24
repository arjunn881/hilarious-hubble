/**
 * Buying-intent sections for English item pages ("best X for flying",
 * "travel X case", "X that fits in the overhead bin").
 *
 * Each entry answers the rule first, then lists product types. Every product
 * links to an Amazon.com search with the US store ID (bringonplane-20), shown
 * to every visitor and never hidden or rewritten. India visitors also see an
 * extra Amazon.in link (arjunanayak-21) next to each pick; that extra link is
 * revealed by the India script in Layout.astro.
 *
 * Rendered by src/components/monetization/BuyingGuideBox.astro on
 * /items/<slug>/ (English only, so other locales don't get English text).
 */

export interface BuyingPick {
  /** Product type shown to the visitor. */
  name: string;
  /** Amazon search query (same query is used on Amazon.com and Amazon.in). */
  query: string;
  /** One sentence: why this fits the rule. */
  why: string;
}

export interface BuyingGuide {
  /** H2 heading, written around the buying keyword. */
  heading: string;
  /** The rule in one or two sentences, shown before any product. */
  rule: string;
  picks: BuyingPick[];
  /** What to look for before buying. */
  lookFor?: string[];
  /** Extra notes for the UK, EU, India and other countries. */
  worldwide?: string;
  /** Related guides on this site. */
  guides?: { href: string; label: string }[];
}

const G_POWER_INDIA = { href: "/guide/power-bank-rules-indian-flights/", label: "Power bank rules on Indian flights (DGCA)" };
const G_PERSONAL = { href: "/guide/personal-item-bag-size-by-airline/", label: "Personal item bag sizes by airline" };
const G_CARRYON = { href: "/guide/best-carry-on-luggage-by-airline-size/", label: "Carry-on luggage sizes by airline" };
const G_LOCKS = { href: "/guide/tsa-luggage-locks/", label: "TSA luggage locks: do you need one?" };
const G_SCALE = { href: "/guide/avoid-excess-baggage-fees-luggage-scale/", label: "How to avoid excess baggage fees" };
const G_LIQUIDS = { href: "/guide/tsa-liquids-rule-explained/", label: "The 3-1-1 liquids rule explained" };

export const BUYING_GUIDES: Record<string, BuyingGuide> = {
  "power-bank": {
    heading: "Best power bank for flights: what to buy (US, UK, EU and India)",
    rule: "Power banks go in your carry-on only, never in checked bags. Up to 100 Wh (about 27,000 mAh at 3.7 V) is allowed without asking the airline; 100 to 160 Wh needs airline approval until December 31, 2026, and IATA airline rules no longer allow it from January 1, 2027; over 160 Wh can't fly. In India, DGCA also bans using or charging a power bank during the flight, so charge your phone before you board.",
    picks: [
      { name: "20,000 mAh power bank (about 74 Wh)", query: "20000mah power bank usb c pd", why: "The most capacity most people need, well under the 100 Wh limit on every airline." },
      { name: "10,000 mAh slim power bank (37 Wh)", query: "10000mah slim power bank usb c", why: "Pocket-sized for a day of travel and fine on every airline, including Indian carriers." },
      { name: "Laptop power bank under 100 Wh (65 W to 100 W USB-C)", query: "laptop power bank 100w usb c under 100wh 25000mah", why: "Charges a laptop and stays just under the 100 Wh line. Check the Wh figure on the label." },
    ],
    lookFor: [
      "The watt-hour (Wh) rating printed on the case. Security staff look for it, and a power bank with no readable label can be refused.",
      "A known brand with safety certification (UL, CE or BIS in India).",
      "USB-C Power Delivery, so one cable charges phone, tablet and laptop.",
    ],
    worldwide: "The 100 Wh and 160 Wh limits come from ICAO and IATA, so they're the same in the US (FAA), UK (CAA), EU (EASA) and India (DGCA). From January 1, 2027, IATA airline rules no longer allow power banks over 100 Wh. Some airlines in Asia and the Middle East now also ban using power banks on board, like India does.",
    guides: [G_POWER_INDIA, { href: "/guide/power-bank-on-plane/", label: "Power banks on planes: the full rules" }],
  },
  "portable-charger": {
    heading: "Best MagSafe power bank for flying",
    rule: "A portable charger is a power bank: carry-on only, never checked, and up to 100 Wh without airline approval. A 5,000 to 10,000 mAh magnetic pack is about 19 to 37 Wh, far under the limit.",
    picks: [
      { name: "Magnetic MagSafe power bank, 5,000 mAh", query: "magsafe power bank 5000mah magnetic", why: "Snaps to the back of an iPhone; small enough for a jacket pocket on the plane." },
      { name: "Magnetic MagSafe power bank, 10,000 mAh with stand", query: "magsafe power bank 10000mah kickstand", why: "Two full phone charges and a stand for watching on the tray table." },
      { name: "Qi2 magnetic power bank (iPhone and Android)", query: "qi2 magnetic power bank 10000mah", why: "Works with newer Android phones with magnetic cases too." },
    ],
    lookFor: ["The Wh or mAh rating printed on the case.", "Qi2 or MagSafe certification for fast, cool wireless charging."],
    worldwide: "The same 100 Wh rule applies worldwide. On Indian flights, DGCA bans using power banks during the flight, so charge before boarding.",
    guides: [G_POWER_INDIA],
  },
  razor: {
    heading: "Best razor for carry-on luggage, and a travel razor case",
    rule: "Cartridge razors, disposable razors and electric shavers are fine in your carry-on. Loose blades (safety razor and straight razor blades) are not; pack those in checked bags.",
    picks: [
      { name: "Cartridge razor with travel cover", query: "cartridge razor travel case cover", why: "Allowed in carry-on everywhere, and the cover protects the blades in your bag." },
      { name: "Disposable razor pack", query: "disposable razors travel pack", why: "Cheap, carry-on safe, and nothing to lose if security has questions." },
      { name: "Hard razor travel case", query: "hard razor travel case", why: "Keeps a razor dry and stops it cutting through a toiletry bag." },
      { name: "Cordless electric shaver with travel lock", query: "electric shaver travel lock case", why: "No blade rules at all, and the travel lock stops it switching on in your bag." },
    ],
    worldwide: "UK, EU and Indian airport security follow the same idea: cartridge and disposable razors in the cabin, loose blades in the hold.",
    guides: [{ href: "/items/safety-razor/", label: "Safety razor rules" }],
  },
  "safety-razor": {
    heading: "Safety razor alternatives for carry-on",
    rule: "The safety razor handle can go in your carry-on, but the loose double-edge blades can't. Pack the blades in checked luggage, buy them at your destination, or take a carry-on safe razor instead.",
    picks: [
      { name: "Cartridge razor (carry-on safe)", query: "cartridge razor travel", why: "The closest shave you can take through security without loose blades." },
      { name: "Single-blade cartridge razor", query: "single blade cartridge razor", why: "Feels like a safety razor but the blade is fixed in a cartridge, so it's allowed." },
      { name: "Compact electric shaver", query: "compact travel electric shaver", why: "No blades, no questions at the checkpoint." },
      { name: "Blade bank / blade case for checked bags", query: "razor blade bank disposal case", why: "Keeps spare safety razor blades contained in your checked bag." },
    ],
    guides: [{ href: "/items/razor/", label: "Razor rules for carry-on" }],
  },
  insulin: {
    heading: "Best insulin travel cooler case for flying",
    rule: "Insulin, pens, pumps and supplies are allowed in carry-on and are exempt from the 3-1-1 liquids limit. Tell the officer at screening. Ice packs and gel packs used to keep medicine cold are also allowed, even if partly melted (TSA).",
    picks: [
      { name: "Insulin pen cooler with ice packs", query: "insulin cooler travel case ice packs", why: "Keeps pens at a safe temperature for a long travel day." },
      { name: "Evaporative insulin cooling wallet (no ice)", query: "insulin cooling wallet evaporative", why: "Needs only water, so there are no ice packs to explain at security." },
      { name: "Insulated diabetic supply bag", query: "diabetic supply travel bag insulated", why: "Holds insulin, meter, strips and snacks together in your personal item." },
      { name: "Battery-free insulin case with temperature display", query: "insulin travel case temperature display", why: "Shows you the temperature inside the case at a glance." },
    ],
    lookFor: ["Enough cooling time for your whole trip, door to door.", "A size that fits in your personal item so it's always with you."],
    worldwide: "UK, EU and Indian airports also allow medicine over 100 ml with proof it's needed. Carry a prescription or doctor's letter, especially when flying to the UAE or other countries with strict medicine rules.",
  },
  ozempic: {
    heading: "Best Ozempic travel case for flying (GLP-1 pen coolers)",
    rule: "Ozempic, Wegovy, Mounjaro and Zepbound pens are allowed in carry-on and are exempt from the liquids limit as medicine. Keep them in the cabin, not in checked bags, where they can freeze.",
    picks: [
      { name: "Injection pen cooler case", query: "ozempic pen travel cooler case", why: "Sized for one or two GLP-1 pens with a small ice pack." },
      { name: "Evaporative pen cooling wallet", query: "insulin pen cooling wallet evaporative", why: "Keeps pens cool without ice for up to a few days." },
      { name: "Hard medication case for injection pens", query: "injection pen hard travel case", why: "Protects the pen and needles from being crushed in a bag." },
    ],
    worldwide: "Carry the pharmacy label or a prescription. Some countries (for example the UAE and Japan) have strict medicine import rules, so check before you fly.",
    guides: [{ href: "/items/insulin/", label: "Insulin travel rules" }],
  },
  "breast-milk": {
    heading: "Best breast milk cooler bag for flying",
    rule: "Breast milk is allowed in carry-on in reasonable amounts over 3.4 oz (100 ml), with or without your baby. Ice packs and freezer packs to keep it cold are allowed too. Tell the officer at screening.",
    picks: [
      { name: "Breast milk cooler bag with ice pack", query: "breast milk cooler bag ice pack travel", why: "Holds 4 to 6 bottles cold for a full travel day." },
      { name: "Portable breast milk chiller", query: "portable breast milk chiller travel", why: "Keeps milk cold for many hours without a fridge." },
      { name: "Breast milk storage bags (leak-proof)", query: "breast milk storage bags leak proof", why: "Flat, light and easy for security to screen." },
    ],
    worldwide: "UK, EU and Indian airports also allow breast milk over 100 ml for babies. Check your departure airport for any quantity limit.",
    guides: [{ href: "/items/breast-pump/", label: "Breast pump rules" }],
  },
  "breast-pump": {
    heading: "Best portable breast pump for flying",
    rule: "Breast pumps are medical devices: allowed in carry-on and, under US rules, they don't count toward your carry-on limit. Battery pumps with built-in lithium batteries should stay in the cabin.",
    picks: [
      { name: "Wearable breast pump", query: "wearable breast pump hands free", why: "Pump discreetly in your seat or a lounge without a power outlet." },
      { name: "Portable rechargeable breast pump", query: "portable rechargeable breast pump", why: "USB-C charging from a power bank or seat outlet." },
      { name: "Breast pump travel bag with cooler", query: "breast pump bag cooler compartment", why: "Pump, parts and milk cooler in one bag." },
    ],
    guides: [{ href: "/items/breast-milk/", label: "Breast milk rules" }],
  },
  "collapsible-stroller": {
    heading: "Best travel stroller that fits in the overhead bin",
    rule: "Strollers go through security and are usually checked free at the gate. A compact stroller that folds small enough for the overhead bin can come on board, if it fits the airline's carry-on size.",
    picks: [
      { name: "Compact folding travel stroller (cabin size)", query: "compact travel stroller fits overhead bin", why: "Folds to about carry-on size so you can keep it with you." },
      { name: "One-hand fold lightweight stroller", query: "one hand fold lightweight travel stroller", why: "Folds while holding your baby at the gate." },
      { name: "Stroller travel bag (for gate check)", query: "stroller travel bag gate check", why: "Protects the stroller if the bin is full and it has to be gate-checked." },
    ],
    lookFor: ["Folded size: compare it to your airline's carry-on limit (22 x 14 x 9 in in the US, about 55 x 40 x 20 cm in Europe).", "Weight under about 7 kg (15 lb)."],
    worldwide: "Most airlines worldwide let you gate-check a stroller free, but low-cost airlines in Europe and Asia may require it at check-in.",
    guides: [G_CARRYON, { href: "/items/stroller/", label: "Stroller rules" }],
  },
  stroller: {
    heading: "Best stroller bag for gate check",
    rule: "Full-size strollers are usually gate-checked free and go in the hold. A padded gate check bag protects it from dirt and damage.",
    picks: [
      { name: "Padded stroller travel bag", query: "padded stroller travel bag", why: "Extra padding for full-size strollers in the hold." },
      { name: "Gate check bag for single stroller", query: "gate check bag stroller", why: "Light, bright and easy to spot on the jet bridge." },
      { name: "Gate check bag for car seat and stroller combo", query: "gate check bag car seat stroller combo", why: "One bag for both when flying with a travel system." },
    ],
    guides: [{ href: "/items/collapsible-stroller/", label: "Strollers that fit in the overhead bin" }, { href: "/items/car-seat/", label: "Car seat rules" }],
  },
  "car-seat": {
    heading: "Best car seat travel bag for the airplane",
    rule: "FAA-approved car seats can be used on board if you bought a seat for your child, or checked free (at the counter or gate) on most airlines.",
    picks: [
      { name: "Padded car seat travel bag", query: "padded car seat travel bag airplane", why: "Protects the seat if you check it." },
      { name: "Car seat travel bag with backpack straps", query: "car seat travel bag backpack straps", why: "Carry the seat hands-free through the airport." },
      { name: "Car seat travel cart / stroller strap", query: "car seat travel cart airport", why: "Turns the car seat into a stroller to roll through the terminal." },
    ],
    worldwide: "Outside the US, look for the label your airline accepts (FAA, EU ECE R44/R129, or other national approval) if you want to use the seat on board.",
    guides: [{ href: "/items/stroller/", label: "Stroller gate check rules" }],
  },
  "wine-bottle": {
    heading: "Best wine bottle protector for checked luggage",
    rule: "A 750 ml bottle is over the 100 ml cabin limit, so wine goes in checked bags (or duty-free in a sealed bag). In the US, wine under 24% alcohol has no limit in checked bags apart from customs allowances.",
    picks: [
      { name: "Reusable padded wine bottle sleeve", query: "reusable padded wine bottle protector travel", why: "Cushions the bottle and seals in leaks." },
      { name: "Inflatable wine bottle protector bags", query: "inflatable wine bottle protector bags", why: "Light and cheap; pack a few for a wine trip." },
      { name: "Wine suitcase / bottle carrier luggage", query: "wine suitcase bottle carrier luggage", why: "For bringing back a case of wine safely." },
    ],
    worldwide: "Customs allowances differ: for example the US allows 1 litre duty-free, the UK 18 litres of still wine from outside Great Britain, and India 2 litres. Declare anything over.",
    guides: [{ href: "/items/whiskey/", label: "Whiskey and spirits rules" }],
  },
  whiskey: {
    heading: "Best whiskey bottle protector for a suitcase",
    rule: "Full bottles go in checked bags. Spirits up to 70% alcohol (140 proof) are allowed in checked bags in the US, up to 5 litres per person; over 70% is banned.",
    picks: [
      { name: "Padded bottle sleeve (reusable)", query: "padded bottle protector sleeve reusable whiskey", why: "Protects a 700 to 750 ml bottle between clothes." },
      { name: "Leak-proof bottle bag", query: "leak proof bottle bag travel", why: "Seals in liquid if the bottle breaks." },
      { name: "Hard-shell bottle travel case", query: "hard shell bottle travel case", why: "Best protection for an expensive bottle." },
    ],
    worldwide: "Duty-free allowances vary by country (for example 1 litre for the US, 2 litres for India, 4 litres of spirits into the UK from outside Great Britain).",
    guides: [{ href: "/items/wine-bottle/", label: "Wine bottle rules" }],
  },
  airpods: {
    heading: "Best airplane Bluetooth adapter for AirPods",
    rule: "AirPods and other wireless earbuds are allowed in carry-on and you can use them on board. Seat screens use a wired 3.5 mm jack, so you need a small Bluetooth transmitter to hear the movie on AirPods.",
    picks: [
      { name: "Airplane Bluetooth transmitter (3.5 mm)", query: "airplane bluetooth transmitter airpods", why: "Plugs into the seat jack and sends audio to your AirPods." },
      { name: "Dual-pairing Bluetooth adapter", query: "airfly duo bluetooth transmitter two headphones", why: "Two people can watch the same seat screen." },
      { name: "Dual-prong airplane headphone adapter", query: "airplane headphone adapter dual prong", why: "For older seats with two-pin sockets." },
    ],
    worldwide: "Works on any airline with a seat screen. Bluetooth is allowed in flight on almost all airlines; switch it off if the crew asks.",
  },
  drone: {
    heading: "Best LiPo safe bag for drone batteries",
    rule: "Drones can go in carry-on or checked bags, but spare lithium (LiPo) batteries must be in your carry-on only, with terminals protected. Batteries up to 100 Wh need no approval; 100 to 160 Wh need airline approval (max 2).",
    picks: [
      { name: "Fire-resistant LiPo safe bag", query: "lipo safe bag fireproof drone battery", why: "Contains a battery fire and keeps terminals covered." },
      { name: "Drone battery case with separate slots", query: "drone battery case separate slots lipo", why: "Keeps each battery apart so they can't short." },
      { name: "Drone backpack (carry-on size)", query: "drone backpack carry on", why: "Drone, controller and batteries together in the cabin." },
    ],
    worldwide: "The battery rules are the same worldwide (ICAO). Flying the drone is a separate question: India, the UAE and many countries require registration or ban drone imports, so check before you pack one.",
    guides: [{ href: "/items/camera-batteries/", label: "Camera battery rules" }],
  },
  "camera-batteries": {
    heading: "Best camera battery case for carry-on",
    rule: "Spare lithium camera batteries go in your carry-on only, never checked. Cover the terminals or keep each battery in its own slot so they can't short-circuit.",
    picks: [
      { name: "Hard camera battery case", query: "camera battery case hard", why: "Separate slots protect the terminals." },
      { name: "Fire-resistant battery bag", query: "fireproof battery bag lipo", why: "Extra protection for several spares." },
      { name: "Battery terminal covers", query: "camera battery terminal covers", why: "Cheap way to meet the short-circuit rule." },
    ],
    guides: [{ href: "/items/drone/", label: "Drone battery rules" }, { href: "/items/tripod/", label: "Tripod rules" }],
  },
  "cpap-machine": {
    heading: "Best CPAP travel bag for carry-on",
    rule: "CPAP machines are allowed in carry-on and, under US rules, a medical device doesn't count toward your carry-on limit. Take it out of its bag for screening.",
    picks: [
      { name: "CPAP travel bag", query: "cpap travel bag carry on", why: "Holds the machine, mask and hose with padding." },
      { name: "Travel CPAP battery (under 100 Wh)", query: "cpap battery under 100wh travel", why: "Power for long-haul flights; keep it under 100 Wh, or get airline approval." },
      { name: "Clear bag for CPAP screening", query: "clear cpap bag screening", why: "Keeps the mask clean when it's placed in the tray." },
    ],
    worldwide: "Most airlines worldwide let you carry a CPAP as an extra bag. To use it in flight, tell the airline in advance (often 48 hours).",
  },
  perfume: {
    heading: "Best refillable travel perfume atomizer",
    rule: "Perfume in your carry-on must be 3.4 oz (100 ml) or less per bottle, in your liquids bag. Larger bottles go in checked bags.",
    picks: [
      { name: "Refillable perfume atomizer (5 to 10 ml)", query: "refillable perfume atomizer travel", why: "Take your scent without the big bottle." },
      { name: "Pump-fill atomizer set", query: "perfume atomizer pump refill set", why: "Fills from the bottle's sprayer without spilling." },
      { name: "Leak-proof atomizer with case", query: "perfume atomizer leak proof case", why: "Stays shut in a pocket or toiletry bag." },
    ],
    worldwide: "The 100 ml limit is the same in the UK, EU, India and most countries. A few airports with new CT scanners have relaxed the limit, but your return airport may not have, so pack for 100 ml.",
    guides: [G_LIQUIDS],
  },
  shampoo: {
    heading: "Leakproof travel bottles for shampoo (3.4 oz / 100 ml)",
    rule: "Shampoo in your carry-on must be 3.4 oz (100 ml) or less per bottle, all in one quart-size (1 litre) clear bag. Larger bottles go in checked bags.",
    picks: [
      { name: "Silicone travel bottle set (3.4 oz / 100 ml)", query: "silicone travel bottles 3.4 oz leak proof", why: "Squeezable and leak-proof, right at the limit." },
      { name: "TSA-approved clear toiletry bag", query: "tsa approved clear toiletry bag quart", why: "The quart-size bag you need at security." },
      { name: "Shampoo bar with tin", query: "shampoo bar travel tin", why: "Solid, so it doesn't count as a liquid at all." },
    ],
    worldwide: "The UK, EU and India use the same 100 ml / 1 litre bag rule. In India, bottles sold as '100 ml travel bottles' on Amazon.in work for domestic and international flights.",
    guides: [G_LIQUIDS, { href: "/items/shampoo-bar/", label: "Shampoo bar rules" }],
  },
  "shampoo-bar": {
    heading: "Best shampoo bar for travel, with a case",
    rule: "Shampoo bars are solid, so they skip the 3-1-1 liquids rule. Any size can go in carry-on without the quart bag.",
    picks: [
      { name: "Shampoo bar travel tin", query: "shampoo bar travel tin case", why: "Keeps the bar dry and stops it squashing." },
      { name: "Shampoo and conditioner bar set", query: "shampoo conditioner bar set travel", why: "Replaces two liquids in your bag." },
      { name: "Draining soap case", query: "draining soap case travel", why: "Lets a wet bar dry before you pack it." },
    ],
    guides: [{ href: "/items/shampoo/", label: "Liquid shampoo rules" }],
  },
  "wedding-dress": {
    heading: "Best wedding dress travel garment bag for the plane",
    rule: "Wedding dresses are allowed in carry-on. Ask your airline ahead whether there's closet space; otherwise it goes flat in the overhead bin.",
    picks: [
      { name: "Long garment bag for wedding dresses", query: "wedding dress garment bag travel long", why: "Full length, breathable, and has room for a train." },
      { name: "Foldable carry-on garment bag", query: "foldable garment bag carry on dress", why: "Folds to fit the overhead bin." },
      { name: "Travel steamer (dual voltage)", query: "dual voltage travel steamer", why: "Gets creases out after the flight." },
    ],
    guides: [{ href: "/items/suit/", label: "Suit garment bag rules" }],
  },
  suit: {
    heading: "Best carry-on garment bag for a suit",
    rule: "Suits are fine in carry-on. A folding garment bag that fits the overhead bin keeps them flat.",
    picks: [
      { name: "Folding carry-on garment bag", query: "carry on garment bag suit foldable", why: "Folds in half or thirds to fit the bin." },
      { name: "Garment duffel bag", query: "garment duffle bag suit travel", why: "A suit and two days of clothes in one bag." },
      { name: "Suit travel case with shoe compartment", query: "suit travel bag shoe compartment", why: "Keeps shoes away from the suit." },
    ],
    guides: [G_CARRYON],
  },
  sunscreen: {
    heading: "Travel size sunscreen under 3.4 oz",
    rule: "Liquid and lotion sunscreen in carry-on must be 3.4 oz (100 ml) or less, in your liquids bag. Stick sunscreens are solid and don't count as liquids.",
    picks: [
      { name: "Sunscreen stick", query: "sunscreen stick spf 50", why: "Solid, so it skips the liquids limit." },
      { name: "Travel size sunscreen lotion (3 oz or less)", query: "travel size sunscreen 3 oz", why: "Fits your quart bag." },
      { name: "Mineral sunscreen travel pack", query: "mineral sunscreen travel size reef safe", why: "Reef-safe for beach destinations that require it." },
    ],
    worldwide: "Hawaii, Key West, Palau and some other destinations ban sunscreens with oxybenzone or octinoxate. Check the label.",
    guides: [G_LIQUIDS],
  },
  "pet-carrier": {
    heading: "Best airline-approved pet carrier for under the seat (cats and small dogs)",
    rule: "Soft-sided carriers are allowed in the cabin if they fit under the seat in front of you and you've booked your pet. Size limits differ by airline, so check yours.",
    picks: [
      { name: "Soft-sided airline pet carrier", query: "airline approved pet carrier under seat soft sided", why: "Squishes to fit under the seat." },
      { name: "Soft-sided cat carrier for the airplane cabin", query: "soft sided cat carrier airplane", why: "Mesh sides for airflow and a top opening for cats." },
      { name: "Expandable pet carrier", query: "expandable airline pet carrier", why: "Extra room once you're seated." },
    ],
    lookFor: [
      "Your airline's exact under-seat carrier size: it differs by airline and even by aircraft.",
      "A carrier that lets your pet stand up and turn around.",
    ],
    worldwide: "Many airlines in Europe and Asia allow pets in the cabin up to about 8 kg including the carrier. Some (for example in the UK) don't allow cabin pets on flights into the UK. Indian airlines have their own pet rules; check before booking.",
  },
  epipen: {
    heading: "Best EpiPen travel case",
    rule: "EpiPens are allowed in carry-on and checked bags. Keep them in the cabin so you can reach them, at room temperature.",
    picks: [
      { name: "Insulated EpiPen case (holds 2)", query: "insulated epipen case holds 2", why: "Keeps two pens at a safe temperature." },
      { name: "EpiPen belt pouch", query: "epipen belt pouch travel", why: "Always on you, not in the overhead bin." },
      { name: "Medical ID card holder for travel", query: "medical alert card holder allergy", why: "Lets crew know about your allergy." },
    ],
    guides: [{ href: "/items/pill-organizer/", label: "Pill organizer rules" }],
  },
  "pill-organizer": {
    heading: "Best travel pill organizer for flights",
    rule: "TSA allows pills in a pill organizer; they don't need to be in the original bottle. Other countries can be stricter, so carry prescriptions or labels for controlled medicines.",
    picks: [
      { name: "Weekly travel pill organizer", query: "travel pill organizer weekly", why: "A week of doses in one compact case." },
      { name: "Moisture-proof pill case", query: "moisture proof pill case travel", why: "Keeps pills dry in humid places." },
      { name: "Pill organizer with AM/PM sections", query: "am pm pill organizer travel", why: "For twice-a-day medicines across time zones." },
    ],
    worldwide: "The UAE, Japan, Singapore and some other countries restrict certain medicines even with a prescription. Keep the original packaging for those.",
  },
  "contact-lens-solution": {
    heading: "Travel size contact lens solution (3 oz and smaller)",
    rule: "Contact lens solution is a medical liquid, so it's allowed over 3.4 oz in carry-on if you declare it. A travel size under 3.4 oz is simpler: it fits in your liquids bag.",
    picks: [
      { name: "Travel size contact solution (2 to 3 oz)", query: "travel size contact lens solution 3 oz", why: "Fits the 3-1-1 bag with no questions." },
      { name: "Contact lens travel kit", query: "contact lens travel kit case", why: "Case, tweezers and mirror together." },
    ],
    guides: [G_LIQUIDS],
  },
  "hair-dryer": {
    heading: "Best dual voltage travel hair dryer",
    rule: "Hair dryers are allowed in carry-on and checked bags. Abroad, check the voltage: the US and Canada use 120 V, while the UK, Europe and India use 220 to 240 V.",
    picks: [
      { name: "Folding dual voltage travel hair dryer", query: "dual voltage travel hair dryer folding", why: "Switches between 120 V and 240 V." },
      { name: "Universal travel adapter", query: "universal travel adapter usb c", why: "A dual voltage dryer still needs the right plug." },
    ],
    lookFor: ["A voltage switch (or automatic 100 to 240 V).", "A folding handle so it fits a carry-on."],
    worldwide: "A US-only 120 V dryer can burn out on a 230 V socket even with a plug adapter. A dual voltage dryer plus an adapter works everywhere.",
  },
  "electric-kettle": {
    heading: "Best dual voltage travel kettle",
    rule: "Travel kettles are allowed in carry-on and checked bags, empty and dry. Check the voltage before you plug it in abroad.",
    picks: [
      { name: "Collapsible silicone travel kettle (dual voltage)", query: "collapsible travel kettle dual voltage", why: "Folds flat and works on 120 V and 240 V." },
      { name: "Small stainless travel kettle", query: "small travel electric kettle 0.5l", why: "Sturdy, for hotel rooms without one." },
    ],
    guides: [{ href: "/items/hair-dryer/", label: "Dual voltage hair dryers" }],
  },
  tripod: {
    heading: "Best compact tripod for carry-on luggage",
    rule: "Tripods are usually allowed in carry-on in the US, but the officer decides. A compact travel tripod that fits inside your bag avoids problems.",
    picks: [
      { name: "Folding travel tripod (under 40 cm folded)", query: "compact travel tripod carry on", why: "Fits inside a carry-on bag." },
      { name: "Phone tripod with remote", query: "phone tripod with remote travel", why: "Tiny, for phone photos and video." },
      { name: "Carbon fiber travel tripod", query: "carbon fiber travel tripod lightweight", why: "Lighter for weight-limited airlines." },
    ],
    worldwide: "Some airports in Europe and Asia treat long tripods like poles or tools. Folded under about 60 cm is usually fine.",
  },
  "electric-toothbrush": {
    heading: "Best travel electric toothbrush with a case",
    rule: "Electric toothbrushes are allowed in carry-on and checked bags. Use the travel lock or case so it doesn't switch on in your bag.",
    picks: [
      { name: "Electric toothbrush with travel case", query: "electric toothbrush travel case", why: "The case protects the head and stops it switching on." },
      { name: "USB-C rechargeable travel toothbrush", query: "usb c rechargeable travel electric toothbrush", why: "Charges from the same cable as your phone." },
      { name: "Toothbrush travel case (universal)", query: "electric toothbrush travel case universal", why: "For the toothbrush you already own." },
    ],
  },
  jewelry: {
    heading: "Best travel jewelry case",
    rule: "Jewelry is allowed in carry-on, and you should keep valuable pieces there, not in checked bags.",
    picks: [
      { name: "Small travel jewelry organizer", query: "small travel jewelry organizer case", why: "Rings, earrings and a necklace without tangles." },
      { name: "Jewelry roll", query: "travel jewelry roll", why: "Flat and soft for a personal item." },
    ],
    worldwide: "Declare high-value jewelry at customs if your destination asks. India allows a limited duty-free jewelry amount for returning residents.",
  },
  laptop: {
    heading: "Best TSA-friendly laptop backpack",
    rule: "Laptops are allowed in carry-on and checked bags, but keep them in your carry-on. At many US airports you take the laptop out for screening, unless you have TSA PreCheck or the lane has CT scanners.",
    picks: [
      { name: "TSA-friendly laptop backpack (opens flat)", query: "tsa friendly laptop backpack checkpoint", why: "Opens flat so the laptop can stay in at some checkpoints." },
      { name: "Personal-item size laptop backpack", query: "laptop backpack personal item size airline", why: "Fits under the seat on budget airlines." },
      { name: "Padded laptop sleeve", query: "padded laptop sleeve 15 inch", why: "Fast in and out at security." },
    ],
    guides: [G_PERSONAL],
  },
  umbrella: {
    heading: "Best travel umbrella for carry-on",
    rule: "Umbrellas are allowed in carry-on. A compact folding umbrella fits in a personal item.",
    picks: [
      { name: "Compact folding travel umbrella", query: "compact travel umbrella windproof", why: "Folds to about 25 to 30 cm." },
      { name: "Mini capsule umbrella", query: "mini capsule umbrella pocket", why: "Fits a jacket pocket." },
    ],
    worldwide: "Some airports outside the US are stricter with long umbrellas with pointed tips. A folding umbrella is never a problem.",
  },
  "handheld-fan": {
    heading: "Best handheld fan for travel",
    rule: "Handheld and neck fans are allowed in carry-on. Their small lithium batteries are far below the 100 Wh limit; keep battery-powered fans in the cabin.",
    picks: [
      { name: "Rechargeable handheld fan", query: "rechargeable handheld fan travel", why: "USB-C charging, quiet enough for a plane." },
      { name: "Neck fan (bladeless)", query: "bladeless neck fan rechargeable", why: "Hands-free for hot airports and long queues." },
      { name: "Clip-on stroller fan", query: "clip on stroller fan rechargeable", why: "Keeps a baby cool on the go." },
    ],
  },
};
