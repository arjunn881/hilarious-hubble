/**
 * What travellers can bring into each country, by type of food.
 * Every line was checked on 2026-12-27 against the official page in FOOD_SOURCES.
 * Leave a country out of a group when no official source answers it: the page
 * then keeps the country's general food note.
 */
export const FOOD_RULES_REVIEWED = "2026-12-27";

export const FOOD_SOURCES: Record<string, string> = {
  uk: "https://www.gov.uk/bringing-food-into-great-britain",
  usa: "https://www.aphis.usda.gov/traveling-with-ag-products",
  canada: "https://inspection.canada.ca/en/food-safety-consumers/bring-food-personal-use",
  australia: "https://www.agriculture.gov.au/biosecurity-trade/travelling/bringing-mailing-goods",
  singapore: "https://www.sfa.gov.sg/food-import-export/bringing-food-for-personal-use",
  japan: "https://www.maff.go.jp/aqs/english/product/import.html",
  germany: "https://europa.eu/youreurope/citizens/travel/carry/meat-dairy-animal/index_en.htm",
  france: "https://europa.eu/youreurope/citizens/travel/carry/meat-dairy-animal/index_en.htm",
};

const GROUPS: Record<string, string[]> = {
  bakery: ["bread", "cake", "cookies"],
  sweets: ["candy", "chocolate", "chocolate-bar", "nutella"],
  chips: ["chips"],
  coffee: ["coffee-beans", "ground-coffee"],
  tea: ["tea-bags"],
  spices: ["spices"],
  honey: ["honey"],
  jam: ["jam"],
  maple: ["maple-syrup"],
  sauce: ["hot-sauce", "peanut-butter"],
  nuts: ["nuts"],
  cheese: ["cheese"],
  iceCream: ["ice-cream"],
  eggs: ["eggs"],
  meat: ["raw-meat"],
  jerky: ["beef-jerky"],
  noodles: ["instant-noodles"],
  filled: ["pizza", "sandwich"],
  petFood: ["cat-food", "dog-food"],
  bananas: ["bananas"],
  fruit: ["apples", "fruit", "fresh-fruits"],
  vegetables: ["vegetables"],
};

const TITLES: Record<string, string> = {
  bakery: "Bread, cakes and biscuits", sweets: "Chocolate and sweets", chips: "Packaged snacks", coffee: "Coffee",
  tea: "Tea", spices: "Spices", honey: "Honey", jam: "Jam and preserves", maple: "Maple syrup", sauce: "Sauces and spreads",
  nuts: "Nuts", cheese: "Cheese", iceCream: "Ice cream", eggs: "Eggs", meat: "Raw meat and seafood", jerky: "Jerky",
  noodles: "Instant noodles", filled: "Meat and cheese fillings", petFood: "Pet food", bananas: "Bananas", fruit: "Fresh fruit",
  vegetables: "Fresh vegetables",
};

const EU_FISH = "Fish is treated differently: up to 20 kg per person, and fresh fish has to be gutted.";
const EU_CERT = "need a phytosanitary (plant health) certificate from the country they come from";
const SG_PROCESSED = "Singapore counts it as processed food: you can bring it from any country, as long as all your processed food together weighs 5 kg or less.";
const JP_MEAT = "needs an inspection certificate from the exporting country's government, whatever the quantity and even if it was bought at an airport duty-free shop. Bringing it in illegally can mean up to 3 years in prison or a fine of up to 3 million yen.";
const JP_FILLED = "The filling decides it. Food that includes meat needs a government inspection certificate, which a takeaway doesn't have, so eat it before you land. Cheese you carry for yourself is exempt from animal quarantine.";
const US_FRESH = "Almost all fresh fruit and vegetables, whole or cut, are prohibited, and that includes fruit handed out on the plane. Eat it on board or leave it behind.";
const AU_FRESH = "Don't pack it. Declare any you still have on the Incoming Passenger Card, or drop it in the bins in the terminal before you reach biosecurity.";

