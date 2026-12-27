/**
 * What the screening authority of the country you fly home from says about one
 * item (cabin rules, which can differ from TSA's). Checked 2026-12-27.
 * Only items an official page names are listed; the rest get no note.
 *
 * Canada: CATSA "What can I bring?" item pages, camping and sporting equipment,
 *   liquids and non-solid food, guidelines for batteries, carry-on or checked.
 * Australia: Home Affairs "What you can and can't bring" and the powders,
 *   liquids, aerosols and gels fact sheet.
 * Singapore: CAAS "Pack for your flight" (8 May 2026) and Changi Airport's
 *   baggage restrictions.
 * Japan: Government of Japan Public Relations Office security guide, ANA's list
 *   of items not allowed in the cabin, Narita Airport FAQ.
 */
const CA_CHECK = "Canada's screening agency, CATSA, lists ";
const CA_POWDER = "CATSA limits certain powders, this one included, to 350 ml in total in your carry-on, about the size of a soda can. That is a firm limit, while TSA only asks for extra screening above 12 oz. Put larger amounts in checked baggage.";
const CA_BATTERY = "CATSA lets spare lithium batteries of up to 100 Wh through in your carry-on. From 101 to 160 Wh you can bring two spares, with the airline's approval. Tape the terminals or keep each battery in its own case or bag.";
const CA_COSMETIC = "CATSA counts liquid and gel cosmetics as liquids, so they go in containers of 100 ml or less in one clear 1-litre bag. It allows one bag per person.";
const CA_BOTTLE = "Empty it before security. CATSA doesn't let more than 100 ml of a drink through, including water in your own bottle, but you can refill it afterwards.";
const CA_POLES = "CATSA lets hiking sticks through if the tip is no longer than 6 cm, but its camping page lists hiking poles as checked baggage only. An officer inspects each one, so checking them is the safe choice.";

const AU_BAT = "Australia bans it from the cabin as a blunt item that could be used to hurt someone. Pack it in checked baggage.";
const AU_ORGANIC = "Australia doesn't limit food powders such as coffee, protein powder and baby formula on international flights. Take them out of your bag so they can be X-rayed separately.";
const AU_EMPTY = "On international flights from Australia, empty flasks and bottles over 100 ml can go through security. Fill yours after the checkpoint.";
const AU_AEROSOL = "Australia allows aerosols for personal use in the cabin only with a cap or locking device. On international flights the can must also be 100 ml or smaller, even if it is part-empty.";

const SG_BATTERY = "Since 15 April 2026, passengers leaving Changi can carry two power banks each, in hand luggage only. Up to 100 Wh needs no approval, and IATA airline rules stop passengers carrying bigger ones from January 1, 2027. You can't recharge one on board, and you're advised not to charge other devices from it.";
const SG_AEROSOL = "Singapore's aviation authority limits aerosols in checked baggage to 0.5 litres each and 2 litres per person, with a cap on every can. Containers over 100 ml can't go in the cabin.";
const SG_POWDER = "On non-stop flights to the US and on US airlines, Changi doesn't allow a container of powder over 350 g or 350 ml in hand luggage. Pack larger amounts in checked baggage.";
const SG_POLES = "Changi Airport names walking and hiking poles among the pointed items banned from the cabin. Pack them in checked baggage.";
const SG_LIQUID_FOOD = "Singapore's aviation authority treats this as a liquid. A container over 100 ml or 100 g goes in checked baggage, even if it is only part full.";

const JP_BATTERY = "Narita Airport says spare lithium-ion batteries go in your hand luggage, up to two per person. Ask your airline if you carry more.";
const JP_DRY_CELL = "Narita Airport says alkaline and similar dry batteries can go in either your cabin bag or your checked bag.";
const JP_SPRAY = "Narita Airport says hair spray can go in checked baggage in cans of up to 0.5 litres or 0.5 kg.";

