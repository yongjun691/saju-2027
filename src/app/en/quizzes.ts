import type { SajuResult } from "@/lib/saju";
import { details, elements } from "./guardian";
import { extras } from "./extras";
import { seasonal, soulmateQuestions, soulmateReading, zodiacReading } from "./seasonal";

const core = {
  "saju-2027": { title:"2027 Korean Fortune Reading", sub:"Meet your day guardian and explore your 2027 fortunes for love, money and work.", action:"Read my fortune", animal:"dragon", label:"Guardian" },
  pastlife: { title:"Who Were You in Your Past Life?", sub:"Step into old Korea. Six choices reveal the job you held and the talent you kept.", action:"Step back in time", animal:"horse",label:"Past life" },
  flirting: { title:"What’s your flirting style?", sub:"Six little moments reveal your dohwa, the Korean idea of magnetic charm.", action:"Find my style", animal:"rabbit",label:"Flirting" },
};
type Core = keyof typeof core;
type Entry = { title:string; sub:string; action:string; animal:string; label:string; heading:string; cat:"saju"|"relation"|"fun" };
const coreHeadings: Record<Core,[string,"saju"|"relation"|"fun"]> = {
  "saju-2027":["Meet your guardian","saju"], pastlife:["Your past life","fun"], flirting:["Your flirting style","relation"],
};
export const menu: Record<string, Entry> = {
  ...Object.fromEntries((Object.keys(core) as Core[]).map(id=>[id,{...core[id],heading:coreHeadings[id][0],cat:coreHeadings[id][1]}])),
  ...seasonal,
  "korea-match": { title:"Korean Saju × Your Korean Soul City & K-Food Match", sub:"Your birth date and 6 travel questions reveal your Korean city, lucky K-food and best 2027 season.", action:"Find my Korean city", animal:"horse", label:"Korea match", heading:"Your Korean soul city", cat:"fun" },
  "roman-empire": { title:"Korean Saju × Your 2027 ‘Roman Empire’ & Hyperfixation", sub:"What lives rent-free in your head at 2 AM? Find your 2027 Roman Empire, hyperfixation level and lucky rabbit-hole element.", action:"Find my Roman Empire", animal:"snake", label:"Roman Empire", heading:"Your 2027 Roman Empire", cat:"fun" },
  battery: { title:"Korean Saju × Social Battery & Irish Exit Score", sub:"How long do you last at a party? Get your social battery capacity, Irish exit probability and 2027 recharge cheat code.", action:"Check my battery", animal:"ox", label:"Social battery", heading:"Your social battery", cat:"fun" },
  bag: { title:"Korean Saju × What’s In Your Bag & 2027 Lucky Carry", sub:"Korean saju guesses what’s in your bag right now, plus the everyday carry linked to your element for 2027.", action:"Open my bag", animal:"rat", label:"Bag", heading:"What’s in your bag", cat:"saju" },
  flags: { title:"Korean Saju × Your Ultimate ‘Beige Flag’ & Hidden Green Flag", sub:"Not a red flag, not a green flag. Find the weirdly specific habit that confuses everyone, plus the green flag hiding behind it.", action:"Expose my beige flag", animal:"monkey", label:"Beige flag", heading:"Your beige flag", cat:"relation" },
  roadtrip: { title:"Korean Saju × Road Trip Role & Aux Cord Authority", sub:"Who drives, who DJs and who falls asleep in ten minutes? Get your road trip role, aux cord trust level and 2027 destination vibe.", action:"Assign my role", animal:"dog", label:"Road trip", heading:"Your road trip role", cat:"fun" },
  plant: { title:"Korean Saju × PlantTok Archetype & 2027 Lucky Plant", sub:"Plant whisperer or serial cactus killer? Find your plant parent type, survival rate and a 2027 lucky plant linked to your element.", action:"Find my lucky plant", animal:"sheep", label:"Plant parent", heading:"Your plant parent type", cat:"saju" },
  heist: { title:"Korean Saju × Heist Crew Role & Mastermind Level", sub:"Mastermind, getaway driver, or the one who trips the laser? Get your crew role, getting-caught risk and must-tag accomplice.", action:"Assign my crew role", animal:"snake", label:"Heist crew", heading:"Your heist crew role", cat:"fun" },
  "joseon-me": { title:"Born in Old Korea, Who Would You Be? 50 Historical Figures", sub:"From King Sejong to Yi Sun-sin. Your birth date and ten quick questions match you with one of 50 famous figures from Korean history.", action:"Find my historical twin", animal:"horse", label:"Old Korea", heading:"Your historical twin", cat:"fun" },
  mbti: { title:"What’s Your MBTI? Quick 16-Type Personality Quiz", sub:"Don’t know your MBTI? Eight quick questions reveal your four-letter type, your strengths and what to watch out for.", action:"Find my type", animal:"tiger", label:"16 types", heading:"Your type", cat:"fun" },
  ...Object.fromEntries(Object.entries(extras).map(([id,x])=>[id,{title:x.title,sub:x.sub,action:x.action,animal:x.animal,label:x.label,heading:x.heading,cat:x.cat}])),
};
export type Quiz = string;
export type Question = [string, ...[string,number][]];
const coreQuestions: Record<Core, Question[]> = {
  "saju-2027": [],
  pastlife: [
    ["You wake up in Hanyang, the old capital of Korea. What comes first?",["Check market prices. I have a business idea.",0],["Find an inn serving hot rice soup.",2],["Watch quietly to see who has power.",3],["Help a villager being treated unfairly.",1]],
    ["The king offers you one privilege. Which one do you take?",["Exclusive trading rights in the capital",0],["A royal badge to expose corruption",1],["A lifetime of feasts and travel",2],["Access to the secret archives as a royal adviser",3]],
    ["A group project falls apart. What do you do?",["Work out what happened and make three backup plans.",3],["Calm everyone down and negotiate a way out.",0],["Find out who dropped the ball and step in.",1],["Get everyone fed before we try again.",2]],
    ["Which skill comes surprisingly easily to you?",["Winning over a stranger",0],["Spotting when a story doesn’t add up",1],["Finding the next great place to eat",2],["Seeing a shortcut through complex rules",3]],
    ["What gets under your skin the fastest?",["Wasting time on a clumsy process",3],["Someone taking advantage of their position",1],["Paying good money for a terrible meal",2],["Watching a great opportunity slip away",0]],
    ["You can bring back one memory. Which do you choose?",["The map to my hidden treasure",0],["The day I exposed a powerful villain",1],["A perfect banquet with people I loved",2],["A piece of wisdom that still works today",3]],
  ],
  flirting: [
    ["You’re at a café with your crush. What do you find yourself doing?",["Checking if they’re cold or need a refill",0],["Holding eye contact while they talk",2],["Telling a funny story to break the ice",3],["Acting a little cooler than usual",1]],
    ["They compliment your outfit. How do you respond?",["“Thanks! You look great today, too.”",0],["“This? It only took me twelve tries.”",3],["Smile, meet their eyes and say thanks.",2],["“Glad you noticed.” Inside, I’m glowing.",1]],
    ["You’re with a group. How do you show interest?",["Save them a seat and pour them some water.",0],["Catch their eye when everyone laughs.",2],["Tease them gently and slide into the seat next to them.",3],["Play it cool, then text to see if they got home.",1]],
    ["Which line sounds most like your friends describing you?",["“Do you know how charming you are?”",0],["“Time flies when we hang out.”",3],["“Something about you draws people in.”",2],["“I thought you were aloof until I got to know you.”",1]],
    ["They’ve had a rough day. How do you help?",["Bring a warm drink and give them my full attention.",2],["Offer a joke and a trip to our favourite diner.",3],["Listen, then check in again the next day.",0],["Quietly find a practical way to help.",1]],
    ["Which moment makes your heart skip a beat?",["They remember something I mentioned weeks ago.",0],["A usually reserved person lights up just for me.",1],["Our eyes meet across a crowded room.",2],["They stop joking and say my name softly.",3]],
  ],
};

