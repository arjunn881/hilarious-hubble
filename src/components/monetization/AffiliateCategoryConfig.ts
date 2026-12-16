/**
 * AffiliateCategoryConfig.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Maps exact items (custom affiliateLinks + 210-item TSA slug catalog) and
 * category/keyword fallbacks to high-intent Amazon Search URLs.
 *
 * ONELINK & STORE RULES:
 *   • Server-rendered URLs ALWAYS use standard Amazon US Search URLs with
 *     tag=bringonplan01-20 so Amazon OneLink / Global Earning handles
 *     UK, CA, DE, FR, IT, ES, NL, PL, SE, and linked OneLink stores.
 *   • India visitors are routed client-side by AmazonGeoRouter.astro to
 *     amazon.in with the existing India Store ID (arjunanayak-21).
 *   • NEVER use amzn.to or any third-party link shorteners.
 *   • No hardcoded ASINs — search URLs always return live in-stock items.
 *
 * INVARIANT: Pure static config — zero runtime DOM logic.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { AMAZON_TAG, AMAZON_DOMAIN } from "./AffiliateConfig";

export interface AffiliateProductSource {
  title: string;
  search?: string;
  url?: string;
  asin?: string;
  why: string;
  badge?: string | null;
}

export interface AffiliateCategoryCard {
  /** Exact recommended product title shown on the card */
  title: string;
  /** One-sentence benefit / context sentence */
  subtitle: string;
  /** High-intent Amazon search query (encoded at render time) */
  query: string;
  /** CTA link text */
  cta: string;
  /** Optional short badge shown next to Amazon mark */
  badge?: string | null;
  /** Clean inline SVG icon selector */
  icon: "shield" | "battery" | "scale" | "pill" | "lock" | "package";
}

export const AFFILIATE_CARDS = {
  liquids: {
    title: "TSA-Approved 3-1-1 Clear Toiletry Bag & 100ml Bottles",
    subtitle: "Avoid airport confiscation with clear quart-sized bags and leak-proof 3.4 oz travel bottles.",
    query: "tsa approved 3-1-1 clear toiletry bag travel bottles",
    cta: "See TSA-Approved Bags on Amazon →",
    icon: "shield",
  },
  electronics: {
    title: "Airline-Safe 100Wh Portable Power Bank (Carry-On)",
    subtitle: "Browse carry-on compliant power banks under the 100Wh (27,000mAh) FAA/TSA limit.",
    query: "tsa approved power bank under 100wh",
    cta: "See Flight-Safe Power Banks →",
    icon: "battery",
  },
  luggage: {
    title: "Digital Portable Luggage Scale (Avoid Bag Fees)",
    subtitle: "Check your cabin and checked bag weight before heading to the airport.",
    query: "digital portable luggage scale travel",
    cta: "See Top Luggage Scales →",
    icon: "scale",
  },
  medicine: {
    title: "TSA-Ready Travel Pill Organizer & Medical Case",
    subtitle: "Compact moisture-proof pill organizers and medical cases designed for air travel.",
    query: "tsa approved travel pill organizer medicine case",
    cta: "See Travel Medicine Cases →",
    icon: "pill",
  },
  security: {
    title: "TSA-Accepted Combination Luggage Cable Locks",
    subtitle: "Use TSA-accepted locks so airport security can inspect checked bags without breaking them.",
    query: "tsa approved luggage locks flexible cable 2 pack",
    cta: "See TSA-Approved Locks →",
    icon: "lock",
  },
  default: {
    title: "Compression Packing Cubes & Carry-On Organizers",
    subtitle: "Maximize cabin bag space and stay organized through airport security checkpoints.",
    query: "tsa approved travel essentials carry on organizer",
    cta: "Browse Travel Essentials on Amazon →",
    icon: "package",
  },
} as const satisfies Record<string, AffiliateCategoryCard>;

