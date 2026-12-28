import { published } from "./amazonListings";

export const elements = ["Wood", "Fire", "Earth", "Metal", "Water"] as const;
export const signs = [
  "Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake",
  "Horse", "Sheep", "Monkey", "Rooster", "Dog", "Pig",
] as const;

export type ElementName = typeof elements[number];
export type Zodiac = typeof signs[number];
export type Market = "US" | "CA" | "GB";

// Internal sourcing criteria only. Never render these as product claims.
export const sourcing = {
  minStars: 4.4, minReviews: 500, requirePrime: true,
  targetUsd: [15, 35],
} as const;

const PRICE = "Check Current Price on Amazon";
const REVIEWS = "See Reviews on Amazon";
export const URL_SLOT = "REPLACE_WITH_SITESTRIPE_URL";
export const IMAGE_SLOT = "REPLACE_WITH_LICENSED_IMAGE_URL";

export type Listing = {
  readonly siteStripeUrl: string;
  readonly imageUrl: string;
  readonly status: "draft" | "verified";
};

export type Product = {
  readonly id: string;
  readonly title: string;
  readonly reason: string;
  readonly keyword: string;
  readonly cta: typeof PRICE | typeof REVIEWS;
  readonly listings: Readonly<Record<Market, Listing>>;
};

const draft: Listing = Object.freeze({
  siteStripeUrl: URL_SLOT, imageUrl: IMAGE_SLOT, status: "draft",
});

function item(
  id: string, title: string, reason: string, keyword: string,
  cta: Product["cta"] = PRICE,
  listings: Partial<Record<Market, Listing>> = {},
): Product {
  return {
    id, title, reason, keyword, cta,
    listings: { US: draft, CA: draft, GB: draft, ...listings, ...published[id] },
  };
}

type Trio = readonly [Product, Product, Product];

export const byElement = {
  Wood: [
    item("wood-planter", "Windowsill Planter",
      "Give Wood a place to grow with a little green on your windowsill.",
      "4 inch sage green ceramic planter drainage hole saucer", REVIEWS),
    item("wood-stand", "Bamboo Phone Stand",
      "Bring warm wood grain to the spot where you start your workday.",
      "solid bamboo phone stand desk charging slot vertical horizontal"),
    item("wood-journal", "Botanical Journal",
      "Let a new idea take root with one handwritten line each morning.",
      "A5 botanical hardcover lined journal green ribbon bookmark"),
  ],
  Fire: [
    item("fire-lamp", "Amber Table Lamp",
      "A warm pool of light brings Fire to your evening reading corner.",
      "rechargeable amber table lamp dimmable warm white cordless", REVIEWS),
    item("fire-sun", "Sunburst Pendant",
      "Wear a little sunlight on days when you want to speak up.",
      "gold tone sunburst pendant necklace adjustable chain"),
    item("fire-candles", "Flickering LED Candles",
      "Set the mood for dinner with a soft flicker and no open flame.",
      "warm amber flameless LED pillar candles timer set of 3", REVIEWS),
  ],
  Earth: [
    item("earth-mug", "Speckled Stoneware Mug",
      "Wrap both hands around a clay mug for a slower start to the day.",
      "speckled stoneware coffee mug sand beige 14 oz large handle", REVIEWS),
    item("earth-tray", "Sandstone Trinket Tray",
      "Give your keys and rings a steady place to land when you get home.",
      "natural sandstone oval catchall tray keys jewelry beige"),
    item("earth-coasters", "Terracotta Coasters",
      "Bring earthy clay tones to the table you share with friends.",
      "terracotta color absorbent ceramic coasters cork backing set of 4"),
  ],
  Metal: [
    item("metal-pen", "Brushed Steel Pen",
      "A clean steel finish suits Metal and a short, decisive to-do list.",
      "brushed stainless steel refillable ballpoint pen black ink", REVIEWS),
    item("metal-bookmark", "Brass Bookmark Set",
      "Mark the exact line you want to come back to with a slim brass clip.",
      "solid brass page marker clips minimalist bookmark set"),
    item("metal-tray", "Silver Desk Tray",
      "Gather loose clips and cables in one tidy spot with a crisp silver finish.",
      "brushed stainless steel small rectangular desk organizer tray"),
  ],
  Water: [
    item("water-bottle", "Midnight Blue Bottle",
      "Carry Water's deep blue palette from your desk to your next walk.",
      "navy blue insulated stainless steel water bottle leakproof 20 oz", REVIEWS),
    item("water-vase", "Ripple Glass Vase",
      "Let the light play across rippled glass like sunlight on a pond.",
      "blue ripple textured glass bud vase small single stem"),
    item("water-mask", "Ocean Blue Sleep Mask",
      "Make slipping on a deep blue mask the last step in your evening routine.",
      "navy blue contoured blackout sleep mask adjustable strap", REVIEWS),
  ],
} as const satisfies Record<ElementName, Trio>;