const RULES: Record<string, Record<string, string>> = {
  uk: {
    bakery: "Bread, biscuits and cakes can come into Great Britain from any country without restriction. The exceptions are cakes with fresh cream and anything filled with meat or dairy.",
    sweets: "Chocolate and confectionery can come into Great Britain from any country without restriction, except sweets made with a lot of unprocessed dairy ingredients.",
    chips: "Processed and packaged plant products can come into Great Britain from any country without restriction, so a sealed bag of crisps is fine.",
    coffee: "Processed and packaged plant products can come into Great Britain from any country without restriction, so a sealed bag of roasted coffee is fine.",
    tea: "Processed and packaged plant products can come into Great Britain from any country without restriction, so boxed tea is fine. Northern Ireland has its own rules.",
    spices: "Processed and packaged plant products can come into Great Britain from any country without restriction, so sealed, shop-bought dried spices are fine. Fresh plant material and seeds have rules of their own.",
    jam: "Processed and packaged plant products can come into Great Britain from any country without restriction, which covers shop-bought jam.",
    maple: "Processed and packaged plant products can come into Great Britain from any country without restriction, which covers bottled maple syrup.",
    sauce: "Processed and packaged plant products and flavourings can come into Great Britain from any country without restriction, which covers a sealed jar or bottle without meat or dairy.",
    cheese: "You can't bring cheese into Great Britain for personal use, from the EU or from anywhere else. The ban also covers butter, milk and yoghurt.",
    iceCream: "You can't bring milk or milk-based products into Great Britain for personal use, from the EU or from anywhere else, so dairy ice cream is out.",
    eggs: "Eggs from the EU, Switzerland, Norway, Iceland, Liechtenstein, the Faroe Islands and Greenland are allowed for personal use. GOV.UK doesn't list eggs among the foods you can bring from other countries.",
    meat: "Meat from outside Europe is banned. From the EU you can't bring pork, beef, lamb, goat or venison either, though poultry is allowed. Fish is allowed: for personal use from the EU, and up to 20 kg per person from elsewhere if it is gutted, cooked, cured, dried or smoked.",
    jerky: "You can't bring beef jerky into Great Britain. Beef products from the EU are banned for personal use, and so are all meat products from countries outside Europe.",
    noodles: "Noodles are allowed from any country unless they are mixed or filled with meat. Packaged soups, stocks and flavourings are on the unrestricted list too, so the seasoning sachet isn't a problem.",
    filled: "Bread is allowed, but GOV.UK rules out sandwiches filled with meat or dairy products, and cheese is banned on its own as well. That catches most pizza, so finish it on the plane.",
    petFood: "From outside Europe you can't bring pet food unless your pet needs it for health reasons, travels with you, and you carry no more than 2 kg in branded, unopened packaging. From the EU, up to 2 kg is allowed if it contains no pork, beef, lamb, goat or venison.",
    bananas: "Bananas are one of the fruits you can bring into Great Britain from any country without a plant health certificate.",
    fruit: "Fruit from the EU, Switzerland or Liechtenstein is fine. From anywhere else most fruit, apples included, needs a phytosanitary certificate. Citrus, pineapple, mango, kiwi, coconut, passion fruit, guava, persimmon, durian, dates and bananas don't.",
    vegetables: "Vegetables from the EU, Switzerland or Liechtenstein are fine. From anywhere else they need a phytosanitary certificate, unless they are processed and packaged, such as a bagged salad or frozen vegetables.",
  },
  usa: {
    bakery: "Customs and Border Protection (CBP) lists bakery items among the foods travellers can bring. Declare them, and avoid anything with a meat filling.",
    sweets: "Commercially packaged, shelf-stable food in unopened packs is allowed even when it contains milk, so sealed chocolate and sweets are fine. Declare them with your other food.",
    coffee: "Roasted coffee has no quantity limit at any US airport. Green, unroasted beans are allowed too, except into or through Hawaii and Puerto Rico. Declare either kind.",
    jam: "Commercially canned fruit is allowed if you declare it. Home-canned products are not, so take shop-bought jam with its label on.",
    sauce: "CBP says condiments, oils and vinegars are admissible as a general rule. Declare them with your other food.",
    cheese: "Solid cheese, hard or soft, is allowed from any country as long as it contains no meat. Cheese that pours like a liquid, such as ricotta or cottage cheese, isn't covered by that exemption.",
    eggs: "Most eggs from countries with bird flu or Newcastle disease are not allowed. Eggs that are thoroughly cooked can enter after inspection.",
    meat: "Raw meat from countries with certain livestock or poultry diseases is not allowed, and other meat needs proof of the country it came from, such as the label or receipt. Declare it: there is no penalty for a declared item, even if the officer takes it.",
    jerky: "Whether jerky is allowed depends on the meat and on which animal diseases are present in the country it comes from. Keep it in the labelled pack and declare it. There is no penalty for a declared item, even if the officer takes it.",
    filled: "CBP says almost anything containing meat is not admissible, so eat a ham sandwich or pepperoni pizza before you land. Fresh salad and tomato slices are a problem too, because fresh vegetables are prohibited.",
    petFood: "Meat ingredients are the problem: whether they're allowed depends on the animal and on which diseases are present in the country they come from. Keep the pack sealed and labelled, and declare it.",
    bananas: US_FRESH, fruit: US_FRESH, vegetables: US_FRESH,
  },
  canada: {
    bakery: "Up to 20 kg per person of bread, pastries, cakes and biscuits is allowed from any country, as long as they contain no meat.",
    sweets: "Up to 20 kg per person of confectionery is allowed from any country, as long as it contains no meat.",
    chips: "Up to 20 kg per person of snack foods is allowed from any country, as long as they contain no meat.",
    coffee: "Up to 20 kg per person of coffee is allowed from any country for personal use, with no other conditions.",
    jam: "Processed fruit is allowed from any country, up to 20 kg per person.",
    maple: "Up to 20 litres of maple syrup and 4 kg of other maple products per person are allowed from any country.",
    sauce: "Condiments are allowed from any country, up to 20 kg or 20 litres per person.",
    cheese: "Pasteurised cheese is allowed from any country, up to 20 kg per person together with your other dairy. Unpasteurised cheese is only allowed from countries free of certain animal diseases.",
    iceCream: "Ice cream is allowed from any country, up to 20 kg or 20 litres per person together with your other dairy.",
    eggs: "Eggs are only allowed from the United States: up to 5 dozen, in retail packaging labelled as a product of the USA. Eggs from any other country are not permitted.",
    meat: "From the United States you can bring up to 20 kg of retail-packaged meat with proof of origin. From any other country, fresh, dried and cured meat is not permitted. Fish and seafood have a separate 40 kg limit, with extra rules for some species.",
    jerky: "From the United States you can bring up to 20 kg of retail-packaged meat products with proof of origin. From any other country dried meat is not permitted. Only cooked, shelf-stable meat in a sealed can, jar or pouch is.",
    noodles: "Grain-based and mixed-ingredient foods are allowed from any country, up to 20 kg per person. Pieces of meat in the pack follow the stricter meat rules.",
    bananas: "Fresh fruit can be restricted or prohibited depending on where it comes from. If it is permitted, the limit is 20 kg per person. The Canadian Food Inspection Agency's AIRS tool shows the rule for each country.",
    fruit: "Fresh fruit can be restricted or prohibited depending on where it comes from. If it is permitted, the limit is 20 kg per person. The Canadian Food Inspection Agency's AIRS tool shows the rule for each fruit and country.",
    vegetables: "Fresh vegetables can be restricted or prohibited depending on where they come from. If they are permitted, the limit is 20 kg per person. Potatoes from the United States must be commercially packaged and graded US No. 1.",
  },
  australia: {
    bakery: "Bread, biscuits, cakes and pastries are allowed for personal use if they are fully cooked, don't need a fridge and contain no meat. Cheesecakes have separate rules.",
    sweets: "Commercially prepared and packaged chocolate is allowed. Other sweets depend on their ingredients, and none may contain meat.",
    coffee: "Up to 10 kg of roasted, ground or instant coffee is allowed for personal use. Green beans need a phytosanitary certificate and must be declared.",
    tea: "Plain or flavoured black and green tea is allowed from any country in clean, new, unopened packaging. Herbal tea has to be commercially prepared, packaged and labelled.",
    spices: "Some ground spices are allowed if they meet the import conditions. Cumin, coriander and fennel seeds and dried chillies are normally destroyed, because of a grain pest called khapra beetle. Declare whatever you bring.",
    honey: "Honey is allowed into most states, and a biosecurity officer inspects it when you arrive. Western Australia has stricter rules, which also apply if you fly there from another state.",
    jam: "Jam and other preserved fruit are allowed if they are properly preserved, canned or bottled.",
    maple: "Maple syrup is allowed into Australia.",
    nuts: "Only approved kinds of nuts are allowed, commercially packed and either roasted, blanched, fried or boiled, or shelled and vacuum sealed. Raw peanuts are normally destroyed. Declare all nuts.",
    cheese: "Up to 10 kg of commercially packaged cheese and other dairy is allowed if the label shows it was made in a country free of foot-and-mouth disease. Declare it for inspection.",
    meat: "Uncanned meat, including ham, bacon, salami and vacuum-packed cuts, isn't allowed without an import permit, unless it is New Zealand red meat brought directly from there. Gutted fish is allowed up to 5 kg per person.",
    jerky: "Up to 1 kg of beef jerky or biltong is allowed for personal use if it is shelf-stable, commercially made and unopened, and the label shows a country free of foot-and-mouth disease. Pork jerky is banned. Declare it.",
    noodles: "Commercially packaged instant noodles that don't need a fridge are allowed. If any ingredient comes from beef, lamb, goat or pork, the label has to show they were made in a country free of foot-and-mouth disease.",
    petFood: "Pet food and treats need an import permit or official paperwork. There is no exemption for small amounts or for your own pet, so buy it after you arrive.",
    bananas: AU_FRESH, fruit: AU_FRESH, vegetables: AU_FRESH,
  },
  singapore: {
    bakery: SG_PROCESSED, sweets: SG_PROCESSED, chips: SG_PROCESSED, coffee: SG_PROCESSED, tea: SG_PROCESSED, spices: SG_PROCESSED,
    honey: SG_PROCESSED, jam: SG_PROCESSED, maple: SG_PROCESSED, sauce: SG_PROCESSED, nuts: SG_PROCESSED, iceCream: SG_PROCESSED,
    eggs: "Up to 30 fresh chicken eggs per person are allowed, and only from approved countries such as Australia, Japan, West Malaysia, New Zealand, Thailand and the USA. Free-range and processed eggs aren't allowed.",
    meat: "Up to 5 kg of meat per person is allowed, and only from countries approved for that kind of meat. The Singapore Food Agency lists them separately for beef, lamb, pork and poultry. Fish is allowed from any country within a 5 kg limit.",
    jerky: "Jerky counts as meat, so the limit is 5 kg per person and the beef has to come from an approved country, such as the USA, Australia, Japan, Brazil or New Zealand.",
    bananas: "You can bring any fruit from any country, as long as it is a small, hand-carry amount for yourself.",
    fruit: "You can bring any fruit from any country, as long as it is a small, hand-carry amount for yourself.",
    vegetables: "You can bring any vegetables from any country, as long as they are a small, hand-carry amount for yourself.",
  },
  japan: {
    coffee: "Roasted coffee is a processed food, and Japan Customs doesn't usually ask you to declare it in shop packaging. Green, unroasted beans need no plant health certificate, but plant quarantine still has to inspect them.",
    jam: "Fruit preserved in sugar is on the Plant Protection Station's list of products that need no plant quarantine inspection, so shop-bought jam is fine.",
    cheese: "Cheese and other dairy products you carry in your own baggage for personal use are exempt from animal quarantine. The Animal Quarantine Service recommends a certificate only for commercial use or amounts over 10 kg.",
    iceCream: "Dairy products you carry in your own baggage for personal use are exempt from animal quarantine, so ice cream isn't stopped there.",
    eggs: `Eggs are subject to animal quarantine, shells included. An egg brought from abroad ${JP_MEAT}`,
    meat: `Meat of any kind, raw or cooked, ${JP_MEAT}`,
    jerky: `Jerky is on the Animal Quarantine Service's list of meat products. It ${JP_MEAT}`,
    filled: JP_FILLED,
  },
};

