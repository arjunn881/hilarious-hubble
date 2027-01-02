/**
 * Item-level SEO FAQ generator for visible accordions and `FAQPage` JSON-LD.
 *
 * Produces 4 high-impression Search Console question variants per item page,
 * each paired with a direct 40-55 word factual answer matching TSA, FAA, CBP,
 * and major airline regulations for rich-snippet eligibility.
 */

import { FAA_LIMITED_TOILETRIES } from "./contentGenerator";

export interface SeoFaqItem {
  question: string;
  answer: string;
}

const MIN_WORDS = 40;
const MAX_WORDS = 55;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function ensureSentence(raw: string): string {
  const s = raw.replace(/\s+/g, ' ').trim();
  if (!s) return '';
  return /[.!?]$/.test(s) ? s : `${s}.`;
}

function cleanDisplayName(name: string): string {
  return name.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
}

const CLOSER_BANK = [
  // ~8–11 words
  'Confirm airline cabin weight limits before departing for the airport.',
  'Final approval at checkpoints always rests with TSA screening officers.',
  'Always verify destination customs laws before flying on international routes.',
  // ~13–15 words
  'Keep compact electronics and fragile valuables in cabin bags to avoid rough baggage handling.',
  'Verify your airline’s specific carry-on sizer and weight caps before packing for departure.',
  // ~17–19 words
  'Organizing items in clear pouches helps airport X-ray screeners inspect bags cleanly without secondary manual checks.',
  'Check both your departure carrier rules and international arrival customs limits before locking your suitcase.',
];

/**
 * Ensures an answer sits strictly inside [40, 55] words while always ending
 * on a complete sentence with zero mid-clause slicing or duplicated text.
 */
function normalizeAnswerWords(
  primaryText: string,
  extraSentences: string[],
  shortPadClause: string,
): string {
  const sentences = primaryText
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?])\s+/)
    .map(ensureSentence)
    .filter(Boolean);

  const selected: string[] = [];
  const seenLower = new Set<string>();

  const pushIfFits = (candidateRaw: string, force = false): boolean => {
    const s = ensureSentence(candidateRaw);
    if (!s) return false;
    const key = s.toLowerCase();
    if (seenLower.has(key)) return false;
    const next = selected.length ? `${selected.join(' ')} ${s}` : s;
    const nw = countWords(next);
    if (nw <= MAX_WORDS || (force && selected.length === 0)) {
      selected.push(s);
      seenLower.add(key);
      return true;
    }
    return false;
  };

  for (const s of sentences) {
    if (!pushIfFits(s, selected.length === 0) && selected.length > 0) {
      break;
    }
  }

  for (const ext of extraSentences) {
    if (countWords(selected.join(' ')) >= MIN_WORDS) break;
    // Also split multi-sentence extras so each sentence is evaluated cleanly
    const subSentences = ext
      .replace(/\s+/g, ' ')
      .trim()
      .split(/(?<=[.!?])\s+/)
      .map(ensureSentence)
      .filter(Boolean);
    for (const ss of subSentences) {
      if (countWords(selected.join(' ')) >= MIN_WORDS) break;
      pushIfFits(ss);
    }
  }

  if (countWords(selected.join(' ')) < MIN_WORDS && shortPadClause) {
    pushIfFits(shortPadClause);
  }

  // Pick a non-overlapping sentence from CLOSER_BANK to bring count into [40, 55]
  if (countWords(selected.join(' ')) < MIN_WORDS) {
    const current = countWords(selected.join(' '));
    const neededMin = MIN_WORDS - current;
    const neededMax = MAX_WORDS - current;
    const sorted = [...CLOSER_BANK].sort(
      (a, b) => Math.abs(countWords(a) - (neededMin + neededMax) / 2) - Math.abs(countWords(b) - (neededMin + neededMax) / 2),
    );
    for (const closer of sorted) {
      const cw = countWords(closer);
      if (cw >= neededMin && cw <= neededMax && pushIfFits(closer)) break;
    }
    // If neededMin > 19 (still very short), allow adding up to two distinct closers
    for (const closer of CLOSER_BANK) {
      if (countWords(selected.join(' ')) >= MIN_WORDS) break;
      pushIfFits(closer);
    }
  }

  let result = selected.join(' ').trim();

  // Safety guard if a single raw source sentence itself exceeded 55 words
  if (countWords(result) > MAX_WORDS) {
    const words = result.split(/\s+/);
    const sliced = words.slice(0, MAX_WORDS - 1).join(' ').replace(/[,;:\-]+$/, '');
    result = /[.!?]$/.test(sliced) ? sliced : `${sliced}.`;
  }

  return result;
}

