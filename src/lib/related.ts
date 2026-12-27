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

// Only use the result in memory. The recommendation never needs the date or the raw answers.
export type Signal = {
  annual?: number[];
  element?: string;
  profile?: string | number;
  mbti?: string;
  daily?: number;
  target?: string;
};

const themes: Record<string, [string[], string[]]> = {
  // English profile order and equivalent Korean profile keys.
  money: [["founder","investor","salary","yolo"], ["helper","decision","manifest","spending"]],
  "ideal-love": [["visual","tikitaka","warmth","spark"], ["impression","flirting","spouse","love"]],
  study: [["cram","grind","deep","smart"], ["procrastination","recharge","hwagae","intuition"]],
  spending: [["midnight","freeship","reviewer","pretty"], ["night-owl","money","decision","scent-aura"]],
  roommate: [["neat","free","mom","ghost"], ["clutter","travel","comfort","recharge"]],
  clutter: [["storage","museum","chair","minimal"], ["spending","pastlife","procrastination","roommate"]],
  "gift-sense": [["sniper","practical","surprise","wishlist"], ["scent","money","impression","spending"]],
  scent: [["clean","romantic","niche","space"], ["impression","flirting","scent-aura","clutter"]],
  travel: [["planner","wanderer","foodie","hocance"], ["decision","intuition","foodie","recharge"]],
  foodie: [["onebite","menulab","loyal","feeder"], ["nunchi","decision","hwagae","comfort"]],
};
const elemental = {
  "목": ["Wood","study","manifest","helper"],
  "화": ["Fire","charisma","flirting","impression"],
  "토": ["Earth","comfort","spouse","roommate"],
  "금": ["Metal","decision","money","cutoff"],
  "수": ["Water","intuition","travel","recharge"],
} as const;
export function nextTests(current:string, available:string[], signal:Signal = {}, en=false) {
  const normal = relatedIds(current,available);
  const candidates:string[] = [];
  let why = en ? "More on this topic" : "지금 결과와 이어지는 이야기";
  const scores = signal.annual;
  if (current==="saju-2027" && scores?.length===3 && scores.every(Number.isFinite)) {
    const i = scores.indexOf(Math.max(...scores));
    candidates.push(["money","ideal-love","helper"][i]);
    why = en
      ? [`Money scored ${scores[0]}. How do you handle it?`,`Love scored ${scores[1]}. Who catches your eye?`,`Career scored ${scores[2]}. Who could help you grow?`][i]
      : [`재물운 ${scores[0]}점 · 돈을 모으는 내 방식은?`,`연애운 ${scores[1]}점 · 어떤 사람에게 끌릴까?`,`직장운 ${scores[2]}점 · 내 일을 도와줄 귀인은?`][i];
  } else if (signal.mbti) {
    const code = signal.mbti;
    candidates.push(code[2]==="F" ? (code[0]==="E"?"empathy":"comfort") : code[3]==="J"?"decision":"intuition");
    why = en ? `Explore another side of your ${code} result` : `${code}인 나의 또 다른 모습은?`;
  } else if (signal.daily!==undefined) {
    candidates.push(["recharge","charisma","money","decision","study"][signal.daily]);
    why = en ? "A quiz for today’s theme" : "오늘의 흐름에 어울리는 테스트";
  } else if (signal.target) {
    candidates.push(signal.target);
    why = en ? "Based on your choices" : "방금 고른 취향에 맞춰 골랐어요";
  } else if (themes[current] && signal.profile!==undefined) {
    const [keys, targets] = themes[current];
    const index = typeof signal.profile==="string" ? keys.indexOf(signal.profile) : signal.profile;
    if (targets[index]) candidates.push(targets[index]);
    why = en ? "Based on your answers" : "답변에서 드러난 성향에 맞춰 골랐어요";
  } else if (signal.element && Object.hasOwn(elemental,signal.element)) {
    const [name,...list] = elemental[signal.element as keyof typeof elemental];
    candidates.push(...list);
    why = en ? `Explore your ${name} element` : `내 일간의 ${signal.element} 기운과 어울리는 테스트`;
  }
  const first = candidates.find(id=>id!==current && available.includes(id));
  if (!first) why = en ? "Explore a related topic" : "함께 보면 좋은 테스트";
  const ids = first ? [first,...normal.filter(id=>id!==first)].slice(0,3) : normal;
  return {ids,why};
}