/** Exact product definitions shared across closely related item slugs. */
const PRODUCT_PRESETS = {
  perfumeAtomizer: {
    title: "Refillable Mini Travel Perfume Atomizer Spray Bottles (5ml)",
    subtitle: "Transfer your fragrance into a pocket-sized 5ml atomizer that clears TSA 3-1-1 screening effortlessly.",
    query: "travel perfume atomizer refillable mini spray bottle 5ml leak proof",
    cta: "See Travel Perfume Atomizers →",
    badge: "Travel Must-Have",
    icon: "shield",
  },
  batteryCase: {
    title: "Waterproof Travel Battery Storage Organizer Case (AA / AAA / Lithium)",
    subtitle: "Keep battery terminals individually separated and protected from short circuits in carry-on bags.",
    query: "waterproof battery storage organizer case aa aaa lithium travel",
    cta: "See Battery Organizer Cases →",
    badge: "TSA Safe",
    icon: "battery",
  },
  laptopSleeve: {
    title: "TSA Checkpoint-Friendly Padded Laptop Sleeve (Carry-On)",
    subtitle: "Padded protective sleeve makes removing and repacking laptops at security bins fast and scratch-free.",
    query: "tsa checkpoint friendly padded laptop sleeve travel",
    cta: "See Travel Laptop Sleeves →",
    badge: "Travel Pick",
    icon: "package",
  },
  tabletSleeve: {
    title: "Shockproof Protective Travel Sleeve Case for iPad & Tablets",
    subtitle: "Water-resistant cushioned case with charger pocket to protect tablets from overhead bin pressure.",
    query: "shockproof travel sleeve case ipad tablet organizer",
    cta: "See Tablet Travel Cases →",
    badge: "Best Seller",
    icon: "package",
  },
  travelAdapter: {
    title: "Universal International Travel Power Adapter (GaN USB-C)",
    subtitle: "All-in-one worldwide plug adapter with fast USB-C ports for US, UK, EU, Australia, and Asia outlets.",
    query: "universal travel power adapter usb c fast charger gan",
    cta: "See Travel Power Adapters →",
    badge: "Best Seller",
    icon: "battery",
  },
  airplaneAudio: {
    title: "Bluetooth Airplane Audio Transmitter + Compact Earbud Case",
    subtitle: "Connect wireless AirPods or headphones directly to seatback in-flight entertainment screens.",
    query: "bluetooth airplane audio adapter wireless headphones travel",
    cta: "See Airplane Audio Adapters →",
    badge: "Travel Must-Have",
    icon: "package",
  },
  headphoneCase: {
    title: "Hard-Shell Travel Headphone Carrying Case + Airline Adapter",
    subtitle: "Crush-proof EVA travel case and dual-prong airplane audio adapter for over-ear headphones.",
    query: "hard travel headphone case airplane bluetooth adapter",
    cta: "See Travel Headphone Cases →",
    badge: "Travel Pick",
    icon: "package",
  },
  airtagHolder: {
    title: "Waterproof Hidden Luggage Holder for Apple AirTag (4-Pack)",
    subtitle: "Securely conceal AirTags inside checked suitcases, backpacks, and carry-on bags during transit.",
    query: "apple airtag luggage holder waterproof hidden mount",
    cta: "See AirTag Luggage Holders →",
    badge: "Best Seller",
    icon: "package",
  },
  speakerCase: {
    title: "Hard EVA Travel Carrying Case for Portable Bluetooth Speakers",
    subtitle: "Shockproof storage pouch protects speakers and charging cables inside crowded luggage.",
    query: "hard travel carrying case portable bluetooth speaker",
    cta: "See Speaker Travel Cases →",
    icon: "package",
  },
  droneCase: {
    title: "Fireproof LiPo Battery Safe Bag & Hard Drone Travel Case",
    subtitle: "Airline-compliant fireproof LiPo battery pouch required for transporting spare drone batteries in cabin.",
    query: "lipo battery safe bag fireproof pouch drone travel",
    cta: "See LiPo Safe Drone Bags →",
    badge: "Airline Safe",
    icon: "battery",
  },
  watchCharger: {
    title: "Portable Magnetic Travel Watch Charger + Protective Case",
    subtitle: "Compact cord-free USB-C watch charger and cushioned single-slot travel watch pod.",
    query: "portable watch travel charger protective single watch case",
    cta: "See Travel Watch Chargers →",
    icon: "battery",
  },
  phoneMount: {
    title: "Hands-Free Airplane Seatback Phone Holder Mount",
    subtitle: "Clips securely onto tray tables and luggage handles for comfortable hands-free flights.",
    query: "airplane seat back phone holder travel stand mount",
    cta: "See Airplane Phone Mounts →",
    badge: "Travel Pick",
    icon: "package",
  },
  toothbrushCase: {
    title: "Hard Travel Carrying Case for Electric Toothbrush",
    subtitle: "Ventilated hardshell case fits electric brush handles and replacement heads cleanly in carry-ons.",
    query: "travel hard case electric toothbrush sonicare oral b",
    cta: "See Toothbrush Travel Cases →",
    icon: "package",
  },
  travelKettle: {
    title: "Foldable Dual-Voltage Collapsible Travel Electric Kettle",
    subtitle: "Packable silicone travel kettle that flattens for luggage and switches voltage worldwide.",
    query: "foldable collapsible travel electric kettle dual voltage",
    cta: "See Collapsible Travel Kettles →",
    icon: "package",
  },
  vapeCase: {
    title: "Smell-Proof Padded Carry-On Organizer Case for Vapes & Pods",
    subtitle: "Compact smell-proof zippered case keeps devices safe and isolated in cabin baggage per FAA rules.",
    query: "padded smell proof travel organizer pouch case",
    cta: "See Padded Travel Pouches →",
    icon: "battery",
  },
  trimmerCase: {
    title: "Hard Protective Travel Case for Electric Razor & Beard Trimmer",
    subtitle: "Custom-molded travel pouch prevents accidental power-on in luggage and stores charger cords neatly.",
    query: "hard travel case electric razor beard trimmer organizer",
    cta: "See Trimmer Travel Cases →",
    badge: "Travel Pick",
    icon: "package",
  },
  hairToolPouch: {
    title: "Heat-Resistant Silicone Travel Pouch for Hair Straightener & Iron",
    subtitle: "Pack hot flat irons, curling irons, and dual-voltage dryers safely right before checkout.",
    query: "heat resistant travel mat pouch hair straightener curling iron",
    cta: "See Heat-Resistant Pouches →",
    badge: "Travel Must-Have",
    icon: "package",
  },
  makeupBag: {
    title: "TSA-Approved Clear Cosmetic Makeup Bag & Leak-Proof Bottles",
    subtitle: "Organizes liquid foundations, mascaras, and creams in an airport-ready 3-1-1 clear pouch.",
    query: "tsa approved clear makeup bag cosmetic travel bottles set",
    cta: "See TSA Makeup Bags →",
    badge: "TSA Essential",
    icon: "shield",
  },
  manicureKit: {
    title: "Compact Stainless Steel Travel Manicure & Grooming Kit",
    subtitle: "TSA-compliant travel nail clippers and tweezers organized inside a slim hard pocket case.",
    query: "travel manicure grooming kit stainless nail clippers case",
    cta: "See Travel Grooming Kits →",
    icon: "lock",
  },
  razorCase: {
    title: "Protective Hard Travel Case for Razor & Blade Cartridges",
    subtitle: "Shields razor blades safely inside toiletry bags and protects TSA baggage handlers during checked inspection.",
    query: "travel razor hard protective case safety razor cover",
    cta: "See Razor Travel Cases →",
    icon: "lock",
  },
  garmentBag: {
    title: "Wrinkle-Free Convertible Carry-On Garment Bag for Suits & Dresses",
    subtitle: "Keep formal suits and dresses crisp in overhead bins without paying extra checked baggage fees.",
    query: "convertible carry on garment bag suits dresses wrinkle free",
    cta: "See Carry-On Garment Bags →",
    badge: "Business Travel",
    icon: "scale",
  },
  shoeBags: {
    title: "Waterproof Travel Shoe Bags with Clear Window (Set of 4)",
    subtitle: "Keep dirty soles separated from clean outfits inside your carry-on or checked suitcase.",
    query: "waterproof travel shoe bags luggage packing pouches",
    cta: "See Travel Shoe Bags →",
    badge: "Travel Pick",
    icon: "package",
  },
  jewelryBox: {
    title: "Anti-Tangle Compact Velvet Travel Jewelry Organizer Case",
    subtitle: "Hard-shell mini travel box protects rings, necklaces, and earrings inside your personal item.",
    query: "small travel jewelry organizer box ring necklace case",
    cta: "See Travel Jewelry Cases →",
    badge: "Best Seller",
    icon: "package",
  },
  passportWallet: {
    title: "RFID-Blocking Travel Passport Wallet & Boarding Pass Organizer",
    subtitle: "Protects passports, cards, and IDs from electronic skimming while organizing boarding passes.",
    query: "rfid blocking travel passport wallet family document organizer",
    cta: "See RFID Travel Wallets →",
    badge: "Security Pick",
    icon: "package",
  },
  contactLensKit: {
    title: "TSA Travel-Size Contact Lens Case & 2oz Solution Kit",
    subtitle: "Airport-ready compact lens storage kit with leak-proof under-100ml solution bottles.",
    query: "tsa travel size contact lens solution bottle case kit",
    cta: "See Contact Lens Travel Kits →",
    badge: "TSA Safe",
    icon: "pill",
  },
  insulinCooler: {
    title: "TSA-Approved Insulated Insulin & Medical Cooler Travel Case",
    subtitle: "Keeps temperature-sensitive injections, EpiPens, and liquid medications cold on long flights.",
    query: "tsa approved insulated insulin cooler travel case medical",
    cta: "See Medical Cooler Cases →",
    badge: "Medical Essential",
    icon: "pill",
  },
  inhalerCase: {
    title: "Protective Hard Carrying Case for Asthma Inhaler & Spacer",
    subtitle: "Keeps emergency inhalers clean, crush-protected, and instantly reachable in your carry-on.",
    query: "asthma inhaler protective travel carrying case keychain",
    cta: "See Inhaler Travel Cases →",
    icon: "pill",
  },
  firstAidPouch: {
    title: "Compact TSA-Friendly Travel First Aid & Health Pouch",
    subtitle: "Lightweight airport-ready medical kit pouch for bandages, thermometers, masks, and packs.",
    query: "compact mini travel first aid kit pouch medical organizer",
    cta: "See Travel First Aid Kits →",
    icon: "pill",
  },
  babyCooler: {
    title: "Insulated Baby Bottle & Breast Milk Cooler Bag (TSA Compliant)",
    subtitle: "Maintains safe milk & formula temperature through security checkpoints — exempt from 3-1-1 limits.",
    query: "insulated baby bottle breast milk cooler bag ice pack",
    cta: "See Baby Bottle Coolers →",
    badge: "Parent Pick",
    icon: "shield",
  },
  babyOrganizer: {
    title: "Waterproof Travel Diaper & Baby Essentials Organizer Bag",
    subtitle: "Keep wipes, snacks, feeding gear, and spare outfits neatly sorted in your carry-on diaper bag.",
    query: "tsa travel diaper wet bag baby essentials organizer",
    cta: "See Baby Travel Organizers →",
    icon: "package",
  },
  strollerBag: {
    title: "Waterproof Gate-Check Travel Bag for Stroller & Car Seat",
    subtitle: "Shields strollers and car seats from grease, rain, and baggage-belt tears during airline gate-check.",
    query: "waterproof gate check bag stroller car seat airline travel",
    cta: "See Gate-Check Stroller Bags →",
    badge: "Parent Must-Have",
    icon: "scale",
  },
  petCarrier: {
    title: "Airline-Approved Soft-Sided Under-Seat Pet Carrier",
    subtitle: "Ventilated, expandable cabin pet carrier sized to fit smoothly under commercial aircraft seats.",
    query: "airline approved soft sided pet carrier under seat TSA",
    cta: "See Airline Pet Carriers →",
    badge: "Travel Pick",
    icon: "scale",
  },
  helmetBag: {
    title: "Protective Travel Helmet Carry Bag & Luggage Strap",
    subtitle: "Shields bike and sports helmets from dents and attaches cleanly to carry-on handles.",
    query: "helmet carry bag backpack strap travel protective pouch",
    cta: "See Helmet Travel Bags →",
    icon: "scale",
  },
  yogaMat: {
    title: "Ultra-Thin Foldable Travel Yoga Mat with Carry Bag",
    subtitle: "Folds flat like a towel to fit right inside standard carry-on backpacks and suitcases.",
    query: "foldable travel yoga mat lightweight carry bag",
    cta: "See Foldable Travel Yoga Mats →",
    icon: "scale",
  },
  bottleSleeves: {
    title: "Reusable Inflatable Wine & Fragile Bottle Protector Sleeves",
    subtitle: "Cushions glass bottles, oils, candles, and souvenirs against checked-baggage impact and leaks.",
    query: "inflatable wine bottle protector sleeve suitcase travel reusable",
    cta: "See Bottle Protector Sleeves →",
    badge: "Checked Bag Saver",
    icon: "shield",
  },
  waterBottle: {
    title: "Collapsible Silicone Travel Water Bottle (Empty for TSA)",
    subtitle: "Pack completely flat before security, then refill cleanly at airport water stations past checkpoints.",
    query: "collapsible silicone water bottle leak proof travel airport",
    cta: "See Collapsible Water Bottles →",
    badge: "Best Seller",
    icon: "shield",
  },
  foodContainers: {
    title: "Leakproof Airtight Travel Food & Snack Containers (BPA-Free)",
    subtitle: "Keep travel snacks fresh and airtight through cabin pressure changes without messy spills.",
    query: "leakproof airtight travel snack containers bpa free",
    cta: "See Travel Snack Containers →",
    icon: "package",
  },
  smokeCase: {
    title: "Smell-Proof Waterproof Travel Case & TSA Combination Lock",
    subtitle: "Keeps travel items sealed, odor-free, and protected inside carry-on or checked luggage.",
    query: "smell proof waterproof travel case cigarette lighter organizer",
    cta: "See Waterproof Travel Cases →",
    icon: "lock",
  },
  travelUmbrella: {
    title: "Compact Windproof Mini Travel Umbrella with Hard Case",
    subtitle: "Ultra-light 11-inch folding umbrella slides smoothly into carry-on side pockets and backpacks.",
    query: "compact windproof mini travel umbrella lightweight carry on",
    cta: "See Compact Travel Umbrellas →",
    icon: "package",
  },
  tsaBelt: {
    title: "Airport TSA-Friendly Non-Metallic Buckle Travel Belt",
    subtitle: "Breeze through airport metal detectors without unbuckling your belt at security checkpoints.",
    query: "tsa approved airport security friendly plastic buckle travel belt",
    cta: "See TSA-Friendly Travel Belts →",
    badge: "Security Hack",
    icon: "package",
  },
  // Added Dec 2026: products for items and categories that fell back to the default card.
  coolerBag: {
    title: "Leakproof Insulated Soft Cooler Bag + Reusable Ice Packs",
    subtitle: "Keeps cheese, meat, and frozen treats cold for the whole trip; frozen-solid ice packs pass TSA screening.",
    query: "leakproof insulated soft cooler bag travel reusable ice packs",
    cta: "See Travel Cooler Bags →",
    badge: "Travel Pick",
    icon: "shield",
  },
  cakeCarrier: {
    title: "Portable Cake Carrier with Locking Lid & Handle",
    subtitle: "Rigid locking carrier protects cakes and pastries from being crushed in the overhead bin.",
    query: "portable cake carrier with locking lid and handle",
    cta: "See Cake Carriers →",
    icon: "package",
  },
  travelCoffee: {
    title: "Collapsible Pour-Over Coffee Dripper for Travel",
    subtitle: "Brew your own ground coffee anywhere; the silicone dripper folds flat into a carry-on pocket.",
    query: "collapsible silicone pour over coffee dripper travel",
    cta: "See Travel Coffee Drippers →",
    icon: "package",
  },
  pressureEarplugs: {
    title: "Pressure-Regulating Airplane Earplugs",
    subtitle: "Ease ear pain from cabin pressure changes during takeoff and landing, no gum required.",
    query: "airplane pressure regulating earplugs flying",
    cta: "See Airplane Earplugs →",
    badge: "Travel Must-Have",
    icon: "package",
  },
  personalItemBackpack: {
    title: "Under-Seat Personal Item Travel Backpack",
    subtitle: "Laptop-ready backpack sized to fit under the seat as a free personal item on most airlines.",
    query: "personal item travel backpack under seat airline approved",
    cta: "See Personal Item Backpacks →",
    badge: "Best Seller",
    icon: "scale",
  },
  travelPillow: {
    title: "Memory Foam Travel Neck Pillow & Eye Mask Set",
    subtitle: "Sleep upright on long flights with neck support that clips onto your carry-on handle.",
    query: "memory foam travel neck pillow eye mask set airplane",
    cta: "See Travel Pillows →",
    badge: "Best Seller",
    icon: "package",
  },
  travelBlanket: {
    title: "Packable Airplane Travel Blanket with Carry Pouch",
    subtitle: "Warm blanket that packs into its own small pouch and attaches to your carry-on.",
    query: "packable travel blanket airplane compact pouch",
    cta: "See Travel Blankets →",
    icon: "package",
  },
  travelUrn: {
    title: "TSA-Screenable Temporary Travel Urn (Non-Metal)",
    subtitle: "Lightweight plastic or wood urn that X-rays clearly so cremated remains can pass security without being opened.",
    query: "temporary travel urn tsa approved plastic cremation",
    cta: "See Travel Urns →",
    icon: "shield",
  },
  souvenirBags: {
    title: "Reusable Leakproof Clear Zip Bags for Souvenirs & Samples",
    subtitle: "Keep sand, shells, seeds, and small keepsakes sealed and visible for inspection in your luggage.",
    query: "reusable clear zip storage bags leakproof travel souvenirs",
    cta: "See Clear Travel Bags →",
    icon: "package",
  },
  guitarCase: {
    title: "Padded Airline Guitar Gig Bag & Hard Case",
    subtitle: "Protective gig bag or hard case sized for cabin stowage or checked-baggage handling.",
    query: "guitar hard case airline travel padded gig bag",
    cta: "See Guitar Travel Cases →",
    badge: "Musician Pick",
    icon: "scale",
  },
  violinCase: {
    title: "Lightweight Hard Violin Case with Backpack Straps",
    subtitle: "Slim suspension case that fits overhead bins and keeps your violin safe in transit.",
    query: "lightweight hard violin case backpack straps travel",
    cta: "See Violin Travel Cases →",
    badge: "Musician Pick",
    icon: "scale",
  },
  dogTravelKit: {
    title: "Collapsible Dog Travel Bowl & Portable Water Bottle",
    subtitle: "Keep your dog hydrated at the gate and on layovers with a leakproof bottle and fold-flat bowl.",
    query: "collapsible dog travel bowl portable water bottle",
    cta: "See Dog Travel Gear →",
    icon: "package",
  },
  campingDryBag: {
    title: "Waterproof Compression Dry Bags for Camping Gear",
    subtitle: "Compress tents, sleeping bags, and outdoor gear to save luggage space and keep it dry.",
    query: "waterproof compression dry bag camping gear travel",
    cta: "See Camping Dry Bags →",
    icon: "package",
  },
  gunCase: {
    title: "Lockable Hard-Sided Firearm Travel Case (Checked Bag)",
    subtitle: "Airline travel requires unloaded firearms in a locked hard-sided container; check your airline's rules.",
    query: "lockable hard sided gun case airline travel",
    cta: "See Firearm Travel Cases →",
    icon: "lock",
  },
  ammoCase: {
    title: "Lockable Ammo Storage Box for Checked Baggage",
    subtitle: "Sturdy lockable box keeps ammunition in its original or approved packaging in checked bags.",
    query: "lockable ammo storage box",
    cta: "See Ammo Storage Boxes →",
    icon: "lock",
  },
  filmShield: {
    title: "X-Ray Film Shield Protective Bag",
    subtitle: "Protects undeveloped film if you can't get a hand inspection; ask TSA to hand-check film first.",
    query: "film x-ray protection bag lead lined",
    cta: "See Film Shield Bags →",
    icon: "shield",
  },
  handheldFan: {
    title: "Rechargeable Handheld Mini Travel Fan",
    subtitle: "USB-C rechargeable personal fan for hot gate areas and stuffy cabins.",
    query: "rechargeable handheld mini fan travel usb c",
    cta: "See Handheld Fans →",
    icon: "battery",
  },
  massageGunCase: {
    title: "Hard Travel Case for Massage Gun",
    subtitle: "Protects your massage gun and attachments; keep its lithium battery in your carry-on.",
    query: "massage gun hard travel case",
    cta: "See Massage Gun Cases →",
    icon: "package",
  },
  travelTripod: {
    title: "Compact Travel Tripod & Selfie Stick with Bluetooth Remote",
    subtitle: "Folds small enough for a carry-on and doubles as a selfie stick for trip photos.",
    query: "compact travel tripod selfie stick bluetooth remote",
    cta: "See Travel Tripods →",
    badge: "Travel Pick",
    icon: "package",
  },
  smartLuggage: {
    title: "Carry-On Luggage with Removable USB Battery Port",
    subtitle: "Airlines require smart-bag batteries to be removable; choose a carry-on built for that.",
    query: "carry on luggage removable battery usb port",
    cta: "See Smart Carry-Ons →",
    icon: "scale",
  },
  travelRouter: {
    title: "Portable Travel Wi-Fi Router & Hotspot",
    subtitle: "Turn hotel or airport Wi-Fi into a private, secure network for all your devices.",
    query: "portable travel wifi router",
    cta: "See Travel Routers →",
    icon: "battery",
  },
  hearingAidCase: {
    title: "Hearing Aid Travel Case & Portable Dryer",
    subtitle: "Keeps hearing aids dry, protected, and easy to find during security screening.",
    query: "hearing aid travel case portable dryer",
    cta: "See Hearing Aid Cases →",
    icon: "pill",
  },
  crutchPads: {
    title: "Crutch Pads & Hand Grip Covers",
    subtitle: "Soft underarm pads and grips make long airport walks on crutches more comfortable.",
    query: "crutch pads hand grips underarm cushions",
    cta: "See Crutch Pads →",
    icon: "pill",
  },
  wheelchairBag: {
    title: "Wheelchair Travel Bag & Gate-Check Cover",
    subtitle: "Protects your wheelchair from scratches and lost parts when it is gate-checked.",
    query: "wheelchair travel bag airline gate check cover",
    cta: "See Wheelchair Travel Bags →",
    icon: "scale",
  },
  cpapBag: {
    title: "CPAP Travel Bag (Carry-On Size)",
    subtitle: "Padded carry-on case for your CPAP machine, mask, and tubing; medical devices don't count toward carry-on limits on most airlines.",
    query: "cpap travel bag carry on",
    cta: "See CPAP Travel Bags →",
    icon: "pill",
  },
  pocBag: {
    title: "Portable Oxygen Concentrator Carry Case & Backpack",
    subtitle: "Carry your POC and spare batteries hands-free through the airport and onboard.",
    query: "portable oxygen concentrator carry case backpack",
    cta: "See POC Carry Cases →",
    icon: "pill",
  },
  soapCase: {
    title: "Leakproof Travel Soap Case",
    subtitle: "Keeps bar soap and shampoo bars dry and contained, and solids skip the 3-1-1 liquids rule.",
    query: "travel soap case container leakproof",
    cta: "See Travel Soap Cases →",
    icon: "package",
  },
  periodPouch: {
    title: "Discreet Travel Period Pouch & Organizer",
    subtitle: "Small zip pouch keeps tampons, pads, and spares together and easy to grab in flight.",
    query: "travel tampon case pouch discreet period organizer",
    cta: "See Period Travel Pouches →",
    icon: "package",
  },
  toothbrushCover: {
    title: "Ventilated Travel Toothbrush Case",
    subtitle: "Hygienic vented case keeps a manual toothbrush clean inside your toiletry bag.",
    query: "travel toothbrush case holder ventilated",
    cta: "See Toothbrush Cases →",
    icon: "package",
  },
  travelWipes: {
    title: "Travel-Size Individually Wrapped Wet Wipes",
    subtitle: "Wipe down tray tables and hands in flight; wipes aren't a liquid, so no 3-1-1 bag needed.",
    query: "travel size wet wipes individually wrapped",
    cta: "See Travel Wipes →",
    icon: "package",
  },
  skiBag: {
    title: "Padded Wheeled Ski & Snowboard Travel Bag",
    subtitle: "Protects skis, boards, and boots from baggage handling and usually counts as one checked item.",
    query: "padded wheeled ski snowboard travel bag",
    cta: "See Ski & Snowboard Bags →",
    badge: "Checked Bag Saver",
    icon: "scale",
  },
  skateGuards: {
    title: "Ice Skate Blade Guards & Soakers",
    subtitle: "Protect blades and luggage when packing skates; hard guards are a must for checked bags.",
    query: "ice skate blade guards soakers",
    cta: "See Skate Guards →",
    icon: "lock",
  },
  paddleBag: {
    title: "Pickleball Paddle Bag & Travel Backpack",
    subtitle: "Padded paddle sleeve and backpack that fits as a carry-on or personal item.",
    query: "pickleball paddle bag backpack",
    cta: "See Paddle Bags →",
    icon: "scale",
  },
  hockeyBag: {
    title: "Hockey Stick & Equipment Travel Bag",
    subtitle: "Long stick bag plus gear storage built for checked sports equipment.",
    query: "hockey stick bag equipment travel",
    cta: "See Hockey Travel Bags →",
    icon: "scale",
  },
  knittingKit: {
    title: "Bamboo Circular Knitting Needles & Travel Case",
    subtitle: "Keep knitting in flight with bamboo circular needles; leave scissors with blades over 4 inches at home.",
    query: "bamboo circular knitting needles set travel case",
    cta: "See Knitting Travel Kits →",
    icon: "package",
  },
  sewingKit: {
    title: "Compact Travel Sewing Kit",
    subtitle: "Pocket-size kit for quick repairs on the road; pack any long scissors in checked bags.",
    query: "compact travel sewing kit",
    cta: "See Travel Sewing Kits →",
    icon: "package",
  },
  hoverboardBag: {
    title: "Hoverboard Carrying Bag (for Shipping or Road Trips)",
    subtitle: "Hoverboards can't fly on most airlines, so protect yours for shipping or the drive instead.",
    query: "hoverboard carrying bag",
    cta: "See Hoverboard Bags →",
    icon: "package",
  },
  bearSafety: {
    title: "Bear Bell & Bear-Resistant Food Canister",
    subtitle: "Bear spray can't fly, so pack these for the trail and buy spray at your destination.",
    query: "bear bell bear resistant food canister hiking",
    cta: "See Bear Safety Gear →",
    icon: "package",
  },
  glowSticks: {
    title: "Reusable LED Glow Sticks & Light-Up Party Favors",
    subtitle: "Fireworks are banned on planes; flameless LED lights are a safe way to celebrate on arrival.",
    query: "reusable led glow sticks light up party favors",
    cta: "See LED Party Lights →",
    icon: "package",
  },
  arcLighter: {
    title: "USB Rechargeable Flameless Arc Lighter",
    subtitle: "No fluid to refill; battery lighters go in your carry-on with the safety cap on, never in checked bags.",
    query: "usb rechargeable flameless arc lighter",
    cta: "See Arc Lighters →",
    icon: "battery",
  },
  sleepKit: {
    title: "Contoured Sleep Mask & Noise-Reducing Earplugs",
    subtitle: "Relax and sleep through long flights with a blackout eye mask and soft earplugs.",
    query: "contoured sleep mask noise reducing earplugs travel",
    cta: "See Travel Sleep Kits →",
    badge: "Travel Pick",
    icon: "package",
  },
  nasalSaline: {
    title: "Travel-Size Saline Nasal Spray",
    subtitle: "Keeps your nose moist in dry cabin air; bottles under 3.4 oz go in your 3-1-1 bag.",
    query: "travel size saline nasal spray",
    cta: "See Saline Nasal Sprays →",
    icon: "pill",
  },
  powderBottle: {
    title: "Refillable Travel Powder Bottles (Under 12 oz)",
    subtitle: "Decant baby or body powder into small bottles to skip extra screening for powders over 12 oz.",
    query: "refillable travel powder bottle container",
    cta: "See Travel Powder Bottles →",
    icon: "shield",
  },
  lipBalm: {
    title: "SPF Moisturizing Lip Balm Multipack",
    subtitle: "Protects lips from dry cabin air; solid balm doesn't count toward your 3-1-1 liquids.",
    query: "spf moisturizing lip balm multipack",
    cta: "See Lip Balms →",
    icon: "package",
  },
  polishRemoverPads: {
    title: "Nail Polish Remover Pads (Spill-Free)",
    subtitle: "Pre-soaked pads in a sealed tub avoid leaking bottles in your toiletry bag.",
    query: "nail polish remover pads travel",
    cta: "See Remover Pads →",
    icon: "shield",
  },
  golfTravelBag: {
    title: "Padded Golf Travel Bag with Wheels",
    subtitle: "Protects clubs, balls, and shoes as one checked item on most airlines.",
    query: "golf travel bag padded wheels airline",
    cta: "See Golf Travel Bags →",
    icon: "scale",
  },
  toolCase: {
    title: "Hard Power Tool Carrying Case",
    subtitle: "Keeps cordless tools protected in checked bags; spare lithium batteries go in your carry-on.",
    query: "hard power tool carrying case",
    cta: "See Tool Cases →",
    icon: "lock",
  },
  giftBags: {
    title: "Reusable Fabric Gift Bags (Assorted Sizes)",
    subtitle: "TSA may unwrap wrapped gifts, so pack presents in open-top gift bags and wrap them after you land.",
    query: "reusable fabric gift bags assorted sizes drawstring",
    cta: "See Reusable Gift Bags →",
    badge: "Holiday Pick",
    icon: "package",
  },
} as const satisfies Record<string, AffiliateCategoryCard>;

