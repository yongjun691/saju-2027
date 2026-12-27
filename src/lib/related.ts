// Ordered by topic, with language-specific destinations and no repeat of the current quiz.
const groups = [
  ["saju-2027", "ideal-love", "money", "pastlife", "helper", "manifest"],
  ["ideal-love", "soulmate", "flirting", "love", "jealousy", "breakup", "reconcile"],
  ["money", "spending", "manifest", "decision", "procrastination", "helper"],
  ["pastlife", "zodiac", "persona", "trope", "villain", "hwagae", "charisma"],
  ["travel", "korea-match", "foodie", "pastlife", "night-owl", "soundtrack"],
  ["scent-aura", "scent", "gift-sense", "gift", "pet"],
  ["recharge", "dopamine", "night-owl", "comfort", "intuition"],
  ["empathy", "comfort", "impression", "nunchi", "cutoff", "kkondae"],
  ["impression", "secret-keeper", "pokerface", "groupchat", "drinking"],
];
const pairings: Record<string, string[]> = {
  "saju-2027": ["ideal-love", "money", "zodiac", "pastlife"],
  money: ["spending", "manifest", "saju-2027"],
  "ideal-love": ["soulmate", "flirting", "love", "saju-2027"],
  soulmate: ["ideal-love", "flirting", "saju-2027"],
  zodiac: ["saju-2027", "pastlife", "persona"],
  pastlife: ["zodiac", "korea-match", "saju-2027", "persona"],
  "korea-match": ["travel", "foodie", "pastlife"],
  gift: ["gift-sense", "scent", "ideal-love"],
  "roman-empire": ["hwagae", "dopamine", "mbti"],
  battery: ["recharge", "mbti", "night-owl"],
  bag: ["gift-sense", "manifest", "korea-match"],
  mbti: ["empathy", "persona", "battery"],
  spouse: ["ideal-love", "roommate", "love"],
  clutter: ["roommate", "procrastination", "spending"],
  heist: ["zombie", "villain", "persona", "roadtrip"],
  "joseon-me": ["pastlife", "persona", "mbti"],
  flags: ["soulmate", "ideal-love", "mbti"],
  roadtrip: ["korea-match", "travel", "battery"],
  plant: ["bag", "pet", "manifest"],
};

export function relatedIds(current: string, available: string[]) {
  const options = pairings[current] ?? groups.find(group => group.includes(current)) ?? [];
  return [...new Set([...options, "saju-2027", "pastlife", "flirting", "money"])]
    .filter(id => id !== current && id !== "gift" && available.includes(id))
    .slice(0, 3);
}