export const HOME_FLIGHT_RULES: Record<string, Record<string, string>> = {
  canada: {
    "baseball-bat": `${CA_CHECK}baseball bats as checked baggage only.`,
    "hockey-stick": `${CA_CHECK}hockey sticks as checked baggage only. Pucks and skates can go in your carry-on.`,
    "golf-clubs": `${CA_CHECK}golf clubs as checked baggage only. Clean them first, because residue from the course can set off an alarm. Golf balls can stay in your carry-on.`,
    "golf-balls": "CATSA allows golf balls in your carry-on. The clubs have to be checked.",
    "ski-equipment": `${CA_CHECK}skis and ski poles as checked baggage only. Goggles and a helmet can go in your carry-on.`,
    snowboard: `${CA_CHECK}snowboards as checked baggage only. Goggles and a helmet can go in your carry-on.`,
    bicycle: `${CA_CHECK}bicycles as checked baggage only. Your helmet and gloves can go in your carry-on.`,
    "bicycle-helmet": "CATSA allows cycling helmets in your carry-on. The bicycle itself has to be checked.",
    tent: "CATSA allows a tent in your carry-on only without its poles and stakes. Stakes must be checked, and it says to ask your airline about the poles.",
    "tennis-racket": "CATSA allows racquets in your carry-on. Your airline's size limit still applies.",
    "fishing-rod": "CATSA allows a fishing rod in your carry-on if the hooks are 6 cm or shorter. With longer hooks, it has to be checked.",
    "ice-skates": "CATSA allows ice skates in your carry-on. Skates with detachable blades should be checked, and loose blades aren't allowed in the cabin.",
    skateboard: "CATSA allows skateboards in either bag. It warns that other countries may not, so check the rule for your flight out as well.",
    "bowling-ball": "CATSA allows bowling balls in either bag. TSA doesn't let them in the cabin, so on a flight from the US yours has to be checked.",
    "hiking-poles": CA_POLES,
    "trekking-poles": CA_POLES,
    "knitting-needles": "CATSA allows knitting needles and crochet hooks of any size and material in either bag.",
    "sewing-kit": "CATSA allows small scissors in the cabin if the blades are 6 cm or shorter.",
    umbrella: "CATSA allows umbrellas in either bag.",
    "baby-powder": CA_POWDER,
    "protein-powder": CA_POWDER,
    "baby-wipes": "CATSA allows baby wipes in either bag and gives no quantity limit.",
    "wet-wipes": "CATSA allows wet wipes in either bag and gives no quantity limit.",
    stroller: "Canada lets passengers take two carry-on bags through security, and a stroller doesn't count as one of them.",
    "collapsible-stroller": "Canada lets passengers take two carry-on bags through security, and a stroller doesn't count as one of them.",
    "car-seat": "Canada lets passengers take two carry-on bags through security, and a child seat doesn't count as one of them.",
    "snow-globe": "CATSA allows a snow globe in the cabin only if it holds 100 ml or less and fits in your 1-litre liquids bag.",
    ice: "Don't count on frozen water passing security. CATSA says food over 100 ml that is normally liquid isn't allowed through in your carry-on, even frozen solid.",
    "ice-cream": "CATSA doesn't let more than 100 ml of a food that is normally liquid or soft through in your carry-on, even frozen solid.",
    "maple-syrup": "CATSA counts maple syrup and maple spread as liquids. A bottle over 100 ml has to go in checked baggage, unless you buy it after security.",
    "peanut-butter": "CATSA counts peanut butter as a gel, so a jar over 100 ml has to go in checked baggage.",
    jam: "CATSA counts jam as a gel, so a jar over 100 ml has to go in checked baggage.",
    "water-bottle": CA_BOTTLE,
    thermos: CA_BOTTLE,
    mascara: CA_COSMETIC,
    makeup: CA_COSMETIC,
    toothpaste: "CATSA names toothpaste as a liquid. The tube has to be 100 ml or smaller and fit in your one clear 1-litre bag.",
    mouthwash: "CATSA names mouthwash as a liquid. The bottle has to be 100 ml or smaller and fit in your one clear 1-litre bag.",
    "hair-spray": "CATSA names hairspray among the aerosols that must be 100 ml or smaller and fit in your one clear 1-litre bag.",
    deodorant: "CATSA counts aerosol and gel deodorant towards your 1-litre liquids bag, in containers of 100 ml or less.",
    "shaving-cream": "CATSA counts shaving cream and gel towards your 1-litre liquids bag, in containers of 100 ml or less.",
    "lithium-batteries": CA_BATTERY,
    "camera-batteries": CA_BATTERY,
    "camera-battery": CA_BATTERY,
    "power-bank": "CATSA says to keep power banks in your carry-on. Up to 100 Wh usually needs no approval. IATA airline rules stop passengers carrying bigger ones from January 1, 2027. CATSA suggests keeping them out of the overhead bin and charging your devices before you fly.",
    "portable-charger": "CATSA says to keep portable chargers in your carry-on. Up to 100 Wh usually needs no approval. IATA airline rules stop passengers carrying bigger ones from January 1, 2027. CATSA suggests keeping them out of the overhead bin and charging your devices before you fly.",
    "battery-pack": "CATSA says to keep battery packs in your carry-on. Up to 100 Wh usually needs no approval. IATA airline rules stop passengers carrying bigger ones from January 1, 2027. CATSA suggests keeping them out of the overhead bin and charging your devices before you fly.",
    "aa-batteries": "CATSA warns that some airlines don't accept alkaline batteries such as AA and AAA in checked bags. Carry them in the cabin, or ask your airline.",
    "aaa-batteries": "CATSA warns that some airlines don't accept alkaline batteries such as AA and AAA in checked bags. Carry them in the cabin, or ask your airline.",
    "power-tools": "CATSA wants drills, saws and other heavy tools in checked baggage. Their batteries usually have to travel in your carry-on.",
  },
  australia: {
    "baseball-bat": AU_BAT,
    "hockey-stick": AU_BAT,
    "golf-clubs": AU_BAT,
    "ice-skates": "Australia bans ice skates from the cabin because of the blades. Pack them in checked baggage.",
    "ski-equipment": "Australia bans ski poles from the cabin. Pack them in checked baggage with your skis.",
    hammer: "Australia bans hammers from the cabin, along with screwdrivers, pliers and wrenches. Pack them in checked baggage.",
    screwdriver: "Australia bans screwdrivers from the cabin whatever their length, along with hammers, pliers and wrenches. Pack them in checked baggage.",
    "sewing-kit": "Check the scissors in your kit. Australia bans pointed metal scissors from the cabin and allows only blunt or round-ended ones with blades under 6 cm.",
    "baby-powder": "Talcum powder counts as an inorganic powder in Australia. On international flights you can carry up to 350 ml or 350 g in total, in containers no bigger than that.",
    sand: "Sand counts as an inorganic powder in Australia. On international flights you can carry up to 350 ml or 350 g in total through security.",
    "protein-powder": AU_ORGANIC,
    "coffee-beans": "Australia doesn't limit coffee on international flights. Take it out of your bag so it can be X-rayed separately.",
    "ground-coffee": "Australia doesn't limit coffee on international flights. Take it out of your bag so it can be X-rayed separately.",
    "snow-globe": "Australia's security guidance names snow globes as an item people forget contains liquid. If you aren't sure yours will pass, pack it in checked baggage.",
    "water-bottle": AU_EMPTY,
    thermos: AU_EMPTY,
    toothpaste: "On international flights Australia goes by the size printed on the tube. A half-empty 200 g tube is refused, so carry one of 100 g or less.",
    "hair-spray": AU_AEROSOL,
    deodorant: "Australia allows aerosol deodorant in the cabin only with a cap or locking device. On international flights the can must also be 100 ml or smaller, even if it is part-empty.",
    "dry-shampoo": AU_AEROSOL,
    "shaving-cream": AU_AEROSOL,
  },
  singapore: {
    "baseball-bat": "Singapore's aviation authority lists baseball bats as checked baggage only.",
    "hockey-stick": "Singapore's aviation authority lists hockey sticks as checked baggage only.",
    skateboard: "Changi Airport names skateboards among the blunt objects you can't take into the cabin. Pack yours in checked baggage.",
    "ice-skates": "Changi Airport names ice skates among the sharp items banned from the cabin. Pack them in checked baggage.",
    "ski-equipment": "Changi Airport bans ski poles from the cabin. Pack them in checked baggage with your skis.",
    "hiking-poles": SG_POLES,
    "trekking-poles": SG_POLES,
    hammer: "Changi Airport names hammers among the tools banned from the cabin. Pack yours in checked baggage.",
    "power-tools": "Changi Airport bans drills and saws from the cabin. Pack them in checked baggage, and carry spare lithium batteries with you.",
    "sewing-kit": "Check the scissors in your kit. Changi Airport allows only round-ended scissors with blades under 6 cm in the cabin.",
    "power-bank": SG_BATTERY,
    "portable-charger": SG_BATTERY,
    "battery-pack": SG_BATTERY,
    "baby-powder": SG_POWDER,
    "protein-powder": SG_POWDER,
    "hair-spray": SG_AEROSOL,
    deodorant: "Deodorant in a container over 100 ml has to go in checked baggage. Singapore's aviation authority also limits aerosol cans there to 0.5 litres each and 2 litres per person, with a cap on every can.",
    "dry-shampoo": SG_AEROSOL,
    "shaving-cream": SG_AEROSOL,
    perfume: "Perfume over 100 ml has to go in checked baggage. Singapore's aviation authority limits spray cans there to 0.5 litres each and 2 litres per person.",
    cologne: "Cologne over 100 ml has to go in checked baggage. Singapore's aviation authority limits spray cans there to 0.5 litres each and 2 litres per person.",
    "peanut-butter": SG_LIQUID_FOOD,
    honey: SG_LIQUID_FOOD,
    "hot-sauce": SG_LIQUID_FOOD,
    lotion: SG_LIQUID_FOOD,
    "canned-food": "Singapore's aviation authority counts canned food with liquid in it as a liquid. A can over 100 ml or 100 g goes in checked baggage.",
  },
  japan: {
    "baseball-bat": "ANA doesn't allow bats in the cabin on any flight. Pack yours in checked baggage.",
    "golf-clubs": "ANA doesn't allow golf clubs in the cabin on any flight, not even a single putter. Pack them in checked baggage.",
    "ice-skates": "ANA doesn't allow ice skates in the cabin on any flight. Pack them in checked baggage.",
    hammer: "ANA doesn't allow tools in the cabin, whatever their size. Pack them in checked baggage.",
    "power-tools": "ANA doesn't allow tools in the cabin, whatever their size. Pack them in checked baggage, and carry spare lithium batteries with you.",
    screwdriver: "Japan's government lists screwdrivers among the pointed items banned from the cabin, with no length exception. TSA's 7-inch rule doesn't apply on the way home, so pack yours in checked baggage.",
    "sewing-kit": "Take the scissors out. Japan bans scissors from the cabin, and ANA says that covers every kind of blade.",
    "gaming-console": "Narita Airport asks you to take a large console out of your bag and put it in its own tray. Handheld consoles are fine too.",
    "lithium-batteries": JP_BATTERY,
    "camera-batteries": JP_BATTERY,
    "camera-battery": JP_BATTERY,
    "aa-batteries": JP_DRY_CELL,
    "aaa-batteries": JP_DRY_CELL,
    "hair-spray": JP_SPRAY,
    "dry-ice": "Narita Airport says you can carry up to 2.5 kg of dry ice in either bag to keep fresh food cold. Airlines may set a lower limit or ask for a label.",
    earbuds: "Japan's government lists wireless earbuds as cabin only. Don't pack them in checked baggage.",
    airpods: "Japan's government lists wireless earbuds as cabin only. Don't pack them in checked baggage.",
  },
};
