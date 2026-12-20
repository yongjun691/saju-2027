import { ANIMAL_MAP } from "@/data/iljuData";
import type { SajuResult } from "@/lib/saju";
import { details, elements } from "./guardian";
import type { Question, Reading } from "./quizzes";

export const seasonal = {
  soulmate: {
    title: "When Will You Meet Your Soulmate?",
    sub: "Three choices and your day element reveal a season for romance in 2027. A playful reading for the curious.",
    action: "Find my season", animal: "sheep", label: "Soulmate", heading: "Your season for love", cat: "relation",
  },
  zodiac: {
    title: "Your Korean Zodiac Personality",
    sub: "Find your Korean birth-year animal and see how your day element adds a twist to its personality.",
    action: "Meet my zodiac animal", animal: "tiger", label: "Korean zodiac", heading: "Your zodiac personality", cat: "saju",
  },
} as const;

export const soulmateQuestions: Question[] = [
  ["A friend has a spare ticket. What gets you out the door?",
    ["A pottery workshop for beginners", 0], ["An open-air concert", 1],
    ["A film and a chat with the director", 2], ["A tiny supper club", 3]],
  ["Which moment makes you look twice?",
    ["They remember a detail I mentioned weeks ago.", 3], ["They ask a question I’m still thinking about.", 2],
    ["They pull me into a running joke.", 1], ["We both admit we have no idea what we’re doing.", 0]],
  ["You want to see them again. What do you suggest?",
    ["Let’s take the long way home.", 2], ["Want to try that new café?", 0],
    ["I’m cooking for friends on Sunday. Join us?", 3], ["How about a day trip this weekend?", 1]],
];

const seasons = [
  ["Spring", "Mar–May", "A shared first try", "Look for a class where everyone starts on the same day. The person laughing with you over a crooked clay cup could be the one you want to see next week.", "Want to sign up for the next session together?"],
  ["Summer", "Jun–Aug", "A chance invitation", "Say yes to a friend's picnic or an outdoor show. Notice who’s still talking to you while everyone else packs up the blankets.", "I’m getting something cold to drink. Want to walk with me?"],
  ["Autumn", "Sep–Nov", "A conversation that lingers", "Try a local film club or a small reading group. Someone who sees a favorite story differently could keep you talking long after the room clears.", "I’m curious about your take on the ending. Coffee?"],
  ["Winter", "Jan–Feb", "A familiar face", "A small dinner with mutual friends gives a quiet connection room to grow. Notice who remembers the little things you said the last time you met.", "I saved you a seat. How did that thing at work go?"],
] as const;

export function soulmateReading(s: SajuResult, answers: number[]): Reading {
  const g = details(s);
  const [element, , charm] = elements[s.element];
  const counts = [0, 0, 0, 0];
  answers.forEach(i => counts[i]++);
  // Playful tie-breaker for three different choices. Only choose a season the user picked.
  const start = { 목: 0, 화: 1, 토: 2, 금: 2, 수: 3 }[s.element];
  const order = [0, 1, 2, 3].map(i => (i + start) % 4);
  const best = Math.max(...counts);
  const index = order.find(i => counts[i] === best)!;
  const [season, months, story, scene, invitation] = seasons[index];
  return {
    title: season + " 2027", story, animal: g.animal, element, item: g.item,
    scores: [months], labels: ["Your romantic window"], units: [""],
    lines: [["Where you might meet", scene], [element + " charm", charm],
      ["A first move", "“" + invitation + "”"],
      ["How to read this", "Your choices suggest a setting for romance. Your day element breaks a tie. Treat the timing as a prompt to try something new."]],
  };
}

// This quiz uses the lunar birth year. The separate guardian card uses the day branch.
const animalProfiles: Record<string, [string, string, string]> = {
  rat: ["Rat", "You can turn a little information into a very good plan.", "A friend mentions a problem in passing. By lunch you know exactly who could help. Ask before making the introduction."],
  ox: ["Ox", "You make a promise feel like something people can lean on.", "You’re the person who brings the spare key and stays to put the chairs away. Give someone else a chance to carry the load."],
  tiger: ["Tiger", "You’ll take the first step while everyone else is still taking a vote.", "When a friend needs backup, you’re already on your feet. Check whether they want a champion or a listener."],
  rabbit: ["Rabbit", "You find the quiet way to put a whole room at ease.", "You can tell when someone needs a graceful exit from a conversation. Make a little room for your own opinion, too."],
  dragon: ["Dragon", "You make a big idea sound possible enough to start today.", "Friends leave a chat with you ready to book a trip or start a band. Give the first small task a date while everyone is excited."],
  snake: ["Snake", "You hear the pause before the answer.", "A second look often tells you more than a long debate. Check your hunch with a gentle question before drawing a conclusion."],
  horse: ["Horse", "A change of scenery brings out your best ideas.", "You turn a free afternoon into a story everyone retells. Invite a friend along before you set off in a new direction."],
  sheep: ["Sheep", "You notice the details that make a place feel like home.", "You choose the song, the light and the seat by the window. Let someone plan an evening around your tastes once in a while."],
  monkey: ["Monkey", "You see a clever shortcut when everyone else sees a dead end.", "A missed train becomes a chance to explore a new neighborhood. Give your favorite idea time to develop before chasing the next one."],
  rooster: ["Rooster", "Your eye goes straight to the one detail that makes the difference.", "People bring you their final draft because you see what’s missing. Tell them what already works before reaching for the red pen."],
  dog: ["Dog", "You make sure nobody has to walk home alone.", "You notice who’s missing from the group chat and check in privately. Let a trusted friend know when you could use the same care."],
  pig: ["Pig", "You make ordinary days feel worth celebrating.", "You bring extra food and remember everyone’s favorite snack. Save time for a small pleasure of your own, too."],
};

export function zodiacReading(s: SajuResult): Reading {
  const animal = ANIMAL_MAP[s.yearGapja[1]].file;
  const [name, story, habit] = animalProfiles[animal];
  const [element, trait] = elements[s.element];
  const g = details(s);
  return {
    title: "Year of the " + name, story, animal, element, item: g.item,
    scores: [], labels: [], units: [],
    lines: [["Your " + name + " personality", habit], [element + " day element", trait],
      ["Your year and your day", "This quiz uses the Korean lunar year, which changes at Lunar New Year. Your day guardian, " + g.title + ", comes from your birth day, so the two animals can differ."]],
  };
}
