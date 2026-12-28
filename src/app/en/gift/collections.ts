import { byElement, byZodiac, elements, shared, signs, type ElementName, type Product, type Zodiac } from "@/data/amazonProducts";

type Trio = readonly [Product, Product, Product];
type Pair = readonly [Product, Product];
const { Wood, Fire, Earth, Metal, Water } = byElement;
const [charm, notes, frame] = shared;

const elementIdeas: Record<ElementName, [string, string]> = {
  Wood: ["A fresh start", "Here’s to the little things you’re growing, even the ones nobody else can see yet."],
  Fire: ["A little warmth", "You have a way of lighting up an ordinary Tuesday. I hope this brightens yours."],
  Earth: ["A feeling of home", "You make even a short visit feel like coming home. Thank you for that."],
  Metal: ["The finer details", "I notice the little things you do for everyone. This one’s just for you."],
  Water: ["Time to unwind", "Here’s to a quiet evening, a slow morning and a little more time for yourself."],
};

const zodiacIdeas: Record<Zodiac, [Pair, string]> = {
  Rat: [[Metal[0], notes], "For all the clever plans you’ve scribbled on the back of a receipt."],
  Ox: [[Earth[0], Metal[1]], "You’re the one I can always count on. Today I wanted you to know it."],
  Tiger: [[Water[0], charm], "You’re still the first person I want to call when an adventure comes up."],
  Rabbit: [[Water[1], Fire[2]], "For the quiet corner you’ve made so perfectly yours."],
  Dragon: [[Metal[0], Wood[1]], "I can’t wait to see what your next big idea turns into."],
  Snake: [[Earth[1], Fire[1]], "You always find the beauty in a detail I would have missed."],
  Horse: [[Water[2], notes], "Bring back a story. I’ll put the kettle on."],
  Sheep: [[Earth[0], Fire[0]], "Thank you for making room for me on your sofa and in your life."],
  Monkey: [[charm, Wood[2]], "For the person who can turn a rainy afternoon into a very good story."],
  Rooster: [[Wood[1], Metal[2]], "For the very first sip of coffee, before the rest of us are awake."],
  Dog: [[frame, Earth[2]], "The best part of catching up with you is how little catching up we need."],
  Pig: [[Earth[2], Fire[2]], "Here’s to one more seat at the table and one more story after dinner."],
};

// These are gift projects for a shopper's budget, never a feed of Amazon prices.
const budgetIdeas = [
  {
    id: "friend", label: "A friend", title: "A memory to keep",
    detail: "Print a favorite photo, slip a note inside a notebook or tie a tiny charm to a handwritten card.",
    products: [frame, notes, charm], note: "I found this and thought of that day we couldn’t stop laughing.",
  },
  {
    id: "host", label: "A host", title: "For the next gathering",
    detail: "Add a family recipe to a mug, wrap coasters in a tea towel or bring a garden cutting in a little pot.",
    products: [Earth[0], Earth[2], Wood[0]], note: "My favorite part of your dinner parties is always the time we spend talking afterward.",
  },
  {
    id: "colleague", label: "A coworker", title: "A desk-side thank you",
    detail: "Write down a moment they made work easier. Tuck it into a journal or wrap it around a pen or bookmark.",
    products: [Metal[0], Wood[2], Metal[1]], note: "You made a hard week easier. I noticed, and I really appreciate it.",
  },
] as const;

export type Collection = {
  key: string;
  group: "element" | "zodiac" | "budget";
  label: string;
  title: string;
  detail?: string;
  note: string;
  element?: ElementName;
  sign?: Zodiac;
  products: Trio;
};

export const collections: Collection[] = [
  ...elements.map(element => ({
    key: "element-" + element.toLowerCase(), group: "element" as const, element, label: element,
    title: elementIdeas[element][0], note: elementIdeas[element][1], products: byElement[element],
  })),
  ...signs.map(sign => {
    const [pair, note] = zodiacIdeas[sign];
    return {
      key: "zodiac-" + sign.toLowerCase(), group: "zodiac" as const, sign, label: sign,
      title: "Year of the " + sign, note, products: [byZodiac[sign], ...pair] as const,
    };
  }),
  ...budgetIdeas.map(idea => ({ ...idea, key: "budget-" + idea.id, group: "budget" as const })),
];

export function collectionFor(hash: string): Collection {
  let key = hash.replace(/^#/, "").toLowerCase();
  if (key === "zodiac-goat" || key === "zodiac-ram") key = "zodiac-sheep";
  return collections.find(item => item.key === key) ?? collections[0];
}