/** Direct 1:1 mapping for item slugs -> exact relevant affiliate product. */
export const EXACT_ITEM_PRODUCTS: Record<string, AffiliateCategoryCard> = {
  // Perfumes & Liquids
  perfume: PRODUCT_PRESETS.perfumeAtomizer,
  cologne: PRODUCT_PRESETS.perfumeAtomizer,
  sunscreen: AFFILIATE_CARDS.liquids,
  lotion: AFFILIATE_CARDS.liquids,
  shampoo: AFFILIATE_CARDS.liquids,
  conditioner: AFFILIATE_CARDS.liquids,
  "dry-shampoo": AFFILIATE_CARDS.liquids,
  "face-wash": AFFILIATE_CARDS.liquids,
  deodorant: AFFILIATE_CARDS.liquids,
  mouthwash: AFFILIATE_CARDS.liquids,
  toothpaste: AFFILIATE_CARDS.liquids,
  "shaving-cream": AFFILIATE_CARDS.liquids,
  "hand-sanitizer": AFFILIATE_CARDS.liquids,
  "beard-oil": AFFILIATE_CARDS.liquids,
  "baby-lotion": AFFILIATE_CARDS.liquids,
  "hair-gel": AFFILIATE_CARDS.liquids,
  "hair-spray": AFFILIATE_CARDS.liquids,
  "nail-polish": AFFILIATE_CARDS.liquids,
  "aerosol-insect-repellent": AFFILIATE_CARDS.liquids,
  "bug-spray": AFFILIATE_CARDS.liquids,

  // Batteries & Power Banks
  "aaa-batteries": PRODUCT_PRESETS.batteryCase,
  "aa-batteries": PRODUCT_PRESETS.batteryCase,
  "camera-batteries": PRODUCT_PRESETS.batteryCase,
  "camera-battery": PRODUCT_PRESETS.batteryCase,
  "coin-cell-batteries": PRODUCT_PRESETS.batteryCase,
  "rechargeable-batteries": PRODUCT_PRESETS.batteryCase,
  "lithium-batteries": PRODUCT_PRESETS.batteryCase,
  "battery-pack": AFFILIATE_CARDS.electronics,
  "portable-charger": AFFILIATE_CARDS.electronics,
  "power-bank": AFFILIATE_CARDS.electronics,

  // Electronics & Gadgets
  airpods: PRODUCT_PRESETS.airplaneAudio,
  earbuds: PRODUCT_PRESETS.airplaneAudio,
  headphones: PRODUCT_PRESETS.headphoneCase,
  airtag: PRODUCT_PRESETS.airtagHolder,
  "bluetooth-speaker": PRODUCT_PRESETS.speakerCase,
  drone: PRODUCT_PRESETS.droneCase,
  laptop: PRODUCT_PRESETS.laptopSleeve,
  ipad: PRODUCT_PRESETS.tabletSleeve,
  tablet: PRODUCT_PRESETS.tabletSleeve,
  "e-reader": PRODUCT_PRESETS.tabletSleeve,
  "laptop-charger": PRODUCT_PRESETS.travelAdapter,
  "phone-charger": PRODUCT_PRESETS.travelAdapter,
  "extension-cord": PRODUCT_PRESETS.travelAdapter,
  smartphone: PRODUCT_PRESETS.phoneMount,
  smartwatch: PRODUCT_PRESETS.watchCharger,
  watch: PRODUCT_PRESETS.watchCharger,
  "metal-watch": PRODUCT_PRESETS.watchCharger,
  "electric-toothbrush": PRODUCT_PRESETS.toothbrushCase,
  "electric-kettle": PRODUCT_PRESETS.travelKettle,
  vape: PRODUCT_PRESETS.vapeCase,
  "e-cigarette": PRODUCT_PRESETS.vapeCase,

  // Grooming & Beauty
  "beard-trimmer": PRODUCT_PRESETS.trimmerCase,
  "electric-razor": PRODUCT_PRESETS.trimmerCase,
  "hair-clippers": PRODUCT_PRESETS.trimmerCase,
  "hair-straightener": PRODUCT_PRESETS.hairToolPouch,
  "curling-iron": PRODUCT_PRESETS.hairToolPouch,
  "hair-dryer": PRODUCT_PRESETS.hairToolPouch,
  makeup: PRODUCT_PRESETS.makeupBag,
  "makeup-brushes": PRODUCT_PRESETS.makeupBag,
  lipstick: PRODUCT_PRESETS.makeupBag,
  mascara: PRODUCT_PRESETS.makeupBag,
  "nail-clippers": PRODUCT_PRESETS.manicureKit,
  tweezers: PRODUCT_PRESETS.manicureKit,
  "disposable-razor": PRODUCT_PRESETS.razorCase,
  "safety-razor": PRODUCT_PRESETS.razorCase,
  razor: PRODUCT_PRESETS.razorCase,
  "razor-blades": PRODUCT_PRESETS.razorCase,
  "straight-razor": PRODUCT_PRESETS.razorCase,

  // Clothing, Footwear & Jewelry
  suit: PRODUCT_PRESETS.garmentBag,
  "wedding-dress": PRODUCT_PRESETS.garmentBag,
  shoes: PRODUCT_PRESETS.shoeBags,
  sneakers: PRODUCT_PRESETS.shoeBags,
  boots: PRODUCT_PRESETS.shoeBags,
  jewelry: PRODUCT_PRESETS.jewelryBox,
  "costume-jewelry": PRODUCT_PRESETS.jewelryBox,
  "diamond-necklace": PRODUCT_PRESETS.jewelryBox,
  "gold-ring": PRODUCT_PRESETS.jewelryBox,
  umbrella: PRODUCT_PRESETS.travelUmbrella,
  belt: PRODUCT_PRESETS.tsaBelt,

  // Documents
  passport: PRODUCT_PRESETS.passportWallet,
  "boarding-pass": PRODUCT_PRESETS.passportWallet,
  "drivers-license": PRODUCT_PRESETS.passportWallet,
  cash: PRODUCT_PRESETS.passportWallet,
  "gift-cards": PRODUCT_PRESETS.passportWallet,
  "travel-insurance": PRODUCT_PRESETS.passportWallet,

  // Medicine & Health
  "contact-lens-solution": PRODUCT_PRESETS.contactLensKit,
  "contact-lenses": PRODUCT_PRESETS.contactLensKit,
  "eye-drops": PRODUCT_PRESETS.contactLensKit,
  epipen: PRODUCT_PRESETS.insulinCooler,
  insulin: PRODUCT_PRESETS.insulinCooler,
  "insulin-syringes": PRODUCT_PRESETS.insulinCooler,
  syringes: PRODUCT_PRESETS.insulinCooler,
  "liquid-medicine": PRODUCT_PRESETS.insulinCooler,
  inhaler: PRODUCT_PRESETS.inhalerCase,
  acetaminophen: AFFILIATE_CARDS.medicine,
  ibuprofen: AFFILIATE_CARDS.medicine,
  "cough-syrup": AFFILIATE_CARDS.medicine,
  "prescription-medicine": AFFILIATE_CARDS.medicine,
  "prescription-pills": AFFILIATE_CARDS.medicine,
  vitamins: AFFILIATE_CARDS.medicine,
  "pet-medication": AFFILIATE_CARDS.medicine,
  "cbd-oil": AFFILIATE_CARDS.medicine,
  "first-aid-kit": PRODUCT_PRESETS.firstAidPouch,
  "face-mask": PRODUCT_PRESETS.firstAidPouch,
  thermometer: PRODUCT_PRESETS.firstAidPouch,
  "heating-pad": PRODUCT_PRESETS.firstAidPouch,
  "ice-pack": PRODUCT_PRESETS.firstAidPouch,
  creatine: PRODUCT_PRESETS.firstAidPouch,

  // Baby & Pets
  "baby-formula": PRODUCT_PRESETS.babyCooler,
  "baby-milk": PRODUCT_PRESETS.babyCooler,
  "breast-milk": PRODUCT_PRESETS.babyCooler,
  formula: PRODUCT_PRESETS.babyCooler,
  "baby-wipes": PRODUCT_PRESETS.babyOrganizer,
  diapers: PRODUCT_PRESETS.babyOrganizer,
  "baby-toy": PRODUCT_PRESETS.babyOrganizer,
  "breast-pump": PRODUCT_PRESETS.babyOrganizer,
  stroller: PRODUCT_PRESETS.strollerBag,
  "collapsible-stroller": PRODUCT_PRESETS.strollerBag,
  "car-seat": PRODUCT_PRESETS.strollerBag,
  "pet-carrier": PRODUCT_PRESETS.petCarrier,
  fish: PRODUCT_PRESETS.petCarrier,
  leash: PRODUCT_PRESETS.petCarrier,
  "dog-food": PRODUCT_PRESETS.foodContainers,
  "cat-food": PRODUCT_PRESETS.foodContainers,

  // Sports, Camping & Tools
  "golf-clubs": AFFILIATE_CARDS.luggage,
  bicycle: AFFILIATE_CARDS.luggage,
  "bowling-ball": AFFILIATE_CARDS.luggage,
  skateboard: AFFILIATE_CARDS.luggage,
  "tennis-racket": AFFILIATE_CARDS.luggage,
  "hiking-poles": AFFILIATE_CARDS.luggage,
  "trekking-poles": AFFILIATE_CARDS.luggage,
  "fishing-rod": AFFILIATE_CARDS.luggage,
  "sleeping-bag": AFFILIATE_CARDS.luggage,
  "bicycle-helmet": PRODUCT_PRESETS.helmetBag,
  "yoga-mat": PRODUCT_PRESETS.yogaMat,
  "baseball-bat": AFFILIATE_CARDS.security,
  knife: AFFILIATE_CARDS.security,
  "pocket-knife": AFFILIATE_CARDS.security,
  "swiss-army-knife": AFFILIATE_CARDS.security,
  "utility-knife": AFFILIATE_CARDS.security,
  "multi-tool": AFFILIATE_CARDS.security,
  hammer: AFFILIATE_CARDS.security,
  screwdriver: AFFILIATE_CARDS.security,
  scissors: AFFILIATE_CARDS.security,
  corkscrew: AFFILIATE_CARDS.security,
  "pepper-spray": AFFILIATE_CARDS.security,
  lock: AFFILIATE_CARDS.security,
  "tent-pegs": AFFILIATE_CARDS.security,
  "tent-stakes": AFFILIATE_CARDS.security,
  "camping-stove": AFFILIATE_CARDS.security,
  "propane-canister": AFFILIATE_CARDS.security,
  lighter: PRODUCT_PRESETS.smokeCase,
  "torch-lighter": PRODUCT_PRESETS.smokeCase,
  matches: PRODUCT_PRESETS.smokeCase,
  matchbox: PRODUCT_PRESETS.smokeCase,
  cigarettes: PRODUCT_PRESETS.smokeCase,
  cigars: PRODUCT_PRESETS.smokeCase,
  hookah: PRODUCT_PRESETS.smokeCase,

  // Bottles, Fragile Glass & Household
  wine: PRODUCT_PRESETS.bottleSleeves,
  "wine-bottle": PRODUCT_PRESETS.bottleSleeves,
  whiskey: PRODUCT_PRESETS.bottleSleeves,
  beer: PRODUCT_PRESETS.bottleSleeves,
  "glass-bottle": PRODUCT_PRESETS.bottleSleeves,
  "cooking-oil": PRODUCT_PRESETS.bottleSleeves,
  "olive-oil": PRODUCT_PRESETS.bottleSleeves,
  "snow-globe": PRODUCT_PRESETS.bottleSleeves,
  candles: PRODUCT_PRESETS.bottleSleeves,
  mug: PRODUCT_PRESETS.bottleSleeves,
  "picture-frame": PRODUCT_PRESETS.bottleSleeves,
  "christmas-gifts": PRODUCT_PRESETS.giftBags,

  // Drinks & Food
  "water-bottle": PRODUCT_PRESETS.waterBottle,
  soda: PRODUCT_PRESETS.waterBottle,
  juice: PRODUCT_PRESETS.waterBottle,
  "energy-drink": PRODUCT_PRESETS.waterBottle,
  ice: PRODUCT_PRESETS.waterBottle,
  apples: PRODUCT_PRESETS.foodContainers,
  "baby-food": PRODUCT_PRESETS.foodContainers,
  bananas: PRODUCT_PRESETS.foodContainers,
  "beef-jerky": PRODUCT_PRESETS.foodContainers,
  candy: PRODUCT_PRESETS.foodContainers,
  "canned-food": PRODUCT_PRESETS.foodContainers,
  chips: PRODUCT_PRESETS.foodContainers,
  chocolate: PRODUCT_PRESETS.foodContainers,
  "chocolate-bar": PRODUCT_PRESETS.foodContainers,
  cookies: PRODUCT_PRESETS.foodContainers,
  "fresh-fruits": PRODUCT_PRESETS.foodContainers,
  fruit: PRODUCT_PRESETS.foodContainers,
  "hot-sauce": PRODUCT_PRESETS.foodContainers,
  nuts: PRODUCT_PRESETS.foodContainers,
  "peanut-butter": PRODUCT_PRESETS.foodContainers,
  pizza: PRODUCT_PRESETS.foodContainers,
  "protein-bar": PRODUCT_PRESETS.foodContainers,
  "protein-bars": PRODUCT_PRESETS.foodContainers,
  "protein-powder": PRODUCT_PRESETS.foodContainers,
  sandwich: PRODUCT_PRESETS.foodContainers,
  "tea-bags": PRODUCT_PRESETS.foodContainers,

  // Added Dec 2026: newer items that fell back to the default or a generic category card.
  // Food
  bread: PRODUCT_PRESETS.foodContainers,
  cake: PRODUCT_PRESETS.cakeCarrier,
  cheese: PRODUCT_PRESETS.coolerBag,
  eggs: PRODUCT_PRESETS.foodContainers,
  "ground-coffee": PRODUCT_PRESETS.travelCoffee,
  gum: PRODUCT_PRESETS.pressureEarplugs,
  "ice-cream": PRODUCT_PRESETS.coolerBag,
  jam: PRODUCT_PRESETS.bottleSleeves,
  "maple-syrup": PRODUCT_PRESETS.bottleSleeves,
  nutella: PRODUCT_PRESETS.bottleSleeves,
  "raw-meat": PRODUCT_PRESETS.coolerBag,
  vegetables: PRODUCT_PRESETS.foodContainers,
  "dry-ice": PRODUCT_PRESETS.coolerBag,

  // Pets
  dog: PRODUCT_PRESETS.petCarrier,
  "service-dog": PRODUCT_PRESETS.dogTravelKit,

  // Camping & Household
  tent: PRODUCT_PRESETS.campingDryBag,
  backpack: PRODUCT_PRESETS.personalItemBackpack,
  blanket: PRODUCT_PRESETS.travelBlanket,
  pillow: PRODUCT_PRESETS.travelPillow,
  "cremated-remains": PRODUCT_PRESETS.travelUrn,
  guitar: PRODUCT_PRESETS.guitarCase,
  violin: PRODUCT_PRESETS.violinCase,
  plants: PRODUCT_PRESETS.souvenirBags,
  sand: PRODUCT_PRESETS.souvenirBags,
  seashells: PRODUCT_PRESETS.souvenirBags,
  seeds: PRODUCT_PRESETS.souvenirBags,

  // Electronics
  "camera-film": PRODUCT_PRESETS.filmShield,
  "e-bike-battery": PRODUCT_PRESETS.droneCase,
  flashlight: PRODUCT_PRESETS.batteryCase,
  "handheld-fan": PRODUCT_PRESETS.handheldFan,
  "massage-gun": PRODUCT_PRESETS.massageGunCase,
  "selfie-stick": PRODUCT_PRESETS.travelTripod,
  tripod: PRODUCT_PRESETS.travelTripod,
  "smart-luggage": PRODUCT_PRESETS.smartLuggage,
  "wifi-router": PRODUCT_PRESETS.travelRouter,

  // Drinks, tobacco & vaping
  "duty-free-alcohol": PRODUCT_PRESETS.bottleSleeves,
  "zamzam-water": PRODUCT_PRESETS.bottleSleeves,
  thermos: PRODUCT_PRESETS.waterBottle,
  tobacco: PRODUCT_PRESETS.smokeCase,
  "vape-juice": AFFILIATE_CARDS.liquids,

  // Health, mobility & medical devices
  "hearing-aids": PRODUCT_PRESETS.hearingAidCase,
  crutches: PRODUCT_PRESETS.crutchPads,
  wheelchair: PRODUCT_PRESETS.wheelchairBag,
  "cpap-machine": PRODUCT_PRESETS.cpapBag,
  "portable-oxygen-concentrator": PRODUCT_PRESETS.pocBag,
  "insulin-pump": PRODUCT_PRESETS.insulinCooler,
  ozempic: PRODUCT_PRESETS.insulinCooler,

  // Personal care
  "bar-soap": PRODUCT_PRESETS.soapCase,
  "nail-file": PRODUCT_PRESETS.manicureKit,
  "bobby-pins": PRODUCT_PRESETS.makeupBag,
  tampons: PRODUCT_PRESETS.periodPouch,
  toothbrush: PRODUCT_PRESETS.toothbrushCover,
  "wet-wipes": PRODUCT_PRESETS.travelWipes,

  // Sports
  "ski-equipment": PRODUCT_PRESETS.skiBag,
  snowboard: PRODUCT_PRESETS.skiBag,
  "ice-skates": PRODUCT_PRESETS.skateGuards,
  "pickleball-paddle": PRODUCT_PRESETS.paddleBag,
  "hockey-stick": PRODUCT_PRESETS.hockeyBag,

  // Tools & regulated items
  firearms: PRODUCT_PRESETS.gunCase,
  ammunition: PRODUCT_PRESETS.ammoCase,
  "knitting-needles": PRODUCT_PRESETS.knittingKit,
  "sewing-kit": PRODUCT_PRESETS.sewingKit,

  // Last 12 items: each now has its own product. Banned items get a legal, related alternative.
  hoverboard: PRODUCT_PRESETS.hoverboardBag,
  "bear-spray": PRODUCT_PRESETS.bearSafety,
  fireworks: PRODUCT_PRESETS.glowSticks,
  "lighter-fluid": PRODUCT_PRESETS.arcLighter,
  marijuana: PRODUCT_PRESETS.sleepKit,
  "nasal-spray": PRODUCT_PRESETS.nasalSaline,
  "pill-organizer": AFFILIATE_CARDS.medicine,
  "baby-powder": PRODUCT_PRESETS.powderBottle,
  "lip-balm": PRODUCT_PRESETS.lipBalm,
  "nail-polish-remover": PRODUCT_PRESETS.polishRemoverPads,
  "golf-balls": PRODUCT_PRESETS.golfTravelBag,
  "power-tools": PRODUCT_PRESETS.toolCase,
};

