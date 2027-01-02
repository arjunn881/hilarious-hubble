/**
 * Screening, rule and packing text that fits what an item actually is.
 * The category templates in lib/contentGenerator.ts gave liquids advice for empty flasks,
 * tool advice for padlocks and baby-food advice for dogs. Facts checked on tsa.gov and
 * faa.gov on 27 Dec 2026.
 */
import { itemVerb } from "../lib/itemVerb";

export interface ItemAdvice {
  screening: string;
  regulatory: string;
  steps: string[];
  /** Heading and reference shown above `regulatory`. */
  title: string;
  code: string;
}

type Build = (n: string, are: string) => ItemAdvice;

const GENERAL_CODE = "TSA What Can I Bring? list";
const LIQUIDS_CODE = "TSA 3-1-1 liquids rule";
const BATTERY_CODE = "49 CFR § 175.10(a)(18)";

const KINDS: Record<string, { slugs: string[]; build: Build }> = {
  emptyContainer: {
    slugs: ["thermos", "water-bottle", "mug", "glass-bottle"],
    build: (n) => ({
      title: "Empty containers and the liquids rule", code: LIQUIDS_CODE,
      screening: `An empty ${n} goes through the X-ray in your bag like any other object, whatever its size. If there is still a drink inside, the liquids limit of 3.4 oz (100 ml) applies and you'll be asked to empty it.`,
      regulatory: `The 3-1-1 rule limits the liquid, not the container. That is why an empty ${n} of any size can go in your carry-on, while a full one has to go in a checked bag or be emptied before the checkpoint.`,
      steps: [
        "Empty it completely before you join the security line, including any ice that has started to melt.",
        "Leave the lid off or loose so an officer can see that it's empty.",
        "Fill it at a water station or café after security.",
        "If you check it full, tighten the lid and put it in a sealed plastic bag in case it leaks.",
      ],
    }),
  },
  frozen: {
    slugs: ["ice", "ice-pack"],
    build: (n, are) => ({
      title: "Frozen items and the liquids rule", code: LIQUIDS_CODE,
      screening: `What matters is whether the ${n} ${are} frozen solid when you reach the officer. If anything is slushy or there is liquid at the bottom of the container, the 3.4 oz (100 ml) liquids limit applies.`,
      regulatory: `TSA treats solidly frozen items as solids and partly melted ones as liquids. Ice and gel packs that keep medicine, breast milk or baby formula cold are allowed in reasonable quantities even if they have started to melt; tell the officer about them first.`,
      steps: [
        "Freeze it solid and take it out of the freezer as late as you can.",
        "Use an insulated bag, and pour away any meltwater before the checkpoint.",
        "Don't rely on it staying frozen on a long trip to the airport. You can ask a café for ice after security.",
        "In a checked bag, use a leakproof container, because it will melt on the way.",
      ],
    }),
  },
  snowGlobe: {
    slugs: ["snow-globe"],
    build: (n) => ({
      title: "Snow globes and the liquids rule", code: LIQUIDS_CODE,
      screening: "The officer judges a snow globe by eye. One that looks smaller than a tennis ball can go through if it fits, base included, in your quart-size liquids bag.",
      regulatory: `A ${n} counts as a liquid because of what's inside it. Anything that looks bigger than a tennis ball has to go in a checked bag, even if you bought it as a souvenir on the same trip.`,
      steps: [
        "Compare it with a tennis ball. If it's bigger, plan to check it or have the shop post it.",
        "Put a small one, with its base, in your clear liquids bag.",
        "For a checked bag, wrap the glass in soft clothes and seal it in a plastic bag in case it breaks.",
        "If you buy one at the airport after security, check the liquids rule for any connecting flight.",
      ],
    }),
  },
  zamzam: {
    slugs: ["zamzam-water"],
    build: () => ({
      title: "Zamzam water and airline rules", code: LIQUIDS_CODE,
      screening: "At the checkpoint, Zamzam is treated like any other water. A container over 100 ml (3.4 oz) will be stopped, so the large container has to be handed in at check-in.",
      regulatory: "Your airline sets the Zamzam allowance, not airport security. Many airlines flying from Saudi Arabia take one sealed 5-litre container per passenger as a separate piece, and the rule can change by season.",
      steps: [
        "Check your airline's Zamzam allowance for your exact flight before you buy.",
        "Buy the official sealed container and leave the seal closed.",
        "Hand it in at the check-in desk as its own piece. Don't hide it inside a suitcase, because those are often opened and the water removed.",
        "Ask about each airline on your ticket if you connect.",
      ],
    }),
  },
  powder: {
    slugs: ["baby-powder", "protein-powder", "creatine", "ground-coffee", "spices", "sand"],
    build: (n) => ({
      title: "Powders at the checkpoint", code: "TSA powder screening",
      screening: `If you carry 12 oz (350 ml) or more of ${n}, put the container in its own bin for the X-ray. Officers may open it or test it, and it can't fly in the cabin if they can't clear it.`,
      regulatory: "Powders aren't covered by the 3-1-1 liquids rule. Instead, TSA gives powder-like substances of 12 oz (350 ml) or more extra screening, and suggests putting powder you don't need on board in your checked bag.",
      steps: [
        "Take only what you need for the trip, in a container under 12 oz (350 ml) if you can.",
        "Keep the original label on, so the officer can see what it is.",
        "Pack it near the top of your carry-on so you can take it out quickly.",
        "Put big tubs in your checked bag, inside a sealed plastic bag.",
      ],
    }),
  },
  solidToiletry: {
    slugs: ["lipstick", "lip-balm", "bar-soap", "shampoo-bar", "wet-wipes", "baby-wipes", "toothbrush", "tampons", "makeup-brushes", "diapers"],
    build: (n) => ({
      title: "Solid toiletries and the liquids rule", code: LIQUIDS_CODE,
      screening: `You can leave ${n} in your bag at security. Solid items don't go in the clear liquids bag, though an officer can always ask to look.`,
      regulatory: `The 3-1-1 rule covers liquids, gels, creams, pastes and aerosols. Solid items like ${n} aren't part of it, so there is no 3.4 oz (100 ml) limit. A liquid or gel version of the same product does count.`,
      steps: [
        "Pack it in your carry-on or your checked bag; both are fine.",
        "Keep it out of your clear liquids bag to save room for real liquids.",
        "Use a case or sealed pouch to keep it clean and dry.",
        "Keep what you need during the flight in the bag under the seat.",
      ],
    }),
  },
  smallSharp: {
    slugs: ["tweezers", "nail-clippers", "nail-file", "knitting-needles", "sewing-kit", "disposable-razor"],
    build: (n, are) => ({
      title: "Small sharp items", code: GENERAL_CODE,
      screening: `At US checkpoints ${n} ${are} fine in your bag and won't need a separate bin. An officer can still take a closer look at anything pointed, and airports outside the US can be stricter.`,
      regulatory: "TSA allows these in both bags, but not every blade that travels with them. Scissors must measure less than 4 inches from the pivot point, and loose razor blades, box-cutter blades and thread cutters with a blade have to be checked.",
      steps: [
        "Check the kit for hidden blades, such as a small knife or a thread cutter, and move those to a checked bag.",
        "Cover points and edges with a cap or case.",
        "Keep the kit together in one pouch so it's easy to show.",
        "In a checked bag, wrap anything sharp so it can't hurt the people who handle the bag.",
      ],
    }),
  },
  worn: {
    slugs: ["belt", "bobby-pins", "jewelry", "watch", "metal-watch", "gold-ring", "costume-jewelry", "diamond-necklace"],
    build: (n) => ({
      title: "Things you wear through security", code: GENERAL_CODE,
      screening: `Metal can set off the scanner. If that happens with ${n}, the officer may ask you to take it off or do a quick pat-down of that area.`,
      regulatory: `There is no size or quantity limit on ${n} at US checkpoints, in either bag. Customs is the only place it can matter: expensive new items may need to be declared when you land.`,
      steps: [
        "Wear as little metal as you can through the scanner.",
        "Put anything you take off inside your bag, not loose in the tray, so it isn't left behind.",
        "Keep valuable pieces with you instead of in a checked bag.",
      ],
    }),
  },
  largeDevice: {
    slugs: ["laptop", "tablet", "ipad", "gaming-console", "e-reader", "kindle", "camera"],
    build: (n, are) => ({
      title: "Electronics with a battery", code: BATTERY_CODE,
      screening: `In standard US lanes, electronics larger than a phone come out of the bag and go in a bin with nothing on top. ${n.includes("console") ? "TSA names handheld game consoles as an example." : `In TSA PreCheck and many lanes with CT scanners, ${n} can stay in the bag.`} Follow what the officer says.`,
      regulatory: `${n.charAt(0).toUpperCase() + n.slice(1)} with the battery installed ${are} allowed in both bags, but the FAA asks you to carry battery devices in the cabin when you can. In a checked bag, the device has to be fully off, not asleep, and protected from damage. Spare lithium batteries go in the cabin only.`,
      steps: [
        "Charge it before you leave, in case an officer asks you to switch it on.",
        "Pack it near the top of your bag so it's quick to take out.",
        "Keep it in the bag under your seat, not in a bag that might be taken at the gate.",
        "If you have to check it, shut it down completely and pad it with clothes.",
      ],
    }),
  },
  smallDevice: {
    slugs: ["airpods", "earbuds", "headphones", "smartphone", "smartwatch", "flashlight", "handheld-fan", "massage-gun", "hair-clippers", "electric-toothbrush", "beard-trimmer", "electric-razor", "bluetooth-speaker", "selfie-stick", "breast-pump"],
    build: (n) => ({
      title: "Small electronics with a battery", code: BATTERY_CODE,
      screening: `Small electronics such as ${n} can normally stay in your bag. In standard US lanes, only devices larger than a phone need their own bin, but an officer can ask to see any device.`,
      regulatory: "A built-in lithium battery of up to 100 watt-hours is allowed, and small personal devices are far below that. The FAA asks you to keep them in the cabin when you can. In a checked bag, they have to be switched off and protected so they can't turn on. Spare lithium batteries go in the cabin only.",
      steps: [
        "Switch it off, and use the travel lock or a case if it has one.",
        "Pack it in your carry-on, where you can reach it if it gets hot.",
        "Tape over the contacts of spare lithium batteries or keep each in its own pouch, and carry them in the cabin.",
        "If a device is damaged, swollen or recalled, leave it at home.",
      ],
    }),
  },
  noBattery: {
    slugs: ["extension-cord", "laptop-charger", "phone-charger", "tripod", "wifi-router", "electric-kettle"],
    build: (n, are) => ({
      title: "Electrical items without a battery", code: GENERAL_CODE,
      screening: `${n.charAt(0).toUpperCase() + n.slice(1)} can stay in your bag. Tangled cables and dense metal parts are hard to read on the X-ray, so a neatly packed bag is less likely to be searched.`,
      regulatory: `There is no lithium battery here, so the watt-hour limits don't apply and ${n} ${are} allowed in both bags. Only your airline's size and weight limits matter. A model that does have a built-in battery follows the battery rules instead.`,
      steps: [
        "Coil cables loosely and hold them with a tie.",
        "Check the voltage printed on the plug or adapter before using it in another country.",
        "Put heavy pieces at the bottom of the bag, near the wheels.",
        "Keep the charger you need on the way in your personal item.",
      ],
    }),
  },
  hotTool: {
    slugs: ["hair-dryer", "curling-iron", "hair-straightener"],
    build: (n) => ({
      title: "Hair styling tools", code: GENERAL_CODE,
      screening: `You can leave a corded ${n} in your bag at security. Pack it so the shape is easy to see on the X-ray.`,
      regulatory: `Corded styling tools are allowed in both bags. Cordless ones are different: models that run on butane gas or have a lithium battery follow separate rules and should be kept in the cabin with a cover over the heating element.`,
      steps: [
        "Unplug it and let it cool fully before packing.",
        "Wrap the cord loosely, so the wire inside doesn't break.",
        "Check the voltage label. A 120 V tool can burn out on 230 V, even with a plug adapter.",
        "Check whether your hotel has one before giving up the space.",
      ],
    }),
  },
  film: {
    slugs: ["camera-film"],
    build: () => ({
      title: "Camera film and X-rays", code: GENERAL_CODE,
      screening: "TSA recommends keeping undeveloped film in your carry-on and asking the officer for a hand inspection before your bag goes on the belt.",
      regulatory: "Film is allowed in both bags. The risk is damage, not a ban: X-rays can fog undeveloped film, so TSA advises against putting it in a checked bag.",
      steps: [
        "Take the rolls out of their boxes and put them in a clear bag, so they're quick to check by hand.",
        "Ask for the hand inspection before you reach the belt.",
        "Allow extra time, and know that airports outside the US may refuse.",
        "Have film developed before you fly home if you can.",
      ],
    }),
  },
  dryCells: {
    slugs: ["aa-batteries", "aaa-batteries", "rechargeable-batteries", "coin-cell-batteries"],
    build: (n) => ({
      title: "Household batteries", code: "FAA PackSafe",
      screening: `${n.charAt(0).toUpperCase() + n.slice(1)} can stay in your bag. Loose batteries mixed with coins and keys are the usual reason for a second look.`,
      regulatory: "The type decides the bag. Alkaline, NiMH and NiCd batteries can go in either bag if they're protected from damage and short circuits. Spare lithium batteries, including lithium AAs and lithium coin cells, have to stay in the cabin.",
      steps: [
        "Read the label. If it says lithium, keep the spares in your carry-on.",
        "Leave batteries in their packaging or use a battery case, so the ends can't touch metal.",
        "Don't pack leaking or damaged batteries.",
      ],
    }),
  },
  solidFood: {
    slugs: ["apples", "bananas", "beef-jerky", "bread", "cake", "candy", "cat-food", "chips", "chocolate-bar", "chocolate", "coffee-beans", "cookies", "dog-food", "eggs", "fresh-fruits", "fruit", "gum", "instant-noodles", "nuts", "pizza", "protein-bar", "protein-bars", "raw-meat", "sandwich", "tea-bags", "vegetables"],
    build: (n) => ({
      title: "Solid food", code: GENERAL_CODE,
      screening: `${n.charAt(0).toUpperCase() + n.slice(1)} can go through the X-ray in your bag. Food can clutter the image, so an officer may ask you to take it out and put it in a bin.`,
      regulatory: "Solid food has no size limit at US security. The limit is only for food you can spread, pour or squeeze, such as dips, sauces and jam, which has to be 3.4 oz (100 ml) or less. Customs at your destination is a separate check.",
      steps: [
        "Keep it in its original packaging or a clear container.",
        "Pack sauces and dips separately, in your liquids bag or a checked bag.",
        "Put food near the top of your carry-on, so you can take it out if asked.",
        "On an international flight, check the arrival rules and declare any food you still have when you land.",
      ],
    }),
  },
  spreadFood: {
    slugs: ["canned-food", "energy-drink", "honey", "hot-sauce", "jam", "maple-syrup", "nutella", "peanut-butter", "ice-cream"],
    build: (n) => ({
      title: "Food that counts as a liquid", code: LIQUIDS_CODE,
      screening: `At security, ${n} counts as a liquid or gel. A container over 3.4 oz (100 ml) will be stopped, even if it's half empty.`,
      regulatory: "TSA's test is simple: if you can spill, spread, spray, pump or pour it, the 3.4 oz (100 ml) limit applies in your carry-on. The limit doesn't apply to checked bags.",
      steps: [
        "Read the size printed on the container; that is what counts, not how much is left.",
        "Put containers of 3.4 oz (100 ml) or less in your clear quart-size bag.",
        "Check anything bigger, sealed in a plastic bag and wrapped in clothes.",
        "Check the food rules of the country you're flying to.",
      ],
    }),
  },
  footwear: {
    slugs: ["shoes", "boots", "sneakers", "high-heels"],
    build: (n, are) => ({
      title: "Shoes at the checkpoint", code: GENERAL_CODE,
      screening: `Most travellers can keep the shoes they're wearing on: TSA ended its shoe removal rule in July 2025. An officer can still ask you to take them off. Packed ${n} stay in your bag.`,
      regulatory: `There is no limit on ${n} in either bag at US security. Your airline's size and weight limits are what count. Dirt can matter on arrival, because some countries, such as Australia, inspect footwear for soil.`,
      steps: [
        "Wear the heaviest pair and pack the lighter one.",
        "Fill the inside with socks or belts to save space.",
        "Put each pair in a bag so the soles don't dirty your clothes.",
        "Clean off soil before an international trip.",
      ],
    }),
  },
  cabinSports: {
    slugs: ["bicycle-helmet", "fishing-rod", "golf-balls", "ice-skates", "jump-rope", "pickleball-paddle", "skateboard", "ski-equipment", "snowboard", "tennis-racket"],
    build: (n) => ({
      title: "Sports gear in the cabin", code: GENERAL_CODE,
      screening: `Officers will X-ray ${n} like any other item, and may check it by hand if it doesn't fit the machine or has sharp parts.`,
      regulatory: `Passing security is only half of it: ${n} also has to fit your airline's cabin limits. Gear that is too long, too heavy or sharp goes in the hold, often for a sports equipment fee.`,
      steps: [
        "Measure it and compare it with your airline's cabin limit.",
        "Take off sharp or loose parts, such as hooks, and put them in a checked bag, wrapped.",
        "If it won't fit in the cabin, book it as sports equipment before you travel.",
        "Use a padded cover with your name and phone number on it.",
      ],
    }),
  },
  documents: {
    slugs: ["boarding-pass", "cash", "drivers-license", "gift-cards", "passport", "travel-insurance"],
    build: () => ({
      title: "Documents and money", code: GENERAL_CODE,
      screening: "Keep your ID and boarding pass in your hand until the officer has checked them, then put them away in a zipped pocket before the belt. Paper, cards and cash can stay in your bag.",
      regulatory: "Security sets no limit on documents, cards or cash. Customs does for money: entering or leaving the US with more than $10,000 has to be declared, and many countries have a similar rule.",
      steps: [
        "Keep them with you, never in a checked bag.",
        "Save copies on your phone where you can open them offline.",
        "Store one paper copy apart from the originals.",
        "Check the cash declaration limit of every country you cross.",
      ],
    }),
  },
  liquidToiletry: {
    slugs: ["mouthwash", "toothpaste", "mascara", "baby-lotion", "shampoo", "beard-oil", "conditioner", "face-wash", "hair-gel", "lotion", "makeup", "sunscreen", "cologne", "perfume", "hand-sanitizer"],
    build: (n) => ({
      title: "Liquid toiletries", code: LIQUIDS_CODE,
      screening: `At security, ${n} counts as a liquid or gel. Put it in your clear quart-size bag, and take that bag out if the lane asks for it.`,
      regulatory: "Each container in your carry-on can hold up to 3.4 oz (100 ml), and everything has to fit in one quart-size bag. The size printed on the container is what counts, so a half-empty big bottle doesn't pass.",
      steps: [
        "Pour what you need into a travel bottle of 3.4 oz (100 ml) or less, and label it.",
        "Close the cap tightly and put the bottle in your clear liquids bag.",
        "Keep that bag at the top of your carry-on.",
        "Put full-size bottles in a checked bag, sealed in plastic in case they leak.",
      ],
    }),
  },
  flammableToiletry: {
    slugs: ["hair-spray", "dry-shampoo", "shaving-cream", "deodorant", "nail-polish", "nail-polish-remover", "aerosol-insect-repellent", "bug-spray"],
    build: (n) => ({
      title: "Aerosols and flammable toiletries", code: "49 CFR § 175.10(a)(1)",
      screening: `In your carry-on, spray, gel or liquid ${n} goes in the clear quart-size bag, in containers of 3.4 oz (100 ml) or less. Solid sticks and dry powders don't need to go in that bag.`,
      regulatory: "Checked bags have limits too. The FAA allows up to 18 oz (500 ml) per container of toiletry aerosols and flammable toiletries, and 70 oz (2 litres) in total per person. Aerosol caps have to cover the button so the can doesn't spray by accident.",
      steps: [
        "Read the label: size, and whether it says flammable.",
        "Make sure the cap is on and covers the nozzle.",
        "Put cabin sizes in your clear liquids bag.",
        "Seal checked ones in a plastic bag, away from anything that could press the button.",
      ],
    }),
  },
  drink: {
    slugs: ["juice", "soda", "cooking-oil", "olive-oil"],
    build: (n) => ({
      title: "Drinks and cooking liquids", code: LIQUIDS_CODE,
      screening: `A bottle or can of ${n} over 3.4 oz (100 ml) won't get through security, even if it's sealed. You can buy drinks after the checkpoint and take them on board.`,
      regulatory: `The liquids limit covers your carry-on only. In a checked bag, US security sets no size limit for ${n}; leaks and the bag's weight are the real problems.`,
      steps: [
        "Finish drinks before you reach the checkpoint.",
        "Pack bottles in a checked bag, each in its own sealed plastic bag.",
        "Wrap glass in clothes and keep it in the middle of the suitcase.",
        "Weigh the bag; a litre of liquid adds about 1 kg (2.2 lb).",
      ],
    }),
  },
  spareBattery: {
    slugs: ["camera-batteries", "camera-battery", "lithium-batteries"],
    build: (n) => ({
      title: "Spare lithium batteries and power banks", code: "49 CFR § 175.10(a)(18)",
      screening: `${n.charAt(0).toUpperCase() + n.slice(1)} can stay in your carry-on at the checkpoint, but an officer may want to read the capacity on the label.`,
      regulatory: "Spare lithium batteries and power banks have to travel in the cabin, never in a checked bag. Up to 100 watt-hours is fine; 101 to 160 Wh needs the airline's approval, with a limit of two spares. From January 1, 2027, IATA airline rules no longer allow power banks over 100 Wh.",
      steps: [
        "Find the watt-hours on the label. If only mAh is shown, multiply mAh by volts and divide by 1,000.",
        "Tape the contacts, or keep each battery in its own case or pouch.",
        "If your bag is taken at the gate, take the batteries out and keep them with you.",
        "Leave swollen, damaged or recalled batteries at home.",
      ],
    }),
  },
  powerBank: {
    slugs: ["battery-pack", "portable-charger", "power-bank"],
    build: (n) => ({
      title: "Spare lithium batteries and power banks", code: "49 CFR § 175.10(a)(18)",
      screening: `${n.charAt(0).toUpperCase() + n.slice(1)} can stay in your carry-on at the checkpoint, but an officer may want to read the capacity on the label.`,
      regulatory: "Power banks have to travel in the cabin, never in a checked bag. International rules allow two per person, some airlines only one, and you can't recharge them on board. Up to 100 watt-hours is fine. From January 1, 2027, IATA airline rules no longer allow bigger ones; until then, 101 to 160 Wh needs the airline's approval.",
      steps: [
        "Find the watt-hours on the label. If only mAh is shown, multiply mAh by volts and divide by 1,000.",
        "Tape the contacts, or keep each battery in its own case or pouch.",
        "If your bag is taken at the gate, take the batteries out and keep them with you.",
        "Leave swollen, damaged or recalled batteries at home.",
      ],
    }),
  },
  smartLuggage: {
    slugs: ["smart-luggage"],
    build: () => ({
      title: "Bags with a built-in battery", code: BATTERY_CODE,
      screening: "The bag goes through the X-ray like any other. Airline staff may ask you to show that the battery comes out.",
      regulatory: "If you check the bag, a lithium-ion battery over 2.7 watt-hours has to be removed and carried in the cabin. That is why airlines refuse smart bags whose battery can't be taken out.",
      steps: [
        "Practise taking the battery out before you leave.",
        "Keep the battery with you if the bag is checked, including at the gate.",
        "Check your airline's smart bag rule; some ask you to take the battery out even for the cabin.",
      ],
    }),
  },
  drone: {
    slugs: ["drone"],
    build: () => ({
      title: "Drones and their batteries", code: BATTERY_CODE,
      screening: "A drone is usually larger than a phone, so be ready to put it in its own bin. Keep the batteries together where an officer can see them.",
      regulatory: "Security allows drones in the cabin, but spare batteries can't go in a checked bag. Batteries of 101 to 160 watt-hours need the airline's approval. The country you visit may need you to register the drone, or may ban it.",
      steps: [
        "Take the propellers off, or fit the guard.",
        "Carry batteries in your cabin bag, each in its own pouch.",
        "Pad the camera and gimbal.",
        "Look up the drone law of your destination before you pack.",
      ],
    }),
  },
  powerTools: {
    slugs: ["power-tools"],
    build: () => ({
      title: "Power tools", code: GENERAL_CODE,
      screening: "Power tools aren't allowed through the checkpoint. Check them at the airline desk and carry the spare batteries yourself.",
      regulatory: "TSA sends power tools, and any tool longer than 7 inches (18 cm), to checked bags. Spare lithium batteries go the other way: they have to be in the cabin. Fuel-powered tools must be free of fuel and fumes, and many airlines refuse used ones.",
      steps: [
        "Take the battery off, tape its contacts and put it in your carry-on.",
        "Remove blades and bits, and wrap them.",
        "Lock the trigger so the tool can't start.",
        "Weigh the case; tools quickly pass 50 lb (23 kg).",
      ],
    }),
  },
  smallTool: {
    slugs: ["screwdriver"],
    build: () => ({
      title: "Hand tools and the 7-inch rule", code: GENERAL_CODE,
      screening: "Expect the officer to measure it. A screwdriver of 7 inches (18 cm) or less, handle included, can go in the cabin at US airports.",
      regulatory: "TSA allows tools up to 7 inches in carry-on and sends longer ones to checked bags. Airports outside the US often use a shorter limit, so a tool that passed on the way out can be taken on the way home.",
      steps: [
        "Measure it from end to end.",
        "Check anything longer than 7 inches.",
        "For trips outside the US, check it whatever its length.",
        "Cover the tip so it can't go through the bag.",
      ],
    }),
  },
  scissors: {
    slugs: ["scissors"],
    build: () => ({
      title: "Scissors and the 4-inch rule", code: GENERAL_CODE,
      screening: "The officer may measure the blades from the pivot point. Under 4 inches (10 cm) is fine in the cabin at US airports.",
      regulatory: "TSA allows scissors under 4 inches from the pivot in carry-on. UK and EU airports use 6 cm (about 2.4 inches), so a pair that passes in the US can be taken there.",
      steps: [
        "Measure from the screw to the tip, not the whole length.",
        "Check any pair over 6 cm if you'll fly from the UK or EU.",
        "Cover the points.",
      ],
    }),
  },
  razor: {
    slugs: ["razor", "safety-razor"],
    build: () => ({
      title: "Razors and blades", code: GENERAL_CODE,
      screening: "The officer looks for loose blades. Disposable and cartridge razors pass; a safety razor passes only with the blade taken out.",
      regulatory: "TSA bans loose razor blades from the cabin because they come out easily. Blades fixed inside a plastic cartridge are allowed in both bags, and all blades can go in checked bags if they're wrapped.",
      steps: [
        "Take the blade out of a safety razor before you pack it in your carry-on.",
        "Put spare blades in a checked bag, in their dispenser.",
        "If you travel with a cabin bag only, buy blades after you land.",
        "Cover the razor head with a cap.",
      ],
    }),
  },
  poles: {
    slugs: ["hiking-poles", "trekking-poles"],
    build: (n) => ({
      title: "Hiking and trekking poles", code: GENERAL_CODE,
      screening: `The tips decide it. TSA allows blunt-tipped ${n} in the cabin, but sharp metal tips have to be checked.`,
      regulatory: "A rubber cover over a sharp tip may not be enough, because the officer decides. The poles also have to fit your airline's cabin size, folded.",
      steps: [
        "Fold or shorten the poles fully.",
        "Pack them in a checked bag if the tips are metal.",
        "Fit rubber tips so they don't cut the bag.",
        "Clean off soil before an international trip.",
      ],
    }),
  },
  tent: {
    slugs: ["tent"],
    build: () => ({
      title: "Tents, poles and stakes", code: GENERAL_CODE,
      screening: "The fabric can go through the X-ray in your carry-on. Take the stakes out first, because they aren't allowed through. Poles are up to the officer.",
      regulatory: "TSA sends tent stakes to checked bags. It generally allows tent poles in either bag, but the officer has the final say, so checking them is safer. The tent itself has no limit beyond your airline's bag size.",
      steps: [
        "Put the stakes in a checked bag, wrapped, and the poles too if you can.",
        "Roll the tent tightly and use it as padding.",
        "Dry and clean it. Some countries, such as Australia and New Zealand, inspect camping gear for soil and seeds.",
      ],
    }),
  },
  stove: {
    slugs: ["camping-stove"],
    build: () => ({
      title: "Camping stoves and fuel", code: GENERAL_CODE,
      screening: "Officers check for fuel and for the smell of it. A stove with any fuel left will be refused in either bag.",
      regulatory: "TSA allows camp stoves only when they're empty of fuel and cleaned so that no vapours or residue remain. Fuel and gas canisters can't fly at all, and some airlines refuse used stoves.",
      steps: [
        "Empty the stove, clean it with soapy water and let it air out for a few days.",
        "Ask your airline whether it takes used stoves.",
        "Leave canisters and fuel bottles at home, and buy fuel when you arrive.",
      ],
    }),
  },
  nature: {
    slugs: ["plants", "seashells", "seeds"],
    build: (n) => ({
      title: "Plants, seeds and natural souvenirs", code: "Customs and agriculture rules",
      screening: `Security lets ${n} through in either bag. The check that matters is customs and agriculture, when you land.`,
      regulatory: "Many countries need a plant health certificate for plants and seeds, and protect some shells and coral by law. Hawaii, Puerto Rico and the US mainland also inspect plants between them.",
      steps: [
        "Look up the arrival country's rules before you buy or collect anything.",
        "Clean off soil, sand and anything living.",
        "Declare it when you land. Something you declare may be taken; something you hide can mean a fine.",
        "Keep the receipt and any certificate with you.",
      ],
    }),
  },
  ashes: {
    slugs: ["cremated-remains"],
    build: () => ({
      title: "Cremated remains", code: GENERAL_CODE,
      screening: "The container has to go through the X-ray. Officers won't open it, even if you ask, so if they can't see through it, it can't go in the cabin.",
      regulatory: "TSA recommends a temporary or permanent container made of light material, such as wood or plastic, that the X-ray can see through. Some airlines don't accept remains in checked bags.",
      steps: [
        "Ask the funeral home for a container that can be X-rayed.",
        "Carry it with you, not in a checked bag.",
        "Bring the death and cremation certificates.",
        "For another country, ask its consulate which papers you need.",
      ],
    }),
  },
  cheese: {
    slugs: ["cheese"],
    build: () => ({
      title: "Hard and soft cheese", code: LIQUIDS_CODE,
      screening: "Hard cheese goes through like any solid food. Soft, spreadable cheese counts as a gel, so more than 3.4 oz (100 ml) will be stopped.",
      regulatory: "TSA limits only creamy cheese in your carry-on; both kinds can go in a checked bag. Customs is stricter: many countries ban or limit dairy from abroad.",
      steps: [
        "Choose hard cheese for your cabin bag.",
        "Ask the shop to vacuum-pack it.",
        "Put soft cheese in a checked bag with a frozen gel pack.",
        "Check the arrival country's dairy rules, and declare it.",
      ],
    }),
  },
  lighter: {
    slugs: ["lighter"],
    build: () => ({
      title: "Lighters", code: "49 CFR § 175.10(a)(2)",
      screening: "Keep a disposable or absorbed-fuel lighter on you or in your carry-on. Torch lighters are taken at the checkpoint.",
      regulatory: "One lighter per person is the FAA limit. A lighter with fuel can't go in a checked bag, unless it is in a special case approved by the US Department of Transportation.",
      steps: [
        "Bring one lighter only, on you or in your cabin bag.",
        "Leave refills and torch lighters at home.",
        "Check local rules: airports in some countries, such as China, take all lighters.",
      ],
    }),
  },
  matches: {
    slugs: ["matches", "matchbox"],
    build: () => ({
      title: "Matches", code: "49 CFR § 175.10(a)(2)",
      screening: "Keep one book or box of safety matches on you or in your carry-on. Officers take strike-anywhere matches.",
      regulatory: "The FAA allows one book of safety matches per person, in the cabin only. All matches are banned from checked bags, and strike-anywhere matches are banned everywhere.",
      steps: [
        "Bring one book or box of safety matches.",
        "Check that your suitcase has none left from another trip.",
        "Buy more after you land if you need them.",
      ],
    }),
  },
  babyMilk: {
    slugs: ["baby-formula","baby-milk","breast-milk","formula","baby-food"],
    build: () => ({
      title: "Milk and food for a baby", code: "TSA screening for children",
      screening: "Take it out of your bag and tell the officer before screening starts. It's checked separately, and officers may test the liquid. You can ask them not to X-ray or open it.",
      regulatory: "Breast milk, formula, juice and puréed food for a baby can be over 3.4 oz (100 ml) in reasonable amounts, and don't have to fit in the liquids bag. The child doesn't have to travel with you. Ice packs that keep it cold are allowed too.",
      steps: ["Pack enough for the journey plus extra in case of delays.","Keep everything together in one bag that's easy to take out.","Use clear, labelled bottles, which are quicker to screen than pouches.","Check the rules for the flight home, because other countries may ask that the baby is with you."],
    }),
  },
  alcohol: {
    slugs: ["beer","wine","wine-bottle","whiskey"],
    build: () => ({
      title: "Alcohol in your bags", code: "49 CFR § 175.10(a)(4)",
      screening: "A normal bottle or can is over 3.4 oz (100 ml), so it won't get through the checkpoint. Miniatures of 3.4 oz or less can go in your clear liquids bag.",
      regulatory: "In checked bags, the FAA sets no limit on drinks of 24% alcohol or less, such as beer and most wine. From 24% to 70%, the limit is 5 litres per person in unopened retail bottles. Over 70% can't fly. You may not drink your own alcohol on board.",
      steps: ["Put each bottle in a sealed plastic bag, then wrap it in clothes.","Keep bottles in the middle of a hard suitcase.","Weigh the bag; a full wine bottle is about 1.3 kg (3 lb).","Check the duty-free allowance and the age limit where you land."],
    }),
  },
  dutyFree: {
    slugs: ["duty-free-alcohol"],
    build: () => ({
      title: "Duty-free bottles and connections", code: "TSA 3-1-1 liquids rule",
      screening: "Bottles bought after security can go on board. If you go through security again on a connection, they need to be in the sealed bag from the shop, with the receipt.",
      regulatory: "For US connections after an international flight, bottles over 3.4 oz (100 ml) need a sealed, tamper-evident bag and a receipt from the last 48 hours. If the bag has been opened or the officer can't clear it, the bottle has to be checked.",
      steps: ["Tell the shop you have a connecting flight.","Leave the bag sealed until your last stop.","If you collect your suitcase on the way, move the bottles into it before the next checkpoint.","Check the allowance of the country you're entering."],
    }),
  },
  liquidMedicine: {
    slugs: ["liquid-medicine","cough-syrup","contact-lens-solution","eye-drops","nasal-spray","inhaler"],
    build: () => ({
      title: "Liquid medicine and sprays", code: "TSA medical screening",
      screening: "Bottles of 3.4 oz (100 ml) or less can go in your liquids bag. If you need a bigger one for medical reasons, take it out and tell the officer before screening starts.",
      regulatory: "TSA allows medically necessary liquids, gels and aerosols over 3.4 oz (100 ml) in reasonable quantities for your trip. The officer may test them. A label or prescription isn't required in the US, but it makes the check easier and other countries may ask for one.",
      steps: ["Keep it in your cabin bag, so you have it if your suitcase is late.","Bring the size you need for the trip rather than the biggest bottle.","Leave the pharmacy label on.","Put a spare in your checked bag if you can."],
    }),
  },
  cbd: {
    slugs: ["cbd-oil"],
    build: () => ({
      title: "CBD oil and the law", code: "TSA medical marijuana policy",
      screening: "Officers look for security threats, not drugs, but they have to report anything that looks illegal. Oil also follows the 3.4 oz (100 ml) limit in your cabin bag.",
      regulatory: "US federal law allows hemp products with no more than 0.3% THC, and state laws can differ. Abroad it's much stricter: in some countries, including Singapore, CBD oil can be treated as an illegal drug.",
      steps: ["Check the law of every country and state on your route, including connections.","Carry the lab report that shows the THC content.","Keep the original label.","If you aren't sure it's legal where you land, leave it at home."],
    }),
  },
  tracker: {
    slugs: ["airtag"],
    build: () => ({
      title: "Trackers in checked bags", code: "49 CFR § 175.10(a)(18)",
      screening: "A tracker can stay in your bag. It's small, and its coin cell doesn't need to be taken out.",
      regulatory: "The FAA allows luggage trackers in checked bags if the battery has no more than 0.3 grams of lithium. An AirTag's coin cell is under that limit.",
      steps: ["Name the tracker after the bag it's in.","Put it inside the bag, not on the outside.","Check the battery level before you leave.","If a bag goes missing, show its location to the airline."],
    }),
  },
  eBikeBattery: {
    slugs: ["e-bike-battery"],
    build: () => ({
      title: "Large lithium batteries", code: "49 CFR § 175.10(a)(18)",
      screening: "The officer or airline will read the watt-hours on the label. A battery with no readable label is likely to be refused.",
      regulatory: "Up to 100 watt-hours is allowed in the cabin, 101 to 160 Wh needs the airline's approval, and anything over 160 Wh is banned from passenger flights. Most e-bike batteries are 300 Wh or more, so they can't fly.",
      steps: ["Read the label. If it shows only volts and amp-hours, multiply the two.","Over 160 Wh, rent a battery where you're going or send yours as declared freight.","Ask the airline before you book; some refuse all of these batteries."],
    }),
  },
  vapeJuice: {
    slugs: ["vape-juice"],
    build: () => ({
      title: "E-liquid", code: "TSA 3-1-1 liquids rule",
      screening: "In your cabin bag, bottles of 3.4 oz (100 ml) or less go in the clear liquids bag. The vape itself stays with you in the cabin.",
      regulatory: "The liquids limit doesn't cover checked bags, so bigger bottles can go there. The device can't, because of its battery. Some countries ban e-liquid with nicotine or limit how much you can bring.",
      steps: ["Close each bottle tightly and seal it in a plastic bag.","Don't fill bottles to the top; the pressure change can push liquid out.","Check the law of the country you're visiting before you pack."],
    }),
  },
  candles: {
    slugs: ["candles"],
    build: () => ({
      title: "Wax and gel candles", code: "TSA What Can I Bring? list",
      screening: "Solid wax candles can stay in your bag, though dense wax may lead to a bag check. Gel candles are stopped at the checkpoint.",
      regulatory: "TSA allows solid candles in both bags. Gel candles can only go in checked bags, whatever their size.",
      steps: ["Keep candles out of the heat; wax softens in a hot car or bag.","Wrap glass jars in clothes.","Leave gifts unwrapped.","Pack matches and lighters by their own rules."],
    }),
  },
  fireStarter: {
    slugs: ["fire-starter"],
    build: () => ({
      title: "Fire starters", code: "TSA What Can I Bring? list",
      screening: "Fire starters aren't allowed through the checkpoint, including flint and magnesium ones.",
      regulatory: "A plain metal ferro rod may be accepted in a checked bag. Solid fuel tablets, tinder with chemicals and firelighters are flammable and can't go in any bag.",
      steps: ["Ask your airline before you check a ferro rod.","Leave fuel tablets and treated tinder at home.","Buy a lighter or matches when you arrive."],
    }),
  },
  banned: {
    slugs: ["propane-canister","hoverboard","bear-spray","fireworks","lighter-fluid","torch-lighter","marijuana"],
    build: () => ({
      title: "Not allowed in any bag", code: "TSA What Can I Bring? list",
      screening: "Don't bring it to the airport. If you find it in your bag, tell an officer or airline agent before screening.",
      regulatory: "This can't travel in a carry-on or a checked bag on a US flight. Trying to take it can mean losing the item, a fine or a missed flight.",
      steps: ["Leave it at home.","Check bags you last used for camping or a party.","Buy or rent what you need when you arrive, if it's legal there."],
    }),
  },
  lock: {
    slugs: ["lock"],
    build: () => ({
      title: "Locks on checked bags", code: GENERAL_CODE,
      screening: "A lock in your carry-on goes through the X-ray like any other small metal object. On a checked bag, officers may need to open it: they can use a master key on TSA-recognised locks, but they may cut any other lock.",
      regulatory: "TSA allows locks in both bags and doesn't require one on your suitcase. The exception is a case holding a firearm, which must be locked and where only the passenger keeps the key or combination.",
      steps: [
        "For US flights, choose a lock with the red Travel Sentry diamond or the Safe Skies torch logo.",
        "Set and test the combination before you leave, and save it on your phone.",
        "Don't lock valuables or medicines in a checked bag; keep them with you.",
      ],
    }),
  },
  pet: {
    slugs: ["dog", "pet-carrier", "leash"],
    build: () => ({
      title: "Pets at the checkpoint", code: "TSA pet screening",
      screening: "Take your pet out of its carrier before the belt. The empty carrier goes through the X-ray, and you carry your pet or walk it on a leash through the metal detector. An animal must never go through the X-ray.",
      regulatory: "TSA only screens you, your pet and the carrier. Your airline decides whether the animal can fly, which carrier fits and what it costs, and the country you land in sets the health papers.",
      steps: [
        "Book your pet's place with the airline early, because cabins take a limited number.",
        "Let your pet get used to the carrier in the weeks before the trip.",
        "Keep a leash or harness on at the checkpoint, and ask for a private room if your pet may bolt.",
        "Carry vaccination and health papers in your hand luggage.",
      ],
    }),
  },
  serviceDog: {
    slugs: ["service-dog"],
    build: () => ({
      title: "Service dogs at the checkpoint", code: "TSA disability screening",
      screening: "Tell the officer that you're travelling with a service dog. You and the dog go through the metal detector, together or one after the other, and you keep hold of the leash. Neither of you should be separated from the other.",
      regulatory: "US airlines must accept trained service dogs in the cabin and can ask for the US Department of Transportation forms. Emotional support animals no longer count as service animals, so airlines can treat them as pets, with the pet fee and carrier rules.",
      steps: [
        "Fill in the airline's service animal forms, usually at least 48 hours before the flight.",
        "Carry vaccination records and any import papers in your hand luggage.",
        "Let the dog relieve itself before security, and ask where the relief area is on the other side.",
        "Ask for a seat with enough floor space.",
      ],
    }),
  },
  fish: {
    slugs: ["fish"],
    build: () => ({
      title: "Live fish at the checkpoint", code: GENERAL_CODE,
      screening: "Show the officer the fish before screening starts. They have to inspect it, so the water and the container need to be clear.",
      regulatory: "TSA allows live fish in the cabin in water in a clear, transparent container, and not in checked bags. Your airline can still say no, so ask before you travel.",
      steps: [
        "Ask your airline first and get the answer in writing.",
        "Use a clear, spill-proof container with only the fish and water in it.",
        "Tell the officer at the start of screening.",
        "Check the import rules if you're crossing a border.",
      ],
    }),
  },
  childGear: {
    slugs: ["stroller", "collapsible-stroller", "car-seat"],
    build: () => ({
      title: "Strollers and car seats at the checkpoint", code: "TSA screening for children",
      screening: "Take your child out and carry them through the metal detector. The stroller or car seat goes through the X-ray, and one that doesn't fit is checked by hand.",
      regulatory: "Security allows this gear in the cabin area, but the airline decides whether it goes on board, is handed over at the gate or is checked. A car seat used on board needs its own seat and an approval label.",
      steps: [
        "Empty the pockets and basket before you reach the belt.",
        "Practise folding it with one hand.",
        "Ask at the gate for a tag if you want to use it up to the aircraft door.",
        "Use a cover, and take photos of its condition before you hand it over.",
      ],
    }),
  },
  toy: {
    slugs: ["baby-toy"],
    build: () => ({
      title: "Toys at the checkpoint", code: GENERAL_CODE,
      screening: "Toys go through the X-ray in your bag or on their own, including the one your child is holding.",
      regulatory: "Soft and plastic toys are allowed in both bags. Watch for three exceptions: replica weapons can't go in the cabin, toys filled with liquid or gel follow the 3.4 oz (100 ml) rule, and spare lithium batteries stay in the cabin.",
      steps: [
        "Pack one or two favourites where you can reach them.",
        "Switch off anything that makes noise or lights up.",
        "Tell your child beforehand that the toy will go through the machine and come back.",
      ],
    }),
  },
  solidMedicine: {
    slugs: ["acetaminophen", "ibuprofen", "melatonin", "prescription-medicine", "prescription-pills", "vitamins", "pill-organizer", "pet-medication"],
    build: (n) => ({
      title: "Pills and solid medicine", code: "TSA medical screening",
      screening: `Pills and other solid medicines are screened in your bag. You don't have to show ${n} to the officer; only liquid medicine over 3.4 oz (100 ml) has to be declared.`,
      regulatory: "TSA doesn't limit pills and doesn't require the original bottle, though it recommends clear labels. State law and the country you visit can be stricter, above all for controlled medicines.",
      steps: [
        "Keep medicine you need in your carry-on, not in a checked bag.",
        "Bring enough for the trip plus a few extra days.",
        "For international trips, keep the labelled packaging and a copy of any prescription.",
        "Check whether the medicine is legal, or needs a permit, in every country you enter.",
      ],
    }),
  },
  injectable: {
    slugs: ["insulin", "insulin-syringes", "insulin-pump", "epipen", "ozempic", "syringes"],
    build: (n) => ({
      title: "Injectable medicine and devices", code: "TSA medical screening",
      screening: `Tell the officer about ${n} before screening starts. You won't be asked to take off a device attached to your body, though you may get a pat-down and a swab of your hands.`,
      regulatory: "Unused syringes are allowed in the cabin with injectable medicine, and TSA recommends labels. Used ones go in a sharps container. Medicine and the ice packs that keep it cold aren't held to the 3.4 oz (100 ml) limit, but you have to declare larger liquids.",
      steps: [
        "Keep all of it in your carry-on; checked bags can be delayed, and the medicine could get too cold or too warm.",
        "Pack the medicine and needles together with the pharmacy label.",
        "Use an insulated pouch if it has to stay cool.",
        "Bring a small sharps container and a copy of the prescription.",
      ],
    }),
  },
  medicalDevice: {
    slugs: ["cpap-machine", "portable-oxygen-concentrator", "hearing-aids", "heating-pad"],
    build: (n) => ({
      title: "Medical devices", code: "TSA medical screening",
      screening: `Tell the officer before screening that you're carrying a medical device (${n}). Devices you wear can stay on, though they may get extra checks.${/CPAP/.test(n) ? " The CPAP may have to come out of its case for the X-ray, while the mask and tubing can stay inside." : ""}`,
      regulatory: "Medical devices are allowed in the cabin. Those with a lithium battery follow the battery limits: up to 100 watt-hours freely, 101 to 160 with airline approval, and spares in the cabin only.",
      steps: [
        "Carry the device with you, never in a checked bag.",
        "If you'll use it during the flight, ask the airline first which models it accepts and how much battery you need.",
        "Put a clean plastic bag over parts that touch your face before they go in the bin.",
        "Bring spare parts and a note from your doctor for long trips.",
      ],
    }),
  },
  mobility: {
    slugs: ["crutches", "wheelchair"],
    build: (n) => ({
      title: "Mobility aids at the checkpoint", code: "TSA disability screening",
      screening: n === "wheelchairs" ? "If you can't stand or walk without help, tell the officer: you can be screened in your wheelchair. The chair itself is inspected, including its cushion and pouches." : "Crutches, canes and walkers go through the X-ray, and you can ask for yours back straight away. If you can't stand without them, tell the officer.",
      regulatory: `Airlines carry ${n} without charging for it or counting it as a bag on US flights. Powered chairs are different, because the battery type decides how they travel, so the airline needs the details in advance.`,
      steps: [
        "Tell the airline what help you need when you book, and again 48 to 72 hours before the flight.",
        "Call TSA Cares 72 hours ahead if you want help at a US checkpoint.",
        "Label the aid with your name and phone number.",
        "Take off loose parts, such as cushions, and carry them on board.",
      ],
    }),
  },
  simpleHealth: {
    slugs: ["face-mask", "thermometer", "contact-lenses", "first-aid-kit"],
    build: (n) => ({
      title: "Everyday health items", code: "TSA medical screening",
      screening: `You can leave ${n} in your bag. Only the liquids, gels and creams packed with it need a place in your clear liquids bag, unless they're medically necessary.`,
      regulatory: "Dry health supplies aren't limited in either bag. Two things to check: scissors must be under 4 inches from the pivot point in the cabin, and a mercury thermometer isn't allowed in carry-on.",
      steps: [
        "Move creams, gels and solutions over 3.4 oz (100 ml) to a checked bag, or declare them if you need them medically.",
        "Take out any blade or long scissors.",
        "Keep what you may need on board in your personal item.",
      ],
    }),
  },
  cigarettes: {
    slugs: ["cigarettes", "cigars", "tobacco", "nicotine-pouches"],
    build: (n) => ({
      title: "Tobacco and nicotine", code: GENERAL_CODE,
      screening: `You can leave ${n} in your bag at security.${/nicotine/.test(n) ? "" : " Lighters and matches are the part officers check, and they have their own limits."}`,
      regulatory: "US security sets no quantity limit in either bag. Customs does: most countries give a small duty-free allowance, and some ban certain products completely.",
      steps: [
        "Check the arrival country's allowance and age limit before you buy duty-free.",
        "Keep receipts for anything over the allowance, and declare it.",
        "Pack in a hard case to stop it being crushed.",
        "Don't smoke or vape on board; both are banned on flights.",
      ],
    }),
  },
  hookah: {
    slugs: ["hookah"],
    build: (n) => ({
      title: "Hookahs and charcoal", code: GENERAL_CODE,
      screening: "Metal stems and glass bases look dense on the X-ray, so expect a bag check. Clean the parts first: residue can cause a delay.",
      regulatory: `The ${n} itself is allowed in both bags. Charcoal is the problem: quick-light charcoal catches fire easily and can't fly, so buy it where you're going.`,
      steps: [
        "Wash and dry every part.",
        "Take it apart and wrap the glass base in clothes.",
        "Leave charcoal and lighter fluid at home.",
        "Check the tobacco rules of the country you're visiting.",
      ],
    }),
  },
  vape: {
    slugs: ["e-cigarette", "vape"],
    build: () => ({
      title: "Vapes and lithium batteries", code: "49 CFR § 175.10(a)(19)",
      screening: "Keep the device in your carry-on or pocket and put e-liquid in your clear liquids bag, in bottles of 3.4 oz (100 ml) or less.",
      regulatory: "US rules ban vapes from checked bags because of the battery. You also have to stop the device from switching on by accident, and you can't use or charge it on board.",
      steps: [
        "Switch it off and take out or lock the pod.",
        "Empty the tank partly; pressure changes can make it leak.",
        "If your bag is taken at the gate, remove the vape first.",
        "Check the law where you land. Some countries ban vapes, with fines or worse.",
      ],
    }),
  },
  dryIce: {
    slugs: ["dry-ice"],
    build: () => ({
      title: "Dry ice limits", code: "49 CFR § 175.10(a)(10)",
      screening: "Tell the officer you have dry ice. The package has to let gas escape, so a sealed container will be refused.",
      regulatory: "The FAA limit is 5.5 lb (2.5 kg) per passenger, with the airline's approval. A checked package has to be marked \"dry ice\" or \"carbon dioxide, solid\", with the weight.",
      steps: [
        "Get your airline's approval before you travel.",
        "Weigh the ice and stay under 5.5 lb (2.5 kg).",
        "Use a foam cooler with a loose lid, never an airtight box.",
        "Handle it with gloves.",
      ],
    }),
  },
  household: {
    slugs: ["backpack", "blanket", "christmas-gifts", "picture-frame", "pillow", "umbrella", "yoga-mat", "sleeping-bag", "suit", "wedding-dress"],
    build: (n) => ({
      title: "Everyday items in the cabin", code: GENERAL_CODE,
      screening: `${n.charAt(0).toUpperCase() + n.slice(1)} can go through the X-ray with your other bags. Large or dense items may be put through separately, and an officer can ask to unwrap or unfold anything.`,
      regulatory: `US security has no size limit for ${n}. Your airline does: whatever you bring has to fit its carry-on and personal item limits, or it will be checked at the gate.`,
      steps: [
        "Measure it, or the bag it's in, against your airline's cabin limit.",
        "Attach or pack it inside one of your allowed bags, so it doesn't count as an extra one.",
        "Don't wrap gifts before the flight; officers may have to open them.",
        "Protect glass and corners with clothes.",
      ],
    }),
  },
  instrument: {
    slugs: ["guitar", "violin"],
    build: (n) => ({
      title: "Musical instruments", code: "14 CFR Part 251",
      screening: `Expect an officer to look at the ${n} by hand. Say if it needs careful handling, and stay close while it's out of its case.`,
      regulatory: `On US airlines, a small instrument can go in the cabin if it fits in the overhead bin or under the seat and there's space when you board. A larger one may need its own ticket or has to be checked.`,
      steps: [
        "Read your airline's instrument policy before you book.",
        "Board as early as you can, while the bins are empty.",
        "Loosen the strings a little and pad the neck.",
        "Use a hard case if there's any chance it'll be checked.",
      ],
    }),
  },
  firearm: {
    slugs: ["firearms"],
    build: () => ({
      title: "Firearms in checked bags", code: "49 CFR § 1540.111(c)",
      screening: "Never take a firearm to the checkpoint. Declare it at the airline's check-in desk, and stay nearby in case officers need you to open the case.",
      regulatory: "A firearm must be unloaded, in a locked hard-sided case, in a checked bag, and declared to the airline every time you fly. Only you keep the key or combination, unless TSA asks for it.",
      steps: [
        "Read your airline's firearm policy; some airlines don't carry them.",
        "Unload the firearm and check it again before you pack.",
        "Lock it in a hard-sided case that can't be pulled open.",
        "Declare it at the check-in desk and allow extra time.",
        "Check the gun laws of every place you'll pass through.",
      ],
    }),
  },
  ammo: {
    slugs: ["ammunition"],
    build: () => ({
      title: "Ammunition in checked bags", code: "49 CFR § 175.10(a)(8)",
      screening: "Ammunition can't go through the checkpoint. Empty your range bag fully: a single forgotten round will stop you.",
      regulatory: "Small arms ammunition goes in checked bags only, in a box made for it (fiber, wood, plastic or metal). It can share the locked hard-sided case with an unloaded firearm. Airlines set their own weight limit.",
      steps: [
        "Ask your airline for its weight limit and whether it carries ammunition.",
        "Pack it in the original box or one made for ammunition, never loose.",
        "Check pockets, magazines and range bags for stray rounds.",
        "Check the law where you land.",
      ],
    }),
  },
  pepperSpray: {
    slugs: ["pepper-spray"],
    build: () => ({
      title: "Pepper spray limits", code: "49 CFR § 175.10(a)(9)",
      screening: "Pepper spray isn't allowed through the checkpoint. Look on your keys and in jacket pockets, where people forget it.",
      regulatory: "You can check one container of up to 4 fl oz (118 ml) if it has a safety catch. Sprays with more than 2 percent tear gas (CS or CN) are banned from checked bags too, and some airlines refuse all of them.",
      steps: [
        "Ask your airline whether it accepts pepper spray at all.",
        "Check the label for size and contents.",
        "Lock the safety catch and seal the can in a plastic bag inside your suitcase.",
        "Check the law where you land; many countries treat it as a weapon.",
      ],
    }),
  },
  checkedSharp: {
    slugs: ["knife", "pocket-knife", "swiss-army-knife", "utility-knife", "multi-tool", "razor-blades", "straight-razor", "corkscrew", "tent-pegs", "tent-stakes"],
    build: (n) => ({
      title: "Sharp items in checked bags", code: "49 CFR § 1540.111",
      screening: `Don't take ${n} to the checkpoint. If you find one in your bag there, you'll have to go back and check it, or give it up.`,
      regulatory: "Sharp items go in checked bags, where TSA asks you to sheathe or wrap them so they can't injure baggage handlers and inspectors.",
      steps: [
        "Cover the blade or point with a sheath, or with cardboard and tape.",
        "Pack it in the middle of your suitcase, inside clothes.",
        "Check the pockets of the bag you're taking on board.",
        "Look up the knife laws of the place you're visiting.",
      ],
    }),
  },
  checkedHeavy: {
    slugs: ["baseball-bat", "bowling-ball", "dumbbells", "golf-clubs", "hockey-stick", "hammer", "bicycle"],
    build: (n) => ({
      title: "Heavy or bulky gear in checked bags", code: "49 CFR § 1540.111",
      screening: `Officers won't let ${n} through the checkpoint. It has to be handed in with your checked bags.`,
      regulatory: "Anything that could be used as a club, or is too big for the cabin, travels in the hold. Airlines set the size and weight limits, and often a fee.",
      steps: [
        "Look up your airline's sports or oversize fee before you book.",
        "Weigh the packed bag; heavy gear quickly passes 50 lb (23 kg).",
        "Use a padded case, or wrap it so it can't move around.",
        "Put your name and phone number inside the case as well as outside.",
      ],
    }),
  },
};

