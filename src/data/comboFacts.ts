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

const CFIA = "Canadian Food Inspection Agency (CFIA)";
const CA_DECLARE = "You must declare all food you bring into Canada, even small amounts, on your CBSA declaration.";
const JP_PPS = "Japan's Plant Protection Station";
const JP_PENALTY = "Skipping the plant quarantine counter can bring up to 3 years in prison or a fine of up to ¥3 million.";

const AU_ALLOWANCE = "The Australian Border Force counts cameras and electronic equipment as general goods: travellers 18 and over can bring up to AUD 900 of them duty free (AUD 450 under 18). Go over and duty and tax apply to the whole item, not just the excess, so declare it and keep the receipt.";
const US_APHIS = "USDA APHIS";
const US_DECLARE = "Travellers entering the United States must declare all agricultural products; if you declare an item that turns out not to be allowed, it is taken but you face no penalty.";
const RYANAIR_PED = "Ryanair allows up to 15 personal electronic devices per passenger in the cabin, including laptops, tablets and handheld game consoles. You can bring up to 2 power banks of up to 100 Wh each, on your person or in the under-seat bag, never in the overhead locker; you may use them to charge devices except during taxi, take-off and landing, but not recharge them on board.";

const PAIR_FACTS: { [key: string]: Note[] } = {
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
};

export function getPairFacts(kind: "airline" | "country", itemSlug: string, destSlug: string): Note[] {
  return PAIR_FACTS[`${kind}:${itemSlug}:${destSlug}`] ?? [];
}

export const PAIR_FACT_KEYS = Object.keys(PAIR_FACTS);