/** Germany and France follow the same EU rules for food from outside the EU. */
const EU: Record<string, string> = {
  bakery: "Bread, cakes and biscuits without meat are on the EU's list of foods that skip border food checks in personal luggage, even when they contain some milk or egg. Fresh cream or meat fillings don't qualify.",
  sweets: "Chocolate and confectionery without meat are on the EU's list of foods that skip border food checks in personal luggage, even though they often contain milk.",
  honey: "Up to 2 kg of honey per person is allowed from outside the EU. That limit is shared with other animal products that contain no meat or milk, such as eggs.",
  cheese: "Cheese from outside the EU can't be brought in, whatever the amount. Undeclared dairy is taken and destroyed, and you can be fined. Cheese bought inside the EU is fine.",
  iceCream: "Milk-based products from outside the EU can't be brought in, so dairy ice cream is out.",
  eggs: "Up to 2 kg of eggs and other animal products without meat or milk is allowed per person from outside the EU.",
  meat: `Meat from outside the EU can't be brought in, whatever the amount. Undeclared meat is taken and destroyed, and you can be fined. ${EU_FISH}`,
  jerky: "Jerky counts as a meat product, so you can't bring it from outside the EU, even dried, sealed and shop-bought. Undeclared meat is taken and destroyed, and you can be fined. Jerky bought inside the EU is fine.",
  noodles: "Noodles that aren't mixed or filled with meat are on the EU's list of foods that skip border food checks in personal luggage. Packs with pieces of meat fall under the ban on meat from outside the EU.",
  filled: "Meat and dairy from outside the EU can't be brought in, and a filled sandwich or a pizza with cheese contains one or both. Finish it before you land.",
  petFood: "From outside the EU, only pet food your animal needs for health reasons is allowed: up to 2 kg, shelf-stable, in branded unopened packaging, with the pet travelling with you.",
  bananas: "Bananas are one of the few fruits you can bring from outside the EU without a phytosanitary certificate.",
  fruit: `Apples and most other fresh fruit from outside the EU ${EU_CERT}. Only bananas, pineapples, coconuts, dates and durians are exempt.`,
  vegetables: `Fresh vegetables from outside the EU ${EU_CERT}. Fruit and vegetables bought inside the EU are fine.`,
};
RULES.germany = EU;
RULES.france = EU;

