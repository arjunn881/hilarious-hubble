/**
 * Items that share a search intent with another item page (singular/plural,
 * brand vs generic, UK vs US term). Instead of merging or redirecting them,
 * each page states its own angle and links to its sibling, so searchers and
 * Google can tell the pages apart.
 *
 * English only: localized pages skip this block until it is translated.
 */

export interface ItemVariant {
  /** What this page specifically covers, in one or two sentences. */
  angle: string;
  /** Sibling pages and how they differ from this one. */
  compare: Array<{ slug: string; label: string; note: string }>;
}

export const ITEM_VARIANTS: Record<string, ItemVariant> = {
  "protein-bar": {
    angle: "This page is about a single protein bar as a flight snack: a solid food that goes through security in your carry-on or pocket without being unpacked at most US checkpoints.",
    compare: [{ slug: "protein-bars", label: "Protein bars", note: "packing a box or multipack for a longer trip, including checked bags and customs" }],
  },
  "protein-bars": {
    angle: "This page is about packing protein bars in bulk, such as a box for a long trip or a training camp, where checked-bag space and arrival customs matter more than the checkpoint.",
    compare: [{ slug: "protein-bar", label: "Protein bar", note: "a single bar as an in-flight snack" }],
  },
  "camera-battery": {
    angle: "This page covers the battery installed in your camera. A battery inside the device is treated as part of the camera, so the camera itself can be packed with it fitted.",
    compare: [{ slug: "camera-batteries", label: "Camera batteries", note: "spare batteries, which must stay in carry-on bags with the terminals protected" }],
  },
  "camera-batteries": {
    angle: "This page covers spare camera batteries carried loose. Spares are never allowed in checked bags; keep each one in its own case or tape the terminals.",
    compare: [{ slug: "camera-battery", label: "Camera battery", note: "the battery installed in your camera" }],
  },
  "tent-pegs": {
    angle: "Tent pegs is the UK and Australian term, so this page focuses on UK and European airports, where pegs are refused in the cabin and must go in the hold.",
    compare: [{ slug: "tent-stakes", label: "Tent stakes", note: "the US term and the TSA rules for US departures" }],
  },
  "tent-stakes": {
    angle: "Tent stakes is the US term, so this page focuses on TSA screening at US airports, where stakes are treated as tools that can be used as weapons and belong in checked bags.",
    compare: [{ slug: "tent-pegs", label: "Tent pegs", note: "the UK term and rules at UK and European airports" }],
  },
  chocolate: {
    angle: "This page covers chocolate in every form, including boxes of gifts, chocolate spreads and liquid chocolate, which count toward the liquids limit.",
    compare: [{ slug: "chocolate-bar", label: "Chocolate bar", note: "a solid bar as a carry-on snack" }],
  },
  "chocolate-bar": {
    angle: "This page is about solid chocolate bars as a carry-on snack. Solid chocolate is not a liquid, so it has no size limit at security.",
    compare: [{ slug: "chocolate", label: "Chocolate", note: "spreads, liquid chocolate and gift boxes" }],
  },
  formula: {
    angle: "This page covers powdered formula. Powder is not a liquid, but containers over 12 oz (350 ml) may get extra screening at TSA checkpoints.",
    compare: [{ slug: "baby-formula", label: "Baby formula", note: "ready-to-feed liquid formula, which is exempt from the 3.4 oz limit" }],
  },
  "baby-formula": {
    angle: "This page covers ready-to-feed and mixed liquid baby formula, which is allowed above 3.4 oz (100 ml) in reasonable quantities if you declare it at screening.",
    compare: [
      { slug: "formula", label: "Formula", note: "powdered formula" },
      { slug: "baby-milk", label: "Baby milk", note: "cow's milk or toddler milk for young children" },
    ],
  },
  "baby-milk": {
    angle: "This page covers cow's milk, plant milk and toddler milk for young children, which TSA allows above 3.4 oz when you travel with the child.",
    compare: [
      { slug: "breast-milk", label: "Breast milk", note: "expressed breast milk, with or without your baby" },
      { slug: "baby-formula", label: "Baby formula", note: "liquid formula" },
    ],
  },
  "breast-milk": {
    angle: "This page covers expressed breast milk, which you can carry in any reasonable quantity even when you're travelling without your baby, with ice packs to keep it cold.",
    compare: [{ slug: "baby-milk", label: "Baby milk", note: "cow's milk and toddler milk" }],
  },
  matches: {
    angle: "This page covers safety matches: one book is allowed on your person, while strike-anywhere matches are banned in every bag.",
    compare: [{ slug: "matchbox", label: "Matchbox", note: "boxes of matches, including souvenir boxes" }],
  },
  matchbox: {
    angle: "This page covers boxes of matches, such as souvenir or restaurant boxes. Only one small box or book of safety matches can travel, carried on your person.",
    compare: [{ slug: "matches", label: "Matches", note: "the difference between safety and strike-anywhere matches" }],
  },
  "power-bank": {
    angle: "This page covers power banks and their watt-hour limits, plus the airlines that now ban using them on board.",
    compare: [
      { slug: "portable-charger", label: "Portable charger", note: "how to read a phone charger's mAh rating and convert it to Wh" },
      { slug: "battery-pack", label: "Battery pack", note: "battery packs for cameras, heated clothing and medical devices" },
    ],
  },
  "portable-charger": {
    angle: "This page is about pocket phone chargers and how to check their capacity: multiply mAh by volts and divide by 1,000 to get watt-hours (10,000 mAh at 3.7 V is 37 Wh).",
    compare: [
      { slug: "power-bank", label: "Power bank", note: "Wh limits and airline in-flight bans" },
      { slug: "battery-pack", label: "Battery pack", note: "packs for cameras, heated clothing and medical devices" },
    ],
  },
  "battery-pack": {
    angle: "This page covers battery packs that power other gear, such as camera grips, heated jackets and CPAP batteries. Larger packs over 100 Wh need airline approval.",
    compare: [
      { slug: "power-bank", label: "Power bank", note: "phone and laptop power banks" },
      { slug: "portable-charger", label: "Portable charger", note: "reading mAh and Wh ratings" },
    ],
  },
  fruit: {
    angle: "This page covers fruit in general, including dried, cut and packaged fruit, which often clears customs where fresh fruit doesn't.",
    compare: [{ slug: "fresh-fruits", label: "Fresh fruits", note: "whole fresh produce and agricultural customs checks" }],
  },
  "fresh-fruits": {
    angle: "This page covers whole fresh fruit. Security has no problem with it, but customs in the US, Australia, Japan and many other countries confiscate it on arrival.",
    compare: [{ slug: "fruit", label: "Fruit", note: "dried, cut and packaged fruit" }],
  },
  knife: {
    angle: "This page covers kitchen knives and fixed blades, which can only travel in checked bags, sheathed or wrapped.",
    compare: [{ slug: "pocket-knife", label: "Pocket knife", note: "folding knives, which have no small-blade exception at TSA" }],
  },
  "pocket-knife": {
    angle: "This page covers folding pocket knives. TSA has no blade-length exception, so even a small folding knife must go in checked bags.",
    compare: [{ slug: "knife", label: "Knife", note: "kitchen knives and fixed blades" }],
  },
  razor: {
    angle: "This page covers razors with removable blades, such as safety and straight razors. The handle can fly in the cabin, but loose blades must be in checked bags.",
    compare: [{ slug: "disposable-razor", label: "Disposable razor", note: "cartridge and disposable razors, which are allowed in carry-on bags" }],
  },
  "disposable-razor": {
    angle: "This page covers disposable and cartridge razors, where the blade can't be easily removed, so they are allowed in carry-on bags.",
    compare: [{ slug: "razor", label: "Razor", note: "safety and straight razors with removable blades" }],
  },
  wine: {
    angle: "This page covers wine as a purchase: duty-free buys, how much you can bring home and the 3.4 oz cabin limit.",
    compare: [{ slug: "wine-bottle", label: "Wine bottle", note: "packing glass bottles in checked bags so they don't break" }],
  },
  "wine-bottle": {
    angle: "This page is about packing wine bottles in checked luggage: wrapping glass and using wine sleeves. Wine under 24% alcohol has no TSA quantity limit in checked bags, though customs allowances still apply.",
    compare: [{ slug: "wine", label: "Wine", note: "duty-free purchases and allowances" }],
  },
  "prescription-medicine": {
    angle: "This page covers all prescription medicine, including liquids, injectables and inhalers, and the paperwork to carry when you fly abroad.",
    compare: [{ slug: "prescription-pills", label: "Prescription pills", note: "tablets, pill organizers and unlabelled pills" }],
  },
  "prescription-pills": {
    angle: "This page covers pills and tablets. TSA doesn't require pills to be in labelled bottles, but some US states and many countries do, so pill organizers are riskier abroad.",
    compare: [{ slug: "prescription-medicine", label: "Prescription medicine", note: "liquid and injectable medicines" }],
  },
  watch: {
    angle: "This page covers watches in general, including expensive watches you should keep in your carry-on rather than checked bags.",
    compare: [
      { slug: "metal-watch", label: "Metal watch", note: "whether a metal watch sets off the metal detector" },
      { slug: "smartwatch", label: "Smartwatch", note: "battery rules for smartwatches" },
    ],
  },
  "metal-watch": {
    angle: "This page is about metal watches at the checkpoint. Heavy metal watches can set off walk-through metal detectors, so many travellers put them in the bin.",
    compare: [{ slug: "watch", label: "Watch", note: "valuable watches and where to pack them" }],
  },
  jewelry: {
    angle: "This page covers fine jewellery: keep it in your carry-on, since airlines limit their liability for valuables in checked bags, and declare new purchases at customs.",
    compare: [{ slug: "costume-jewelry", label: "Costume jewelry", note: "inexpensive pieces and metal detectors" }],
  },
  "costume-jewelry": {
    angle: "This page covers inexpensive costume jewellery, which can go in any bag; the main issue is bulky metal pieces setting off the detector.",
    compare: [{ slug: "jewelry", label: "Jewelry", note: "fine jewellery and customs declarations" }],
  },
  "hiking-poles": {
    angle: "This page covers single hiking poles and walking sticks. TSA allows blunt-tipped hiking poles in the cabin but not sharp-tipped ones, and a cane or walking stick used as a mobility aid is allowed.",
    compare: [{ slug: "trekking-poles", label: "Trekking poles", note: "packing a pair of collapsible poles for a multi-day trek" }],
  },
  "trekking-poles": {
    angle: "This page is about packing a pair of collapsible trekking poles for a hiking trip. Sharp-tipped poles must go in checked bags; blunt-tipped poles can be carried on if your airline allows it.",
    compare: [{ slug: "hiking-poles", label: "Hiking poles", note: "single poles and walking sticks used as mobility aids" }],
  },
  stroller: {
    angle: "This page covers full-size strollers, which you check at the gate or ticket counter for free on most airlines.",
    compare: [{ slug: "collapsible-stroller", label: "Collapsible stroller", note: "compact strollers that may fit in the overhead bin" }],
  },
  "collapsible-stroller": {
    angle: "This page covers compact, fold-flat strollers. Some fit the overhead bin as a carry-on; otherwise they're gate-checked for free.",
    compare: [{ slug: "stroller", label: "Stroller", note: "full-size strollers" }],
  },
  insulin: {
    angle: "This page covers insulin vials and pens, and how to keep them cool. Insulin is allowed in any quantity once declared at screening.",
    compare: [
      { slug: "insulin-syringes", label: "Insulin and syringes", note: "packing a full diabetes kit" },
      { slug: "syringes", label: "Syringes", note: "syringes for other injectable medicines" },
    ],
  },
  "insulin-syringes": {
    angle: "This page is about packing a full diabetes kit: insulin, syringes, pen needles, glucose meter and snacks, together in your carry-on.",
    compare: [{ slug: "insulin", label: "Insulin", note: "insulin vials and pens and keeping them cool" }],
  },
  syringes: {
    angle: "This page covers syringes for injectable medicines other than insulin, such as fertility drugs or B12. Unused syringes are allowed when you carry the medicine with them.",
    compare: [{ slug: "insulin-syringes", label: "Insulin and syringes", note: "diabetes supplies" }],
  },
  "e-cigarette": {
    angle: "This page covers e-cigarettes and pod devices: carry them on you or in the cabin, never in checked bags, and don't use or charge them on board.",
    compare: [{ slug: "vape", label: "Vape", note: "vape mods, tanks and e-liquid under the liquids rule" }],
  },
  vape: {
    angle: "This page covers vape mods, tanks and e-liquid. E-liquid follows the 3.4 oz (100 ml) liquids rule, and the device and spare batteries stay in the cabin.",
    compare: [{ slug: "e-cigarette", label: "E-cigarette", note: "e-cigarettes and pod devices" }],
  },
};