const BY_SLUG: Record<string, Build> = {};
const KIND_OF: Record<string, string> = {};
for (const [kind, { slugs, build }] of Object.entries(KINDS)) for (const s of slugs) { BY_SLUG[s] = build; KIND_OF[s] = kind; }

/** Which type of item this is, such as "pet" or "solidFood". */
export const getAdviceKind = (slug?: string): string | undefined => KIND_OF[slug ?? ""];

/** Names that read badly inside a sentence once they are lowercased. */
const SPOKEN: Record<string, string> = {
  thermos: "thermos", "water-bottle": "water bottle", "baby-powder": "baby powder", "ground-coffee": "ground coffee",
  "lip-balm": "lip balm", "sewing-kit": "a sewing kit", tampons: "tampons, pads and menstrual cups", perfume: "perfume", cologne: "cologne", "power-bank": "a power bank", "portable-charger": "a portable charger", "battery-pack": "a battery pack", "camera-battery": "a camera battery", "hiking-poles": "hiking poles", "trekking-poles": "trekking poles", plants: "plants and flowers", "aerosol-insect-repellent": "insect repellent", "bug-spray": "insect repellent", "baby-lotion": "baby lotion", "shampoo-bar": "a shampoo bar", "energy-drink": "an energy drink", "bobby-pins": "bobby pins and hair clips", ipad: "an iPad", kindle: "a Kindle",
  laptop: "a laptop", tablet: "a tablet", camera: "a camera", "e-reader": "an e-reader", "gaming-console": "a gaming console",
  airpods: "AirPods", smartphone: "a phone", smartwatch: "a smartwatch", flashlight: "a flashlight", "handheld-fan": "a handheld fan",
  "massage-gun": "a massage gun", "electric-toothbrush": "an electric toothbrush", "beard-trimmer": "a beard trimmer",
  "electric-razor": "an electric razor", "bluetooth-speaker": "a Bluetooth speaker", "selfie-stick": "a selfie stick", "breast-pump": "a breast pump",
  "extension-cord": "an extension cord", "laptop-charger": "a laptop charger", "phone-charger": "a phone charger", tripod: "a tripod",
  "wifi-router": "a Wi-Fi router", "electric-kettle": "an electric kettle", "aa-batteries": "AA batteries", "aaa-batteries": "AAA batteries",
  belt: "a belt", watch: "a watch", "metal-watch": "a metal watch", "gold-ring": "a gold ring", "diamond-necklace": "a diamond necklace",
  toothbrush: "a toothbrush", "disposable-razor": "a disposable razor", "nail-file": "a nail file", "knitting-needles": "knitting needles",
  "coffee-beans": "coffee beans", "chocolate-bar": "a chocolate bar", "protein-bar": "a protein bar", sandwich: "a sandwich", cake: "cake and pie",
  bread: "bread", "raw-meat": "raw meat and seafood", jam: "jam", nutella: "Nutella", "ice-cream": "ice cream",
  "cpap-machine": "a CPAP machine", "portable-oxygen-concentrator": "a portable oxygen concentrator", "heating-pad": "a heating pad",
  crutches: "crutches, canes and walkers", wheelchair: "wheelchairs", "insulin-pump": "an insulin pump", "insulin-syringes": "insulin and syringes",
  epipen: "an EpiPen", ozempic: "Ozempic pens", "face-mask": "a face mask", thermometer: "a thermometer", "first-aid-kit": "a first aid kit",
  "pill-organizer": "a pill organizer", tobacco: "tobacco", backpack: "a backpack", blanket: "a blanket", "christmas-gifts": "Christmas gifts",
  "picture-frame": "a picture frame", pillow: "a pillow", umbrella: "an umbrella", "yoga-mat": "a yoga mat", "sleeping-bag": "a sleeping bag",
  suit: "a suit", "wedding-dress": "a wedding dress", knife: "a knife", "pocket-knife": "a pocket knife", "swiss-army-knife": "a Swiss Army knife",
  "utility-knife": "a utility knife", "multi-tool": "a multi-tool", "straight-razor": "a straight razor", corkscrew: "a corkscrew",
  "tent-pegs": "tent pegs", "baseball-bat": "a baseball bat", "bowling-ball": "a bowling ball", "hockey-stick": "a hockey stick",
  hammer: "a hammer", bicycle: "a bicycle", "bicycle-helmet": "a bicycle helmet", "fishing-rod": "a fishing rod", "jump-rope": "a jump rope",
  "pickleball-paddle": "a pickleball paddle", skateboard: "a skateboard", "ski-equipment": "ski equipment", snowboard: "a snowboard", "tennis-racket": "a tennis racket",
};
const PLURAL_SPOKEN = new Set(["crutches", "wheelchair", "tampons", "cake", "raw-meat", "insulin-syringes"]);

export function getItemAdvice(item: { slug?: string; name?: string }): ItemAdvice | null {
  const slug = item.slug ?? "";
  const build = BY_SLUG[slug];
  if (!build) return null;
  const n = SPOKEN[slug] ?? (item.name ?? "this item").toLowerCase();
  return build(n, PLURAL_SPOKEN.has(slug) ? "are" : itemVerb(n));
}