/** Keys are lowercase category strings from item JSON data. */
export const CATEGORY_AFFILIATE_MAP: Record<string, AffiliateCategoryCard> = {
  liquids: AFFILIATE_CARDS.liquids,
  toiletries: AFFILIATE_CARDS.liquids,
  "personal-care": AFFILIATE_CARDS.liquids,
  beauty: AFFILIATE_CARDS.liquids,

  electronics: AFFILIATE_CARDS.electronics,
  batteries: AFFILIATE_CARDS.electronics,
  "power-banks": AFFILIATE_CARDS.electronics,

  luggage: AFFILIATE_CARDS.luggage,
  bags: AFFILIATE_CARDS.luggage,
  sports: AFFILIATE_CARDS.luggage,
  sporting: AFFILIATE_CARDS.luggage,

  medicine: AFFILIATE_CARDS.medicine,
  health: AFFILIATE_CARDS.medicine,
  medical: AFFILIATE_CARDS.medicine,

  tools: AFFILIATE_CARDS.security,
  sharp: AFFILIATE_CARDS.security,
  weapons: AFFILIATE_CARDS.security,
  flammables: AFFILIATE_CARDS.security,

  // Added Dec 2026: categories that had no card and fell back to packing cubes.
  food: PRODUCT_PRESETS.foodContainers,
  snacks: PRODUCT_PRESETS.foodContainers,
  baby: PRODUCT_PRESETS.babyOrganizer,
  pets: PRODUCT_PRESETS.petCarrier,
  camping: PRODUCT_PRESETS.campingDryBag,
  household: PRODUCT_PRESETS.bottleSleeves,
  documents: PRODUCT_PRESETS.passportWallet,
  jewelry: PRODUCT_PRESETS.jewelryBox,
};

