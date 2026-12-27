/**
 * Facts that apply to one item at one airline or one destination, shown on
 * the item×airline and item×country pages (in addition to the shared notes
 * built in comboRules.ts). Every entry comes from an official page, checked
 * on the date beside it. Add new pairs highest-traffic first.
 *
 * Key format: "kind:item-slug:airline-or-country-slug".
 */
import type { Note } from "./comboRules";

export const COMBO_FACTS_REVIEWED = "2026-12-22";

/** Pairs added or re-checked after COMBO_FACTS_REVIEWED, with the date they were checked. */
const PAIR_CHECKED: { [key: string]: string } = {
  "country:vape:japan": "2026-12-27",
  "country:cigarettes:singapore": "2026-12-27",
  "airline:fish:united": "2026-12-27",
  "country:vape:singapore": "2026-12-27",
  "country:jewelry:japan": "2026-12-27",
  "country:knife:uk": "2026-12-27",
  "country:olive-oil:usa": "2026-12-27",
  "country:instant-noodles:usa": "2026-12-27",
  "country:nicotine-pouches:canada": "2026-12-27",
  "country:gaming-console:uk": "2026-12-27",
  "airline:gaming-console:singapore-airlines": "2026-12-27",
  "country:olive-oil:uk": "2026-12-27",
  "airline:fruit:singapore-airlines": "2026-12-27",
  "airline:makeup:singapore-airlines": "2026-12-27",
  "country:vape:germany": "2026-12-27",
  "airline:electric-toothbrush:british-airways": "2026-12-27",
  "country:nicotine-pouches:australia": "2026-12-27",
  "country:nicotine-pouches:france": "2026-12-27",
  "country:nicotine-pouches:singapore": "2026-12-27",
  "country:formula:japan": "2026-12-27",
  "country:baby-food:japan": "2026-12-27",
  "country:chocolate:japan": "2026-12-27",
  "country:fruit:japan": "2026-12-27",
  "country:canned-food:uk": "2026-12-27",
  "airline:drone:singapore-airlines": "2026-12-27",
  "airline:tennis-racket:emirates": "2026-12-27",
  "country:nicotine-pouches:japan": "2026-12-27",
  "country:nicotine-pouches:germany": "2026-12-27",
  "country:vape:france": "2026-12-27",
  "country:vape:uk": "2026-12-27",
  "country:cigarettes:uk": "2026-12-27",
  "country:cigarettes:usa": "2026-12-27",
  "country:gold-ring:japan": "2026-12-27",
  "country:jewelry:canada": "2026-12-27",
  "country:scissors:japan": "2026-12-27",
  "country:knife:canada": "2026-12-27",
  "country:lighter:singapore": "2026-12-27",
  "country:lighter:australia": "2026-12-27",
  "country:smartphone:singapore": "2026-12-27",
  "country:energy-drink:australia": "2026-12-27",
  "country:protein-powder:australia": "2026-12-27",
  "country:protein-powder:uk": "2026-12-27",
  "country:vitamins:singapore": "2026-12-27",
  "country:vitamins:japan": "2026-12-27",
  "country:vitamins:germany": "2026-12-27",
  "country:makeup:japan": "2026-12-27",
  "country:heating-pad:japan": "2026-12-27",
  "country:instant-noodles:japan": "2026-12-27",
  "country:prescription-medicine:uk": "2026-12-27",
  "airline:laptop:american": "2026-12-27",
  "airline:bluetooth-speaker:american": "2026-12-27",
  "airline:razor:emirates": "2026-12-27",
  "airline:lighter:emirates": "2026-12-27",
  "airline:hair-straightener:emirates": "2026-12-27",
  "airline:hair-straightener:singapore-airlines": "2026-12-27",
  "airline:olive-oil:emirates": "2026-12-27",
  "airline:honey:emirates": "2026-12-27",
  "airline:spices:emirates": "2026-12-27",
  "airline:hair-spray:emirates": "2026-12-27",
  "airline:water-bottle:emirates": "2026-12-27",
  "airline:stroller:ryanair": "2026-12-27",
  "airline:airtag:british-airways": "2026-12-27",
  "airline:christmas-gifts:delta": "2026-12-27",
  "country:gaming-console:germany": "2026-12-27",
  "country:gaming-console:canada": "2026-12-27",
};

const CFIA = "Canadian Food Inspection Agency (CFIA)";
const CA_DECLARE = "You must declare all food you bring into Canada, even small amounts, on your CBSA declaration.";
const JP_PPS = "Japan's Plant Protection Station";
const JP_PENALTY = "Skipping the plant quarantine counter can bring up to 3 years in prison or a fine of up to ¥3 million.";