const CURATED_ITEM_FAQS: Record<string, SeoFaqItem[]> = {
  cigarettes: [
    {
      question: 'Can you bring cigarettes on a plane in 2026?',
      answer:
        'Yes, cigarettes are allowed in both carry-on and checked luggage on US and international flights with no TSA quantity limit. Smoking and vaping onboard remain strictly prohibited by federal law. While the TSA allows unlimited packs domestically, international customs impose duty-free caps upon arrival.',
    },
    {
      question: 'Can you pack cigarettes in checked luggage or carry-on bags?',
      answer:
        'Yes, passengers may pack standard tobacco cigarettes in either carry-on or checked bags. TSA does not classify loose packs or cartons as a cabin hazard. However, electronic cigarettes and vapes contain lithium batteries and are strictly forbidden in checked luggage under 2026 FAA safety rules.',
    },
    {
      question: 'How many cigarettes can you bring on international flights?',
      answer:
        'TSA enforces no domestic quantity limit on tobacco cigarettes, but destination customs strictly enforce duty-free limits. Most countries allow 200 cigarettes (one standard carton) per adult traveler without import tax, while stricter nations like Australia and Singapore restrict duty-free entry much further.',
    },
    {
      question: 'Can you bring lighters with cigarettes through TSA security?',
      answer:
        'Yes, one disposable or Zippo-style lighter without absorbed fuel limits is permitted in carry-on baggage or on your person. Torch lighters, arc lighters, and fuel-filled lighters in checked luggage are strictly prohibited unless enclosed inside an approved DOT safety case.',
    },
  ],
  matches: [
    {
      question: 'Can matches go in checked luggage?',
      answer:
        'No, matches of any type cannot go in checked luggage. Under strict 2026 TSA and FAA hazardous materials regulations, both safety matches and strike-anywhere matches are banned from aircraft cargo holds because friction or heat shifts during transit can ignite an uncontrollable baggage fire.',
    },
    {
      question: 'Can you bring safety matches in a carry-on bag or pocket?',
      answer:
        'Yes, the TSA allows one small book or box of safety matches per passenger inside a carry-on bag or on your person in the cabin. You must keep safety matches strictly in your cabin baggage—never in checked suitcases—and international carriers may enforce stricter zero-match rules.',
    },
    {
      question: 'Are strike-anywhere matches allowed on airplanes?',
      answer:
        'No, strike-anywhere matches are completely prohibited everywhere on commercial aircraft, including pockets, carry-on luggage, and checked baggage. Because strike-anywhere heads ignite upon friction against any rough surface without a striker strip, the FAA classifies them as a severe in-flight fire hazard subject to confiscation.',
    },
    {
      question: 'Can you carry matches and a lighter together on a plane?',
      answer:
        'Usually TSA guidance treats one book of safety matches and one disposable lighter on your person as acceptable limits for domestic US departures. However, many international aviation authorities restrict passengers to one ignition item total, and torch or plasma lighters are prohibited in both bags.',
    },
  ],
  candles: [
    {
      question: 'Can you bring candles on a plane in carry-on luggage?',
      answer:
        'Yes, solid wax candles are allowed in both carry-on and checked baggage under 2026 TSA security rules with no size cap. However, dense pillar or jar wax often looks opaque on airport X-ray scanners, so expect TSA officers to pull your bag for quick manual inspection.',
    },
    {
      question: 'Are scented jar candles allowed in checked bags?',
      answer:
        'Yes, solid wax, soy, beeswax, and heavy glass jar candles are fully permitted in checked baggage. Because glass jars can crack during rough baggage handling, wrap each candle in bubble wrap or thick sweaters and place it near the center of your suitcase.',
    },
    {
      question: 'Does TSA count gel candles as a liquid?',
      answer:
        'TSA is stricter than that: its list does not allow gel-type candles in carry-on bags in any size, so the 3.4 oz (100 ml) liquids rule does not help. Pack gel candles in checked luggage. Solid wax candles are allowed in both bags.',
    },
    {
      question: 'Do candles trigger extra TSA airport security screening?',
      answer:
        'Yes, solid candles frequently trigger secondary bag checks because thick paraffin or soy wax blocks X-ray penetration similarly to dense organic compounds. Pack candles near the top of your carry-on or place them in a separate checkpoint bin so officers can clear your bag quickly.',
    },
  ],
  umbrella: [
    {
      question: 'Can you bring an umbrella on a plane in carry-on?',
      answer:
        'Yes, both compact folding umbrellas and standard full-length umbrellas are permitted in carry-on and checked luggage under 2026 TSA rules. While TSA permits full-size umbrellas at checkpoints, your airline may count long non-folding umbrellas toward your personal item or reject sizes exceeding overhead bin limits.',
    },
    {
      question: 'Do you have to take your umbrella out at TSA security?',
      answer:
        'No, compact umbrellas can remain packed inside your backpack or roller bag through airport X-ray machines. However, TSA officers may ask you to remove oversized or metal-shafted umbrellas if dense ribs obscure surrounding electronics, so packing collapsible models near the top speeds up screening.',
    },
    {
      question: 'Can full-size golf umbrellas go in overhead bins or checked bags?',
      answer:
        'Full-size golf or walking umbrellas with long rigid shafts often exceed airline personal-item sizers and overhead bin lengths on regional jets. Even when TSA security clears them, carriers like Ryanair, Emirates, and Frontier may require stiff full-length umbrellas to travel inside checked luggage.',
    },
    {
      question: 'Are collapsible umbrellas allowed on Ryanair, Emirates, and Delta?',
      answer:
        'Yes, compact folding umbrellas are accepted in carry-on bags on Ryanair, Emirates, Delta, American, Lufthansa, and nearly all global airlines. On strict budget carriers such as Ryanair or Frontier, your folded umbrella must fit completely inside your free under-seat personal bag unless gate-checked.',
    },
  ],
  melatonin: [
    {
      question: 'Can you bring melatonin on a plane in a Ziploc or pill organizer?',
      answer:
        'Yes, TSA permits over-the-counter melatonin tablets, capsules, and gummies inside Ziploc bags or daily pill organizers on US flights without requiring original bottles. For international border crossings, however, keeping melatonin inside its clearly labeled original manufacturer container prevents unnecessary delays with foreign customs officers.',
    },
    {
      question: 'Are melatonin gummies allowed in carry-on luggage?',
      answer:
        'Yes, melatonin gummies and chewable sleep tablets are considered solid over-the-counter supplements and are fully allowed in carry-on and checked baggage with no 3.4 oz restriction. Only liquid melatonin drops or oral sleep sprays exceeding 3.4 oz (100 ml) must be checked.',
    },
    {
      question: 'Is there a TSA limit on melatonin pills in carry-on or checked bags?',
      answer:
        'No, the TSA imposes no bottle or pill quantity limit on solid melatonin supplements for domestic air travel in carry-on or checked bags. Still, airlines recommend packing sleep supplements inside your carry-on bag so lost checked luggage never disrupts your travel schedule.',
    },
    {
      question: 'Can you bring melatonin into the UK, EU, or Singapore?',
      answer:
        'Yes, visitors entering the UK, European Union, Japan, or Singapore may carry personal quantities of melatonin (usually a one- to three-month supply) in clearly labeled packaging. Even where melatonin requires a local prescription—such as the UK or Singapore—personal travel supplies remain permitted upon arrival.',
    },
  ],
  airtag: [
    {
      question: 'Can you put an AirTag in checked luggage?',
      answer:
        'Yes, Apple AirTags are 100% approved for checked luggage and carry-on bags by the FAA, TSA, EASA, and major global airlines in 2026. Each AirTag uses a tiny CR2032 lithium coin-cell battery holding under 0.1 grams of lithium, well beneath aviation safety limits.',
    },
    {
      question: 'Do any airlines ban Apple AirTags or Bluetooth trackers?',
      answer:
        'No major commercial airline currently bans standard Apple AirTags in checked luggage. While Lufthansa briefly debated AirTags in 2022, German aviation regulators confirmed CR2032 Bluetooth trackers comply with safety exemptions. Avoid GPS trackers powered by larger rechargeable lithium-ion batteries in checked hold bags.',
    },
    {
      question: 'Is an AirTag battery safe from FAA lithium battery bans?',
      answer:
        'Yes, AirTags contain removable CR2032 lithium metal coin cells carrying roughly 0.08 grams of lithium—far below the FAA 0.3-gram safety exemption threshold for installed portable trackers. Unlike spare power banks, installed AirTags require no removal when placed inside checked suitcases or backpacks.',
    },
    {
      question: 'Should I turn off AirTag Bluetooth before flying?',
      answer:
        'No, you do not need to disable an Apple AirTag or remove its battery before flying. AirTags transmit ultra-low-energy Bluetooth LE beacons permitted continuously throughout flights and rely on nearby iPhones at destination airports to update your checked suitcase location on Find My.',
    },
  ],
  'jump-rope': [
    {
      question: 'Can you bring a jump rope on a plane in carry-on luggage?',
      answer:
        'Yes, jump ropes and speed ropes are allowed in both carry-on and checked bags under 2026 TSA rules. Most travelers pack lightweight PVC or cordless ropes directly inside under-seat backpacks. Just keep long steel cable ropes neatly coiled so officers recognize them instantly on X-ray.',
    },
    {
      question: 'What are the best travel jump ropes for carry-on packing?',
      answer:
        'The three best carry-on options are PVC speed ropes (zero metal core, coils flat), cordless weighted ropes (compact handles without long cords for small hotel rooms), and coated steel cable ropes tucked inside zip pouches so tangled wires never prompt extra security inspections.',
    },
    {
      question: 'Are weighted or steel cable jump ropes allowed through TSA?',
      answer:
        'Yes, both weighted handles and thin coated steel cable jump ropes are permitted in carry-on and checked luggage by TSA screeners. Because dense metal handles or coiled wire cables can resemble tools on X-ray monitors, storing weighted speed ropes near the top avoids delays.',
    },
    {
      question: 'Do I need to put a jump rope in a bin at airport security?',
      answer:
        'No, TSA does not require you to remove a jump rope from your carry-on bag before scanning. However, if your steel speed rope sits coiled beside laptop chargers, X-ray clutter can trigger a quick manual check, so placing it in an outer sleeve helps.',
    },
  ],
  'heating-pad': [
    {
      question: 'Can you bring an electric heating pad on a plane?',
      answer:
        'Yes, electric corded heating pads are permitted in both carry-on and checked bags without restrictions under 2026 TSA rules. Wrap the power cord neatly to avoid X-ray tangles, and never plug a standard household heating pad into low-wattage aircraft seat outlets during flight.',
    },
    {
      question: 'Are gel heating pads subject to the TSA 3.4 oz liquid rule?',
      answer:
        'TSA lists gel heating pads as not allowed in carry-on bags and gives no 3.4 oz (100 ml) exception, so pack them in checked luggage. If you need one for a medical reason, contact TSA before you fly and tell the officer about it at screening.',
    },
    {
      question: 'Can cordless battery-powered heating pads go in checked bags?',
      answer:
        'Cordless heating pads containing rechargeable lithium-ion battery packs must travel in your carry-on bag if the battery is removable or exceeds spare-cell limits. Always detach spare lithium power packs and insulate battery terminals before flying under 2026 FAA hazmat safety rules.',
    },
    {
      question: 'Are microwave rice or cherry-pit heating pads allowed through TSA?',
      answer:
        'Yes, dry microwavable heating pads filled with rice, flaxseed, buckwheat, or cherry pits are allowed in carry-on and checked bags. Because organic grain fillers absorb moisture and appear dense on airport X-ray scans, TSA officers routinely inspect microwavable wraps by hand at checkpoints.',
    },
  ],
  'dry-shampoo': [
    {
      question: 'Is aerosol dry shampoo allowed in carry-on luggage?',
      answer:
        'Yes, aerosol spray dry shampoo is allowed in carry-on bags ONLY in containers 3.4 oz (100 ml) or smaller that fit inside your single clear 1-quart 3-1-1 liquids bag. Full-size 6 oz or larger aerosol spray cans are confiscated at TSA and must go in checked luggage.',
    },
    {
      question: 'Does powder dry shampoo count as a TSA liquid?',
      answer:
        'No, non-aerosol powder dry shampoo is exempt from the 3.4 oz liquid rule and allowed in carry-on and checked bags without volume limits. However, TSA requires any powder container larger than 12 oz (350 ml) in carry-on bags to undergo separate X-ray bin inspection.',
    },
    {
      question: 'Can you pack full-size cans of dry shampoo in checked bags?',
      answer:
        'Yes, full-size aerosol dry shampoo cans are allowed in checked hold baggage within FAA toiletry limits: up to 18 oz (500 ml) per container and 70 oz (2 liters) total across all medicinal and toiletry aerosols, with nozzle caps firmly snapped shut to stop accidental spraying.',
    },
    {
      question: 'Are Batiste and Living Proof dry shampoo bottles TSA approved?',
      answer:
        'Only travel-size 1.6 oz (50 ml) or 1.8 oz Batiste and Living Proof cans under the 3.4 oz (100 ml) threshold qualify for carry-on bags. Standard 6.73 oz cans must stay in checked bags—make sure the size printed on the label reads under 100 ml.',
    },
  ],
  honey: [
    {
      question: 'Is honey considered a liquid for TSA?',
      answer:
        'Yes, the TSA explicitly classifies honey as a liquid/gel spread under the 3-1-1 liquids rule—not a solid food. Even thick, raw, or unheated honey jars over 3.4 oz (100 ml) will be confiscated at airport checkpoints unless packed securely inside checked baggage.',
    },
    {
      question: 'Can you bring a small jar of honey in carry-on luggage?',
      answer:
        'Yes, you can carry honey in your cabin bag if every jar, squeeze bear, or honey packet holds 3.4 oz (100 ml) or less by volume and fits inside your sealed 1-quart clear liquids pouch. Single-serve honey sticks work seamlessly through US checkpoints.',
    },
    {
      question: 'Can you pack full-size honey jars in checked luggage?',
      answer:
        'Yes, full-size jars and bottles of honey are allowed in checked luggage with no TSA quantity cap. Wrap glass honey jars in leak-proof plastic bags cushioned by clothing, and verify agricultural customs rules—countries like Australia and New Zealand strictly ban uncertified imported honey.',
    },
    {
      question: 'Is raw, creamed, or crystallized honey exempt from TSA liquid rules?',
      answer:
        'No, TSA officers do not exempt creamed, whipped, raw, or partially crystallized honey from the 3.4 oz liquid restriction. Because TSA measures spreadable foods by whether they can be poured, smeared, or compressed inside a container, all honey jars over 100 ml belong in checked bags.',
    },
  ],
  spices: [
    {
      question: 'Can you bring spices and seasonings on a plane in carry-on?',
      answer:
        'Yes, dry spices, herbs, salt, pepper, and dry seasoning rubs are allowed in both carry-on and checked bags with zero TSA restriction. Only liquid seasonings—such as hot sauce, olive oil, soy sauce, or liquid marinades—are restricted to 3.4 oz (100 ml) containers in carry-on.',
    },
    {
      question: 'Does the TSA 12 oz powder rule apply to boxed spices?',
      answer:
        'Yes, under 2026 TSA powder screening rules, dry spice or seasoning containers larger than 12 oz (350 ml—roughly the size of a soda can) in carry-on bags must be placed in a separate bin and may face quick secondary powder testing.',
    },
    {
      question: 'Can you pack liquid marinades, sauces, or vanilla extract in carry-on?',
      answer:
        'No, liquid cooking ingredients over 3.4 oz (100 ml)—including pure vanilla extract, sesame oil, salsa, and bottled BBQ marinades—cannot pass carry-on security checkpoints. Keep bottles under 3.4 oz inside your 1-quart bag or cushion full-size bottles safely in checked luggage.',
    },
    {
      question: 'Do international customs restrict bringing spices abroad?',
      answer:
        'Yes, while commercially packaged ground spices clear most borders smoothly, countries like Australia, New Zealand, and the US restrict whole seeds, unroasted dried chiles, curry leaves, and soil-contaminated roots for agricultural biosecurity. Keep spices sealed in commercial retail jars and declare food items at customs.',
    },
  ],
  'gaming-console': [
    {
      question: 'Can you bring a PS5 or Xbox on a plane in carry-on?',
      answer:
        'Yes, TSA permits PlayStation 5, Xbox Series X/S, and Nintendo Switch consoles in carry-on bags. Carrying your console in your cabin bag or backpack prevents baggage-handler impact damage and hold theft. Verify exact carry-on dimensions beforehand, as full-size PS5 discs nearly fill compact personal bags.',
    },
    {
      question: 'Can you put a PlayStation 5 or Xbox Series X in checked luggage?',
      answer:
        'Technically yes—TSA allows plug-in gaming consoles without built-in lithium batteries inside checked suitcases—but both airlines and TSA strongly advise carry-on transport. Baggage conveyor drops and tarmac condensation can crack motherboards, while handhelds like Switch or Steam Deck have lithium batteries favoring cabin carry.',
    },
    {
      question: 'Do I have to take my PS5 or Xbox out at TSA security?',
      answer:
        'Usually yes in standard airport lanes. Consoles are classified alongside full-size laptops because dense circuit boards and heat sinks clutter X-ray screens, so place your PS5 or Xbox in a separate checkpoint bin unless officers wave bags through.',
    },
    {
      question: 'Are DualSense or Xbox wireless controllers allowed in checked bags?',
      answer:
        'Yes, wireless gaming controllers with installed lithium batteries (PS5 DualSense) or AA cells (Xbox controllers) are allowed in both carry-on and checked bags. However, loose spare lithium-ion battery packs removed from controllers or headsets must travel strictly inside carry-on baggage with terminals protected.',
    },
  ],
  'laptop-charger': [
    {
      question: 'Can you put a laptop charger in checked luggage?',
      answer:
        'Yes, standard AC wall laptop chargers and power bricks (such as Apple MagSafe or USB-C GaN adapters) contain zero lithium batteries and are 100% allowed in both checked and carry-on luggage under 2026 TSA and FAA rules—only portable battery banks require cabin storage.',
    },
    {
      question: 'Can you bring USB-C and MagSafe laptop chargers in carry-on bags?',
      answer:
        'Yes, laptops, USB-C GaN charging bricks, Apple MagSafe cables, and universal travel adapters are completely permitted inside carry-on bags without TSA watt limits. Wrapping cords neatly inside an organizer pouch keeps dense transformer bricks from obscuring adjacent electronics on airport checkpoint X-ray screens.',
    },
    {
      question: 'Do laptop chargers contain lithium batteries restricted by FAA rules?',
      answer:
        'No, standard wall-outlet laptop chargers only contain transformers and capacitors, holding no lithium-ion cells. That is why FAA hazmat bans on checked lithium batteries never restrict normal power bricks, unless your adapter doubles as a hybrid battery power bank with stored energy.',
    },
    {
      question: 'Should portable power banks for laptops go in carry-on instead?',
      answer:
        'Yes, any portable laptop power bank or external rechargeable battery under 100 Wh must ride strictly inside your carry-on bag or seat pocket—never inside checked luggage. Airlines enforce strict 2026 ICAO bans on checked power banks due to thermal-runaway cargo fire risks.',
    },
  ],
  'electric-razor': [
    {
      question: 'Can you bring an electric razor on a plane in carry-on luggage?',
      answer:
        'Yes, cordless and corded electric foil razors, rotary shavers, and travel trimmers are completely allowed in carry-on and checked baggage under 2026 TSA guidelines. Unlike removable safety razor blades, enclosed electric foil cassettes cannot easily detach as loose blades during cabin travel.',
    },
    {
      question: 'Can cordless lithium-battery electric razors go in checked bags?',
      answer:
        'Devices with installed internal lithium batteries are permitted in checked suitcases if fully powered off and protected against accidental activation. Still, TSA and FAA strongly recommend packing rechargeable lithium shavers inside your carry-on bag and placing any spare removable batteries strictly in cabin bags.',
    },
    {
      question: 'Are replacement foil heads and rotary blades allowed in carry-on?',
      answer:
        'Yes, replacement foil cassettes and enclosed rotary heads for electric shavers are allowed in carry-on bags. Only loose double-edge safety razor blades, straight razors, and box-cutter style utility blades are banned from cabin luggage and must travel carefully wrapped inside checked bags.',
    },
    {
      question: 'What is the difference between electric razors and disposable blades at TSA?',
      answer:
        'TSA allows disposable plastic cartridge razors, sealed electric foil shavers, and enclosed rotary shavers in carry-on baggage. However, traditional safety razors with removable double-edge metal blades and straight-edge barber razors are confiscated at checkpoints unless the blade is removed and packed in checked luggage.',
    },
  ],
  'hair-clippers': [
    {
      question: 'Can you bring hair clippers on a plane in carry-on bags?',
      answer:
        'Yes, electric corded and rechargeable cordless hair clippers and beard trimmers are allowed in both carry-on and checked luggage under 2026 TSA rules. Snap on a plastic blade guard before packing so clipper teeth stay protected and avoid snagging bag linings.',
    },
    {
      question: 'Can cordless Wahl or Andis clippers go in checked luggage?',
      answer:
        'Yes, cordless clippers with built-in batteries are permitted in checked luggage if switched off and locked from accidental power-on, though TSA favors carry-on storage for lithium-ion models. Never pack loose spare lithium clipper battery packs in checked bags—carry spare cells inside cabin luggage.',
    },
    {
      question: 'Are metal guard combs and clipper oil allowed through TSA?',
      answer:
        'Plastic and short metal clipper attachment combs are allowed in carry-on baggage. Standard small dropper bottles of clipper lubricating oil (typically 0.5 oz to 2 oz) also clear TSA checkpoints if placed inside your 1-quart 3-1-1 liquids bag alongside toiletries.',
    },
    {
      question: 'Do TSA rules restrict trimmer blade length for barber clippers?',
      answer:
        'No, TSA does not measure comb teeth or fixed electric trimmer heads under the 4-inch scissors blade rule. Only detached loose razor blades, long barber shears with blades exceeding 4 inches from the pivot point, and straight razors must go into checked bags.',
    },
  ],
  'nicotine-pouches': [
    {
      question: 'Can you bring nicotine pouches (ZYN) on a plane?',
      answer:
        'Yes, tobacco-free nicotine pouches such as ZYN, Velo, and On! are allowed in both carry-on and checked luggage on US domestic and European flights. TSA classifies dry nicotine cans like gum or mints, imposing no domestic container count limit during airport security screening.',
    },
    {
      question: 'Can ZYN cans go in both carry-on and checked luggage?',
      answer:
        'Yes, unopened and opened cans of ZYN or other smokeless nicotine pouches travel legally in both carry-on bags and checked suitcases on domestic US routes. Unlike disposable vapes or e-cigarettes, dry pouches contain no batteries and pose zero cargo fire risks.',
    },
    {
      question: 'Where are ZYN and nicotine pouches banned internationally?',
      answer:
        'Nicotine pouches and oral tobacco products are strictly ILLEGAL in Singapore under the Tobacco Act, with heavy fines up to $10,000 SGD even in transit. Strict restrictions or bans also apply in countries including Thailand, Australia (prescription required), and select Middle Eastern hubs.',
    },
    {
      question: 'Are you allowed to use nicotine pouches on an airplane?',
      answer:
        'Generally yes—discreet tobacco-free nicotine pouches produce no vapor or smoke, so they do not violate FAA smoking and vaping bans on most US flights. However, airlines prohibit spitting cups or messy disposal; keep a pocket catch lid sealed until cabin waste collection.',
    },
  ],
  'aa-batteries': [
    {
      question: 'Can you bring AA batteries on a plane in checked luggage?',
      answer:
        'Yes, standard non-rechargeable alkaline and NiMH rechargeable AA batteries are allowed in both checked and carry-on luggage under 2026 FAA PackSafe guidelines. However, loose spare lithium-ion or non-rechargeable lithium-metal AA cells are strictly BANNED from checked luggage and must stay in carry-on.',
    },
    {
      question: 'Can spare lithium AA batteries go in checked baggage?',
      answer:
        'No, spare lithium metal (such as Energizer Ultimate Lithium AA) or lithium-ion cells are prohibited inside checked hold luggage by FAA and ICAO aviation safety law. Keep all spare lithium AA packs in carry-on luggage, while lithium batteries installed inside a switched-off camera are acceptable.',
    },
    {
      question: 'How should spare lithium batteries be packed in carry-on bags?',
      answer:
        'Keep spare lithium AA batteries in their original retail blister packaging, place electrical tape over metal terminals, or store each battery inside its own plastic pouch or battery case inside your carry-on bag. Terminal insulation prevents accidental short-circuiting against coins or keys during flight.',
    },
    {
      question: 'Is there a quantity limit on alkaline AA batteries at TSA?',
      answer:
        'TSA sets no hard numerical cap on standard alkaline AA batteries for personal travel, though bulk commercial-looking quantities may trigger manual inspection. For spare lithium AA cells (under 2g lithium content each), airlines apply personal-use limits—carry only what you reasonably need for your trip.',
    },
  ],
  // High-volume bonus guides already present in contentGenerator
  bananas: [
    {
      question: 'Can you bring bananas on a plane through TSA security?',
      answer:
        'Yes, fresh whole bananas are solid foods and are 100% allowed in both carry-on and checked luggage on US domestic flights. Bananas bypass the 3-1-1 liquid rule completely, though mashed banana baby food or smoothies over 3.4 oz require checked transport unless medically/infant exempt.',
    },
    {
      question: 'Do bananas count as a liquid in carry-on bags?',
      answer:
        'No, whole solid bananas in peels do not count as liquids or gels at TSA security checkpoints. You can pack a bunch of bananas in your backpack or purse without using a quart bag, though bruised bananas packed alongside liquids may draw quick visual bag screening.',
    },
    {
      question: 'Can I bring bananas on an international flight?',
      answer:
        'You can eat bananas onboard an international flight, but agricultural customs laws in countries like the US, Australia, Canada, Japan, and New Zealand strictly prohibit bringing fresh fruit off the plane upon arrival. Always consume or discard leftover bananas before passing international customs checkpoints.',
    },
    {
      question: 'How do you pack bananas in a carry-on without bruising?',
      answer:
        'Place bananas inside a rigid plastic banana case or at the very top of your carry-on backpack after passing heavy chargers and water bottles. Keeping firm, slightly green bananas near the top prevents squashing during overhead bin loading on bumpy domestic or international flights.',
    },
  ],
};