export const DEFAULT_AFFILIATE_CARD: AffiliateCategoryCard = AFFILIATE_CARDS.default;

function pickIconForProduct(title: string, search: string, category: string): AffiliateCategoryCard["icon"] {
  const txt = `${title} ${search} ${category}`.toLowerCase();
  if (/lock|knife|blade|razor|tool|security/.test(txt)) return "lock";
  if (/medicine|pill|medical|insulin|melatonin|contact|inhaler|first aid/.test(txt)) return "pill";
  if (/scale|luggage|stroller|pet carrier|garment|weight|dumbbell|resistance/.test(txt)) return "scale";
  if (/battery|power bank|charger|kindle|camera|drone|switch|adapter|electronics/.test(txt)) return "battery";
  if (/liquid|bottle|3-1-1|perfume|shampoo|toiletry|honey|spice|water bottle/.test(txt)) return "shield";
  return "package";
}

/**
 * Resolves the exact affiliate recommendation card for an item:
 *   1. Custom `item.affiliateLinks[0]` from the item JSON (if curated)
 *   2. Exact slug match in `EXACT_ITEM_PRODUCTS` (all 210 items covered)
 *   3. Normalized category mapping (`CATEGORY_AFFILIATE_MAP`)
 *   4. Default Travel Essentials fallback
 */