const AU_ALLOWANCE = "The Australian Border Force counts cameras and electronic equipment as general goods: travellers 18 and over can bring up to AUD 900 of them duty free (AUD 450 under 18). Go over and duty and tax apply to the whole item, not just the excess, so declare it and keep the receipt.";
const US_APHIS = "USDA APHIS";
const US_DECLARE = "Travellers entering the United States must declare all agricultural products; if you declare an item that turns out not to be allowed, it is taken but you face no penalty.";
const RYANAIR_PED = "Ryanair allows up to 15 personal electronic devices per passenger in the cabin, including laptops, tablets and handheld game consoles. You can bring up to 2 power banks of up to 100 Wh each, on your person or in the under-seat bag, never in the overhead locker; you may use them to charge devices except during taxi, take-off and landing, but not recharge them on board.";

const PAIR_FACTS: { [key: string]: Note[] } = {
  // --- Next most-visited pages (checked 2026-12-27) ---
  "country:formula:japan": [
    { title: "Formula at Japanese animal quarantine", body: "Japan's agriculture ministry says dairy products such as milk, cream and cheese that you carry in your own baggage aren't subject to animal quarantine. Formula isn't named, but it is a milk product, so carry it sealed and labelled in case an officer wants to check the ingredients." },
  ],
  "country:baby-food:japan": [
    { title: "Baby food with meat is the problem", body: "Japan's ban on meat covers small amounts for your own use, and heat-treated or vacuum-packed products too. A pouch or jar with chicken, beef or pork can be taken from you on arrival. Pick fruit, vegetable or milk-based baby food in labelled packs, or buy meat meals after you land." },
  ],
  "country:chocolate:japan": [
    { title: "Milk chocolate and Japanese quarantine", body: "Japan's agriculture ministry says dairy products carried in your own baggage aren't subject to animal quarantine, so the milk in chocolate isn't a reason to stop it. New goods count towards your ¥200,000 duty-free limit if you bring a lot of gifts." },
  ],
  "country:fruit:japan": [
    { title: "Fresh fruit needs a certificate", body: "Fresh fruit needs a plant health certificate from the exporting country and an inspection when you land, whatever the quantity, and some kinds are banned by origin. Many dried fruits are exempt, including mango, pineapple, banana, fig, apricot and dates, and so is fruit preserved in sugar." },
  ],
  "country:canned-food:uk": [
    { title: "Which tins the UK lets in", body: "A tin of beans, tomatoes or fruit is a processed plant product, which Great Britain allows from any country. Tinned meat from outside Europe is banned, and so are pork, beef, lamb and goat from the EU. Tinned fish for your own use is allowed." },
  ],
  "airline:drone:singapore-airlines": [
    { title: "Flying through Beijing with a drone", body: "Singapore Airlines warns that drones and their parts aren't allowed in any bag on flights to or through Beijing. The only exception is a drone with Chinese real-name registration completed before 1 May 2026, carried by its registered owner and declared to customs on arrival." },
  ],
  "airline:tennis-racket:emirates": [
    { title: "Checking a racket with Emirates", body: "Emirates accepts sports equipment as checked baggage within your normal allowance, with no separate sports fee unless you go over your weight or number of bags. Rackets aren't on Dubai Airports' list of banned hand luggage, which does name bats, clubs and hockey sticks." },
  ],
  "country:nicotine-pouches:japan": [
    { title: "No Japanese rule names nicotine pouches", body: "We found no official Japanese page that sets a limit for nicotine pouches. The Ministry of Health treats nicotine cartridges for e-cigarettes as medicines and lets travellers bring about one month's supply for their own use, so the same amount is a cautious guide for pouches. Keep the tins sealed and labelled, and ask the ministry before you travel if you want to bring more." },
  ],
  "country:nicotine-pouches:germany": [
    { title: "Nicotine pouches at German customs", body: "German Customs publishes traveller allowances for tobacco and for vape liquids, but we found no allowance that names tobacco-free nicotine pouches. Bring a small amount for your own use in the original tins, and use the red channel if you carry more than that." },
  ],
  "country:vape:france": [
    { title: "Where you can't vape in France", body: "French law bans vaping in schools, on closed public transport and in enclosed shared workplaces, with fines of up to €750. Other places can add their own ban. The February 2025 ban on disposables covers selling them or giving them away, along with stocking them for sale, and cartridges for refillable devices aren't part of it." },
  ],
  "country:vape:uk": [
    { title: "Declaring vapes in the UK", body: "GOV.UK says you can bring vaping products for your own use if you are 17 or over, but you must declare alcohol, tobacco and vaping products before you arrive. You can do that online from 5 days before you land. The June 2025 ban on disposables covers selling them." },
  ],
  "country:cigarettes:uk": [
    { title: "Going over the UK tobacco limit", body: "You must be 17 or over to use the tobacco allowance. If you bring more than 200 cigarettes, you pay tax and duty on all your tobacco, not only the extra packs. Declare them online from 5 days before you arrive, because undeclared goods can be seized." },
  ],
  "country:cigarettes:usa": [
    { title: "Age and quantity limits for cigarettes", body: "The US tobacco exemption is for adults aged 21 or over. For returning residents, US Customs and Border Protection says tobacco above the exemption can be detained, seized or destroyed, so one carton (200 cigarettes) is the practical ceiling." },
  ],
  "country:gold-ring:japan": [
    { title: "Do you declare a wedding ring in Japan?", body: "Yes, if it is gold. Japan Customs asks you to tick \"Yes\" for gold bullion or products of gold whatever the quantity, weight or value, and whether they are new or not. Ticking the box doesn't mean you pay tax: personal effects you use during the trip are free of duty." },
  ],
  "country:jewelry:canada": [
    { title: "Bringing jewellery back into Canada", body: "The Canada Border Services Agency (CBSA) can't list jewellery on its card for valuables, so it suggests carrying as little as possible. Residents should keep the sales receipt, or get an appraisal with a signed, dated photo and have a CBSA office validate it before leaving. That proves you didn't buy the piece abroad." },
  ],
  "country:scissors:japan": [
    { title: "Carrying scissors after you land in Japan", body: "Japan's Firearms and Swords Control Act limits carrying blades over 6 cm without a good reason, with an exception for some scissors with blades of 8 cm or less. Tokyo police warn that even small blades can break the Minor Offences Act if you carry them ready to use for no reason, so leave scissors in your hotel." },
  ],
  "country:knife:canada": [
    { title: "Which folding knives Canada bans", body: "Canada's Criminal Code bans any knife that opens automatically by a button or spring, by gravity or by centrifugal force. Border officers read that last part as a blade you can flick open with your wrist using reasonable force. A pocket knife you have to pull open by hand isn't caught by that rule." },
  ],
  "country:lighter:singapore": [
    { title: "Lighters Singapore won't let in", body: "Singapore Customs lists cigarette lighters shaped like a pistol or revolver as prohibited goods. An ordinary disposable lighter isn't on that list. There is no duty-free allowance for the cigarettes you carry with it, so declare every pack." },
  ],
  "country:lighter:australia": [
    { title: "How many lighters you can bring to Australia", body: "The Australian Border Force lets an adult arriving by air bring up to five lighters. More than that needs permission and a certificate showing they meet the safety standard. The airline limit is stricter, because you can only carry one on your person." },
  ],
  "country:smartphone:singapore": [
    { title: "Is your phone taxed in Singapore?", body: "A phone you already own and take home again is a personal belonging, with no cap on its value for tax. A new phone you leave in Singapore, such as a gift, counts towards your GST relief: S$500 after 2 days or more abroad, S$100 for a shorter trip." },
  ],
  "country:energy-drink:australia": [
    { title: "Energy drinks and Australian biosecurity", body: "Australia allows soft drinks that are commercially prepared and packaged, so sealed cans are fine in checked baggage. Drinks still count as food on the Incoming Passenger Card, so declare them." },
  ],
  "country:protein-powder:australia": [
    { title: "Whey or plant protein?", body: "Australia's agriculture department counts whey and casein as dairy. Dairy for personal use must be commercially packaged, made in a country free from foot-and-mouth disease, and no more than 10 kg. Its import database has a separate case for protein powders, so look yours up in BICON and declare the tub on arrival." },
  ],
  "country:protein-powder:uk": [
    { title: "Whey powder is a dairy question", body: "Great Britain doesn't let travellers bring in milk or milk-based products for personal use, with exceptions only for infant milk and medical foods. GOV.UK doesn't mention whey powder by name, so a plant-based tub in its sealed, labelled packaging is the safer choice, or buy whey after you land." },
  ],
  "country:vitamins:singapore": [
    { title: "No approval needed for vitamins", body: "Singapore's Health Sciences Authority says you don't need its approval to bring in health supplements for your own use, and it counts vitamins and minerals as supplements. The three-month limit and the prescription rule are for medicines." },
  ],
  "country:vitamins:japan": [
    { title: "How many vitamins you can bring", body: "Japan's health ministry gives vitamins their own limit on its personal-import page: up to a four-month supply without a certificate. That page dates from 2000, and newer pages mention only the two-month limit for non-prescription medicines, so two months is the safe amount." },
  ],
  "country:vitamins:germany": [
    { title: "When Germany treats vitamins as medicine", body: "German Customs warns that some food supplements and vitamin preparations count as medicines in Germany, mainly when the label says they treat an illness. How they are sold in your own country makes no difference. Keep high-dose products to a personal supply in the original packaging." },
  ],
  "country:makeup:japan": [
    { title: "How much makeup you can bring to Japan", body: "Japan's health ministry lets you import up to 24 pieces of each cosmetic item for personal use without a certificate. Perfume has its own duty-free limit of 2 ounces, about 56 ml." },
  ],
  "country:heating-pad:japan": [
    { title: "One device per person", body: "Japan's health ministry lets you bring one set of a home-use medical device for your own use without a certificate, and gives an electric massager as an example. If your heating pad is sold as a medical device, bring just one." },
  ],
  "country:instant-noodles:japan": [
    { title: "Check the ingredients for meat", body: "Japan's Animal Quarantine Service says instant noodles with meat on the ingredient label are generally prohibited. Pick a seafood or vegetable flavour, and keep the packet sealed so the label can be read." },
  ],
  "country:prescription-medicine:uk": [
    { title: "What to carry for UK customs", body: "GOV.UK caps the medicine you bring at three months' supply, and anything above that is taken away. For a controlled drug, carry a letter from the prescriber with your name, your travel dates, a list of the medicines with doses and strength, and a signature." },
  ],
  "airline:laptop:american": [
    { title: "Laptop limits on American Airlines", body: "American treats laptops as personal devices and says it accepts up to two of each device for personal use. It allows two portable chargers of up to 100 Wh each, which must stay within reach and out of the overhead bin." },
  ],
  "airline:bluetooth-speaker:american": [
    { title: "Speakers on American Airlines", body: "A battery speaker counts as a portable electronic device, and American accepts up to two of each device for personal use. Very large battery units sold as portable power stations are banned in both carry-on and checked bags." },
  ],
  "airline:razor:emirates": [
    { title: "Which razors pass on Emirates", body: "Emirates lists razor blades among the articles banned from the cabin. Dubai Airports makes an exception for safety or disposable razors with the blade enclosed in a cartridge, and bans open razors and loose blades from hand luggage." },
  ],
  "airline:lighter:emirates": [
    { title: "Lighters through Dubai airport", body: "Dubai Airports allows one small cigarette lighter, carried on your person. Lighter fuel and refills, blue flame lighters and cigar lighters are forbidden. Lighters shaped like a firearm are banned from both hand luggage and checked bags." },
  ],
  "airline:hair-straightener:emirates": [
    { title: "Gas and corded straighteners through Dubai", body: "Dubai Airports allows one hair styler with a gas cartridge per passenger in hand luggage, with the safety cover fitted. You can't use it on board, and spare gas cartridges are banned from every bag. The limit isn't for corded stylers." },
  ],
  "airline:hair-straightener:singapore-airlines": [
    { title: "Cordless stylers through Japan and Korea", body: "Singapore Airlines warns that battery-operated hair stylers are treated as hazardous on flights from or through Japan and South Korea, because they can switch on in a bag and start a fire. Check your model against the local guidelines, or bring a corded one." },
  ],
  "airline:olive-oil:emirates": [
    { title: "Olive oil through Dubai airport", body: "Dubai Airports puts olive oil and cooking oil under the same limit as other liquids in hand luggage: 100 ml. Pack a full bottle in your checked bag, sealed in a plastic bag and wrapped in clothes." },
  ],
  "airline:honey:emirates": [
    { title: "Honey through Dubai airport", body: "Dubai Airports treats jams, syrups and pastes as liquids, and honey falls into the same group, so a jar over 100 ml belongs in your checked bag. Keep the shop label on it for customs." },
  ],
  "airline:spices:emirates": [
    { title: "Spice powders on Emirates", body: "On flights to, from or through the US, and from or through Australia and New Zealand, Emirates doesn't allow powders in containers of 350 ml or more in the cabin. Small spice jars are fine, but pack bulk bags in your checked baggage." },
  ],
  "airline:hair-spray:emirates": [
    { title: "Aerosols through Dubai airport", body: "Dubai Airports lists pressurised containers such as shaving foam and deodorant with the other liquids in hand luggage, so a can of hair spray has to be 100 ml or less and fit in your one-litre bag." },
  ],
  "airline:water-bottle:emirates": [
    { title: "Bring the bottle empty", body: "Emirates won't accept containers over 100 ml of liquid, even when they are only partly filled. Empty your bottle before security and fill it at the gate. Zamzam water is the exception: from Jeddah or Madinah you can check up to 5 litres on top of your allowance." },
  ],
  "airline:stroller:ryanair": [
    { title: "How Ryanair handles pushchairs", body: "Each child can take one fully collapsible pushchair, double ones included, plus one car seat, booster or travel cot free of charge. You can use the pushchair up to the aircraft steps. Get it tagged at check-in or at the boarding gate, and book other baby gear online for a fee." },
  ],
  "airline:airtag:british-airways": [
    { title: "AirTags on British Airways", body: "British Airways names smart baggage tags such as the Apple AirTag among the personal electronic devices you can take, within its limit of 15 battery-operated devices per person." },
  ],
  "airline:christmas-gifts:delta": [
    { title: "Wrapped gifts at the TSA checkpoint", body: "TSA recommends gift bags or boxes instead of wrapping paper, because a present that sets off an alarm has to be opened. A snow globe can only go in your carry-on if it fits in your quart-size liquids bag; larger ones go in checked baggage. Delta wants spare batteries for toys in your carry-on." },
  ],
  "country:gaming-console:germany": [
    { title: "A console bought outside the EU", body: "Buy a console outside the EU and it counts towards the €430 allowance for air travellers entering Germany. A single item worth more than that is taxed on its full value. A console you already own and take home again isn't affected, so keep a photo of the receipt." },
  ],
  "country:gaming-console:canada": [
    { title: "Your own console or a new one", body: "Visitors can bring a console for their own use as personal baggage. Residents returning after 48 hours or more can claim up to CAN$800 of new goods, or CAN$200 after 24 hours. Go over the CAN$200 limit on the shorter trip and you pay duty and tax on everything." },
  ],
  // --- Canada: CFIA personal-use table (checked 2026-12-22) ---
  "country:coffee-beans:canada": [
    { title: "Coffee beans entering Canada", body: `The ${CFIA} lists "spices, tea, coffee" with no restrictions from any country, up to 20 kg per person. ${CA_DECLARE}` },
  ],
  "country:spices:canada": [
    { title: "Spices entering Canada", body: `The ${CFIA} lists "spices, tea, coffee" with no restrictions from any country, up to 20 kg per person. ${CA_DECLARE}` },
  ],
  "country:tea-bags:canada": [
    { title: "Tea entering Canada", body: `The ${CFIA} lists "spices, tea, coffee" with no restrictions from any country, up to 20 kg per person. ${CA_DECLARE}` },
  ],
  "country:nuts:canada": [
    { title: "Nuts entering Canada", body: `The ${CFIA} limits nuts, grains and seeds to 20 kg per person, but says they "may be restricted or prohibited" depending on the country they come from. Check your nuts and their origin in CFIA's Automated Import Reference System (AIRS) before you fly. ${CA_DECLARE}` },
  ],
  "country:olive-oil:canada": [
    { title: "Olive oil entering Canada", body: `The ${CFIA} sets no restrictions on food-grade oils from any country, up to 50 L per person. ${CA_DECLARE} Large amounts can also go over your duty-free personal exemption.` },
  ],
  "country:honey:canada": [
    { title: "Honey entering Canada", body: `The ${CFIA} lists honey with no restrictions, up to 20 kg per person. ${CA_DECLARE} In carry-on bags, runny honey still counts as a liquid at security, so pack larger jars in checked baggage.` },
  ],

  // --- Great Britain: GOV.UK "Bringing food into Great Britain" (checked 2026-12-22) ---
  "country:honey:uk": [
    { title: "Honey entering Great Britain", body: "GOV.UK allows up to 2 kg of honey per person from outside the EU." },
  ],
  "country:cookies:uk": [
    { title: "Biscuits entering Great Britain", body: "GOV.UK lists biscuits among the foods you can bring into Great Britain from any country without restriction, so packaged cookies are fine in either bag." },
  ],
  "country:nuts:uk": [
    { title: "Nuts entering Great Britain", body: "GOV.UK says most fruit and vegetables need a phytosanitary (plant health) certificate, but peeled and processed nuts and nut butters are exempt. Shelled, roasted or packaged nuts can come in without one; raw nuts still in their shell may need a certificate." },
  ],

  // --- Germany: Zoll "Food and feed" (checked 2026-12-22) ---
  "country:spices:germany": [
    { title: "Spices entering Germany", body: "German Customs (Zoll) lists tea, spices and sesame seeds among foods of non-animal origin that normally need certificates and an official check. Travellers from outside the EU are exempt for up to 2 kg of such products (5 kg of fresh produce) in personal luggage for personal use." },
  ],
  "country:tea-bags:germany": [
    { title: "Tea entering Germany", body: "German Customs (Zoll) lists tea among foods of non-animal origin that normally need certificates and an official check. Travellers from outside the EU are exempt for up to 2 kg in personal luggage for personal use." },
  ],

  // --- Japan: MAFF Plant Protection Station traveller pages (checked 2026-12-22) ---
  "country:spices:japan": [
    { title: "Spices at Japan's plant quarantine", body: `${JP_PPS} lists "items used as ingredients for making spices" among plant products that need inspection on arrival, whatever the quantity and even if bought duty-free. Processed products that pose no pest risk are exempt. Take whole or dried spice plants to the plant quarantine counter before customs. ${JP_PENALTY}` },
  ],
  "country:nuts:japan": [
    { title: "Nuts at Japan's plant quarantine", body: `${JP_PPS} lists grains and beans among plant products that need inspection on arrival, whatever the quantity, and exempts processed products with no pest risk. Roasted, packaged nuts are processed; raw nuts may need inspection, so show them at the plant quarantine counter before customs. ${JP_PENALTY}` },
  ],
  "country:tea-bags:japan": [
    { title: "Tea at Japan's plant quarantine", body: `${JP_PPS} exempts processed plant products that pose no pest risk from inspection, and commercially packaged tea bags are generally treated as processed. Loose leaves and herbal blends with seeds or flowers are safer shown at the plant quarantine counter before customs. ${JP_PENALTY}` },
  ],

  // --- Airlines (checked 2026-12-22) ---
  "airline:tennis-racket:singapore-airlines": [
    { title: "Tennis rackets on Singapore Airlines", body: "Singapore Airlines accepts tennis, squash, badminton, padel and pickleball rackets as checked baggage when packed in a protective bag or hard case, and counts them toward your checked allowance. On flights from Indonesia, rackets must be checked in and can't go in cabin baggage." },
  ],
  "airline:gaming-console:emirates": [
    { title: "Charging a console on Emirates", body: "Since 1 October 2025, Emirates lets you carry one power bank under 100 Wh, but you can't use it to charge any device on board, and it can't go in the overhead bin or a checked bag. Charge a handheld console before the flight, or from the seat power outlet where your seat has one." },
  ],
  // --- Australia: ABF "Duty free" (checked 2026-12-22) ---
  "country:gaming-console:australia": [
    { title: "Gaming consoles and Australia's duty-free limit", body: AU_ALLOWANCE },
  ],
  "country:camera:australia": [
    { title: "Cameras and Australia's duty-free limit", body: AU_ALLOWANCE },
  ],
  "country:laptop:australia": [
    { title: "Laptops and Australia's duty-free limit", body: `${AU_ALLOWANCE} Business travellers can bring a personal laptop in duty free if they take it out again when they leave.` },
  ],

  // --- United States: USDA APHIS "Coffee, teas, honey, nuts and spices" (checked 2026-12-22) ---
  "country:coffee-beans:usa": [
    { title: "Coffee beans entering the United States", body: `${US_APHIS} allows unlimited roasted coffee. Green (unroasted) beans are allowed into the mainland US but not into Hawaii or Puerto Rico, and fresh coffee cherries are banned everywhere. ${US_DECLARE}` },
  ],
  "country:tea-bags:usa": [
    { title: "Tea entering the United States", body: `${US_APHIS} allows any quantity of products made only of tea leaves. Herbal teas have conditions: they should be commercially packaged, and some ingredients are not allowed. ${US_DECLARE}` },
  ],
  "country:nuts:usa": [
    { title: "Nuts entering the United States", body: `${US_APHIS} allows nuts that have been boiled, cooked, ground, oven dried, pureed, roasted or steamed. Raw, blanched or in-shell nuts may be restricted, so check with USDA before you pack them. ${US_DECLARE}` },
  ],
  "country:spices:usa": [
    { title: "Spices entering the United States", body: `${US_APHIS} says most dried spices can be brought in, except citrus leaves and seeds and many vegetable and fruit seeds. ${US_DECLARE}` },
  ],
  "country:honey:usa": [
    { title: "Honey entering the United States", body: `${US_APHIS} generally allows honey for personal use, including comb honey, royal jelly and propolis. ${US_DECLARE}` },
  ],

  // --- Ryanair: help centre "What items are permitted on board" (checked 2026-12-22) ---
  "airline:gaming-console:ryanair": [
    { title: "Game consoles on Ryanair", body: RYANAIR_PED },
  ],
  "airline:ipad:ryanair": [
    { title: "Tablets on Ryanair", body: RYANAIR_PED },
  ],
  "airline:laptop:ryanair": [
    { title: "Laptops on Ryanair", body: RYANAIR_PED },
  ],

  // --- Checked 2026-12-27: MHLW, Singapore Customs, HSA, SFA, TSA, CBP, CBSA, GOV.UK, Japan Customs, Zoll, EU, BA, Singapore Airlines ---
  "country:vape:japan": [
    { title: "How much nicotine e-liquid Japan lets through", body: "Japan treats e-liquid and cartridges that contain nicotine as medicine, not tobacco, so the cigarette allowance doesn't apply. Health ministry guidance gives 120 ml of liquid or 60 cartridges as a guide to one month's supply, the most you can bring for personal use without import confirmation." },
  ],
  "country:cigarettes:singapore": [
    { title: "What a pack of cigarettes means at Changi", body: "Singapore Customs gives no duty-free concession on cigarettes: every pack is subject to duty and GST, including packs bought in Singapore with the SDPC mark. Packs must also meet Singapore's standardised packaging rules (plain drab brown, graphic health warning, no logos), or they are taken and disposed of at the checkpoint. Travellers can bring up to 400 g of tobacco products for personal use. Not declaring costs S$200 per packet for a first offence, S$500 for a second and S$800 for a third." },
  ],
  "airline:fish:united": [
    { title: "Taking a live fish through security before a United flight", body: "TSA allows live fish in carry-on bags, in water in a clear, transparent container, after an officer inspects it. It doesn't allow live fish in checked bags. That covers the checkpoint only: United's cabin pet programme is for small cats and dogs, so ask United whether it will accept your fish before you go to the airport." },
  ],
  "country:vape:singapore": [
    { title: "Penalties for a vape in Singapore", body: "Singapore raised its penalties on 1 May 2026. The Health Sciences Authority (HSA) lists fines of up to S$10,000 for individuals caught with or using a vape, and mandatory prison of up to 9 years plus a fine of up to S$300,000 for importing them. Foreigners convicted of an offence are deported after serving their sentence and barred from returning." },
  ],
  "country:jewelry:japan": [
    { title: "Declaring gold jewellery in Japan", body: "Japan Customs asks you to tick \"Yes\" for gold bullion or products of gold on the declaration form whatever the quantity, weight or value, and whether they are new or not. Carrying more than 1 kg of gold bullion that is at least 90% pure needs a second form, the Declaration of Carrying of Means of Payment." },
  ],
  "country:knife:uk": [
    { title: "Which knives can fly to or from the UK", body: "GOV.UK bans knives with a sharp or pointed blade, or a blade longer than 6 cm, from hand luggage; they go in hold luggage, and you should check with your airline. Some knives can't be brought into the UK at all, including butterfly knives, flick knives and gravity knives. Carrying a knife in public without good reason can mean up to 4 years in prison; folding pocketknives with a cutting edge of 3 inches or less that don't lock are the exception." },
  ],
  "country:olive-oil:usa": [
    { title: "Olive oil at US customs", body: "U.S. Customs and Border Protection says oils are admissible as a general rule, along with condiments, vinegars and packaged spices. Declare it with your other food. Bottles over 3.4 oz (100 ml) have to travel in checked baggage, so wrap glass well." },
  ],
  "country:instant-noodles:usa": [
    { title: "Why the seasoning packet matters", body: "U.S. Customs and Border Protection says almost anything containing meat products, such as bouillon and soup mixes, is not admissible. So read the ingredients of the seasoning packet: noodles with beef, pork or chicken powder can be taken, and a meat-free flavour is the safer choice. Declare them either way. You face no penalty for declared food, but failing to declare a prohibited product can cost up to $1,000 for a first offence." },
  ],
  "country:nicotine-pouches:canada": [
    { title: "Nicotine strength decides what Canada allows", body: "The Canada Border Services Agency (CBSA) treats pouches with 4 mg of nicotine or less each as natural health products, and anyone can bring up to a 90-day supply for personal use. Pouches above 4 mg count as a prescription drug: a visitor to Canada can bring a 90-day supply for personal use, but a returning resident can't. The figure is per pouch, not per tin, so check the label." },
  ],
  "country:gaming-console:uk": [
    { title: "Consoles, UK security and the £390 limit", body: "GOV.UK says electronic devices should be charged before you travel: if a device won't switch on when asked, you can't take it on board. A console bought abroad counts towards your £390 allowance for other goods. If you go over it, tax and duty apply to the full value, not just the part above £390." },
  ],
  "airline:gaming-console:singapore-airlines": [
    { title: "How Singapore Airlines counts a console", body: "A console with a lithium battery is one of the 15 battery-powered devices each passenger can bring, cabin and checked bags combined. In a checked bag it must be completely switched off and protected from turning on by accident. You can't use or charge a power bank during the flight, so charge a handheld console before you board." },
  ],
  "country:olive-oil:uk": [
    { title: "Olive oil entering Great Britain", body: "GOV.UK lists processed and packaged plant products among the foods you can bring into Great Britain from any country without restriction, which covers bottled olive oil. At the airport it is still a liquid, so bottles over 100 ml normally go in hold luggage." },
  ],
  "airline:fruit:singapore-airlines": [
    { title: "Bringing fruit into Singapore", body: "The Singapore Food Agency (SFA) lets travellers bring all fruits and vegetables from any country, as long as it is a small, hand-carry quantity for your own use and not for sale. If you're flying out of Singapore instead, check your destination: many countries restrict fresh fruit." },
  ],
  "airline:makeup:singapore-airlines": [
    { title: "Makeup limits on Singapore Airlines", body: "In the cabin, liquid and gel makeup such as foundation, mascara and lip gloss has to be in containers of 100 ml or less. For toiletries, including aerosols, Singapore Airlines sets a limit of 0.5 kg or 0.5 L per item and 2 kg or 2 L in total, and aerosol valves must be protected. Powder products aren't liquids." },
  ],
  "country:vape:germany": [
    { title: "E-liquid allowance when you land from outside the EU", body: "German Customs (Zoll) counts e-liquids as substitutes for tobacco and limits them by value, not volume. Travellers aged 17 or over arriving by air can bring them within the €430 allowance for goods, shared with your other purchases. Your cigarette or tobacco allowance is separate." },
  ],
  "airline:electric-toothbrush:british-airways": [
    { title: "How British Airways treats a rechargeable toothbrush", body: "British Airways lets each passenger take up to 15 battery-operated devices for personal use. In checked baggage the toothbrush must be completely switched off, not in standby, and packed so it can't turn on by accident. Spare lithium batteries stay in the cabin, with their terminals protected." },
  ],
  "country:nicotine-pouches:australia": [
    { title: "Nicotine pouches and Australia's 2026 ban", body: "Australia's Therapeutic Goods Administration (TGA) says travellers can't bring nicotine pouches into the country: the traveller's exemption stopped applying to them on 24 July 2026. A prescription doesn't help any more either. Pouches found at the border are seized and destroyed." },
  ],
  "country:nicotine-pouches:france": [
    { title: "Nicotine pouches and the French ban", body: "Since 1 April 2026 France bans importing, possessing, buying and using nicotine pouches and other oral products that contain nicotine. Nicotine replacement medicines used to stop smoking, such as pharmacy gum, are exempt, and so is chewing tobacco." },
  ],
  "country:nicotine-pouches:singapore": [
    { title: "Penalties for nicotine pouches in Singapore", body: "Singapore's Health Sciences Authority (HSA) lists nicotine pouches among its prohibited products, with vapes, heated tobacco and shisha. Since 1 May 2026 individuals can be fined up to S$10,000, and importers face mandatory prison." },
  ],
};

/** Date this page's own facts were checked, or undefined when it has none newer than the shared rules. */
export function getPairChecked(kind: "airline" | "country", itemSlug: string, destSlug: string): string | undefined {
  const key = `${kind}:${itemSlug}:${destSlug}`;
  return PAIR_CHECKED[key] ?? (PAIR_FACTS[key] ? COMBO_FACTS_REVIEWED : undefined);
}

export function getPairFacts(kind: "airline" | "country", itemSlug: string, destSlug: string): Note[] {
  return PAIR_FACTS[`${kind}:${itemSlug}:${destSlug}`] ?? [];
}

export const PAIR_FACT_KEYS = Object.keys(PAIR_FACTS);