export const questions: Record<Quiz, Question[]> = {
  ...coreQuestions,
  soulmate: soulmateQuestions, zodiac: [],
  ...Object.fromEntries(Object.entries(extras).map(([id,x])=>[id,x.q])),
};

type Profile = [string,string,string,string,string,string,number,number,number];
const profiles: Record<Exclude<Core,"saju-2027">,Profile[]> = {
  pastlife:[
    ["The market magnate","You could walk into the market with an empty purse and walk out with a deal.","At the Mapo docks, traders came to you for a second opinion. You knew what someone needed before they finished a sentence.","You’re still the one who spots a good idea and knows exactly who would buy it.","Pitch one small idea to someone who would actually use it.","Gold coin key ring",86,93,88],
    ["The secret royal inspector","An ordinary scholar on the road, the king’s eyes and ears after dark.","You travelled in plain clothes and kept careful notes until the moment came to reveal your royal badge.","When two stories disagree, you know which question to ask next.","Save your strongest evidence for a moment when it can help someone.","Metal pen set",90,79,91],
    ["The palace food critic","Even the royal kitchen wanted to know what you thought of dinner.","In the capital, artists and nobles competed to have you at their table. You knew how to put a stranger at ease over a meal.","Friends ask you to choose the restaurant long before anyone books a table.","Share a short list of places you love with someone new to your city.","Ceramic coffee set",88,84,86],
    ["The royal strategist","You could change a king’s mind with three sentences and a map.","Behind the curtain, you traced supply routes and anticipated the rival court’s next move.","You can turn a complicated problem into three clear choices.","Write a one-page plan for something that has been stuck for weeks.","Wooden desk organizer",92,88,94],
  ],
  flirting:[
    ["The sweetheart","You call it being polite. They’re already replaying it on the way home.","You remember their coffee order two weeks later, right down to the extra ice.","You’re kind to everyone, so your crush might miss the signal.","Tell them why you wanted to do something just for them.","White musk body mist",88,93,86],
    ["The quiet charmer","You play it cool until one small gesture gives you away.","You hand over their favourite snack and say you just happened to buy two.","Someone might mistake your reserve for a lack of interest.","Give them a sincere compliment without changing the subject.","Minimal silver bracelet",86,82,89],
    ["The slow burn","You have a way of making a crowded room feel quiet.","You hold a gaze for one extra beat and smile just as the other person starts to wonder.","People can struggle to tell what you’re thinking.","Ask the first question and give them an easy opening.","Woody floral hand cream",91,88,85],
    ["The witty romantic","One minute you’re making them laugh. The next, you mean every word.","Your running joke suddenly gives way to a very specific, very real compliment.","A joke at the wrong time can hide how much you care.","Let one honest moment stand without a punchline.","Citrus perfume",84,79,90],
  ],
};
const ELEMENT_INDEX = { 목:0, 화:1, 토:2, 금:3, 수:4 } as const;
// Element of each stem and branch, as on the Korean scent page.
const STEM_EL: Record<string, number> = { 갑:0, 을:0, 병:1, 정:1, 무:2, 기:2, 경:3, 신:3, 임:4, 계:4 };
const BRANCH_EL: Record<string, number> = { 자:4, 축:2, 인:0, 묘:0, 진:2, 사:1, 오:1, 미:2, 신:3, 유:3, 술:2, 해:4 };
const TIE_ORDER = [0, 3, 4, 1, 2];        // wood, metal, water, fire, earth
const CONTROLLED_BY = [3, 4, 0, 1, 2];    // metal controls wood, water fire, wood earth, fire metal, earth water
function weakestElement(s: SajuResult) {
  const counts = [0, 0, 0, 0, 0];
  for (const gapja of [s.yearGapja, s.monthGapja, s.dayGapja]) {
    if (gapja[0] in STEM_EL) counts[STEM_EL[gapja[0]]]++;
    if (gapja[1] in BRANCH_EL) counts[BRANCH_EL[gapja[1]]]++;
  }
  return [...TIE_ORDER].sort((a, b) => counts[a] - counts[b])[0];
}
export type Reading = { profile?: number; title:string; story:string; item:string; scores:(number|string)[]; labels:string[]; units:string[];
  element:string; animal:string; lines:[string,string][] };
