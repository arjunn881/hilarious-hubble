/**
 * Page text written for one item at one destination or on one airline. Each
 * entry replaces the shared template paragraphs on that single page. Titles,
 * meta descriptions, H1, section headings, FAQ questions, keywords and partner
 * blocks are never set here, so they stay exactly as they are.
 *
 * Every rule below was read on the official page listed in `sources`. Where an
 * authority does not publish a figure, the text says so instead of guessing.
 *
 * Key format: "kind:item-slug:airline-or-country-slug" (same as comboFacts.ts).
 */
import type { Note } from "./comboRules";

export interface PairRewrite {
  /** Quick answer box. Omit to keep the generated one. */
  quickAnswer?: string;
  whatIs: string;
  /** Country pages: body of the customs policy panel. Airline pages: second paragraph under "What is". */
  policy: string;
  screening: string;
  steps: string[];
  /** Answers in page order for the 8 shared questions. undefined keeps the generated answer. */
  faqAnswers: (string | undefined)[];
  /** Shared notes swapped for a pair-specific one, keyed by the shared note's title. */
  notes?: { [title: string]: Note };
  /** Line under the green verdict banner, when the generated one is wrong for this country. */
  bannerNote?: string;
  sources: { label: string; url: string }[];
  checked: string;
}

const JP_CUSTOMS = { label: "Japan Customs: passenger allowances and declaration", url: "https://www.customs.go.jp/english/summary/passenger.htm" };
const JP_MHLW = { label: "Japan MHLW: bringing medicines for personal use", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html" };
const JP_PLANTS = { label: "Japan Plant Protection Station: bringing plants into Japan", url: "https://www.maff.go.jp/pps/j/introduction/english.html" };
const JP_PLANTS_CERT = { label: "Japan Plant Protection Station: items that need no certificate (PDF)", url: "https://www.maff.go.jp/pps/j/introduction/import/ipcfuyou/attach/pdf/chirashi_4_En_20230401.pdf" };
const SG_CONCESSION = { label: "Singapore Customs: duty-free concession and GST relief", url: "https://www.customs.gov.sg/at-customs/arriving-in-singapore/duty-free-concession-gst-relief/" };
const SG_PENALTIES = { label: "Singapore Customs: travel rules and penalties", url: "https://www.customs.gov.sg/at-customs/travel-rules-and-penalties/" };
const SG_CHANNELS = { label: "Singapore Customs: Red and Green Channels", url: "https://www.customs.gov.sg/at-customs/arriving-in-singapore/declaration-payment-of-taxes/red-green-channels/" };
const RYANAIR_BAGS = { label: "Ryanair: bag policy", url: "https://help.ryanair.com/hc/en-gb/articles/12888036565521-Ryanair-s-Bag-Policy" };
const CHECKED = "2026-12-27";

const REWRITES: { [key: string]: PairRewrite } = {
  "country:vape:japan": {
    whatIs: "For a trip to Japan, a vape is two things with two sets of rules: a battery device, which aviation rules keep in the cabin, and a liquid, which Japan treats as a medicine when it contains nicotine. A nicotine-free liquid is not in that group. Heated tobacco sticks are different again: Japan Customs counts them as tobacco, with a duty-free limit of 10 packs for an adult.",
    policy: "Japan Customs lists allowances for cigarettes, cigars, heated tobacco and other tobacco, but none for vape liquid. Nicotine liquid falls under the health ministry (MHLW) rules for medicines you bring for yourself. Its guidance gives 120 ml of liquid or 60 cartridges as a guide to one month's supply, which is the most you can bring for yourself without an import confirmation.",
    screening: "Leaving for Japan, the device goes in your cabin bag or pocket and the liquid goes in your clear liquids bag, in bottles of 100 ml or less. Landing in Japan, there is no second security check unless you are changing planes. You go to customs, where every passenger makes a declaration. Visit Japan Web lets you fill it in before you fly.",
    steps: [
      "Keep nicotine liquid in the bottle it was sold in, so an officer can read the strength and the contents.",
      "Carry only what you will use on this trip, and stay under 120 ml of nicotine liquid. Several unopened bottles or a case of disposables looks like stock for sale.",
      "Put the device in your cabin bag with the pod or tank removed, or locked so it can't fire. Don't put it in a checked bag.",
      "Fill tanks only part way or empty them. Cabin pressure pushes liquid out of a full tank.",
      "If you also carry heated tobacco sticks or cigarettes, count them against the tobacco allowance and declare anything above it.",
    ],
    faqAnswers: [
      "Yes, for your own use. The device can fly in your cabin bag, never in a checked bag. Japan treats nicotine liquid as a medicine, so bring no more than one month's supply, up to 120 ml, in its original bottle.",
      "Every passenger entering Japan makes a customs declaration, on paper or through Visit Japan Web. If you carry more than about one month's supply of nicotine liquid (120 ml), you need an import confirmation before you fly.",
      "Yes. Vapes and spare vape batteries can't go in checked baggage on any flight, because a battery fire in the hold is hard to put out. Bottled liquid without a battery can go in the hold.",
      undefined,
      "Prescription medicine for up to one month and other medicines for up to two months can come in without an import confirmation. For more than that, apply to MHLW before you fly. Keep it in your carry-on.",
      "Yes, in the cabin only. Charge the vape before you leave, because airlines don't let you charge it on board.",
      undefined,
      "The limit is the same: bottles of up to 100 ml in your cabin bag. That is the security limit for each bottle on the flight. The 120 ml guide for nicotine liquid is a separate limit on your total.",
    ],
    sources: [JP_MHLW, JP_CUSTOMS],
    checked: CHECKED,
  },

  "country:cigarettes:singapore": {
    quickAnswer: "Yes, but you pay tax on every one. Singapore has no duty-free allowance for cigarettes, so even a single packet must be declared and duty and GST paid. Packets that don't meet Singapore's standardised packaging rules aren't allowed in and are thrown away.",
    whatIs: "Most countries let you bring 200 cigarettes free of tax. Singapore lets you bring none. That covers cigarettes from an airport duty-free shop, an opened packet in your pocket, and even packets first bought in Singapore and carried back in.",
    policy: "Singapore Customs charges duty and GST on all cigarettes, from the first stick. Packets that aren't in the standardised packaging Singapore requires can't be brought in and are disposed of, which catches many foreign brands. If you don't declare, the fine for a first offence is S$200 a packet, then S$500 a packet for a second offence and S$800 for a third.",
    screening: "Airport security has no problem with cigarettes in either bag. The check that matters comes after you collect your luggage at Changi. Go to the Red Channel if you have any cigarettes at all. Walking through the Green Channel with a packet counts as not declaring it.",
    steps: [
      "Count your packets before you fly, including the open one, because all of them have to be declared.",
      "Think twice about airport duty-free on the way. The price saving is lost once Singapore adds duty and GST, and the packet may not be allowed in at all.",
      "Look at the packaging. Branded, colourful packets usually don't match Singapore's plain standardised design.",
      "Keep the cigarettes together in your hand luggage, with the receipt, so you can show them at the Red Channel.",
      "Leave vapes and heated tobacco devices at home. They are banned in Singapore, and paying tax doesn't make them legal.",
    ],
    faqAnswers: [
      "Yes, if you declare them, pay duty and GST, and the packets meet Singapore's standardised packaging rules. There is no free allowance.",
      "Yes, always, even for one opened packet. Use the Red Channel at Changi, or declare and pay before you arrive in the Customs@SG app.",
      "No. You can pack cigarettes in either bag. They still have to be declared, whichever bag they are in.",
      "For a first offence the fine is S$200 for each packet. It rises to S$500 a packet for a second offence and S$800 for a third, and larger cases can go to court.",
      "You can bring up to three months' supply of most medicines with a prescription or doctor's letter. Nicotine medicines bought abroad, such as gum or patches, aren't allowed in.",
      undefined,
      "Cigarettes simply go through the X-ray inside your bag. Lighters are the item security cares about: one small lighter, carried on you.",
      "Cigarettes aren't a liquid, so the 100 ml limit doesn't affect them.",
    ],
    notes: {
      "Tobacco allowance in Singapore": { title: "Tobacco allowance in Singapore", body: "There is none. Duty and GST are due on every cigarette, and packets that don't meet Singapore's standardised packaging rules can't be brought in." },
    },
    sources: [SG_CONCESSION, SG_PENALTIES, SG_CHANNELS],
    checked: CHECKED,
  },

  "airline:gaming-console:emirates": {
    whatIs: "On Emirates it helps to split consoles into two types. A handheld such as a Nintendo Switch or Steam Deck has a lithium battery inside and belongs with you in the cabin. A home console such as a PlayStation or Xbox has no large battery, so the question there is weight: the Economy cabin bag limit is 7 kg including the bag, and a console, controllers and cables use up much of it.",
    policy: "The rule that surprises people on Emirates is about charging. You may carry one power bank under 100 Wh, but you can't use it or charge it during the flight, and it can't go in the overhead bin. Built-in batteries in handhelds are well below 100 Wh, so the console itself isn't affected.",
    screening: "If you connect through Dubai, your bag is screened a second time, so pack the console where you can take it out twice. A home console is a dense block on the X-ray and officers often want to see it on its own. Discs, cartridges and cables can stay in the bag.",
    steps: [
      "Weigh the packed cabin bag at home. With a home console inside it is easy to pass 7 kg.",
      "Download games and updates before you leave, and set the handheld to offline or flight mode.",
      "Charge it fully before boarding. Your power bank can't be used on board, and not every seat has a working outlet.",
      "Shut the handheld down completely instead of leaving it in sleep mode, so it can't wake up and heat up in a bag.",
      "If a home console has to go in the hold, take out any disc, wrap it in clothes in the middle of a hard case, and keep handhelds, controllers with batteries and the power bank with you.",
    ],
    faqAnswers: [
      "Yes, in both bags. Keep handheld consoles in the cabin because of their battery. A home console can go in either, as long as your cabin bag stays within 7 kg in Economy.",
      undefined,
      "Yes. It must fit in one Economy cabin bag of up to 55 x 38 x 22 cm and 7 kg in total.",
      undefined,
      "Expect to take it out of the bag, and expect that twice if you change planes in Dubai.",
      "Yes, for power banks. Emirates allows one, under 100 Wh, and bans using it on board. For the console itself there is no extra rule beyond bag size and weight.",
      "A loose spare battery or power bank in a checked bag will be removed, and your bag can miss the flight while that happens. Check side pockets before you hand the suitcase over.",
      "Use a rigid case for a handheld so the sticks and screen aren't pressed. For a home console, wrap it in soft clothes and keep cables in a separate pouch.",
    ],
    sources: [{ label: "Emirates: travel updates", url: "https://www.emirates.com/ug/english/help/travel-updates/" }],
    checked: CHECKED,
  },

  "airline:suit:ryanair": {
    whatIs: "The difficulty with a suit on Ryanair is space, not security. The only free bag is 40 x 30 x 20 cm and goes under the seat. A folded jacket fits in that, but a garment bag at full length doesn't. Ryanair's bag policy doesn't mention suits or garment bags at all, so don't count on an exception.",
    policy: "Every Ryanair fare includes one small bag of 40 x 30 x 20 cm. Priority adds a second bag of up to 10 kg and 55 x 40 x 20 cm for the overhead locker. A garment bag is measured like any other bag. One extra you can use: Ryanair lets you carry a bag of airport duty-free shopping as well as your allowance.",
    screening: "A suit goes through the X-ray in its bag. Empty the pockets first, because coins, keys, pens and cufflinks are what cause a bag to be pulled aside. If you wear the jacket, you will be asked to take it off and put it in a tray.",
    steps: [
      "The simplest free option is to wear the jacket on board. Clothes you are wearing don't count as a bag.",
      "To pack it, turn the jacket inside out, push one shoulder into the other, and fold it once around a soft jumper.",
      "Fold trousers along the crease and lay them flat against the back of the bag.",
      "If creases would be a real problem, buy Priority and lay a folded garment bag flat inside the 55 x 40 x 20 cm case.",
      "Put shoes and a belt in a different bag or wear them. They use up the under-seat bag faster than the suit does.",
    ],
    faqAnswers: [
      "Yes. You can wear it, fold it into your free 40 x 30 x 20 cm bag, or pack it in a Priority or checked bag.",
      undefined,
      "Yes, if it is folded to fit. The free bag goes under the seat in front, so there is nowhere to hang a suit. A garment bag can only come as one of your allowed bags.",
      undefined,
      "Only if something shows up in the pockets. Empty them before you pack.",
      "On size, yes. Security doesn't limit suits, but Ryanair checks bags in a sizer at the gate and charges for one that doesn't fit.",
      "A suit isn't restricted in checked baggage. The risk is delay, so for a wedding or interview the next morning keep it with you.",
      "Use a thin dry-cleaning bag around the jacket, fold it once around something soft, and hang it up as soon as you arrive.",
    ],
    sources: [RYANAIR_BAGS],
    checked: CHECKED,
  },

  "country:vitamins:singapore": {
    quickAnswer: "Yes. Vitamins sold as food supplements can be brought into Singapore for your own use, up to 5 kg. Anything classed as a medicine follows different rules: up to three months' supply, with a prescription or doctor's letter.",
    whatIs: "Singapore decides by what the product is, not by the word on the label. A plain multivitamin or vitamin C tablet that makes no medical claim is handled as processed food by the Singapore Food Agency (SFA). A product with a medicine in it, or a prescription-strength vitamin, falls under the Health Sciences Authority (HSA).",
    policy: "For supplements that aren't medicines, SFA allows up to 5 kg for private use, the same as other processed food. For medicines, HSA allows up to three months' supply in the original packaging, with a prescription or doctor's letter. If a sleep or slimming supplement contains a controlled ingredient, you need HSA approval, and you should apply at least two weeks before you travel.",
    screening: "Tablets, capsules and gummies can stay in your bag. Liquid vitamins and gels go in the 100 ml liquids bag. Changi checks hand luggage at the gate instead of at one central point, so on the way home you'll be screened again just before boarding.",
    steps: [
      "Bring vitamins in the bottle they were sold in, with the ingredients list showing. Loose pills in a weekly box are hard to identify.",
      "Read the ingredients for medicines or hormones. Melatonin and stimulants are the ones people miss.",
      "Pack a photo of the label if you decant a few days' supply into a small box for the flight.",
      "Bring a doctor's letter for any vitamin that was prescribed, such as high-dose vitamin D or iron.",
      "Leave nicotine gum, patches and lozenges at home. Nicotine medicines bought abroad aren't allowed into Singapore.",
    ],
    faqAnswers: [
      "Yes. Food supplements are fine for private use up to 5 kg, in either bag.",
      "Not for a normal personal supply of supplements. Use the Red Channel if you have more than 5 kg, or a medicine that needs HSA approval.",
      "No. Vitamins can go in checked bags. Keep prescribed ones in your cabin bag so a lost suitcase doesn't leave you without them.",
      undefined,
      "Medicines are allowed for up to three months with a prescription or doctor's letter. Most vitamins aren't medicines in Singapore, so that limit doesn't apply to them.",
      undefined,
      "Changi screens hand luggage at the boarding gate. A bottle of tablets can stay in the bag. A large tub of powder may be looked at separately.",
      "Only liquid and gel vitamins count, and each bottle must be 100 ml or less. Tablets and gummies don't.",
    ],
    sources: [
      { label: "Singapore Food Agency: bringing supplements for private use", url: "https://ask.gov.sg/sfa/questions/cmha2cp10033luk1b9040s1j3" },
      { label: "HSA: personal medications", url: "https://www.hsa.gov.sg/travelling-with-medication-and-medical-devices/personal-medications/" },
    ],
    checked: CHECKED,
  },

  "country:gaming-console:australia": {
    whatIs: "Australian customs sees a console as general goods. One you already own and take home again is an ordinary personal belonging. One you bought on the trip, or are bringing as a gift, counts toward your duty-free limit, which is AUD 900 for an adult and AUD 450 for anyone under 18.",
    policy: "Going over the AUD 900 limit is expensive in Australia because duty and tax apply to all your general goods, not only the part above the limit. A family arriving together on the same flight can combine their limits, which usually covers a new console. Keep the receipt either way.",
    screening: "At the airport you leave from, take a home console out of the bag if asked. Arriving in Australia, officers are more interested in food, plants and dirt than electronics, so a console that has been used outdoors or packed next to snacks is worth a quick clean before you fly.",
    steps: [
      "Check the power supply. Australia runs on 230 V with Type I plugs. Most console adapters say 100-240 V and need only a plug adapter.",
      "Keep handhelds such as a Switch or Steam Deck in your cabin bag, switched off.",
      "Take a photo of the serial number or carry an old receipt, so you can show the console isn't new.",
      "If it is new, add its price to everything else you bought before you decide whether to declare.",
      "Don't use snacks as padding in the same case. Any food has to be declared on the Incoming Passenger Card.",
    ],
    faqAnswers: [
      "Yes. Your own console comes in freely. A new one counts toward the AUD 900 duty-free limit, or AUD 450 if you are under 18.",
      "Only if your new goods, console included, are worth more than your limit. A used console you are travelling with doesn't need declaring.",
      "No. A home console can go in checked baggage. Keep handhelds and anything with a loose battery in the cabin.",
      "If you go over the limit and don't declare it, you can be charged the duty, tax and a penalty on top. Declaring it means you pay only the duty and tax.",
      undefined,
      "Handheld consoles are fine in the cabin. Carry spare batteries and power banks in your hand luggage only, up to 100 Wh each. Australia uses Type I plugs at 230 V.",
      "Laptops and larger electronics may need to go in their own tray, depending on the airport's scanner. Follow the signs at the lane.",
      "Consoles aren't affected. Screen-cleaning spray or gel is, if it is over 100 ml.",
    ],
    sources: [{ label: "Australian Border Force: duty free", url: "https://www.abf.gov.au/entering-and-leaving-australia/duty-free" }],
    checked: CHECKED,
  },

  "country:nuts:japan": {
    whatIs: "For Japan, the question about nuts is whether they have been processed. A sealed bag of roasted or salted almonds is a processed food. Raw nuts, nuts in the shell and anything that could still grow are plant products, and those go to plant quarantine first.",
    policy: "The Plant Protection Station, not customs, decides on nuts. Plant products need inspection when you arrive, whatever the amount and even when bought at a duty-free shop. Processed products with no pest risk are exempt. Raw peanuts also need a phytosanitary certificate from the country they come from, and without one they are thrown away. Trail mix needs a second look: dried fruit and seeds in the mix are plant products too, and any jerky in it is a meat product, which Japan doesn't allow without an inspection certificate.",
    screening: "Security at your departure airport doesn't limit nuts. Peanut butter and other nut spreads are treated as a gel, so jars over 100 ml go in your checked bag. In Japan, the plant quarantine counter is in the baggage hall, before customs. Go there first with anything raw.",
    steps: [
      "Choose factory-sealed, roasted nuts with an ingredients label.",
      "Leave raw nuts, nuts in the shell and home-grown nuts behind. They have to be inspected, some need a certificate, and walnuts in the shell are banned from many countries.",
      "Read the label on trail mix. Take out any bag that has meat jerky in it.",
      "Keep the packet unopened until you are through customs, so the label and the seal can be seen.",
      "On the plane, look around before opening peanuts. Someone near you may have a serious allergy, and cabin crew may ask you not to.",
    ],
    faqAnswers: [
      "Yes for roasted, packaged nuts. Raw nuts and nuts in the shell have to go to the plant quarantine counter when you land, and some need a certificate from the country they come from.",
      "Answer yes to the question about plants and food if you have raw nuts or aren't sure. Show them at the plant quarantine counter, which comes before customs.",
      "No. You can pack nuts in either bag. A checked bag doesn't avoid the plant check.",
      "Skipping plant quarantine is a criminal offence in Japan. The maximum is three years in prison or a fine of ¥3 million. If you show the item at the counter and it fails the check or has no certificate, you lose the item.",
      undefined,
      undefined,
      "Nuts can stay in your bag at security. In the arrivals hall, detector dogs and officers look for undeclared food.",
      "Whole nuts aren't a liquid. Nut butter is, so keep it to 100 ml in the cabin or put it in the hold.",
    ],
    sources: [JP_PLANTS, JP_PLANTS_CERT, JP_CUSTOMS],
    checked: CHECKED,
  },

  "country:nicotine-pouches:japan": {
    whatIs: "Pouches such as ZYN and Velo contain nicotine but no tobacco leaf. That matters in Japan, because Japan Customs sets its duty-free limits for tobacco products and its published list doesn't mention tobacco-free pouches. Snus is not the same thing: it is made from tobacco.",
    policy: "We found no official Japanese page in English that gives an allowance for tobacco-free nicotine pouches. Japan treats nicotine in vape liquid as a medicine, so an officer may look at pouches the same way. MHLW allows personal medicines for up to two months, or one month if they are prescription-only, without an import confirmation. Staying well inside a one-month supply is the careful choice.",
    screening: "Pouches are dry, so airport security treats them like chewing gum: no liquids bag and no size limit, in either bag. The question comes at customs in Japan, where every passenger makes a declaration.",
    steps: [
      "Keep pouches in their original tins, with the nicotine strength and the ingredients on the label.",
      "Bring what you will use on the trip. Rolls of unopened tins look like goods for resale.",
      "If you use snus, count it as tobacco. Adults can bring 250 g of other tobacco products duty free, as a combined total.",
      "Ask your nearest Japanese embassy or MHLW in writing if you need more than a month's supply, and carry the reply.",
      "Put used pouches in the catch lid or a bin. Don't leave them in a seat pocket.",
    ],
    faqAnswers: [
      "They can fly in either bag, and a small personal supply is the sensible amount. Japan doesn't publish a specific allowance for tobacco-free pouches, so the final word is with the customs officer.",
      "Every passenger makes a customs declaration. If you have more than a short trip's supply, show the tins and ask, because no set allowance is published.",
      "No. Pouches have no battery and no liquid, so they can go in a checked bag.",
      undefined,
      "Up to a one-month supply of prescription medicine, or two months of other medicine, needs no import confirmation. Nicotine gum and patches are medicines, so keep them in the box.",
      undefined,
      "Tins go through the X-ray inside your bag. Nothing needs to come out.",
      "Pouches aren't a liquid, so the 100 ml limit doesn't apply.",
    ],
    notes: {
      "Tobacco allowance in Japan": { title: "Tobacco allowance in Japan", body: "Adults aged 20 and over can bring 200 cigarettes, 50 cigars, 10 packs of heated tobacco sticks or 250 g of other tobacco duty free. The list doesn't mention tobacco-free nicotine pouches." },
    },
    sources: [JP_CUSTOMS, JP_MHLW],
    checked: CHECKED,
  },

  "country:creatine:japan": {
    whatIs: "Creatine monohydrate is a sports supplement, usually sold as a plain white powder. Japan's published import limits are for medicines, quasi-medicines and cosmetics, and creatine isn't named in them. A tub sold as a food supplement is the easy case. A pre-workout blend with added stimulants is not.",
    policy: "Japan's health ministry (MHLW) sets limits by how a product is classed: two months' supply for ordinary medicines and quasi-medicines, one month for prescription medicines. It doesn't publish a creatine limit in English. Bringing one normal tub for your own use, in its original packaging, keeps you clear of the question. Japan does ban stimulant medicines, so read the label of any mixed product.",
    screening: "Leaving from the United States, a container of powder over 12 oz (350 ml) goes in a separate tray and may be tested. An unlabelled bag of white powder will take longer than a sealed tub. In a checked bag there is no size limit.",
    steps: [
      "Take the original tub or sachets with the ingredients label. Don't use an unmarked zip bag.",
      "Put a tub bigger than 350 ml in your checked bag, or be ready to take it out at security.",
      "For a short trip, pack single-serve sachets: ten 5 g servings weigh only 50 g.",
      "Check pre-workout powders for ephedrine or other stimulants, which Japan doesn't allow.",
      "Tape the lid shut and put the tub in a plastic bag. Pressure changes can push fine powder out.",
    ],
    faqAnswers: [
      "Yes. Plain creatine for your own use can go in either bag. Over 350 ml of powder in the cabin means an extra check at security.",
      "Every passenger makes a customs declaration. Creatine has no listed limit, so a single tub needs no special form. For several kilos, ask customs first.",
      "No. Checked baggage is the easier place for a large tub.",
      undefined,
      "One month of prescription medicine or two months of other medicine is allowed without an import confirmation. Plain creatine isn't a prescription medicine.",
      undefined,
      "Powder over 350 ml goes in its own tray on flights from the US. The officer may swab the outside of the tub.",
      "Powder isn't a liquid. A ready-mixed shake is, so in the cabin it is limited to 100 ml.",
    ],
    sources: [JP_MHLW, JP_CUSTOMS],
    checked: CHECKED,
  },

  "airline:fresh-fruits:emirates": {
    quickAnswer: "Yes, you can eat fresh fruit on board and carry it through security on Emirates. What decides whether you can keep it is the country you land in. The UAE limits the kinds and amounts of food travellers can bring, and Australia, the US and others are strict about fresh fruit.",
    whatIs: "Whole apples, bananas, oranges and grapes are solid food, so they pass security. Cut fruit in juice, purée and smoothies count as liquids. On Emirates nearly every trip passes through Dubai, so there are two questions: can it go through the second security check, and can it enter the country where your trip ends?",
    policy: "The UAE controls food brought in for personal use by type and by quantity. Food must be clearly labelled where that applies and must not be in commercial amounts. The official guides we read don't give a kilogram limit for fresh fruit, so carry a small amount and ask at customs if you are leaving the airport in Dubai. If you are only changing planes, UAE customs doesn't check your fruit, but your final country will.",
    screening: "Fruit goes through the X-ray in your bag. Transfer passengers are screened again in Dubai, where solid fruit is still fine but a tub of fruit salad with more than 100 ml of liquid isn't.",
    steps: [
      "Pack fruit that travels well, such as apples, mandarins or grapes. Skip ripe mangoes and strong-smelling durian.",
      "Wash and dry it at home and use a hard lunch box, because a 7 kg cabin bag gets squeezed.",
      "Eat it before you land, or hand leftovers to the crew. That solves the customs question.",
      "Read the food question on your arrival card and declare what you still have. Declaring is free, and not declaring can bring a fine.",
      "Buying a gift box of dates in Dubai? Sealed, labelled, processed dates are easier to bring in than fresh fruit, but declare those too.",
    ],
    faqAnswers: [
      "Yes, in cabin and checked bags. Eat it on the flight or check the rules of the country where you land.",
      "Yes, up to your fare's weight limit. Fresh fruit bruises and leaks in the hold, and it still has to pass customs with your suitcase.",
      "Yes. It counts toward your single 7 kg Economy cabin bag.",
      undefined,
      "Only as part of the normal X-ray. If you connect in Dubai it is screened twice.",
      "No. Emirates doesn't publish an extra rule for fruit in cabin bags that we could find. The stricter rules come from customs at your destination.",
      "Security won't take fruit from a checked bag. Border officers can, and some countries fine travellers for fruit they didn't declare.",
      "Use a rigid box with a paper towel inside to catch moisture. Keep cut fruit in a small sealed tub without juice.",
    ],
    sources: [{ label: "UAE government: importing food for personal use", url: "https://u.ae/en/information-and-services/health-and-fitness/Policy-and-governance/food-safety-and-health-tips" }],
    checked: CHECKED,
  },

  "country:vape:france": {
    whatIs: "You can bring and use a vape in France, with two changes to know about. Disposable vapes have been banned from sale since February 2025, so you can't replace one in a French shop. Nicotine pouches have been banned since 1 April 2026. The ban covers bringing them in, having them and using them, not only selling them, so leave them at home.",
    policy: "French Customs publishes allowances for cigarettes and other tobacco, but doesn't list one for vapes or e-liquid. Goods without their own limit fall under the general value limit when you come from outside the EU: €430 per person by air or sea from age 15, and €150 for younger travellers. A personal device and a few bottles are far below that.",
    screening: "French airports follow the EU rule on liquids, so refill bottles go in the clear bag at 100 ml or less each. The device stays in your cabin bag. Coming from outside the EU, take the green channel if your goods are within the limits, and the red one if they aren't.",
    steps: [
      "Bring a refillable or pod device. French shops still sell liquid and pods, but not single-use vapes.",
      "Pack your coils and pods for the trip, because your brand may not be sold in France.",
      "Leave nicotine pouches at home, including part-used tins.",
      "Carry the device and spare batteries in the cabin, switched off, with loose cells in a case.",
      "Vaping isn't allowed on trains or on the plane. Look for signs in stations and terminals.",
    ],
    faqAnswers: [
      "Yes, for your own use, in your cabin bag. France's ban on disposables covers selling them.",
      "Not for a personal device and liquid. You only need the red channel if everything you bring from outside the EU is worth more than €430, or €150 if you are under 15.",
      "Yes. The battery means a vape can't go in checked baggage. Bottles of e-liquid on their own can.",
      undefined,
      undefined,
      "Yes, in the cabin. Keep loose cells in a case so the ends can't touch metal. France uses Type C and E plugs at 230 V.",
      "Put the liquid bag in the tray. The device can usually stay in your bag, unless the officer asks to see it.",
      "France uses the EU limit of 100 ml a bottle in one clear bag. Larger refill bottles go in checked baggage.",
    ],
    sources: [{ label: "French Customs: allowances by quantity and value", url: "https://www.douane.gouv.fr/fiche/franchises-douanieres-et-fiscales-en-quantites-et-en-valeurs" }, { label: "Service-Public: nicotine pouch ban", url: "https://www.service-public.gouv.fr/particuliers/actualites/A18450?lang=en" }],
    checked: CHECKED,
  },

  "airline:fish:united": {
    quickAnswer: "Yes. Fresh, frozen or smoked fish can fly in carry-on or checked bags, as long as any ice packs are frozen solid at security. Live fish can go through security in a clear, spill-proof container of water, but check with United first, because its own pet rules cover only small cats and dogs in the cabin.",
    whatIs: "This page covers two different trips. One is a cooler of salmon or tuna from a fishing holiday. The other is a live pet fish in a bag of water. TSA allows both through the checkpoint, but only the first is simple on United.",
    policy: "To keep fish cold, the FAA allows up to 2.5 kg (5.5 lb) of dry ice per passenger, in a package that lets the gas out, and only with the airline's approval. In a checked bag the package must be marked with the words dry ice and the weight. Ordinary gel packs need no approval.",
    screening: "TSA wants ice and gel packs completely frozen when you reach the officer. If they are slushy or there is melted water in the cooler, they can be refused. Live fish are checked by eye: tell the officer before your bag goes on the belt, and don't send the container through the X-ray.",
    steps: [
      "Freeze fillets hard the day before and vacuum-pack them flat. They keep each other cold.",
      "Use a soft cooler that fits 22 x 14 x 9 in for the cabin, or a taped hard cooler of up to 50 lb as a checked bag.",
      "Pour off melted water just before security, and use gel packs straight from the freezer.",
      "Want to use dry ice? Tell United when you book or check in, and leave the lid so gas can escape.",
      "Basic Economy on most United routes gives you a personal item only, so a cooler may have to be checked and paid for.",
    ],
    faqAnswers: [
      "Yes for fish as food, in either bag. For live fish, TSA allows a clear container of water at the checkpoint, but ask United before you travel.",
      "Fish as food, yes, in a leakproof cooler of up to 50 lb (23 kg) in Economy. Live fish in water can't go in checked baggage.",
      "Yes, if the cooler fits United's 22 x 14 x 9 in carry-on size and your fare includes a carry-on.",
      undefined,
      "Yes, coolers are often opened. Officers check that ice packs are solid and that nothing is leaking.",
      "For dry ice, yes: you need the airline's approval as well as the 5.5 lb limit. For live fish, United's cabin pet programme covers small cats and dogs, so don't assume a fish is accepted.",
      "Melted ice and unmarked dry ice are the usual problems. The bag can be held or left behind, and by then the fish has thawed.",
      "Vacuum-pack or double-bag it, put paper towels around it, and tape the cooler lid. Leaks can damage other people's bags.",
    ],
    sources: [
      { label: "FAA PackSafe: dry ice", url: "https://www.faa.gov/hazmat/packsafe/dry-ice" },
      { label: "TSA: travelling with seafood", url: "https://tsa.gov/blog/2020/09/02/traveling-seafood" },
    ],
    checked: CHECKED,
  },

  "country:jewelry:japan": {
    quickAnswer: "Yes. Jewelry you wear or own can come into Japan. Two things must be declared: new purchases if your goods are worth more than ¥200,000 in total, and anything made of gold, whatever it is worth.",
    whatIs: "Japan separates jewelry you travel with from jewelry you are bringing in. Your own ring or watch is a personal belonging. A necklace bought on the way is a purchase and counts toward the duty-free limit. Gold is a special case, because Japan has a separate question about it on the customs form.",
    policy: "Purchases are duty free up to ¥200,000 in total overseas value. Items that cost under ¥10,000 aren't counted. A single piece worth more than ¥200,000 gets no allowance, so tax is due on its full value. The form also asks about gold bullion and gold products: tick yes regardless of the weight or value and whether it is new or used. Above 1 kg of gold that is at least 90% pure you also need the separate declaration used for large sums of cash.",
    screening: "Leave small rings and a thin chain on. Heavy bracelets and large watches can set off the metal detector, so put them inside your zipped bag before you reach the front, never loose in a tray. You can ask for a private screening if you don't want to show valuable pieces in public.",
    steps: [
      "Leave pieces you won't wear at home. The fewer you carry, the fewer questions you get.",
      "Carry jewelry in your hand luggage or on you, not in a checked bag.",
      "Take photos of valuable pieces and bring a receipt or valuation, to show you owned them before the trip.",
      "Add up new purchases at the price you paid, leaving out items under ¥10,000, and compare the total with ¥200,000.",
      "Answer the gold question truthfully in Visit Japan Web, even for a single wedding ring if you are unsure. Ticking yes doesn't mean you'll pay.",
    ],
    faqAnswers: [
      "Yes. Personal jewelry is fine. Declare new goods worth more than ¥200,000 in total, and any gold.",
      "Yes for gold of any amount, for a single new piece worth more than ¥200,000, and for new goods that add up to more than ¥200,000. Used jewelry without gold that you take home again doesn't count as a purchase.",
      "No, but it's a bad place for it. Airlines limit what they pay for lost valuables, so keep it with you.",
      "Undeclared gold is treated seriously in Japan because of smuggling. It can be seized and you can be fined or prosecuted.",
      undefined,
      undefined,
      "Bags are X-rayed and you walk through a detector. Take off bulky metal pieces and put them in your bag before your turn.",
      "Jewelry isn't a liquid. Jewelry cleaner is, so keep it to 100 ml.",
    ],
    sources: [JP_CUSTOMS, { label: "Japan Customs: duty-free goods", url: "https://www.customs.go.jp/english/c-answer_e/keitaibetsuso/7105_e.htm" }],
    checked: CHECKED,
  },

  "country:vape:germany": {
    whatIs: "Germany is one of the easier countries for vapers: devices and e-liquid are legal for adults. Refills are easy to find there, so you don't need to carry a large supply. The rules worth knowing are about how much untaxed liquid you can bring from outside the EU.",
    policy: "German Customs (Zoll) has no separate allowance for e-cigarette liquid. It belongs to other goods, which are free up to €430 per traveller by air or sea, €300 by other transport and €175 for children under 15. Liquid is for travellers aged 17 and over. The liquid must be for your own use, not for sale.",
    screening: "Most German lanes apply the EU limit of 100 ml a bottle. Frankfurt and Munich allow up to 2 litres at lanes with CT scanners. Spare 18650 or 21700 cells get attention on the X-ray, so carry them in a plastic case that can be opened and shown.",
    steps: [
      "Add your liquid to your other shopping when you work out the €430 limit, because it has no allowance of its own.",
      "Keep receipts for new devices and larger amounts of liquid bought outside the EU.",
      "Leave bottles sealed until you have arrived, so the label and strength can be read.",
      "Take the device in the cabin, switched off, with spare cells in a case.",
      "Bring a Type C or F adapter for the charger. Germany runs on 230 V.",
    ],
    faqAnswers: [
      "Yes. Adults can bring a vape and liquid for their own use. The device goes in the cabin.",
      "Not if your liquid, device and other new goods from outside the EU stay under €430 in total by air. Above that, use the red channel.",
      "Yes, the device can't go in a checked bag. Sealed bottles of liquid can.",
      "Zoll charges the duty and tax that was due and can add a penalty. Declaring in the red channel costs only the duty and tax.",
      undefined,
      "Yes, in hand luggage only, and with the contacts covered. Germany uses Type C and F plugs at 230 V.",
      "Take the clear liquids bag out if asked and leave the vape in your bag. Newer scanners at some airports let you leave everything packed.",
      "At most lanes it's the EU limit of 100 ml a bottle. Frankfurt and Munich accept up to 2 litres at lanes with CT scanners, but you can't choose your lane, so put bigger refill bottles in the hold.",
    ],
    sources: [{ label: "German Customs (Zoll): travellers' allowances", url: "https://www.zoll.de/EN/Private-individuals/Travel/Entering-Germany/Duties-and-taxes/Travellers-allowances/travellers-allowances.html" }],
    checked: CHECKED,
  },

  "country:nuts:canada": {
    whatIs: "Canada groups nuts with grains and seeds and sets a personal limit of 20 kg per person. Few travellers get near it. What trips people up is the origin: some nuts from some countries are restricted or banned, even in a small bag.",
    policy: "The Canadian Food Inspection Agency (CFIA) publishes its rules in a free online tool called AIRS. You choose the kind of nut, the country it comes from and where in Canada you are going, and it tells you if it can come in. All food must be declared to the CBSA, including an opened packet from the plane.",
    screening: "CATSA, which runs security in Canada, treats whole nuts as solid food. Peanut butter, almond butter and tahini count as gels and are limited to 100 ml in the cabin.",
    steps: [
      "Look up your nuts in AIRS before you pack, using the country printed on the label.",
      "Prefer shelled, roasted nuts in a shop packet over raw nuts in the shell.",
      "Keep the packaging. An officer can't check the origin of loose nuts in a plain bag.",
      "Tick yes for food on the kiosk or in Advance Declaration, then say they are nuts if asked.",
      "Canadian airlines may make an allergy announcement and ask everyone not to open nuts. Bring another snack.",
    ],
    faqAnswers: [
      "Yes, usually. The limit is 20 kg per person, and some nuts are restricted depending on where they come from. Declare them.",
      "Yes. Canada wants all food declared, including one packet of nuts. Declaring is free.",
      "No. Either bag is fine. The declaration covers both.",
      "Undeclared food can be seized and you can be fined. If you declare something that turns out not to be allowed, the usual result is that you lose the item.",
      undefined,
      undefined,
      "Nuts stay in the bag. A large, dense bag of them may be opened for a look.",
      "Whole nuts aren't affected. Nut butter over 100 ml goes in your checked bag.",
    ],
    sources: [{ label: "CFIA: bringing food into Canada for personal use", url: "https://inspection.canada.ca/en/food-safety-consumers/bringing-food-canada-personal-use" }],
    checked: CHECKED,
  },

  "country:melatonin:australia": {
    quickAnswer: "Only as a medicine. Melatonin is sold freely in the US, but for most people it is prescription-only in Australia. Bring no more than three months' supply, in the original packaging, with a prescription or doctor's letter.",
    bannerNote: "Melatonin tablets and gummies can go through security in carry-on bags. Australia treats melatonin as a prescription medicine for most people, so bring a prescription or doctor's letter.",
    whatIs: "The same bottle has a different legal status when you land. In the United States melatonin is a supplement on a supermarket shelf. In Australia it is generally a prescription medicine, so it should be packed and documented like one. That includes gummies and children's versions.",
    policy: "Australia's medicines regulator, the TGA, sets limits for medicines for personal use: up to three months' supply at a time, in the original packaging. Its page on posted imports adds a limit of 15 months' supply in a year and asks for an Australian prescription for prescription-only medicines. Posting a bottle to yourself is therefore harder than carrying it with paperwork.",
    screening: "Security at a US airport doesn't restrict melatonin tablets or gummies. In Australia you fill in the Incoming Passenger Card, which asks about medicines as well as food. Answer yes and have the letter ready.",
    steps: [
      "Ask your doctor for a short letter with your name, the dose and the reason, before you travel.",
      "Keep the tablets in the bottle they came in. Don't mix them into a pill box with other medicines.",
      "Count the tablets. Leave a jumbo bottle at home if it holds more than three months' supply.",
      "Carry it in your hand luggage with the letter, so you can show both at the counter.",
      "Travelling for more than three months? See an Australian doctor. Don't plan on having more sent from home.",
    ],
    faqAnswers: [
      "Yes, for your own use as a medicine: up to three months' supply, in its original packaging, with a prescription or doctor's letter.",
      "Yes. Answer yes to the medicines question on the Incoming Passenger Card and show the packaging and the letter.",
      "No, but your cabin bag is better, because you may be asked to show it with the paperwork.",
      "It can be taken from you, and you can be fined for a false answer on the card. There is no penalty for declaring something that turns out to need more paperwork.",
      "That is how Australia sees it. Treat it as a prescription medicine, with the letter and the original box, even if you bought it without a prescription.",
      undefined,
      "Tablets can stay in your bag. Show them separately only if asked.",
      "Tablets and gummies aren't liquids. Liquid melatonin in the cabin must be 100 ml or less, unless you can show that you need more for medical reasons.",
    ],
    sources: [{ label: "TGA: entering Australia with medicines", url: "https://www.tga.gov.au/products/travelling-medicines-and-medical-devices/entering-australia" }, { label: "TGA: personal importation scheme", url: "https://www.tga.gov.au/products/personal-importation-scheme" }],
    checked: CHECKED,
  },

  "country:spices:japan": {
    whatIs: "A jar of ground pepper from a shop and a bag of dried chillies from a market are both spices, but Japan's plant quarantine wants to see both. The difference is the paperwork: ground spices need no plant health certificate, while some whole dried spices do.",
    policy: "The Plant Protection Station names ingredients used for making spices among the plant products that must be inspected on arrival, in any quantity. Dried spices that have been ground or crushed, such as chilli powder, need no phytosanitary certificate, and neither do cinnamon sticks or star anise, but they still have to be inspected. Coriander and some other dried spices do need the certificate. Curry pastes, stock cubes and spice mixes with meat extract raise a second question, because meat products need an inspection certificate.",
    screening: "On flights from the US, powders over 12 oz (350 ml) go in a separate tray. Put a big bag of spice in your checked luggage. When you land, show your spices at the plant quarantine counter in the baggage hall. It is before customs, so you can't go back to it.",
    steps: [
      "Buy sealed packets with a printed label in English or Japanese that says what the spice is.",
      "Choose ground over whole where you can, such as chilli powder instead of dried pods, because ground spices need no certificate.",
      "Check blends and instant mixes for beef, pork or chicken in the ingredients.",
      "Double-bag strong spices. The smell gets into clothes, and it draws the attention of detector dogs.",
      "Keep all your spices together near the top of the suitcase, so one short stop at the counter covers all of them.",
    ],
    faqAnswers: [
      "Yes, but show them at the plant quarantine counter when you land. Ground, packaged spices are the easy kind because they need no certificate. Some whole spices, such as coriander, do.",
      "Yes. Go to the plant quarantine counter first and customs second. The check covers ground spices as well as whole ones.",
      "No. Checked baggage is the better place for large packets, because powders over 350 ml get an extra check in the cabin.",
      "Avoiding plant quarantine can lead to up to three years in prison or a fine of up to ¥3 million. Showing the item at the counter costs nothing.",
      undefined,
      undefined,
      "Small jars stay in the bag. Large bags of powder may be tested, and unlabelled powder takes the longest.",
      "Dry spices aren't liquids. Curry paste, harissa and chilli oil are, at 100 ml each in the cabin.",
    ],
    sources: [JP_PLANTS, JP_PLANTS_CERT, JP_CUSTOMS],
    checked: CHECKED,
  },

  "country:vape:singapore": {
    whatIs: "In Singapore the word vape covers everything: disposables, pod systems, refillable tanks, heated tobacco devices, the liquid and the spare parts. All of it is illegal, with or without nicotine. There is no personal allowance and no permit a tourist can apply for.",
    policy: "The penalties went up on 1 May 2026. Having or using a vape can bring a fine of up to S$10,000. Bringing vapes in means a prison sentence of up to nine years and a fine of up to S$300,000. Vapes containing etomidate are treated far more harshly: up to 10 years in prison for having one, and 3 to 20 years with caning for importing them. Short-term visitors who are caught again can be banned from returning.",
    screening: "A vape is allowed through security in the US and most other countries, so nobody will stop you when you leave. That is why travellers get caught: the check is at the other end. Singapore screens arriving bags, and officers know what a device looks like on an X-ray.",
    steps: [
      "Take the vape out of your bag, jacket and toiletry case before you leave home. Look for loose pods and chargers as well.",
      "Leave it with someone, not in your suitcase. A checked bag isn't allowed for vapes on any flight, and it still arrives in Singapore.",
      "Changing planes at Changi? The official pages we read give no exemption for transit passengers, so don't assume there is one.",
      "Don't plan to replace it with nicotine gum or patches from home. Nicotine medicines bought abroad aren't allowed in either.",
      "If your trip goes on to a country where vaping is legal, buy a device there, after Singapore.",
    ],
    faqAnswers: [
      "No. You can't bring in any vape, pod or e-liquid. A plane ticket and a personal amount make no difference.",
      "Declaring it doesn't make it legal, because the item is banned, not taxed. The official pages don't describe a way to hand one in on arrival, so don't travel with it.",
      "Yes, twice over. Vapes can't go in checked bags on any airline because of the battery, and they can't enter Singapore in any bag.",
      "The device is taken and you are fined. Having a vape can cost up to S$10,000, and bringing vapes in carries a prison sentence of up to nine years.",
      "Medicines are allowed for up to three months with a prescription or doctor's letter. Nicotine products sold as medicine abroad aren't.",
      "Batteries for phones, cameras and laptops are fine in the cabin. A vape isn't refused because of its battery. It's refused because the product is banned.",
      "Arriving bags can be X-rayed and opened at the checkpoint. Devices are easy to recognise.",
      "The size of the bottle doesn't matter here. E-liquid is banned in any amount.",
    ],
    sources: [{ label: "Government of Singapore: vaping penalties", url: "https://www.gov.sg/stopvaping-penalties/" }],
    checked: CHECKED,
  },

  "airline:umbrella:ryanair": {
    whatIs: "A folding umbrella is about 25 to 30 cm long, so it fits inside Ryanair's free 40 x 30 x 20 cm bag. A full-length umbrella is 80 cm or more and doesn't fit in either cabin size. Ryanair's bag policy doesn't mention umbrellas, so nothing in writing says you can carry one as an extra.",
    policy: "What Ryanair does publish is the allowance: one bag of 40 x 30 x 20 cm on every fare, plus a 10 kg bag of 55 x 40 x 20 cm with Priority. An umbrella inside the bag is not a problem. One in your hand depends on the gate staff that day.",
    screening: "Put the umbrella flat on the belt or leave a folding one in your bag. A long umbrella with a sharp metal tip may be refused, because officers can stop anything they think could be used as a weapon.",
    steps: [
      "Take a folding umbrella that is shorter than 40 cm and put it along the long side of your bag.",
      "Shake it dry and use a plastic sleeve, so it doesn't soak the rest of your things.",
      "Carrying it wet from the bus? Pack it before you reach the gate, not after your bag is checked.",
      "Long or golf umbrella? Put it in a checked bag, corner to corner, or buy one after you land.",
      "A raincoat with a hood is free to wear on board and takes no space.",
    ],
    faqAnswers: [
      "Yes. A folding umbrella inside your cabin bag is fine. Ryanair has no published rule for one carried separately.",
      undefined,
      "Yes, inside a bag that still fits 40 x 30 x 20 cm. Don't strap it to the outside if it sticks out, because the sizer measures everything.",
      undefined,
      "Normally it only goes through the X-ray. Pointed metal tips can lead to a closer look.",
      "Ryanair is stricter about size than about the item. Security allows umbrellas, but a bag that fails the sizer is charged at the gate.",
      "Umbrellas aren't restricted in checked bags, so nothing happens. Pad the handle so it doesn't snap.",
      "Close it, fasten the strap, and slide it into a sleeve or a bread bag. Put it at the side of the bag, where it won't press on a laptop.",
    ],
    sources: [RYANAIR_BAGS],
    checked: CHECKED,
  },

  "country:vitamins:japan": {
    whatIs: "Japan publishes how much medicine you can bring, and its current English guidance has no separate line for ordinary vitamins. An older ministry page, from 2000, allows four months of vitamins. A multivitamin sold as food is unlikely to be a problem in a personal amount. A vitamin sold as a medicine follows the medicine limits.",
    policy: "The health ministry (MHLW) works by supply, not by number of bottles. Without an import confirmation you can bring up to two months of ordinary medicines and quasi-medicines, and up to one month of prescription medicines. Products you put on your skin are limited to 24 of each item. Two months of any vitamin is therefore a safe amount to plan for.",
    screening: "Tablets and capsules pass security in any bag. In Japan, officers look more closely at cold remedies and stimulants than at vitamins, because strong pseudoephedrine products and drugs such as Adderall aren't allowed. Keep vitamins apart from those so they aren't confused.",
    steps: [
      "Work out the days of your trip and bring that number of doses plus a few extra. Stay under two months.",
      "Keep the original bottle. An unlabelled mix of pills is the thing most likely to be questioned.",
      "Check combined products for cold, energy or slimming ingredients. Strong pseudoephedrine products and stimulants are the ones Japan bans.",
      "Put vitamin injections, such as B12, with your medicines: the limit for injectables is one month's supply.",
      "Staying longer? Apply for an import confirmation (Yunyu Kakunin-sho) before you fly, or buy vitamins at a Japanese pharmacy.",
    ],
    faqAnswers: [
      "Yes, in either bag. Stay within two months' supply and you are inside the limit even if a product is classed as a medicine.",
      "Every passenger makes a customs declaration. A personal supply of vitamins has no box of its own. For more than two months' supply, get an import confirmation first.",
      "No. Both bags are fine. Keep anything prescribed in your cabin bag.",
      undefined,
      "Most vitamins aren't medicines, but if yours was prescribed, the limit is one month without an import confirmation. For other medicines it is two months.",
      undefined,
      "Bottles of tablets stay in your bag. Large tubs of powdered vitamins may be checked separately.",
      "Only for liquid vitamins, which go in your 100 ml bottles bag. Effervescent tablets are solid until you add water.",
    ],
    sources: [JP_MHLW, JP_CUSTOMS],
    checked: CHECKED,
  },
};

export function getPairRewrite(kind: "airline" | "country", itemSlug: string, destSlug: string): PairRewrite | undefined {
  return REWRITES[`${kind}:${itemSlug}:${destSlug}`];
}

type Combo = { notes: Note[]; faqs?: { q: string; a: string }[] };

/** Swaps the listed shared notes for the pair-specific ones, in the same place. */
export function applyNotes<T extends Combo | undefined>(combo: T, rewrite?: PairRewrite): T {
  if (!combo || !rewrite?.notes) return combo;
  const swaps = rewrite.notes;
  return { ...combo, notes: combo.notes.map((n) => swaps[n.title] ?? n) };
}

/** Puts the pair-specific answers under the unchanged questions. */
export function applyAnswers<F extends { q: string; a: string }>(faqs: F[], rewrite?: PairRewrite): F[] {
  if (!rewrite) return faqs;
  return faqs.map((f, i) => (rewrite.faqAnswers[i] ? { ...f, a: rewrite.faqAnswers[i] as string } : f));
}

/** Country pages that keep the shared text but need corrected security lines. Key: "item:country". */
const SECURITY_NOTES: { [key: string]: { banner: string; quick: string; whatIs: string; checked: string } } = {
  "melatonin:uk": {
    banner: "Melatonin tablets and gummies can go through security in carry-on bags. In the UK melatonin is available on prescription only, so carry your prescription or a doctor's letter if you have one.",
    quick: "At airport security, melatonin tablets and gummies are fine in carry-on bags.",
    whatIs: "Melatonin is a hormone that helps control sleep. US shops sell it as a supplement, and TSA allows it in carry-on bags. In the UK it is a medicine available on prescription only.",
    checked: CHECKED,
  },
  "melatonin:singapore": {
    banner: "Melatonin tablets and gummies can go through security in carry-on bags. The melatonin medicine registered in Singapore is prescription-only, so carry a copy of your prescription or a doctor's letter.",
    quick: "At airport security, melatonin tablets and gummies are fine in carry-on bags. For Singapore, carry a copy of your prescription or a doctor's letter and keep the original labeled packaging.",
    whatIs: "Melatonin is a hormone that helps control sleep. US shops sell it as a supplement, and TSA allows it in carry-on bags. In Singapore the registered melatonin medicine, Circadin 2 mg, is available on prescription only.",
    checked: "2026-12-31",
  },
};

export function getSecurityNote(itemSlug: string, countrySlug: string) {
  return SECURITY_NOTES[`${itemSlug}:${countrySlug}`];
}