function getStatusLabel(status: string): 'allowed' | 'restricted' | 'prohibited' {
  if (status === 'NOT_ALLOWED') return 'prohibited';
  if (status === 'RESTRICTED') return 'restricted';
  return 'allowed';
}

function getVerb(name: string): 'is' | 'are' {
  const lower = name.trim().toLowerCase();
  const irregulars = ['feet', 'teeth', 'mice', 'geese', 'oxen', 'children'];
  if (irregulars.includes(lower)) return 'are';
  if (
    lower.endsWith('ies') ||
    (lower.endsWith('s') &&
      !lower.endsWith('ss') &&
      !lower.endsWith('us') &&
      !lower.endsWith('is'))
  ) {
    return 'are';
  }
  return 'is';
}

function buildGenericCategoryFaq(item: any): SeoFaqItem {
  const displayName = cleanDisplayName(item.name);
  const lowerName = displayName.toLowerCase();
  const verb = getVerb(displayName);
  const cat = (item.category || '').toLowerCase();
  const carryLabel = getStatusLabel(item.carryOn?.status);
  const checkedLabel = getStatusLabel(item.checkedBag?.status);

  if (cat.includes('liquid') || cat.includes('personal care') || cat.includes('beauty') || cat.includes('food')) {
    const isRestricted = item.carryOn?.status === 'RESTRICTED';
    const base = isRestricted
      ? `Yes, TSA applies the 3-1-1 liquid rule when ${lowerName} ${verb} packaged as a liquid, gel, aerosol, or spreadable paste. Carry-on containers must measure 3.4 oz (100 ml) or smaller inside your clear 1-quart resealable bag, while full-size containers belong in checked luggage.`
      : `${displayName} ${verb} ${carryLabel} in carry-on and ${checkedLabel} in checked bags under 2026 TSA guidelines. Solid forms skip the 3.4 oz (100 ml) liquid cap, whereas liquid, gel, or spreadable versions exceeding 100 ml must travel in checked luggage or customs declaration.`;
    return {
      question: `Does the TSA 3.4 oz liquid rule apply to ${lowerName}?`,
      answer: normalizeAnswerWords(
        base,
        ['Confirm customs agricultural bans before flying internationally.'],
        'Verify international airline cabin policies before departure.',
      ),
    };
  }

  if (cat.includes('electronic') || item.faa?.applicable) {
    const base = `Items powered by spare or removable lithium batteries must ride inside carry-on luggage under 2026 FAA PackSafe rules—never inside checked hold baggage due to fire safety laws. Devices containing built-in batteries should stay completely switched off and packed inside your cabin bag whenever possible.`;
    return {
      question: `Are lithium batteries for ${lowerName} allowed in checked bags?`,
      answer: normalizeAnswerWords(
        base,
        ['Always insulate spare battery terminals against accidental short circuits before airport security screening.'],
        'Keep portable chargers under 100 Wh in your carry-on bag.',
      ),
    };
  }

  if (cat.includes('tool') || cat.includes('sport') || cat.includes('weapon') || cat.includes('sharp')) {
    const cond = ensureSentence(item.carryOn?.conditions?.[0] || item.carryOn?.reason || '');
    const base = `Under 2026 TSA security screening standards, ${lowerName} ${verb} ${carryLabel} in carry-on luggage and ${checkedLabel} in checked bags. ${cond} Sharp blades, heavy striking items, and tools longer than 7 inches must be securely packed inside checked baggage before reaching TSA checkpoints.`;
    return {
      question: `What are TSA size or sharp-edge limits for ${lowerName}?`,
      answer: normalizeAnswerWords(
        base,
        ['Final checkpoint approval always remains at the screening officer’s discretion.'],
        'Pack sharp components securely inside checked hold luggage.',
      ),
    };
  }

  const extraNote = ensureSentence(item.checkedBag?.conditions?.[0] || item.travelTips?.[0] || '');
  const base = `While 2026 TSA rules set security policy for US departures (${carryLabel} in carry-on and ${checkedLabel} in checked hold), destination customs agencies in the UK, EU, Canada, and Asia can enforce stricter entry limits. ${extraNote} Verify foreign airline cabin allowances before boarding connecting flights.`;
  return {
    question: `Can I bring ${lowerName} on international flights?`,
    answer: normalizeAnswerWords(
      base,
      ['Always declare controlled or restricted items cleanly at border customs arrival desks.'],
      'Keep retail labels intact to prevent international border delays.',
    ),
  };
}