function extraReading(quiz:string, saju:SajuResult, answers:number[]): Reading {
  const x = extras[quiz];
  const g = details(saju);
  const [element, trait] = elements[saju.element];
  const totals = x.r.map(()=>0);
  answers.forEach(value => totals[value]++);
  const idx = totals.indexOf(Math.max(...totals));
  const el = ELEMENT_INDEX[saju.element];
  if (x.persona) {
    // Same gap analysis as the Korean page: same element, generating pair, or a clash.
    const self = x.persona[el], mask = x.persona[idx];
    const pseed = saju.ilju.charCodeAt(0) % 9;
    const near = (el + 1) % 5 === idx || (idx + 1) % 5 === el;
    const gap = el === idx
      ? [86 + pseed, "Low", "The no-mask, same-inside-and-out type", "You live as your birth temperament, so there’s little inner conflict. A healthy mind!",
        "You don’t bother acting like someone else in front of people. Not everyone will love it, but you last a long time with people who like the real you.",
        "Honesty can land like a fastball, so add a cushioning phrase or two only on important occasions and you’re perfect."]
      : near
      ? [63 + pseed, "Medium", "The socially savvy pro", "A balanced type whose true self and mask coexist naturally, with a sharp sense for reading the room.",
        "Outside you wear the mask flexibly to fit the moment, but once you shut your door at home your battery drains fast. People think you’re naturally warm, but you’re spending a huge amount of energy.",
        "Secure one no-plans recharge day a week with notifications off and nobody to please. That’s how you last."]
      : [31 + pseed, "Very high", "The double life, 180° apart", "An angel mask outside, while inside you’ve already rehearsed quitting and cutting people off!",
        "You’re getting through social life wearing a mask that’s the opposite of your birth temperament. People see you as capable and easy-going, but inside you’re likely wearing down a little every day.",
        "You don’t have to be a good person to everyone. This week, politely turn down just one easy favour someone asks of you. You’ll breathe again."];
    return { title: gap[2] as string, story: gap[3] as string, item: self[4], scores: [gap[0] as number, gap[1] as string],
      labels: ["Self–mask match", "Burnout risk"], units: ["%", ""], element, animal: g.animal,
      lines: [["Your true self · " + element, self[0] + ". " + self[1]], ["Your social mask", mask[2] + ". " + mask[3]],
        ["The gap between them", gap[4] as string], ["Try this", gap[5] as string]] };
  }
  const [title, line, story, plus, minus, tip, item] = x.r[idx].text;
  const seed = saju.ilju.charCodeAt(0) % 7;
  const bonus = x.branchBonus ? [x.branchBonus[saju.jiji] ?? 0] : x.eb[el] ?? [];
  const value = x.flag ? saju[x.flag.on] : "";
  const hit = x.flag ? x.flag.list.includes(value) ? x.flag : x.flag.alt?.list.includes(value) ? x.flag.alt : null : null;
  const flag: { bonus: number; bonus2: number; yes: string } | null = hit
    ? { bonus: hit.bonus, bonus2: hit.bonus2 ?? 0, yes: hit.yes } : null;
  const scores = x.r[idx].base.map((base, i): number|string => {
    const extra = i === 0 ? (flag ? flag.bonus : x.flag?.miss ?? 0) : i === 1 ? (flag ? flag.bonus2 : x.flag?.miss2 ?? 0) : 0;
    const add = bonus[i] ?? 0;
    if (x.style === "temp" && i === 0) return (base + add + (seed % 5) * 0.1).toFixed(1);
    if (x.style === "aura" && i === 0) return base + add + (seed % 3);
    const vary = x.style === "old" ? [seed, (seed * 2) % 7, (seed * 3) % 8][i]
      : x.style === "intuition" ? [seed, (seed * 2) % 9][i]
      : x.style === "temp" ? seed
      : [seed, seed % 4, (seed * 3) % 8][i];
    const n = Math.min(99, Math.max(1, base + add + extra + vary));
    if (x.tiers && i === x.tiers.i) return x.tiers.cut.find(([min]) => n >= min)?.[1] ?? n;
    if (x.ratio && i === x.ratio.i) return n >= 50 ? x.ratio.hi + " " + n + "%" : x.ratio.lo + " " + (100 - n) + "%";
    return n;
  });
  const labels = [...x.metrics];
  const units = x.units ? [...x.units] : x.metrics.map(() => "%");
  const lines: [string,string][] = [["Your story", story], [x.heads[0], plus], [x.heads[1], minus]];
  if (quiz === "money") {
    const themes = [
      "Test a small idea with one real customer. The feedback may be worth more to you this year than an elaborate launch.",
      "Look for a pattern in three months of everyday spending. A forgotten recurring charge could be your easiest win.",
      "Pick one thing worth saving for and give it a name. Seeing the goal makes your quiet progress feel real.",
      "Turn your eye for a great find into a creative project. Try a week of styling or cooking with what you already own.",
    ];
    lines.unshift(["Your 2027 money theme", themes[idx]]);
  }
  if (x.scent) {
    const weak = weakestElement(saju), w = x.scent.el[weak], avoid = x.scent.el[CONTROLLED_BY[weak]];
    const filled = weak === 1 || weak === 2;
    scores[0] = Math.min(99, x.r[idx].base[0] + seed + (filled ? 2 : 0));
    lines.push(["Your 2027 lucky note", w.main + " × " + x.scent.accent[idx]],
      ["Why this note", "Of the six characters in your year, month and day pillars (birth hour not included), the element you have least of is " + w.name + ", " + w.meaning + ". So your 2027 scent family is " + w.family + ", with " + w.main + " as the main note. " + (filled
        ? "2027 is a jeongmi (丁未) year, strong in fire and earth, so the year itself helps fill in your missing " + w.name + ". The scent rides that flow."
        : "2027 is a jeongmi (丁未) year, strong in fire and earth, so the year alone won’t fill in your missing " + w.name + ". A scent you smell every day helps top it up.")],
      ["Scent to avoid", avoid.heavy + ". In the five elements, " + avoid.name + " controls " + w.name + ", so a heavy " + avoid.family + " scent can smother the element you need. If you wear it, keep it light."]);
  }
  if (x.flag) lines.push([x.flag.heading, (flag ? flag.yes : x.flag.no).replace("{v}", value)]);
  lines.push([element + " energy", trait], ["Try this", tip]);
  if (x.notes) {
    const key = x.notes.on === "element" ? saju.element : saju.cheongan;
    const note = x.notes.map[key];
    if (note) lines.splice(lines.length - 1, 0, [x.notes.heading, note]);
  }
  const texts = (x.texts ?? []).map(t => {
    const key = t.on === "result" ? idx : t.on === "element" ? el : saju[t.on];
    return [t.label, (t.map as Record<string | number, string>)[key] ?? "-"] as const;
  });
  for (const [label, value] of texts) { scores.push(value); labels.push(label); units.push(""); }
  if (quiz === "zombie") {
    const days = idx === 3 ? 1 + seed % 3 : [40, 300, 180][idx] + seed * 7;
    scores.unshift("D+" + days);
    labels.unshift("Last day");
    units.unshift("");
  }
  if (quiz === "spouse") {
    const branch = x.branchBonus?.[saju.jiji];
    lines.push(["Your partnership in 2027", saju.jiji === "오" ? "The Horse and the Sheep traditionally form a pair. Make time for a new shared ritual." :
      saju.jiji === "축" ? "The Ox and the Sheep traditionally pull in different directions. Talk about small frustrations early." :
      branch === 1 ? "A new activity together keeps your partnership lively." :
      branch === 2 ? "Give each other a chance to lead a decision that matters." : "One small promise kept each week adds up to trust."]);
  }
  const lucky = x.lucky?.[el];
  if (lucky) lines.push(["Your 2027 lucky item", lucky[1]]);
  return { profile:idx, title, story: line, item: lucky ? lucky[0] : item, scores, labels, units, element, animal: g.animal, lines };
}
export function reading(quiz:Quiz, saju:SajuResult, answers:number[]): Reading {
  if (quiz === "soulmate") return soulmateReading(saju, answers);
  if (quiz === "zodiac") return zodiacReading(saju);
  if (Object.hasOwn(extras, quiz)) return extraReading(quiz, saju, answers);
  const g = details(saju);
  const [element, trait, charm] = elements[saju.element];
  if (quiz === "saju-2027") {
    return { title:g.title, story:g.story, item:g.item, scores:g.scores, animal:g.animal, units:["","",""], labels:["Money","Love","Career"], element, lines:[
      ["Your day element",trait],
      ["Lucky details",g.colour + " · Number " + g.number],
      ["Easy chemistry",g.friends],
      ["Opposites attract",g.opposite ?? "Try comparing cards with a friend."],
    ]};
  }
  const totals = [0,0,0,0];
  answers.forEach(value => totals[value]++);
  const [title,story,detail,habit,tip,item,a,b,c] = profiles[quiz as Exclude<Core,"saju-2027">][totals.indexOf(Math.max(...totals))];
  const past = quiz === "pastlife";
  const seed = saju.ilju.charCodeAt(0) % (past ? 7 : 8);
  const scores = [a + seed,b + (seed * 2) % 6,c + (seed * 3) % (past ? 5 : 8)].map(n=>Math.min(99,n));
  return {title,story,item,scores,element,animal:g.animal,units:["","",""],
    labels:past?["Rarity","Fortune","Talent"]:["Charm","Instinct","Spark"],
    lines:[[past?"Your story":"Signature move",detail],[element + (past?" energy":" charm"),past?trait:charm],[past?"A habit you kept":"A blind spot",habit],["Try this",tip]]};
}