type EntryStatus = "Entry Banned" | "Entry Restricted" | "Banned From Outside EU" | "Restricted From Outside EU";
const euStatus: Record<string, EntryStatus> = {
  cheese: "Banned From Outside EU", iceCream: "Banned From Outside EU", meat: "Banned From Outside EU", jerky: "Banned From Outside EU", filled: "Banned From Outside EU",
  petFood: "Restricted From Outside EU", fruit: "Restricted From Outside EU", vegetables: "Restricted From Outside EU",
};
const ENTRY_STATUS: Record<string, Record<string, EntryStatus>> = {
  uk: { cheese: "Entry Banned", iceCream: "Entry Banned", jerky: "Entry Banned", meat: "Entry Restricted", filled: "Entry Restricted", petFood: "Entry Restricted", fruit: "Entry Restricted", vegetables: "Entry Restricted" },
  usa: { bananas: "Entry Restricted", fruit: "Entry Restricted", vegetables: "Entry Restricted", meat: "Entry Restricted", jerky: "Entry Restricted", eggs: "Entry Restricted", filled: "Entry Restricted", petFood: "Entry Restricted" },
  canada: { meat: "Entry Restricted", jerky: "Entry Restricted", eggs: "Entry Restricted", bananas: "Entry Restricted", fruit: "Entry Restricted", vegetables: "Entry Restricted" },
  australia: { bananas: "Entry Banned", fruit: "Entry Banned", vegetables: "Entry Banned", meat: "Entry Restricted", jerky: "Entry Restricted", cheese: "Entry Restricted", petFood: "Entry Restricted", spices: "Entry Restricted", nuts: "Entry Restricted" },
  singapore: { meat: "Entry Restricted", jerky: "Entry Restricted", eggs: "Entry Restricted" },
  japan: { meat: "Entry Restricted", jerky: "Entry Restricted", eggs: "Entry Restricted", filled: "Entry Restricted" },
  germany: euStatus,
  france: euStatus,
};

/** Short label for the page title when customs is stricter than airport security. */
export function getFoodEntryStatus(slug: string, countrySlug: string): EntryStatus | undefined {
  const group = Object.keys(GROUPS).find((g) => GROUPS[g].includes(slug));
  return group ? ENTRY_STATUS[countrySlug]?.[group] : undefined;
}

/** The official rule for this food in this country, or undefined when none was found. */
export function getFoodEntryNote(slug: string, countrySlug: string, countryName: string): { title: string; body: string } | undefined {
  const group = Object.keys(GROUPS).find((g) => GROUPS[g].includes(slug));
  const body = group && RULES[countrySlug]?.[group];
  return body ? { title: `${TITLES[group]}: rules for entering ${countryName}`, body } : undefined;
}