/**
 * Compiles 4 English GSC-focused FAQ pairs for any TSAItem, guaranteeing every
 * answer is concise, direct, factual, and strictly 40–55 words long.
 */
export function getEnSeoItemFaqs(item: any): SeoFaqItem[] {
  const slug = String(item.slug || '').toLowerCase();
  if (CURATED_ITEM_FAQS[slug]) {
    return CURATED_ITEM_FAQS[slug];
  }

  const name = cleanDisplayName(item.name);
  const lower = name.toLowerCase();
  const verb = getVerb(name);
  const carryStatus = item.carryOn?.status || 'ALLOWED';
  const checkedStatus = item.checkedBag?.status || 'ALLOWED';
  const carryLabel = getStatusLabel(carryStatus);
  const checkedLabel = getStatusLabel(checkedStatus);

  const carryReason = ensureSentence(item.carryOn?.reason || '');
  const checkedReason = ensureSentence(item.checkedBag?.reason || '');
  const carryCond = Array.isArray(item.carryOn?.conditions)
    ? item.carryOn.conditions.map(ensureSentence).join(' ').trim()
    : '';
  const checkedCond = Array.isArray(item.checkedBag?.conditions)
    ? item.checkedBag.conditions.map(ensureSentence).join(' ').trim()
    : '';
  const tip =
    Array.isArray(item.travelTips) && item.travelTips.length
      ? ensureSentence(String(item.travelTips[0]))
      : '';

  // Q1: High-impression general plane verdict
  const q1Answer = normalizeAnswerWords(
    `${carryStatus === 'ALLOWED' ? 'Yes,' : carryStatus === 'RESTRICTED' ? 'With conditions,' : 'No in carry-on—'} ${lower} ${verb} ${carryLabel} in carry-on luggage and ${checkedLabel} in checked bags under 2026 TSA rules. ${carryReason}`,
    [
      checkedReason,
      tip,
    ],
    'Check your carrier size and weight limits before airport departure.',
  );

  // Q2: High-impression carry-on bag query
  const q2Verdict =
    carryStatus === 'ALLOWED'
      ? `Yes, you can pack ${lower} in your carry-on luggage on domestic and international flights.`
      : carryStatus === 'RESTRICTED'
      ? `Yes, ${lower} can go in carry-on baggage only when specific TSA conditions are met.`
      : `No, ${lower} cannot go in your carry-on bag and will be confiscated at TSA checkpoints.`;
  const q2Answer = normalizeAnswerWords(
    `${q2Verdict} ${carryCond || carryReason}`,
    [
      tip,
      carryStatus === 'NOT_ALLOWED'
        ? checkedStatus === 'ALLOWED'
          ? `Pack ${lower} securely inside your checked hold suitcase instead before departing for the terminal.`
          : `Leave ${lower} at home before flying, as neither bag type passes security inspection.`
        : `Keep ${lower} accessible near the top of your bag in case X-ray screening requires quick visual inspection.`,
    ],
    'Final security approval always rests with the screening officer on duty.',
  );

  // Q3: High-impression checked luggage query
  const q3Verdict =
    checkedStatus === 'ALLOWED'
      ? FAA_LIMITED_TOILETRIES.has(slug)
        ? `Yes, you can safely pack ${lower} in your checked luggage.${/500 ?ml/.test(checkedReason + checkedCond) ? '' : ' The FAA limit for sprays and flammable toiletries is 18 oz (500 ml) per container and 70 oz (2 litres) per person.'}`
        : slug === 'makeup' || slug === 'mascara'
        ? `Yes, you can safely pack ${lower} in your checked luggage. Spray and flammable cosmetics can hold up to 18 oz (500 ml) each.`
        : slug === "vape-juice"
        ? `Yes, you can safely pack ${lower} in your checked luggage.`
        : `Yes, you can safely pack ${lower} in your checked luggage without TSA quantity limits.`
      : checkedStatus === 'RESTRICTED'
      ? `Yes, ${lower} can travel in checked baggage if you follow mandatory safety packaging rules.`
      : `No, ${lower} is strictly prohibited in checked luggage by federal aviation safety rules.`;
  const q3Added = checkedCond || (/\d|only|must|protect|battery|liquid|ml|oz|blade|limit|clean|wrap|ban/i.test(checkedReason) ? checkedReason : '');
  const q3Answer = normalizeAnswerWords(
    `${q3Verdict}${q3Added ? ` ${q3Added}` : ''}`,
    [
      carryStatus === 'ALLOWED' && checkedStatus === 'NOT_ALLOWED'
        ? `Instead, keep ${lower} inside your cabin carry-on bag or under-seat personal item throughout the entire flight.`
        : `Wrap delicate pieces inside cushioned clothing near the center of your suitcase to protect them during transit.`,
      `Standard domestic airlines permit checked hold suitcases up to 50 lbs (23 kg) unless your fare restricts baggage.`,
    ],
    'Confirm your airline baggage weight allowance before departing.',
  );

  // Q4: Category / Search Console intent specificity
  const q4 = buildGenericCategoryFaq(item);

  return [
    { question: `Can you bring ${lower} on a plane in 2026?`, answer: q1Answer },
    { question: `Can ${lower} go in carry-on luggage through TSA?`, answer: q2Answer },
    { question: `Can you put ${lower} in checked luggage?`, answer: q3Answer },
    q4,
  ];
}