export function resolveAffiliateCard(params: {
  category: string;
  slug: string;
  itemName?: string;
  keywords?: string[];
  affiliateLinks?: AffiliateProductSource[];
}): AffiliateCategoryCard {
  const { category, slug, affiliateLinks } = params;

  // 1. Custom item-curated affiliate product from JSON
  if (affiliateLinks && affiliateLinks.length > 0) {
    const custom = affiliateLinks[0];
    const query = (custom.search && custom.search.trim().length > 0)
      ? custom.search.trim()
      : custom.title.replace(/[()—–]/g, " ").trim();
    return {
      title: custom.title,
      subtitle: custom.why,
      query,
      cta: "View Product on Amazon →",
      badge: custom.badge ?? "Travel Pick",
      icon: pickIconForProduct(custom.title, query, category),
    };
  }

  // 2. Direct exact item product match by slug
  const cleanSlug = (slug || "").toLowerCase().trim();
  if (EXACT_ITEM_PRODUCTS[cleanSlug]) {
    return EXACT_ITEM_PRODUCTS[cleanSlug];
  }

  // 3. Normalized category mapping fallback
  const categoryKey = (category || "").toLowerCase().trim().replace(/\s+/g, "-");
  if (CATEGORY_AFFILIATE_MAP[categoryKey]) {
    return CATEGORY_AFFILIATE_MAP[categoryKey];
  }

  // 4. Universal fallback
  return DEFAULT_AFFILIATE_CARD;
}

/** Builds a clean Amazon US OneLink Search URL with associate tracking tag. */
export function buildAffiliateCategoryUrl(query: string, tag = AMAZON_TAG): string {
  return `https://www.${AMAZON_DOMAIN}/s?k=${encodeURIComponent(query)}&tag=${tag}`;
}
