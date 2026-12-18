import type { SajuResult } from "@/lib/saju";
import { details, elements } from "./guardian";

export const menu = {
  "saju-2027": { title:"Your 2027 guardian", sub:"Which of the 60 guardians is yours? Get your card, then compare it with a friend.", action:"Reveal my guardian", animal:"dragon", label:"Guardian" },
  pastlife: { title:"Who were you in a past life?", sub:"Step into old Korea. Six choices reveal the job you held and the talent you kept.", action:"Step back in time", animal:"horse",label:"Past life" },
  flirting: { title:"What’s your flirting style?", sub:"Six little moments reveal your dohwa, the Korean idea of magnetic charm.", action:"Find my style", animal:"rabbit",label:"Flirting" },
};
export type Quiz = keyof typeof menu;
type Question = [string, ...[string,number][]];
export const questions: Record<Quiz, Question[]> = {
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

type Profile = [string,string,string,string,string,string,number,number,number];
const profiles: Record<Exclude<Quiz,"saju-2027">,Profile[]> = {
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
export function reading(quiz:Quiz, saju:SajuResult, answers:number[]) {
  const g = details(saju);
  const [element, trait, charm] = elements[saju.element];
  if (quiz === "saju-2027") {
    return { ...g, labels:["Money","Love","Career"], element, lines:[
      ["Your day element",trait],
      ["Lucky details",g.colour + " · Number " + g.number],
      ["Easy chemistry",g.friends],
      ["Opposites attract",g.opposite ?? "Try comparing cards with a friend."],
    ]};
  }
  const totals = [0,0,0,0];
  answers.forEach(value => totals[value]++);
  const [title,story,detail,habit,tip,item,a,b,c] = profiles[quiz][totals.indexOf(Math.max(...totals))];
  const past = quiz === "pastlife";
  const seed = saju.ilju.charCodeAt(0) % (past ? 7 : 8);
  const scores = [a + seed,b + (seed * 2) % 6,c + (seed * 3) % (past ? 5 : 8)].map(n=>Math.min(99,n));
  return {title,story,item,scores,element,animal:g.animal,
    labels:past?["Rarity","Fortune","Talent"]:["Charm","Instinct","Spark"],
    lines:[[past?"Your story":"Signature move",detail],[element + (past?" energy":" charm"),past?trait:charm],[past?"A habit you kept":"A blind spot",habit],["Try this",tip]]};
}