export const shared = [
  item("gift-zodiac", "Birth-Year Bag Charm",
    "Choose their birth-year animal for a tiny detail only the two of you know.",
    "Chinese zodiac 12 animals individual keychain choose animal charm", REVIEWS),
  item("gift-notes", "Pocket Notebook Set",
    "Write their favorite line from the reading on the first page.",
    "pocket notebooks lined kraft cover gift set 3 pack"),
  item("gift-frame", "Mini Photo Frame",
    "Pair a favorite photo with a handwritten wish for the year ahead.",
    "4x6 natural oak desktop photo frame portrait standing"),
] as const satisfies Trio;

export const byZodiac = {
  Rat: item("rat-planner", "Weekly Desk Planner",
    "Rat sees a plan in scattered ideas. Give them a whole week on one page.",
    "undated weekly desk planner pad priorities tear off 52 sheets"),
  Ox: item("ox-bookends", "Stone Bookends",
    "A steady pair of bookends suits the friend everyone leans on.",
    "heavy natural stone bookends pair non slip bookshelf", REVIEWS),
  Tiger: item("tiger-pouch", "Tiger Stripe Pouch",
    "A bold stripe suits the first person to say yes to a new adventure.",
    "tiger stripe print canvas zipper travel pouch"),
  Rabbit: item("rabbit-dish", "Rabbit Ring Dish",
    "A little ceramic rabbit adds a quiet touch to a bedside table.",
    "white ceramic bunny rabbit ring holder jewelry dish"),
  Dragon: item("dragon-book", "Dragon Sketchbook",
    "Give a big idea its first page in a dragon-covered sketchbook.",
    "embossed dragon hardcover sketchbook blank pages A5", REVIEWS),
  Snake: item("snake-ring", "Coiled Snake Ring",
    "A subtle curve that rewards a second look fits your eye for detail.",
    "adjustable minimalist snake wrap ring silver tone", REVIEWS),
  Horse: item("horse-tag", "Leather Luggage Tags",
    "For the friend who finds fresh ideas with every change of scenery.",
    "leather luggage tags privacy flap matching pair travel"),
  Sheep: item("sheep-throw", "Soft Fleece Throw",
    "Sheep notices what makes a room feel like home. Start with the sofa.",
    "cream sherpa fleece throw blanket couch 50 x 60", REVIEWS),
  Monkey: item("monkey-puzzle", "Wooden Puzzle Box",
    "Hide a note inside and let the family's problem solver find the trick.",
    "wooden secret puzzle box hidden compartment gift card", REVIEWS),
  Rooster: item("rooster-clock", "Sunrise Desk Clock",
    "A clear dial suits a morning routine planned down to the minute.",
    "small analog desk alarm clock silent non ticking easy read", REVIEWS),
  Dog: item("dog-mugs", "Matching Tea Mugs",
    "Keep one and give one to the friend who always checks you got home.",
    "matching ceramic tea mugs set of 2 gift boxed"),
  Pig: item("pig-board", "Acacia Serving Board",
    "Turn an ordinary evening into a little celebration with snacks to share.",
    "small acacia wood serving board handle cheese fruit 12 inch"),
} as const satisfies Record<Zodiac, Product>;

export function toZodiac(value?: string | null): Zodiac | undefined {
  const key = value?.trim().toLowerCase();
  if (key === "goat" || key === "ram") return "Sheep";
  return signs.find(sign => sign.toLowerCase() === key);
}

// Pass a confirmed missing element only. A day stem is a different field.
export function candidates(missingElement?: ElementName | null, zodiac?: string | null): Trio {
  const sign = toZodiac(zodiac);
  if (missingElement && elements.includes(missingElement)) {
    const group = byElement[missingElement];
    return sign ? [group[0], group[1], byZodiac[sign]] : group;
  }
  return sign ? [byZodiac[sign], shared[0], shared[1]] : shared;
}
