// Generated from the Korean quiz pages: same questions, answer mapping, result types and score bases.
// English text is an adaptation of the Korean copy.
import type { Question } from "./quizzes";

type Flag = { on: "ilju" | "jiji" | "cheongan"; list: string[]; bonus: number; bonus2?: number; miss?: number; miss2?: number;
  heading: string; yes: string; no: string; alt?: { list: string[]; bonus: number; bonus2?: number; yes: string } };
export type Extra = {
  title: string; sub: string; action: string; animal: string; label: string; heading: string;
  cat: "saju" | "relation" | "fun";
  metrics: string[]; units?: string[]; heads: [string, string];
  q: Question[];
  r: { text: string[]; base: number[] }[];
  eb: number[][];
  branchBonus?: Record<string,number>;
  style?: "new" | "old" | "temp" | "aura" | "intuition";
  flag?: Flag;
  persona?: [string, string, string, string, string][];
  lucky?: [string, string][];
  tiers?: { i: number; cut: [number, string][] };
  ratio?: { i: number; hi: string; lo: string };
  notes?: { on: "element" | "cheongan"; heading: string; map: Record<string, string> };
  texts?: { label: string; on: "result" | "element" | "jiji" | "cheongan"; map: string[] | Record<string, string> }[];
  scent?: { el: { name: string; meaning: string; family: string; main: string; heavy: string }[]; accent: string[] };
};

export const extras: Record<string, Extra> = {
 "study": {
  "title": "What kind of student are you?",
  "sub": "Two weeks to go. See how you prepare and when you focus best.",
  "action": "Find my study style",
  "animal": "rooster",
  "label": "Study habits",
  "heading": "Your study style",
  "cat": "saju",
  "q": [
   [
    "Two weeks until your exam. Where are you?",
    [
     "There’s plenty of time left",
     0
    ],
    [
     "Right on schedule",
     1
    ],
    [
     "Trying to understand why a chapter works",
     2
    ],
    [
     "Printing past papers to spot patterns",
     3
    ]
   ],
   [
    "Where do you study best?",
    [
     "My usual desk",
     1
    ],
    [
     "Anywhere I can spread out old exams",
     3
    ],
    [
     "Anywhere, once the deadline is close",
     0
    ],
    [
     "A quiet library corner",
     2
    ]
   ],
   [
    "You hit a hard question. What next?",
    [
     "Study the explanation until it makes sense",
     2
    ],
    [
     "Look for a similar exam question",
     3
    ],
    [
     "Keep trying until I crack it",
     1
    ],
    [
     "Star it and move on",
     0
    ]
   ],
   [
    "What do your notes look like?",
    [
     "One page of essentials",
     3
    ],
    [
     "I’ll borrow a friend’s notes tomorrow",
     0
    ],
    [
     "Arrows, questions and diagrams",
     2
    ],
    [
     "Pages organized by date",
     1
    ]
   ],
   [
    "What happens the night before?",
    [
     "My normal review and bedtime",
     1
    ],
    [
     "One last puzzling concept",
     2
    ],
    [
     "An energy drink and a race against time",
     0
    ],
    [
     "A final pass through likely questions",
     3
    ]
   ],
   [
    "Which compliment do friends give you?",
    [
     "“You explain it so well.”",
     2
    ],
    [
     "“You always know what they’ll ask.”",
     3
    ],
    [
     "“How do you keep going?”",
     1
    ],
    [
     "“You only started yesterday?” ",
     0
    ]
   ]
  ],
  "metrics": [
   "Exam composure"
  ],
  "heads": [
   "When it works",
   "Watch out for"
  ],
  "r": [
   {
    "text": [
     "The last-minute sprinter",
     "At 11 p.m. your desk becomes mission control.",
     "The ticking clock cuts through the noise. You can turn a scattered stack of notes into a sensible order remarkably quickly.",
     "A tight deadline helps you choose what matters.",
     "An unexpected chapter can swallow the time you saved.",
     "Set an earlier mini-deadline and finish one practice paper before the final night.",
     "Pour over coffee sampler"
    ],
    "base": [
     72
    ]
   },
   {
    "text": [
     "The steady regular",
     "Same seat, same hour, another page done.",
     "Your advantage comes from showing up on ordinary days. Familiar routines give even a hard topic a manageable shape.",
     "Review is already built into your week.",
     "A long session can feel productive even if nothing sticks.",
     "Close the book every half hour and write three things you remember.",
     "Desk mat"
    ],
    "base": [
     86
    ]
   },
   {
    "text": [
     "The deep diver",
     "One good question can hold your attention for hours.",
     "You want the reason behind every rule. Once a concept clicks, you can explain it in a way that makes your friends smile.",
     "New problems feel easier when you know the underlying idea.",
     "A fascinating detail can eat an entire evening.",
     "Keep a list of side questions for after your main review.",
     "Hardcover journal"
    ],
    "base": [
     80
    ]
   },
   {
    "text": [
     "The pattern spotter",
     "You start with the exam and work backward.",
     "Past papers tell you where to put your energy. You have a knack for reducing a long chapter to a few useful ideas.",
     "You can tell a central idea from a detail.",
     "An unfamiliar format can throw your plan off.",
     "Test your summary against a problem you have never seen.",
     "Fine pen set"
    ],
    "base": [
     84
    ]
   }
  ],
  "eb": [
   [
    1
   ],
   [
    0
   ],
   [
    2
   ],
   [
    1
   ],
   [
    3
   ]
  ],
  "texts": [
   {
    "label": "Your focus peak",
    "on": "result",
    "map": [
     "11 p.m. on exam eve",
     "Your usual hour",
     "The moment it clicks",
     "Spotting the pattern"
    ]
   }
  ],
  "flag": {
   "on": "ilju",
   "list": [
    "병신",
    "정유",
    "무신",
    "기유",
    "임인",
    "계묘"
   ],
   "bonus": 4,
   "heading": "The scholar star",
   "yes": "Your day pillar carries Munchang, a traditional symbol of scholarship. Try teaching one idea in your own words.",
   "no": "Munchang, a symbol of scholarship, is absent from your day pillar. Your study habits still matter more than this symbol."
  },
  "notes": {
   "on": "element",
   "heading": "Your study routine",
   "map": {
    "목": "Build up from the basics in small steps.",
    "화": "Try 25 minutes of focus followed by a five-minute break.",
    "토": "Review in the same place at the same hour.",
    "금": "Keep a one-page summary and a short list of mistakes.",
    "수": "Explain the idea to someone without using your notes."
   }
  }
 },
 "roommate": {
  "title": "Could we live together?",
  "sub": "Dirty dishes, surprise guests and the little rules that make a home work.",
  "action": "Meet my roommate type",
  "animal": "dog",
  "label": "Roommates",
  "heading": "Life under one roof",
  "cat": "relation",
  "q": [
   [
    "Three days of your roommate’s dishes. You…",
    [
     "Have a serious chat at the sink",
     0
    ],
    [
     "Relax. Mine are there too.",
     1
    ],
    [
     "Sigh and wash them all",
     2
    ],
    [
     "Wash just my own bowl",
     3
    ]
   ],
   [
    "Which house rule matters most?",
    [
     "Knock before entering",
     3
    ],
    [
     "Share a meal once a week",
     2
    ],
    [
     "Stick to a cleaning schedule",
     0
    ],
    [
     "Work it out as we go",
     1
    ]
   ],
   [
    "What happens when you get home?",
    [
     "Ask if everyone has eaten",
     2
    ],
    [
     "Go straight to my room",
     3
    ],
    [
     "Straighten the shoes by the door",
     0
    ],
    [
     "Stretch out on the couch",
     1
    ]
   ],
   [
    "How do you handle bills and shared supplies?",
    [
     "Roughly even is fine",
     1
    ],
    [
     "Track every cent in a spreadsheet",
     0
    ],
    [
     "Transfer my share and leave it there",
     3
    ],
    [
     "Replace the toilet paper before it runs out",
     2
    ]
   ],
   [
    "Your roommate surprises you with a guest.",
    [
     "Say hi and slip away",
     3
    ],
    [
     "Grab snacks and join in",
     1
    ],
    [
     "Ask for advance notice next time",
     0
    ],
    [
     "Find them a blanket and a late snack",
     2
    ]
   ],
   [
    "What will they remember at move-out?",
    [
     "“You took such good care of us.”",
     2
    ],
    [
     "“Did we even live together?”",
     3
    ],
    [
     "“Living with you felt easy.”",
     1
    ],
    [
     "“The place was always spotless.”",
     0
    ]
   ]
  ],
  "metrics": [
   "Peace at home"
  ],
  "heads": [
   "What you bring",
   "Where you clash"
  ],
  "r": [
   {
    "text": [
     "The tidy guardian",
     "An empty sink is your idea of a warm welcome.",
     "You spot a spill long before it dries. Clear routines keep the house pleasant, and you feel particularly at ease when everyone follows them.",
     "You make shared spaces easy to use.",
     "A reminder can start to sound like an inspection.",
     "Agree on one shared standard and leave private rooms out of it.",
     "Room spray"
    ],
    "base": [
     70
    ]
   },
   {
    "text": [
     "The easygoing flatmate",
     "Yesterday’s mugs can wait until after breakfast.",
     "You make it easy for people to relax and invite friends over. A little chaos rarely bothers you, though others may reach their limit earlier.",
     "You can adjust to a last-minute change.",
     "Someone else may quietly take over chores.",
     "Choose one weekly task that belongs entirely to you.",
     "Ambient lamp"
    ],
    "base": [
     82
    ]
   },
   {
    "text": [
     "The house parent",
     "There’s usually a spare serving with someone’s name on it.",
     "You remember the missing groceries and notice when a roommate has had a long day. Caring for everyone can become an invisible second job.",
     "You turn a shared address into a home.",
     "Picking up every loose end can get tiring.",
     "Split responsibility for shopping before the next supply run.",
     "Mug set"
    ],
    "base": [
     88
    ]
   },
   {
    "text": [
     "The quiet neighbor",
     "You’d happily share a kitchen and keep separate calendars.",
     "You value the freedom to close the door after work. You extend the same courtesy to others without asking for a detailed explanation.",
     "You respect privacy and personal space.",
     "Silence can look like irritation.",
     "Schedule a short check-in for bills, chores and anything left unsaid.",
     "Sleep mask"
    ],
    "base": [
     76
    ]
   }
  ],
  "eb": [
   [
    1
   ],
   [
    0
   ],
   [
    2
   ],
   [
    1
   ],
   [
    3
   ]
  ],
  "texts": [
   {
    "label": "Dish patience",
    "on": "result",
    "map": [
     "Immediately",
     "Three days",
     "One hour",
     "My own dishes"
    ]
   },
   {
    "label": "Best match",
    "on": "element",
    "map": [
     "Water",
     "Wood",
     "Fire",
     "Earth",
     "Metal"
    ]
   }
  ],
  "notes": {
   "on": "element",
   "heading": "Sharing a home",
   "map": {
    "목": "A Water roommate leaves space for new plans.",
    "화": "A Wood roommate brings fresh ideas for a night in.",
    "토": "A Fire roommate warms up your quiet routine.",
    "금": "An Earth roommate shares your love of a stable plan.",
    "수": "A Metal roommate helps turn a flexible plan into a workable routine."
   }
  }
 },
 "clutter": {
  "title": "What’s hiding on your chair?",
  "sub": "A delivery box, an old T-shirt and ten minutes before guests arrive.",
  "action": "Check my clutter style",
  "animal": "rat",
  "label": "Room reset",
  "heading": "Your room in a nutshell",
  "cat": "fun",
  "q": [
   [
    "What happens to a delivery box?",
    [
     "Keep it if it’s sturdy",
     0
    ],
    [
     "Save it if it held a gift",
     1
    ],
    [
     "Put it by the door for now",
     2
    ],
    [
     "Break it down immediately",
     3
    ]
   ],
   [
    "What’s in your wardrobe?",
    [
     "Nothing. It’s all on the chair.",
     2
    ],
    [
     "Just what I wear this season",
     3
    ],
    [
     "Clothes that might fit again",
     0
    ],
    [
     "Class shirts from old trips",
     1
    ]
   ],
   [
    "A friend is ten minutes away. What do you do?",
    [
     "Hide everything in sight",
     2
    ],
    [
     "Nothing much to tidy",
     3
    ],
    [
     "Close the storage cupboard",
     0
    ],
    [
     "Bring out the memory box",
     1
    ]
   ],
   [
    "What fills your drawers?",
    [
     "Rubber bands and spare utensils",
     0
    ],
    [
     "Letters and movie tickets",
     1
    ],
    [
     "Receipts and mystery objects",
     2
    ],
    [
     "Mostly air",
     3
    ]
   ],
   [
    "What happens on cleaning day?",
    [
     "I get lost in memories",
     1
    ],
    [
     "I fill three bags in no time",
     3
    ],
    [
     "Everything seems useful again",
     0
    ],
    [
     "I need a break before I start",
     2
    ]
   ],
   [
    "Pick your 2027 room goal.",
    [
     "Own fewer than a hundred things",
     3
    ],
    [
     "Give keepsakes a dedicated shelf",
     1
    ],
    [
     "See my chair again",
     2
    ],
    [
     "Clear storage and sell the extras",
     0
    ]
   ]
  ],
  "metrics": [
   "Clutter"
  ],
  "heads": [
   "Your strength",
   "Where it piles up"
  ],
  "r": [
   {
    "text": [
     "The just-in-case collector",
     "You know the perfect use for that box. Eventually.",
     "You can produce an obscure spare part at a moment’s notice. The trouble starts when every shelf holds a future project.",
     "You see potential in ordinary things.",
     "Keeping every duplicate makes the useful one hard to find.",
     "Choose one box for spares and keep only what fits.",
     "Desk organizer"
    ],
    "base": [
     86
    ]
   },
   {
    "text": [
     "The memory curator",
     "Each ticket is a tiny time machine.",
     "A school shirt takes you back to the bus ride home. You collect stories, and an ordinary drawer can contain a decade.",
     "You remember the details that make people feel known.",
     "A quick tidy often turns into an afternoon of nostalgia.",
     "Photograph one bulky keepsake and write down its story.",
     "Instant photo album"
    ],
    "base": [
     70
    ]
   },
   {
    "text": [
     "The chair climber",
     "There’s a chair somewhere under that sweater.",
     "Worn once but still clean is a perfectly reasonable category. It just needs a better home than the nearest flat surface.",
     "You keep daily favorites close at hand.",
     "One shirt can quietly become a whole wardrobe.",
     "Give clothes you’ll wear again a single hook.",
     "Over door hooks"
    ],
    "base": [
     90
    ]
   },
   {
    "text": [
     "The minimalist",
     "You probably cleared the drawer yesterday.",
     "Open space helps you feel ready for the next thing. You enjoy a quick decision and rarely let packaging settle in.",
     "You can reset a room in minutes.",
     "Sometimes the item you need is already gone.",
     "Give uncertain items one evening in a holding box.",
     "Small whiteboard"
    ],
    "base": [
     18
    ]
   }
  ],
  "eb": [
   [
    2
   ],
   [
    1
   ],
   [
    3
   ],
   [
    0
   ],
   [
    1
   ]
  ],
  "texts": [
   {
    "label": "Hard to toss",
    "on": "result",
    "map": [
     "Sturdy boxes",
     "Old class shirts",
     "Worn-once knits",
     "Almost nothing"
    ]
   },
   {
    "label": "Reset",
    "on": "element",
    "map": [
     "Clear a shelf",
     "15 minutes",
     "One in, one out",
     "Wait a day",
     "Resell it"
    ]
   }
  ],
  "flag": {
   "on": "jiji",
   "list": [
    "진",
    "술",
    "축",
    "미"
   ],
   "bonus": 4,
   "heading": "The storage symbol",
   "yes": "Your day branch belongs to a group associated with holding on to things. Give your keepsakes one place to live.",
   "no": "Your day branch sits outside the traditional storage group. Notice what stacks up when you are busy."
  }
 },
 "spouse": {
  "title": "What kind of spouse would you be?",
  "sub": "Imagine a first payday, a shared home and an ordinary Sunday ten years from now.",
  "action": "Find my marriage style",
  "animal": "rabbit",
  "label": "Marriage",
  "heading": "Your life together",
  "cat": "relation",
  "q": [
   [
    "It’s your first payday as a married couple.",
    [
     "Open our shared budget together",
     0
    ],
    [
     "Celebrate with little gifts",
     1
    ],
    [
     "Pool expenses and keep the rest separate",
     2
    ],
    [
     "Set up automatic payments",
     3
    ]
   ],
   [
    "Your spouse sleeps in on Saturday.",
    [
     "Enjoy my own morning",
     2
    ],
    [
     "Make breakfast for later",
     3
    ],
    [
     "Cuddle up and stay in bed",
     1
    ],
    [
     "Plan a chat about the week when they wake",
     0
    ]
   ],
   [
    "Your first big argument. What do you do?",
    [
     "List the issues and find a compromise",
     0
    ],
    [
     "Try a sweet gesture",
     1
    ],
    [
     "Take some time in separate rooms",
     2
    ],
    [
     "Make sure we both eat anyway",
     3
    ]
   ],
   [
    "What’s essential in your new home?",
    [
     "A cozy sofa for two",
     1
    ],
    [
     "A room or corner of my own",
     2
    ],
    [
     "Enough storage for everything",
     3
    ],
    [
     "A shared decision within budget",
     0
    ]
   ],
   [
    "How do you handle holidays with both families?",
    [
     "Organize gifts, travel and timing",
     3
    ],
    [
     "Agree on a fair visiting schedule",
     0
    ],
    [
     "Stick close to my spouse",
     1
    ],
    [
     "Say hello and leave time for ourselves",
     2
    ]
   ],
   [
    "Ten years from now, what do you picture?",
    [
     "Cheering each other’s separate dreams",
     2
    ],
    [
     "Still holding hands on our walks",
     1
    ],
    [
     "Buying something we saved for together",
     0
    ],
    [
     "A family calendar that runs smoothly",
     3
    ]
   ]
  ],
  "metrics": [
   "Chemistry"
  ],
  "heads": [
   "Your best habit",
   "A tricky moment"
  ],
  "r": [
   {
    "text": [
     "The equal partner",
     "You make big dreams feel like shared projects.",
     "You love having a plan you both helped write. Shared goals give ordinary decisions, from groceries to holidays, a sense of direction.",
     "You make expectations clear before they cause friction.",
     "A tiny expense can become a meeting about fairness.",
     "Save one date night for conversation that has nothing to do with logistics.",
     "Household budget journal"
    ],
    "base": [
     84
    ]
   },
   {
    "text": [
     "The lifelong newlywed",
     "A little affection is part of your daily routine.",
     "You’ll keep leaving notes long after the honeymoon. Knowing your partner is thinking of you matters more than a grand occasion.",
     "You keep warmth alive on ordinary days.",
     "A late reply can feel unusually personal.",
     "Talk about what a busy day looks like for each of you.",
     "Matching mugs"
    ],
    "base": [
     92
    ]
   },
   {
    "text": [
     "The independent pair",
     "Two hobbies, two favorite chairs and a shared front door.",
     "You like being close without having to do everything together. After time apart you come back with fresh stories.",
     "You leave room for individual ambitions.",
     "Unplanned weekends can become two parallel lives.",
     "Protect one small ritual that belongs to both of you.",
     "Mini reading lamp"
    ],
    "base": [
     74
    ]
   },
   {
    "text": [
     "The household director",
     "You already know which day the recycling goes out.",
     "You keep the small moving parts of a home in sync. Your partner may only notice the effort when you take a day off.",
     "You anticipate problems and prepare for them.",
     "Delegating can turn into supervising.",
     "Give your partner full ownership of one recurring task.",
     "Reed diffuser set"
    ],
    "base": [
     88
    ]
   }
  ],
  "eb": [],
  "texts": [
   {
    "label": "First argument",
    "on": "result",
    "map": [
     "Budget categories",
     "Slow replies",
     "Weekend plans",
     "Chore rotation"
    ]
   },
   {
    "label": "Day animal",
    "on": "jiji",
    "map": {
     "자": "Rat",
     "축": "Ox",
     "인": "Tiger",
     "묘": "Rabbit",
     "진": "Dragon",
     "사": "Snake",
     "오": "Horse",
     "미": "Sheep",
     "신": "Monkey",
     "유": "Rooster",
     "술": "Dog",
     "해": "Pig"
    }
   }
  ],
  "branchBonus": {
   "자": 2,
   "축": 3,
   "인": 1,
   "묘": 2,
   "진": 3,
   "사": 1,
   "오": 2,
   "미": 3,
   "신": 1,
   "유": 2,
   "술": 3,
   "해": 1
  }
 },
 "zombie": {
  "title": "How long would you last in a zombie movie?",
  "sub": "Six choices put you on the cast list. Find your role and your final day in the story.",
  "action": "Start the movie",
  "animal": "tiger",
  "label": "Zombie movie",
  "heading": "Your survival story",
  "cat": "fun",
  "q": [
   [
    "A zombie alert comes in at 3 a.m. What do you do?",
    [
     "Grab a bat and check outside",
     0
    ],
    [
     "Head for supplies",
     1
    ],
    [
     "Open a map to find a way out",
     2
    ],
    [
     "Roll over. It’s probably a dream.",
     3
    ]
   ],
   [
    "What’s your part in the group?",
    [
     "Listen to the radio and plan ahead",
     2
    ],
    [
     "Keep everyone laughing",
     3
    ],
    [
     "Lead the way",
     0
    ],
    [
     "Build a safe base",
     1
    ]
   ],
   [
    "You get one thing in your bag.",
    [
     "Food and water",
     1
    ],
    [
     "My favorite collectible",
     3
    ],
    [
     "A radio and spare power",
     2
    ],
    [
     "My trusty piece of gear",
     0
    ]
   ],
   [
    "A zombie arrives at the door.",
    [
     "Ask who it is",
     3
    ],
    [
     "Open up and face it",
     0
    ],
    [
     "Push furniture against the door",
     1
    ],
    [
     "Locate the back exit",
     2
    ]
   ],
   [
    "What do you say during a zombie film?",
    [
     "“That one’s hiding a bite.”",
     2
    ],
    [
     "“What about food?”",
     1
    ],
    [
     "“I’d be the first to go.”",
     3
    ],
    [
     "“Why are they hiding?” ",
     0
    ]
   ],
   [
    "Day 100. Where are you?",
    [
     "Growing vegetables on the roof",
     1
    ],
    [
     "Finding the missing research lab",
     2
    ],
    [
     "Leading a scouting party",
     0
    ],
    [
     "Probably in the zombie crowd",
     3
    ]
   ]
  ],
  "metrics": [
   "Teamwork"
  ],
  "heads": [
   "Your best scene",
   "Your plot twist"
  ],
  "r": [
   {
    "text": [
     "The fearless lead",
     "You’re already halfway through the door when the music changes.",
     "You make the first move when everyone else is frozen. Your confidence brings the cast together, even when the script gives you a short run.",
     "You volunteer when nobody else will.",
     "You tend to miss the warning signs in the soundtrack.",
     "Give the quietest character a chance to finish their sentence.",
     "Mini massager"
    ],
    "base": [
     90
    ]
   },
   {
    "text": [
     "The base builder",
     "You’re thinking about winter before the opening credits end.",
     "You find comfort in routines and a full pantry. By episode three your unlikely group has a home and a shared calendar.",
     "You turn a temporary stop into a place to stay.",
     "You become a little too attached to the set.",
     "Let the group choose a second location for the sequel.",
     "Insulated tumbler"
    ],
    "base": [
     86
    ]
   },
   {
    "text": [
     "The radio genius",
     "You spotted the clue in the background of the first scene.",
     "You join scattered details into a working theory. Your friends start asking for the next plot twist before it arrives.",
     "You can keep track of several storylines at once.",
     "There’s always one more clue you want to check.",
     "Give your team the short version of your plan first.",
     "Charging stand"
    ],
    "base": [
     92
    ]
   },
   {
    "text": [
     "The unforgettable extra",
     "Your one line makes it into every trailer.",
     "You bring the human comedy to a tense story. You might disappear early, but the audience quotes your scene all the way home.",
     "You keep everyone laughing.",
     "Curiosity gets the better of you at the worst moment.",
     "Ask the director for a cameo in the sequel.",
     "Bath bombs"
    ],
    "base": [
     30
    ]
   }
  ],
  "eb": [
   [
    1
   ],
   [
    0
   ],
   [
    2
   ],
   [
    1
   ],
   [
    3
   ]
  ],
  "texts": [
   {
    "label": "Movie prop",
    "on": "element",
    "map": [
     "Wooden bat",
     "Flashlight",
     "Shovel",
     "Iron skillet",
     "Water supply"
    ]
   }
  ]
 },
 "night-owl": {
  "title": "Early bird or night owl? Your saju rhythm",
  "sub": "Are you a 5 a.m. person or a 3 a.m. person? Your day animal’s hour in Korean saju reveals your best time of day.",
  "action": "Find my rhythm",
  "animal": "rooster",
  "label": "Daily rhythm",
  "heading": "Your daily rhythm",
  "cat": "fun",
  "q": [
   [
    "What time do you wake up naturally without an alarm?",
    [
     "Before sunrise, even before 6",
     0
    ],
    [
     "Around 8 or 9, in time for breakfast",
     1
    ],
    [
     "After 10, close to lunch",
     2
    ],
    [
     "Without an alarm, I could sleep into the afternoon",
     3
    ]
   ],
   [
    "When does your brain work best?",
    [
     "Around lunchtime",
     1
    ],
    [
     "At dawn, when everyone’s asleep",
     3
    ],
    [
     "Early morning, before work",
     0
    ],
    [
     "After sunset, on the way home",
     2
    ]
   ],
   [
    "The night before an exam or deadline, you…",
    [
     "Only get going after dinner",
     2
    ],
    [
     "Sleep early, wake at 4 and review",
     0
    ],
    [
     "Pull an all-nighter and head straight out",
     3
    ],
    [
     "Get it all done at a café during the day",
     1
    ]
   ],
   [
    "Best time for weekend plans?",
    [
     "After 10 p.m., a late night out",
     3
    ],
    [
     "Noon, lunch",
     1
    ],
    [
     "9 a.m., brunch",
     0
    ],
    [
     "6 p.m., dinner",
     2
    ]
   ],
   [
    "When are your replies fastest?",
    [
     "7 a.m.",
     0
    ],
    [
     "8 p.m.",
     2
    ],
    [
     "2 p.m.",
     1
    ],
    [
     "2 a.m.",
     3
    ]
   ],
   [
    "Your happiest moment of the day?",
    [
     "A sunny lunchtime walk",
     1
    ],
    [
     "Night, when everyone’s asleep and my time begins",
     3
    ],
    [
     "Watching the sunset on the way home",
     2
    ],
    [
     "A cup of coffee in the quiet morning",
     0
    ]
   ]
  ],
  "metrics": [
   "Early-bird score",
   "Night focus"
  ],
  "heads": [
   "When you’re at your best",
   "When your rhythm slips"
  ],
  "r": [
   {
    "text": [
     "The dawn achiever",
     "Done with half the day while others hit snooze",
     "Your mind is clearest in the quiet before sunrise. You feel settled only after finishing your workout, study and plans for the day in the morning. But after 10 p.m., your eyelids start closing mid-conversation.",
     "When others are dozing on the commute and you’ve already finished half of today’s work.",
     "When dinner plans run late. At the second stop, your battery dies first.",
     "Your morning energy is already top-notch. Pack important work into the first two hours, and set an end time for evening plans in advance. Protecting your rhythm is how you protect your energy.",
     "Drip coffee gift set"
    ],
    "base": [
     88,
     22
    ]
   },
   {
    "text": [
     "The midday powerhouse",
     "Gets more energetic after lunch",
     "You start slowly in the morning, but your focus rises with the sun. Ideas flow better in afternoon meetings than morning ones, and the more you move during the day, the better you sleep. It’s the easiest rhythm for living on everyone else’s schedule.",
     "When everyone slumps after lunch and you stay sharp, wrapping things up.",
     "A day without sunlight. Stuck indoors all day, your body and mood both sag.",
     "Your daytime rhythm is already stable. Start with light tasks in the morning and schedule focused work after lunch. A ten-minute lunchtime walk protects your afternoon.",
     "Everyday tumbler"
    ],
    "base": [
     64,
     40
    ]
   },
   {
    "text": [
     "The sunset awakener",
     "A zombie on the way in, the lead on the way home",
     "You’re quiet in the morning and come alive as the sun goes down. Your head clears as quitting time nears, and your energy peaks at dinner plans or the gym. Your day really starts at 5 p.m.",
     "After work, knocking out the hobbies and workouts you put off, all at once.",
     "A 9 a.m. meeting. Your body is in the chair, but your mind is still under the covers.",
     "Your evening energy is a big strength. Before an important morning, turn the lights off just 30 minutes earlier. Your morning start-up time shrinks noticeably.",
     "Mood lamp"
    ],
    "base": [
     30,
     72
    ]
   },
   {
    "text": [
     "The 3 a.m. owl",
     "Sharpest at 3 a.m. while everyone sleeps",
     "Your focus switches on once the world goes quiet. You’re hazy during the day, but after midnight the ideas pour out and alone time feels endless. The next morning, though, is always a battle.",
     "At dawn, when everyone’s asleep and you finish what you put off in one deep session.",
     "2 a.m. before a morning commitment. “Just a little more” comes back as five snoozed alarms.",
     "Your night focus is a real talent. Just keep your wake-up time roughly the same every day. Even if you sleep late, a steady wake-up time tires your body less.",
     "Heated sleep mask"
    ],
    "base": [
     12,
     92
    ]
   }
  ],
  "eb": [
   [
    3,
    0
   ],
   [
    1,
    2
   ],
   [
    2,
    0
   ],
   [
    0,
    1
   ],
   [
    -2,
    4
   ]
  ],
  "style": "new",
  "flag": {
   "on": "jiji",
   "list": [
    "인",
    "묘",
    "진",
    "사"
   ],
   "bonus": 6,
   "heading": "Your day animal’s hour",
   "yes": "Your day branch ({v}) belongs to a morning hour in the traditional 12-animal clock (3–11 a.m.), so it lifts your early-bird score.",
   "no": "Your day branch ({v}) belongs to the midday-to-dusk hours in the traditional 12-animal clock (11 a.m.–7 p.m.), so no bonus was added.",
   "alt": {
    "list": [
     "술",
     "해",
     "자",
     "축"
    ],
    "bonus": 0,
    "bonus2": 6,
    "yes": "Your day branch ({v}) belongs to the night-to-dawn hours in the traditional 12-animal clock (7 p.m.–3 a.m.), so it lifts your night focus."
   }
  },
  "texts": [
   {
    "label": "Day animal’s hour",
    "on": "jiji",
    "map": {
     "자": "Rat · 11pm–1am",
     "축": "Ox · 1–3am",
     "인": "Tiger · 3–5am",
     "묘": "Rabbit · 5–7am",
     "진": "Dragon · 7–9am",
     "사": "Snake · 9–11am",
     "오": "Horse · 11am–1pm",
     "미": "Sheep · 1–3pm",
     "신": "Monkey · 3–5pm",
     "유": "Rooster · 5–7pm",
     "술": "Dog · 7–9pm",
     "해": "Pig · 9–11pm"
    }
   }
  ]
 },
 "empathy": {
  "title": "Thinker or feeler? Your saju comfort style",
  "sub": "A friend says “I was sad, so I bought bread.” What do you reply? Find your facts-vs-feelings ratio and your ideal advice partner.",
  "action": "Find my comfort style",
  "animal": "dog",
  "label": "T or F",
  "heading": "Your comfort style",
  "cat": "relation",
  "q": [
   [
    "A friend says, “I was sad, so I bought bread.” Your first reply?",
    [
     "“What kind of bread?”",
     0
    ],
    [
     "“Oh no, what happened? Are you okay?”",
     1
    ],
    [
     "“Bread, really?” then suggest going to that bakery together",
     2
    ],
    [
     "“Aww, you were sad 😢” while thinking “but why bread?”",
     3
    ]
   ],
   [
    "A friend tells you about the same relationship problem for the third time.",
    [
     "“Mm-hmm, totally,” while the verdict is already in your head",
     3
    ],
    [
     "“Let’s sort it out for real,” and list the pros and cons",
     0
    ],
    [
     "“Told you so,” then stay on the phone until dawn",
     2
    ],
    [
     "“That must have been hard again…” and sigh along",
     1
    ]
   ],
   [
    "Watching a sad film, you…",
    [
     "Have tissues ready from minute ten",
     1
    ],
    [
     "Pretend to sniffle along while spotting plot holes",
     3
    ],
    [
     "Analyse: “In that situation they should have…”",
     0
    ],
    [
     "Say “I won’t cry,” then tear up when the lights go out",
     2
    ]
   ],
   [
    "A colleague comes back after being scolded for a mistake.",
    [
     "Say “it’s nothing” bluntly, then bring them a coffee",
     2
    ],
    [
     "“Wow, that was too much,” while working out the cause",
     3
    ],
    [
     "Feel upset with them and listen for ages",
     1
    ],
    [
     "Make them a checklist so it won’t happen again",
     0
    ]
   ],
   [
    "Which comment stings the most?",
    [
     "“How do you cry more over other people’s problems?”",
     1
    ],
    [
     "“Are you a T?”",
     0
    ],
    [
     "“I thought you’d just listen, but you gave me the answer”",
     3
    ],
    [
     "“You sound cold, but nobody looks after people like you do”",
     2
    ]
   ],
   [
    "On the way home after giving advice, you think…",
    [
     "Was I too harsh earlier? Cringe",
     2
    ],
    [
     "Run through a mental checklist of whether it got solved",
     0
    ],
    [
     "I empathised well, but the answer was obvious",
     3
    ],
    [
     "Worried about their mood, you message them again",
     1
    ]
   ]
  ],
  "metrics": [
   "Facts vs. feelings",
   "Advice satisfaction"
  ],
  "units": [
   "",
   "%"
  ],
  "heads": [
   "When your advice shines",
   "When it backfires"
  ],
  "r": [
   {
    "text": [
     "The AI fact-checker",
     "Puts up three slides of solutions instead of comfort",
     "You see the problem before the feelings. When a friend opens up, causes, options and next steps line up in your head, and because you truly want to help, the solution comes out first. Problems often do get solved, but sometimes you hear “I just wanted comfort.”",
     "When a stuck friend says, after your one rundown, “Now I know what to do.”",
     "Starting with “So you should have…” when they just wanted you to listen. It hurts more because you’re right.",
     "Your problem-solving is already the best. Before offering a fix, say one line first: “That must have been really hard.” The same advice lands far more warmly.",
     "Hardcover journal"
    ],
    "base": [
     86,
     78
    ]
   },
   {
    "text": [
     "The emotional echo",
     "Tears up before the friend does",
     "Other people’s feelings reach you as they are. You cry when they cry and get angry when they’re angry, so people often say “talking to you makes me feel better.” But their feelings stay with you long after the talk ends.",
     "When a friend smiles again just because you sat and cried beside them.",
     "When you cry harder than they do, and they end up comforting you.",
     "Empathy is a rare gift. After a long talk, empty your own heart too with a walk or a warm tea. You need to stay well to be there next time.",
     "Herbal tea gift set"
    ],
    "base": [
     18,
     90
    ]
   },
   {
    "text": [
     "Cool outside, soft inside",
     "Says “told you so” while already handing over tissues",
     "You sound plain and practical, but inside you’re softer than anyone. You toss off “it’s nothing,” then pick up their favourite snack on the way home. The closer people get, the more they ask, “You’re secretly an F, right?”",
     "When you sound gruff but stay on the phone until dawn and your friend is moved.",
     "When your first words are so cold that they shut down before your care arrives.",
     "You already have plenty of warmth. Just remember your words lag a beat behind your actions. Say “I’m saying this because I’m worried” first and the misunderstanding disappears.",
     "Drip coffee gift set"
    ],
    "base": [
     62,
     84
    ]
   },
   {
    "text": [
     "The empathy performer",
     "Reactions say F, the verdict in your head says T",
     "You know exactly what reaction people want. You nail the empathy (“No way!”, “That’s awful”) while already having found the cause and answer. Your tact keeps the mood intact, but sometimes people doubt the empathy is real.",
     "When you lift a friend’s mood first, then get them to accept practical advice naturally.",
     "When your reactions are so smooth someone asks, “Are you even listening?”",
     "Having both empathy and judgement is a big strength. After reacting, share your real opinion at least once: “Here’s what worries me.” It comes across as sincere, not a performance.",
     "Perfume hand cream"
    ],
    "base": [
     70,
     72
    ]
   }
  ],
  "eb": [
   [
    -5
   ],
   [
    5
   ],
   [
    0
   ],
   [
    8
   ],
   [
    -8
   ]
  ],
  "style": "new",
  "ratio": {
   "i": 0,
   "hi": "Facts",
   "lo": "Feelings"
  },
  "texts": [
   {
    "label": "Ideal advice partner",
    "on": "element",
    "map": [
     "Water day stem · quiet, absorbing listener",
     "Wood day stem · fresh-perspective cheerleader",
     "Fire day stem · gets fired up with you",
     "Earth day stem · listens to the very end",
     "Metal day stem · cuts straight to the point"
    ]
   }
  ]
 },
 "pet": {
  "title": "Your 2027 lucky pet match, by Korean saju",
  "sub": "Cat or dog? Find the pet that matches your saju element and how devoted a pet parent you are.",
  "action": "Find my pet match",
  "animal": "dog",
  "label": "Pet match",
  "heading": "Your pet-parent type",
  "cat": "saju",
  "q": [
   [
    "You meet a cute dog on the street.",
    [
     "Ask the owner if I can give it a treat",
     0
    ],
    [
     "“How far are you walking?” I want to join",
     1
    ],
    [
     "Check where I can wash my hands, then pet it",
     2
    ],
    [
     "Just say hi with my eyes from a distance",
     3
    ]
   ],
   [
    "The first thing you’d buy for a new pet?",
    [
     "A sturdy leash and walking bag",
     1
    ],
    [
     "Toys it can play with alone",
     3
    ],
    [
     "Handmade treats and supplements",
     0
    ],
    [
     "A pet-hair vacuum and deodoriser",
     2
    ]
   ],
   [
    "Weekend morning with your pet?",
    [
     "Start with a thorough clean",
     2
    ],
    [
     "A big loop around the park",
     1
    ],
    [
     "Both sleep in and take it slow",
     3
    ],
    [
     "Make its favourite treats myself",
     0
    ]
   ],
   [
    "How do you show love?",
    [
     "Plenty of affection, when they come to me",
     3
    ],
    [
     "Petting all day and 100 photos",
     0
    ],
    [
     "Brushing and bathing",
     2
    ],
    [
     "Running and playing together",
     1
    ]
   ],
   [
    "You come home to a wrecked cushion.",
    [
     "Must have energy left, out for a walk",
     1
    ],
    [
     "“You were bored” and give a treat first",
     0
    ],
    [
     "Take a photo, share it in the group chat and laugh",
     3
    ],
    [
     "Sigh and tidy up first",
     2
    ]
   ],
   [
    "When you travel, your pet…",
    [
     "Gets a detailed pet-sitter checklist",
     2
    ],
    [
     "Stays somewhere trustworthy so I can relax",
     3
    ],
    [
     "Comes with me to a campsite where we can run",
     1
    ],
    [
     "Only pet-friendly places will do",
     0
    ]
   ]
  ],
  "metrics": [
   "Pet-parent devotion"
  ],
  "heads": [
   "Your best pet-parent moment",
   "Where it slips"
  ],
  "r": [
   {
    "text": [
     "The treats-before-my-meal devotee",
     "Skips their own meal, but the treats are fully stocked",
     "When your pet is happy, you’re happy. You buy every treat and toy said to be good, and your camera roll is already full of your pet. You’re so generous with affection that animals open up to you fast.",
     "When you open the door after work and your pet rushes to greet you.",
     "Buying everything they might want, until your own wallet and meals come last.",
     "You already overflow with love. Set an amount and budget for treats and toys, and fill the rest with time together. To a pet, that’s the biggest gift.",
     "Custom pet portrait keychain"
    ],
    "base": [
     96
    ]
   },
   {
    "text": [
     "The daily-walk energiser",
     "Puts on a raincoat and walks even in the rain",
     "Moving and playing together is love to you. You know several walking routes, and on weekends you search first for places your pet can go. Both of you end up fitter for it.",
     "When your pet runs around a new park, then looks back at you.",
     "Walking too long at your own pace until your pet sits down, worn out first.",
     "Your energy is already the best. Adjust walk time and distance to your pet’s age and condition. Plan rest days too, and you’ll keep walking happily for longer.",
     "Portable dog water bottle"
    ],
    "base": [
     84
    ]
   },
   {
    "text": [
     "The not-one-hair neat keeper",
     "A vacuum in one hand, a brush in the other",
     "You believe love comes through care. Brushing, baths and litter cleaning are all scheduled in your head, and you’re thorough about smells and hair. That’s why your pet always looks clean and healthy.",
     "When your freshly brushed pet lies down beside you, all soft and fluffy.",
     "So busy cleaning that you keep saying “wait” when your pet wants to play.",
     "Your care skills are already perfect. Set ten minutes a day for just playing, not cleaning. Add warmth to tidiness and you’re the best pet parent.",
     "Pet hair remover"
    ],
    "base": [
     78
    ]
   },
   {
    "text": [
     "The cool roommate",
     "Doesn’t call them over, but showers them with love when they come",
     "You think even living together, everyone needs their own time. You don’t force hugs or follow them around; you welcome them fully when they come to you. That’s exactly why your pet seeks you out first.",
     "When you’re reading and your pet quietly comes to settle beside you.",
     "Being so relaxed that you notice their bored signals late.",
     "Your respect is already plenty. Once a day, call their name first and play together. You can keep your distance and still grow closer.",
     "Instant camera"
    ],
    "base": [
     58
    ]
   }
  ],
  "eb": [
   [
    1
   ],
   [
    2
   ],
   [
    3
   ],
   [
    0
   ],
   [
    -1
   ]
  ],
  "style": "new",
  "texts": [
   {
    "label": "2027 pet match",
    "on": "element",
    "map": [
     "Energetic big dog · parrot",
     "Affectionate small dog",
     "Gentle retriever · hamster",
     "Aloof, elegant cat",
     "Fish · reptile"
    ]
   },
   {
    "label": "2027 pet luck",
    "on": "element",
    "map": [
     "A new connection on a walk",
     "Unexpected popularity from one pet photo",
     "Calm built from resting together",
     "Good ideas in a tidy space",
     "Clear thinking while watching the water"
    ]
   }
  ]
 },
 "trope": {
  "title": "Korean Saju × Main Character Trope & 2027 Plot Twist",
  "sub": "Korean astrology reveals which movie trope you’re actually living, plus your 2027 plot twist.",
  "action": "Reveal my trope",
  "animal": "tiger",
  "label": "Main character",
  "heading": "Your main character trope",
  "cat": "fun",
  "q": [
   [
    "Life throws its biggest crisis at you. You…",
    [
     "Sit by the window and reflect on what it all means",
     0
    ],
    [
     "Act first, deal with the fallout later",
     1
    ],
    [
     "Silently calculate your next move",
     2
    ],
    [
     "Quietly start with the small thing you can do today",
     3
    ]
   ],
   [
    "What’s your role in the friend group?",
    [
     "Mood-maker and chaos magnet",
     1
    ],
    [
     "Listens to everything, then drops the decisive line",
     2
    ],
    [
     "Slow to warm up, but the longest-lasting friend",
     3
    ],
    [
     "The feelings department, long messages in the group chat",
     0
    ]
   ],
   [
    "The sign that a turning point has arrived?",
    [
     "The first results of something you prepared for ages",
     3
    ],
    [
     "Playing the same song on repeat all day",
     0
    ],
    [
     "Small signals nobody else notices",
     2
    ],
    [
     "Everything suddenly starts going sideways",
     1
    ]
   ],
   [
    "Pick the defining scene of your life’s movie.",
    [
     "The twist where every clue clicks into place",
     2
    ],
    [
     "Heading into the final battle with your crew",
     3
    ],
    [
     "Running through an airport toward someone",
     1
    ],
    [
     "Leaning against a bus window on a rainy day",
     0
    ]
   ],
   [
    "How do you make New Year plans?",
    [
     "Write long entries about feelings and resolutions",
     0
    ],
    [
     "Break a one-year goal into stages",
     3
    ],
    [
     "No plan, just dive in",
     1
    ],
    [
     "Quietly prepare a plan for every scenario",
     2
    ]
   ],
   [
    "If a friend turned your life into a TV show, the title would be…",
    [
     "“Chaos, Again”",
     1
    ],
    [
     "“A Night of Too Many Thoughts”",
     0
    ],
    [
     "“Slow, But Wins in the End”",
     3
    ],
    [
     "“They Knew All Along”",
     2
    ]
   ]
  ],
  "metrics": [
   "Main Character Energy"
  ],
  "heads": [
   "Your main character moment",
   "When the plot drags"
  ],
  "r": [
   {
    "text": [
     "The A24 indie overthinker",
     "Even the morning commute plays out as a long take",
     "You replay your day like a film. You drift off staring out the window and find meaning in small conversations worth writing down. Because you read emotions so finely, your thoughts run long, and you hesitate in front of decisions.",
     "When you capture an uneventful day in your own way and friends say, “You write so well.”",
     "When the thinking scenes go on and on, but the scene where the lead actually acts never comes.",
     "Your sensitivity is already lead-actor level. This year, film one thing you’ve been mulling over as a “just try it” scene. The story moves faster than you expect.",
     "Instant film camera"
    ],
    "base": [
     88
    ]
   },
   {
    "text": [
     "The chaotic rom-com lead",
     "Trips and crashes, yet somehow it all works out",
     "Nothing goes to plan, but something fun always happens. Wrong turns lead to great restaurants, and mistakes lead to new friends. People say being with you is like a sitcom.",
     "When a disaster of a day becomes the legendary episode friends still laugh about years later.",
     "When impulsive decisions pile up and the cleanup takes a whole season.",
     "Your chaos-attracting charm is plenty. For big decisions only, add a sleep-on-it rule. Keep the chaos fun and the regrets short.",
     "Mini projector"
    ],
    "base": [
     94
    ]
   },
   {
    "text": [
     "The quiet thriller mastermind",
     "Watches everything silently, then drops the twist at the end",
     "You seem quiet, but your mind is running every scenario. You catch shifts in tone and expression, and settle things with one decisive line when it counts. Friends often say, “You knew all along, didn’t you?”",
     "When everyone panics and you calmly pull out the plan B you prepared.",
     "When you hide your thoughts so well that even people close to you misread them.",
     "Your insight is already top tier. Show one trusted person the first page of your plan. A story written together goes further than a thriller written alone.",
     "Cinema art book"
    ],
    "base": [
     82
    ]
   },
   {
    "text": [
     "The slow-burn fantasy hero",
     "Starts slow, ends the final season as the strongest in the world",
     "You don’t stand out at first, but you keep growing. You keep going when others quit, and one day people ask, “When did you get this good?” Holding on to a goal for the long haul is your biggest weapon.",
     "When you finally achieve what you set out to do after holding on, and smile quietly.",
     "Nights when results are slow to show and you doubt whether your effort is on track.",
     "Your growth curve already points up. Break your big goal into small quests and tick them off one by one. Visible progress fuels your persistence.",
     "Ambient sunset lamp"
    ],
    "base": [
     76
    ]
   }
  ],
  "eb": [
   [
    2
   ],
   [
    4
   ],
   [
    0
   ],
   [
    1
   ],
   [
    3
   ]
  ],
  "style": "new",
  "texts": [
   {
    "label": "2027 Season Plot Twist",
    "on": "result",
    "map": [
     "Fall 2027 · the move or job switch you kept putting off",
     "Spring 2027 · a connection that starts somewhere unexpected",
     "Summer 2027 · the plan you quietly prepared is revealed",
     "Winter 2027 · years of effort finally level up"
    ]
   },
   {
    "label": "Co-Star Element Match",
    "on": "element",
    "map": [
     "Water day stem · the grounded bestie",
     "Wood day stem · the one who sets up your next arc",
     "Fire day stem · the scene-stealing hype friend",
     "Earth day stem · the steady supporting lead",
     "Metal day stem · the sharp strategist"
    ]
   }
  ]
 },
 "manifest": {
  "title": "Korean Saju × 2027 Manifestation Style & Luck Code",
  "sub": "Why your manifestation hasn’t worked yet, according to Korean saju, and the fastest way to attract luck in 2027.",
  "action": "Find my luck code",
  "animal": "rabbit",
  "label": "Luck code",
  "heading": "Your manifestation style",
  "cat": "saju",
  "q": [
   [
    "How do you set New Year goals?",
    [
     "Write them as if they’ve already happened",
     0
    ],
    [
     "Set a direction, then forget about it",
     1
    ],
    [
     "My goals change with the situation",
     2
    ],
    [
     "Just start with the first month’s tasks",
     3
    ]
   ],
   [
    "When something you want isn’t working out, you…",
    [
     "Change the approach and try again",
     3
    ],
    [
     "Look at my vision board and refocus",
     0
    ],
    [
     "Let go for a while and focus on something else",
     1
    ],
    [
     "Think “there’s a reason” and find another path",
     2
    ]
   ],
   [
    "Think back to a time luck found you.",
    [
     "When an unexpected chance came at the end of the worst day",
     2
    ],
    [
     "When I made the first move",
     3
    ],
    [
     "Suddenly, when I’d completely forgotten about it",
     1
    ],
    [
     "When something I’d wanted for ages came true exactly",
     0
    ]
   ],
   [
    "Obsess or let go?",
    [
     "Decide what I want, but don’t cling",
     1
    ],
    [
     "Imagine it every day until it happens",
     0
    ],
    [
     "Less thinking, more doing, until it works",
     3
    ],
    [
     "If it fails, find something more fun",
     2
    ]
   ],
   [
    "Your phone wallpaper is…",
    [
     "A widget with today’s to-dos",
     3
    ],
    [
     "A random photo that keeps changing",
     2
    ],
    [
     "A photo of a goal I want to reach",
     0
    ],
    [
     "A clean, empty screen",
     1
    ]
   ],
   [
    "When friends wish you luck, they say…",
    [
     "“It works for you when you stop thinking about it”",
     1
    ],
    [
     "“It works for you because you just do it”",
     3
    ],
    [
     "“Even when it flops, you always get something out of it”",
     2
    ],
    [
     "“If you write it down, you get it”",
     0
    ]
   ]
  ],
  "metrics": [
   "2027 Luck Magnet Score"
  ],
  "heads": [
   "When luck sticks",
   "When luck gets blocked"
  ],
  "r": [
   {
    "text": [
     "The scripting & vision board type",
     "Writes the future as if it already happened",
     "The clearer the picture in your head, the more energy you get. Writing what you want in detail and making a vision board settles your mind. Many people like you have seen written goals come true one by one.",
     "When you open a goal list from a year ago and find it already came true.",
     "Spending all your time decorating the notebook and pushing the first action to next week.",
     "Your visualising power is plenty. Next to each goal, write one thing you’ll do this week. Pictures become real faster.",
     "Five minute journal"
    ],
    "base": [
     90
    ]
   },
   {
    "text": [
     "The detachment magnet",
     "What you want shows up the moment you stop caring",
     "Trying harder tangles things, and letting go loosens them; you’ve felt this often. Decide what you want, forget it for a while, and chances appear from unexpected places. You also know impatience breaks the flow.",
     "When the message you were waiting for arrives just as you were about to give up.",
     "Checking results several times a day until you’re worn out.",
     "Letting go is a real gift. Once you set a goal, check on it only once a month. Spend the rest of the time enjoying today.",
     "Crystal candle"
    ],
    "base": [
     86
    ]
   },
   {
    "text": [
     "The chaos-to-luck alchemist",
     "The more things go wrong, the better the outcome",
     "You shine when things don’t go to plan. A missed train leads to a great person, a failed exam to a better path. Looking back, you know most of your luck came from the unexpected.",
     "When a ruined plan turns into a story that starts with “thanks to that.”",
     "Getting so used to chaos that you invite crises you didn’t need.",
     "Your turnaround power is already the best. On days things go wrong, write down one thing you gained because of it. Your eye for luck gets sharper.",
     "Vision board kit"
    ],
    "base": [
     92
    ]
   },
   {
    "text": [
     "The action-first magnet",
     "Moves before thinking and brings luck home in person",
     "You go looking rather than waiting. If you’re curious, you reach out; if you want it, you sign up. More tries mean more misses, but also more lucky breaks.",
     "When you message someone you’d hesitated over and it turns into a big opportunity.",
     "Starting several things at once and finishing none.",
     "Your drive is already a luck engine. Pick one goal a month to see through to the end. Results start to stack up with every move.",
     "Fountain pen gift set"
    ],
    "base": [
     84
    ]
   }
  ],
  "eb": [
   [
    2
   ],
   [
    1
   ],
   [
    3
   ],
   [
    0
   ],
   [
    4
   ]
  ],
  "style": "new",
  "notes": {
   "on": "cheongan",
   "heading": "Your 2027 luck flow",
   "map": {
    "갑": "In 2027 the year stem jeong (丁) is sanggwan (expression) for your gap day stem. Here that means luck flows when you write down and say what you want.",
    "을": "In 2027 the year stem jeong (丁) is siksin (creation) for your eul day stem. Here that means luck flows when you write down and say what you want.",
    "병": "In 2027 the year stem jeong (丁) is geopjae (self) for your byeong day stem. Here that means luck sticks when you set your own standard instead of comparing.",
    "정": "In 2027 the year stem jeong (丁) is bigyeon (self) for your jeong day stem. Here that means luck sticks when you set your own standard instead of comparing.",
    "무": "In 2027 the year stem jeong (丁) is jeongin (learning) for your mu day stem. Here that means luck follows when you learn, rest and recharge.",
    "기": "In 2027 the year stem jeong (丁) is pyeonin (learning) for your gi day stem. Here that means luck follows when you learn, rest and recharge.",
    "경": "In 2027 the year stem jeong (丁) is jeonggwan (order) for your gyeong day stem. Here that means luck becomes real when you set rules and deadlines.",
    "신": "In 2027 the year stem jeong (丁) is pyeongwan (order) for your sin day stem. Here that means luck becomes real when you set rules and deadlines.",
    "임": "In 2027 the year stem jeong (丁) is jeongjae (wealth) for your im day stem. Here that means luck becomes real when you set goals in concrete numbers.",
    "계": "In 2027 the year stem jeong (丁) is pyeonjae (wealth) for your gye day stem. Here that means luck becomes real when you set goals in concrete numbers."
   }
  },
  "texts": [
   {
    "label": "Best Manifestation Method",
    "on": "result",
    "map": [
     "3-line morning scripting + vision board",
     "Set the goal once, then focus on today",
     "When plans break, find one “thanks to this”",
     "One small action toward your goal every day"
    ]
   },
   {
    "label": "Energy Blocker to Drop",
    "on": "result",
    "map": [
     "Making pretty plans but delaying action",
     "Checking results daily and getting impatient",
     "Deciding one small mistake ruined the whole day",
     "Comparing your pace with everyone else’s"
    ]
   }
  ]
 },
 "soundtrack": {
  "title": "Korean Saju × BookTok Genre & Soul Playlist Vibe",
  "sub": "Drop your birthday. Korean saju matches your 2027 BookTok genre and your night-drive playlist vibe.",
  "action": "Match my genre",
  "animal": "snake",
  "label": "Book & playlist",
  "heading": "Your book & playlist vibe",
  "cat": "fun",
  "q": [
   [
    "Which mood pulls you in on a rainy day?",
    [
     "Candlelight in an old library",
     0
    ],
    [
     "A café window and a fluttery conversation",
     1
    ],
    [
     "Bingeing an epic fantasy under the covers",
     2
    ],
    [
     "A walk alone, listening to the rain",
     3
    ]
   ],
   [
    "Which story arc hooks you most?",
    [
     "Two people who keep missing each other, then finally connect",
     1
    ],
    [
     "A story where hearts change little by little, without big events",
     3
    ],
    [
     "A twist on the last page that flips everything",
     0
    ],
    [
     "An ordinary hero who saves the world",
     2
    ]
   ],
   [
    "Driving alone, you…",
    [
     "Blast a film score and speed along",
     2
    ],
    [
     "Play dreamy music on a dark road",
     0
    ],
    [
     "Drive slowly, listening to radio stories",
     3
    ],
    [
     "Sing along to love songs",
     1
    ]
   ],
   [
    "How do you choose a book?",
    [
     "The more lines worth underlining, the better",
     3
    ],
    [
     "The longer the series and the bigger the world, the better",
     2
    ],
    [
     "The more reviews say “swoon,” the better",
     1
    ],
    [
     "The darker and more mysterious the cover, the better",
     0
    ]
   ],
   [
    "After finishing a book, you…",
    [
     "Start again from page one to find hidden clues",
     0
    ],
    [
     "Look up the fan wiki and lore guides",
     2
    ],
    [
     "Write down the lines that stayed with me",
     3
    ],
    [
     "Lie awake imagining the characters’ epilogue",
     1
    ]
   ],
   [
    "Friends describe your taste as…",
    [
     "“Another love song?”",
     1
    ],
    [
     "“You like the quiet stuff”",
     3
    ],
    [
     "“Explain that world to me another time”",
     2
    ],
    [
     "“You know your taste is a bit dark, right?”",
     0
    ]
   ]
  ],
  "metrics": [
   "Reading & listening immersion"
  ],
  "heads": [
   "When immersion shines",
   "When it goes too far"
  ],
  "r": [
   {
    "text": [
     "The dark academia mystery reader",
     "Turns pages all night in a corner of the library on a rainy day",
     "You’re drawn to dark, intellectual moods. Candlelit libraries, characters with secrets and last-page twists are your thing. Once you’re hooked, you ignore notifications until the chapter ends.",
     "When you guess the hidden clue before anyone else.",
     "3 a.m., when “one more chapter” lasts until sunrise.",
     "Your focus is already top level. Decide how many chapters before bed. You get to enjoy the thrill of picking it up again tomorrow.",
     "Kindle Paperwhite"
    ],
    "base": [
     94
    ]
   },
   {
    "text": [
     "The swoon-worthy romance reader",
     "Swoons and cries before the characters do",
     "You fall right into the feelings of a story. You swoon when two people finally connect and cry at goodbyes. You reread favourites again and again and cry at the same scene every time.",
     "When you close the book and smile at that scene all day.",
     "Holding real-life romance to book standards and getting disappointed alone.",
     "Feeling deeply is a real gift. Jot down the lines that moved you. On hard days, rereading them is good comfort.",
     "Book light"
    ],
    "base": [
     88
    ]
   },
   {
    "text": [
     "The world-building fantasy fan",
     "Memorises the maps and family trees",
     "You sink into vast worlds. The longer the series, the better, and you know the maps, timelines and family trees. When it ends, you keep the afterglow going with fan wikis and lore guides.",
     "When you nail a detail nobody else remembers and friends are amazed.",
     "When you start explaining the world and your listener’s eyes glaze over.",
     "Your deep-dive power is already the best. When you talk about it, share the single most fun detail first. If they’re curious, there’s time for the rest.",
     "Noise cancelling headphones"
    ],
    "base": [
     98
    ]
   },
   {
    "text": [
     "The quiet essay & real-life reader",
     "Copies underlined lines into a journal",
     "You love the texture of everyday life more than big events. You find comfort in someone’s day written plainly and underline the lines that stay with you. Reading slowly, each book stays with you a long time.",
     "When a line you happened to open to is exactly how you feel right now.",
     "Collecting great lines but putting off writing your own story.",
     "Your eye for lines is already excellent. Once a month, add a line of your own thoughts next to the quotes you collected. That becomes your own essay.",
     "Vinyl record player"
    ],
    "base": [
     74
    ]
   }
  ],
  "eb": [
   [
    1
   ],
   [
    0
   ],
   [
    2
   ],
   [
    1
   ],
   [
    3
   ]
  ],
  "style": "new",
  "texts": [
   {
    "label": "2027 Soul Book Genre",
    "on": "result",
    "map": [
     "Dark academia × psychological thriller",
     "Feel-good romance × coming-of-age",
     "Epic fantasy × sci-fi",
     "Essays × literary fiction"
    ]
   },
   {
    "label": "Night-Drive Playlist Vibe",
    "on": "element",
    "map": [
     "Acoustic indie & folk",
     "2000s pop-punk & dance",
     "Jazz & city pop",
     "Synth-pop & electronic",
     "Lo-fi R&B & ambient"
    ]
   }
  ]
 },
 "breakup": {
  "title": "After the breakup: how hard do you hold on?",
  "sub": "Fine the next morning, or checking their profile at 2 a.m.? Find your heartbreak pattern.",
  "action": "Read my heartbreak pattern",
  "animal": "rabbit",
  "label": "Breakup",
  "heading": "Your breakup pattern",
  "cat": "relation",
  "q": [
   [
    "The day after a breakup, you…",
    [
     "Check whether their profile photo is still the same",
     0
    ],
    [
     "Clear out the photos and the chat",
     1
    ],
    [
     "Feel surprisingly fine, which surprises even you",
     2
    ],
    [
     "Sign up for an early-morning workout",
     3
    ]
   ],
   [
    "You catch your ex’s perfume on a stranger in the street.",
    [
     "Think “oh, that scent” and keep walking",
     1
    ],
    [
     "Tear up out of nowhere that night",
     2
    ],
    [
     "Put in earbuds and walk faster",
     3
    ],
    [
     "Look around in case they’re nearby",
     0
    ]
   ],
   [
    "Where are your couple photos now?",
    [
     "You thought you deleted them, but they’re in the cloud",
     2
    ],
    [
     "Still there. No time to sort them out",
     3
    ],
    [
     "Safely kept in a hidden folder",
     0
    ],
    [
     "Deleted, and the trash emptied long ago",
     1
    ]
   ],
   [
    "A friend asks, “Are you okay?”",
    [
     "“I’m so busy I don’t even have time to think”",
     3
    ],
    [
     "Say no, and stay on the phone until dawn",
     0
    ],
    [
     "“Yeah, it’s over”",
     1
    ],
    [
     "“I’m honestly fine.” (For now.)",
     2
    ]
   ],
   [
    "Your ex texts, “How have you been?”",
    [
     "Write a reply ten times and delete it each time",
     0
    ],
    [
     "Delete it without reading",
     1
    ],
    [
     "Reply calmly, then feel shaken a few days later",
     2
    ],
    [
     "Post photos of your busy schedule first",
     3
    ]
   ],
   [
    "When does the breakup finally feel real?",
    [
     "Right there, the moment I say goodbye",
     1
    ],
    [
     "Much later, when the season changes",
     2
    ],
    [
     "On a rare day off with no plans",
     3
    ],
    [
     "When I see their new profile photo",
     0
    ]
   ]
  ],
  "metrics": [
   "Lingering feelings",
   "Aftershock risk"
  ],
  "heads": [
   "Your hidden strength",
   "When it hits hardest"
  ],
  "r": [
   {
    "text": [
     "The 2 a.m. profile detective",
     "Can’t text them, but notices every profile update",
     "You know it’s over, but your heart takes the slow road. You read meaning into every new profile photo and status, and keep writing messages you’ll never send. It shows how closely you paid attention when you were in love.",
     "The care you put into understanding someone will help you recognise the right person next time.",
     "Picking up your phone right before bed. The more you check, the more questions you have.",
     "Wanting to know is natural. At night, leave your phone away from the bed. One day without checking makes the next one easier, and one day you’ll notice you forgot to look.",
     "Pillow mist"
    ],
    "base": [
     88,
     66
    ]
   },
   {
    "text": [
     "The same-day clean break",
     "Photos, number and chat gone by that evening",
     "Once you decide, you act. You know keeping reminders around will shake you, so you clear them first and start the next day as usual. It isn’t coldness. You know the fastest way to protect yourself.",
     "Resilience that keeps your daily rhythm going even on hard days.",
     "Clearing everything so quickly can throw out your time to grieve, so a random song on a random day knocks you sideways.",
     "Before deleting the last traces, write one line about what was good and one about what you learned. Memories you let go of properly don’t come back to trip you up.",
     "Reed diffuser gift set"
    ],
    "base": [
     22,
     34
    ]
   },
   {
    "text": [
     "The three-months-later aftershock",
     "Fine at first, then falls apart when the season changes",
     "Right after the breakup you’re surprisingly calm. You tell worried friends you’re fine, and you believe it. Then a familiar street or scent arrives and all the postponed feelings land at once.",
     "Calm that lets you keep going and get things done in a crisis.",
     "The day the seasons change and you find the clothes you bought together. Everything you held back pours out.",
     "Late feelings are normal too. While you still look okay, tell someone you trust, “Honestly, it feels a bit empty.” Let it out a little at a time and it won’t become a wave.",
     "Herbal tea gift set"
    ],
    "base": [
     60,
     94
    ]
   },
   {
    "text": [
     "The busy-to-forget overachiever",
     "Joins a gym and buys a study guide the day after",
     "You don’t leave yourself time to be sad. Workouts, plans and work fill every hour, and people say you’re doing better than ever. You turn energy into growth, but Sunday nights alone still shake you a little.",
     "Drive that turns a hard time into new skills and habits.",
     "A day off when every plan is cancelled. With nothing to do, all the postponed thoughts rush in.",
     "Being able to keep moving is a real strength. Once a week, leave one evening free on purpose. Put feelings on the calendar and they won’t barge in unannounced.",
     "Mini massage gun"
    ],
    "base": [
     46,
     58
    ]
   }
  ],
  "eb": [
   [
    -1,
    -1
   ],
   [
    2,
    2
   ],
   [
    4,
    2
   ],
   [
    -5,
    -2
   ],
   [
    4,
    3
   ]
  ],
  "style": "new"
 },
 "charisma": {
  "title": "Do you have a commanding aura?",
  "sub": "People say you look intimidating even when you’re just standing there? Check your presence score and how often first impressions get you wrong.",
  "action": "Measure my aura",
  "animal": "tiger",
  "label": "Aura",
  "heading": "Your kind of presence",
  "cat": "saju",
  "q": [
   [
    "Someone asks, “Are you mad?” while you’re just sitting there.",
    [
     "Say “No” and leave it at that",
     0
    ],
    [
     "Laugh and say, “This is just my face”",
     1
    ],
    [
     "“No? Why, did something happen?”",
     2
    ],
    [
     "Spend the whole day wondering if your face looks scary",
     3
    ]
   ],
   [
    "Nobody speaks up in a meeting or a group. You…",
    [
     "Say, “Okay, I’ll go first,” and start",
     2
    ],
    [
     "Tremble inside while acting calm",
     3
    ],
    [
     "Stay quiet, yet everyone looks at you",
     0
    ],
    [
     "Break the ice with a light joke",
     1
    ]
   ],
   [
    "Someone quietly cuts in line.",
    [
     "Just look at them. That usually does it",
     0
    ],
    [
     "Debate whether to say something, then text a friend about it",
     3
    ],
    [
     "Smile and say clearly, “There’s a line here”",
     1
    ],
    [
     "Tell them right away, “You need to go to the back”",
     2
    ]
   ],
   [
    "When opinions clash, your style is…",
    [
     "Seem to listen to everyone, then land the decision your way",
     1
    ],
    [
     "Lay out the evidence and persuade head-on",
     2
    ],
    [
     "Say something harsh, then regret it as soon as you walk away",
     3
    ],
    [
     "Say only what’s needed and wait",
     0
    ]
   ],
   [
    "What do new people often tell you?",
    [
     "“You’re much softer than you look”",
     3
    ],
    [
     "“You were hard to approach”",
     0
    ],
    [
     "“You really get things moving”",
     2
    ],
    [
     "“You’re gentle, but quietly firm”",
     1
    ]
   ],
   [
    "You get home after a hard day.",
    [
     "Plan tomorrow’s tasks, then rest",
     2
    ],
    [
     "Have some quiet time alone, as usual",
     0
    ],
    [
     "Cheer yourself up with something you love",
     1
    ],
    [
     "Head straight under the covers as soon as the door shuts",
     3
    ]
   ]
  ],
  "metrics": [
   "Presence",
   "First-impression mix-up"
  ],
  "heads": [
   "When your presence shines",
   "When it backfires"
  ],
  "r": [
   {
    "text": [
     "The silent boss",
     "Says nothing, and the room changes",
     "You’re not trying to look serious, yet people straighten up around you. You talk little and your expression rarely changes, so everyone listens when you do speak. Often you’re just thinking about lunch.",
     "When everyone is scrambling and one quiet sentence from you settles it.",
     "You’re only tired, yet three people ask if you’re angry.",
     "Your presence is already enough. When you meet someone new, smile and say hello first. “Scary” turns into “reliable.”",
     "Classic leather belt"
    ],
    "base": [
     78,
     84
    ]
   },
   {
    "text": [
     "The velvet glove",
     "Speaks softly and still gets their way",
     "You smile and go along with people, but you’ve never given ground on what matters. You steer a conversation where you want it without raising your voice. People realise much later that you’re the strongest one in the room.",
     "When everyone nods along to your idea without a single raised voice.",
     "Because you’re always smiling, people who cross a line don’t even realise it.",
     "Gentle strength is a rare weapon. When you truly dislike something, drop the smile for a moment and say so. Once is enough.",
     "Woody reed diffuser set"
    ],
    "base": [
     70,
     32
    ]
   },
   {
    "text": [
     "The charge leader",
     "If nobody volunteers, you raise your hand",
     "You can’t stand hesitation. Meetings or trips, the moment there’s silence you’re out front running things. Your quick voice and decisions make you seem tough, but it’s usually your sense of responsibility moving first.",
     "When your first words get a stalled plan moving.",
     "You carry everyone else’s share and look back to find you’re running alone.",
     "Your drive is clear. Next time, wait five seconds before you raise your hand. Someone else may be ready to step up.",
     "3-in-1 wireless charging stand"
    ],
    "base": [
     82,
     58
    ]
   },
   {
    "text": [
     "The tough-looking softie",
     "A tiger outside, a pudding under the duvet at home",
     "Your look or tone makes you seem tough, but inside you’re softer than anyone. You say your piece confidently, then replay it all night wondering if you went too far. Close friends all say you’re the gentlest of the lot.",
     "When you, the “tough one,” are first to cry or to look after everyone and they’re all surprised.",
     "Acting fine for so long means nobody notices on the days you need comfort.",
     "Looking strong and being strong can be different. Tell one person you’re close to, “Honestly, I was nervous.” That honesty is your real charm.",
     "Mini massage gun"
    ],
    "base": [
     46,
     72
    ]
   }
  ],
  "eb": [
   [
    3,
    1
   ],
   [
    4,
    -2
   ],
   [
    2,
    0
   ],
   [
    5,
    4
   ],
   [
    1,
    2
   ]
  ],
  "style": "new",
  "flag": {
   "on": "ilju",
   "list": [
    "경진",
    "경술",
    "임진",
    "임술",
    "무술"
   ],
   "bonus": 12,
   "heading": "Goegang day pillar",
   "yes": "Your day pillar ({v}) is one of the five goegang days, traditionally seen as a day of strong energy. Here it counts as decisiveness and presence, so it lifts your score.",
   "no": "Your day pillar ({v}) is neither a goegang nor a baekho day. Your presence comes from how you carry yourself rather than from a birth sign.",
   "alt": {
    "list": [
     "갑진",
     "을미",
     "병술",
     "정축",
     "무진",
     "임술",
     "계축"
    ],
    "bonus": 9,
    "yes": "Your day pillar ({v}) is a baekho (white tiger) day, traditionally seen as a day of strong energy. Here it counts as presence and drive, so it lifts your score."
   }
  }
 },
 "comfort": {
  "title": "How do you comfort a friend?",
  "sub": "A friend calls you in tears. Are you the empath or the fixer? Check your comfort power and your blunt-truth risk.",
  "action": "Find my comfort style",
  "animal": "dog",
  "label": "Comfort",
  "heading": "Your comfort style",
  "cat": "relation",
  "q": [
   [
    "A friend calls you in tears. Your first words?",
    [
     "“Oh no, what happened…” and your own throat tightens",
     0
    ],
    [
     "“Slowly. Start from the beginning.” You size up the situation",
     1
    ],
    [
     "“Have you eaten? I’m coming over.”",
     2
    ],
    [
     "“Who was it? Want me to cry for you?”",
     3
    ]
   ],
   [
    "What do you text a friend who failed an exam or interview?",
    [
     "“When’s the next one? Let’s prepare together.”",
     1
    ],
    [
     "Say nothing and send a food delivery voucher",
     2
    ],
    [
     "“The interviewers clearly have no eye for talent. I’ll sort them out.”",
     3
    ],
    [
     "“You must be so upset… I’m tearing up too.”",
     0
    ]
   ],
   [
    "A friend has been ranting about their boss for an hour.",
    [
     "Quietly order another plate of snacks",
     2
    ],
    [
     "Do an impression of the boss and flip the mood",
     3
    ],
    [
     "Get angry with them, then angrier than them",
     0
    ],
    [
     "“Okay, what if you tried this?”",
     1
    ]
   ],
   [
    "You get a message: “I’ve been having a hard time lately.”",
    [
     "Send ten funny videos in a row",
     3
    ],
    [
     "Call right away and listen for two hours",
     0
    ],
    [
     "Ask what’s causing it",
     1
    ],
    [
     "“Keep tonight free. Dinner’s on me.”",
     2
    ]
   ],
   [
    "Your most common mistake when comforting someone?",
    [
     "Crying more than they do",
     0
    ],
    [
     "Being told “Are you lecturing me?” when you meant to help",
     1
    ],
    [
     "Not knowing what to say, so you keep offering food",
     2
    ],
    [
     "Cracking a joke that freezes the room",
     3
    ]
   ],
   [
    "When you’re the one struggling, what do you most want to hear?",
    [
     "“I’ll help. Let’s solve it together.”",
     1
    ],
    [
     "“Come out. Let’s get something good to eat.”",
     2
    ],
    [
     "“Want to hear one of my most embarrassing stories?”",
     3
    ],
    [
     "“I completely understand how you feel.”",
     0
    ]
   ]
  ],
  "metrics": [
   "Comfort power",
   "Blunt-truth risk"
  ],
  "heads": [
   "When you’re at your best",
   "Where it goes wrong"
  ],
  "r": [
   {
    "text": [
     "The empath who cries along",
     "Goes to listen and starts crying before the friend does",
     "You feel other people’s emotions as if they were your own. Before offering any advice you get angry with them and cry with them, so friends call you first when something goes wrong. After you hang up, though, their worries stay with you.",
     "Sitting beside a friend who needs someone on their side, not advice.",
     "Getting so swept up that your friend ends up comforting you. Listening is tiring too.",
     "Empathy is a rare gift. After a long call, take a walk or put on music to clear your own mind. You need to stay steady to keep listening.",
     "Perfume hand cream"
    ],
    "base": [
     88,
     10
    ]
   },
   {
    "text": [
     "The three-step fixer",
     "Has a plan before the tears are dry",
     "When a friend is struggling, you want to make the problem go away. While you listen you’re already sorting causes and solutions. You mean it with all your heart, yet sometimes you hear “Are you lecturing me?” and feel misunderstood.",
     "Laying out the order of things for a friend who doesn’t know where to start.",
     "Saying “You should have done that first” when they only wanted you to listen. It hurts more because it’s true.",
     "Your problem-solving is already strong. Before advising, ask once: “Do you want me to listen, or help find a fix?” The same words land far more warmly.",
     "Engraved pen"
    ],
    "base": [
     64,
     84
    ]
   },
   {
    "text": [
     "The one who just buys you dinner",
     "Clumsy with words, quick with fried chicken",
     "When you don’t know what to say, your actions speak. You quietly pay for dinner, pick them up at their door and send their favourite snacks. It may look gruff in the moment, but it’s the comfort people remember longest.",
     "Putting a warm meal in front of a friend who hasn’t eaten all day.",
     "Only buying food for a friend who wants to hear words. They may think you don’t get it.",
     "Showing care through action is powerful. Add one sentence: “I was worried after hearing about it, so I came.” It completes the meaning of that warm meal.",
     "Herbal tea gift set"
    ],
    "base": [
     76,
     34
    ]
   },
   {
    "text": [
     "The mood-shifting comedian",
     "Will get one laugh out of you no matter what",
     "You can’t stand a heavy atmosphere for long. If a friend is crying you pull out every joke and embarrassing story to get one smile. People say “I forget my troubles around you,” but serious talks feel awkward to you.",
     "When a friend who has been crying for ages bursts out laughing at something you said.",
     "Joking before they’ve finished talking. They may feel you’re taking it lightly.",
     "Making people laugh is a big gift. Save the jokes until your friend has finished. A joke from someone who listened first feels much warmer.",
     "Bath bomb gift set"
    ],
    "base": [
     70,
     56
    ]
   }
  ],
  "eb": [
   [
    2,
    1
   ],
   [
    3,
    2
   ],
   [
    4,
    -3
   ],
   [
    -2,
    5
   ],
   [
    4,
    -2
   ]
  ],
  "style": "new"
 },
 "cutoff": {
  "title": "How fast do you cut people off?",
  "sub": "Smiling on the outside, already done with them inside? Check your patience limit and your blocking speed.",
  "action": "Find my cut-off button",
  "animal": "snake",
  "label": "Cut-off",
  "heading": "Your cut-off style",
  "cat": "relation",
  "q": [
   [
    "A friend shows up 30 minutes late, laughing, with no apology.",
    [
     "Smile and say it’s fine, while vowing never to make plans again",
     0
    ],
    [
     "“If you’re late, at least say sorry!” right then and there",
     2
    ],
    [
     "Let it slide, but add 30 points to your mental tally",
     1
    ],
    [
     "Think “something must have happened” and enjoy the meal",
     3
    ]
   ],
   [
    "An acquaintance keeps putting you down, then says, “Just kidding, why so sensitive?”",
    [
     "“A joke is only a joke if both people laugh,” and shut it down",
     2
    ],
    [
     "Not worth replying. Laugh it off and stop contacting them from that day",
     0
    ],
    [
     "Laugh it off to avoid awkwardness, then fume about it at home",
     1
    ],
    [
     "Wonder first if you really were too sensitive",
     3
    ]
   ],
   [
    "Someone who never texts suddenly writes, “How are you? Can I ask a favour…”",
    [
     "Leave it on read or quietly leave the chat",
     0
    ],
    [
     "“Long time! That’s going to be hard, though.” A firm no",
     2
    ],
    [
     "Annoyed but can’t say no, so you help and regret it",
     3
    ],
    [
     "Let it go this once. Next time, they’re blocked",
     1
    ]
   ],
   [
    "You find out someone talked behind your back in a group chat.",
    [
     "Gather the evidence, ask them directly and settle it for good",
     2
    ],
    [
     "Not worth a word. Unfollow them and erase them from your life",
     0
    ],
    [
     "Lose sleep for days wondering what you did wrong",
     3
    ],
    [
     "Act like you don’t know, but never show them a weakness again",
     1
    ]
   ],
   [
    "How do you treat someone who never reaches for their wallet when the bill comes?",
    [
     "“Your turn this time, right?” and send your account details with a smile",
     2
    ],
    [
     "Put up with it twice. If it happens a third time, they’re cut",
     1
    ],
    [
     "Too awkward to bring up money, so you pay and stop seeing them",
     0
    ],
    [
     "“Maybe money’s tight for them” and pay again next time",
     3
    ]
   ],
   [
    "After you finally cut someone off completely, how do you honestly feel?",
    [
     "Relieved, like a weight is gone. Zero regrets",
     2
    ],
    [
     "Nothing. They’re reset to a stranger",
     0
    ],
    [
     "Relieved, but sometimes guilty that you went too far",
     3
    ],
    [
     "You held back so long that only the unfair moments come back",
     1
    ]
   ]
  ],
  "metrics": [
   "Patience limit",
   "Blocking speed",
   "Lingering grudge"
  ],
  "heads": [
   "What sets you off",
   "People you keep close"
  ],
  "r": [
   {
    "text": [
     "The silent vanisher",
     "Too tired to argue. Once they cross the line, they’re quietly logged out of your life",
     "You don’t get angry and you stay polite to the end. But once your mind rules “this person, no further,” you cut back contact without drama until you’re strangers. They never find out why.",
     "Rude jokes that cross the line, and a lack of basic courtesy and consideration.",
     "Straightforward grown-ups who keep a comfortable distance and good manners.",
     "Not wasting emotion is a real talent. But if someone truly matters, tell them once what hurt before you disappear.",
     "Noise-cancelling earbuds case"
    ],
    "base": [
     45,
     91,
     24
    ]
   },
   {
    "text": [
     "The 100-point lifetime ban",
     "Lets 99 things slide, then closes the door for good on the hundredth",
     "Usually you shrug and say “let it go,” forgiving most mistakes. But inside, points are piling up. When the tally is full, even something small sends them away for good without a backward glance.",
     "When someone treats your kindness as their right and never says thanks.",
     "Warm people who never hold back a “thank you” for small favours.",
     "When the tally hits about 50, say lightly, “That comment hurt a bit.” Holding it all in until you explode hurts you most.",
     "Aroma bath bomb set"
    ],
    "base": [
     86,
     52,
     84
    ]
   },
   {
    "text": [
     "The straight-talking clean cut",
     "Can’t stand two-faced people. Says it all, holds no grudge",
     "You can’t stand beating around the bush. You draw a clear line on the spot, and if it’s not a fit you end things with no regrets. You may look cold, but you’re fiercely loyal to your people.",
     "Two-faced behaviour and people who dodge responsibility with excuses.",
     "Honest, direct people who communicate coolly with no grudges.",
     "Your decisiveness is a big part of your charm, but sometimes people need empathy more than the right answer. Take three breaths before cutting someone off.",
     "Cooling body mist"
    ],
    "base": [
     36,
     94,
     19
    ]
   },
   {
    "text": [
     "The angel who can’t let go",
     "Ready to block them last night, replying with a smile today",
     "You have so much affection that you remember “they were good to me once” before their bad behaviour. You get hurt but can’t bring yourself to cut ties, so your own wellbeing takes the hit.",
     "When someone touches the family or friends you care about, or openly disrespects you.",
     "Reliable people who protect your kindness instead of using it.",
     "Trying to stay the good one for everyone can cost you yourself. This month, turn down just one plan with someone who drains you.",
     "Herbal tea and mug set"
    ],
    "base": [
     92,
     22,
     71
    ]
   }
  ],
  "eb": [
   [],
   [],
   [],
   [],
   []
  ],
  "style": "old"
 },
 "decision": {
  "title": "How do you make decisions?",
  "sub": "Thirty minutes to pick lunch, and the answer is still “whatever”? Check your indecision score and your regret rate.",
  "action": "Find my decision style",
  "animal": "sheep",
  "label": "Decisions",
  "heading": "Your decision style",
  "cat": "fun",
  "q": [
   [
    "A friend asks, “What do you want for lunch?”",
    [
     "“Anything!” (But not that…)",
     0
    ],
    [
     "Compare ratings of places nearby",
     1
    ],
    [
     "Half a second later: “Noodle soup!”",
     2
    ],
    [
     "“What do you feel like?”",
     3
    ]
   ],
   [
    "Buying clothes online, you…",
    [
     "Read every review photo and size chart",
     1
    ],
    [
     "Pay the moment you like it",
     2
    ],
    [
     "Screenshot it and run a poll in the group chat",
     3
    ],
    [
     "Ask for suggestions, then say none of them are right",
     0
    ]
   ],
   [
    "You open a streaming app.",
    [
     "Play the first thing on the screen",
     2
    ],
    [
     "Ask a friend, “What are you watching these days?”",
     3
    ],
    [
     "Scroll for thirty minutes saying there’s nothing to watch",
     0
    ],
    [
     "Check the ratings and reviews, then play",
     1
    ]
   ],
   [
    "Choosing where to stay on a trip, you…",
    [
     "Wait until the group agrees",
     3
    ],
    [
     "Say “anything’s fine” while adding more conditions",
     0
    ],
    [
     "Put ten options into a spreadsheet",
     1
    ],
    [
     "Fall for one photo and book on the spot",
     2
    ]
   ],
   [
    "What you picked turns out to be disappointing.",
    [
     "“Actually, the other one was better…”",
     0
    ],
    [
     "Go over where your judgement went wrong",
     1
    ],
    [
     "“Ugh, I should’ve looked a bit longer!”",
     2
    ],
    [
     "“You all said this was good!”",
     3
    ]
   ],
   [
    "What do you say most often at a crossroads?",
    [
     "“Wait, let me check one more”",
     1
    ],
    [
     "“Less thinking, more doing”",
     2
    ],
    [
     "“What would you do?”",
     3
    ],
    [
     "“I really don’t mind”",
     0
    ]
   ]
  ],
  "metrics": [
   "Indecision",
   "Regret rate"
  ],
  "heads": [
   "When you shine",
   "When it goes wrong"
  ],
  "r": [
   {
    "text": [
     "The “anything” rejecter",
     "Says anything is fine, then rules out every suggestion",
     "You want to avoid the pressure of choosing, but you know what you like. You start with “I’m happy with anything,” then every suggestion gets a “hmm, not that.” The answer you want is already in your head; you’re waiting for someone to guess it.",
     "When everyone is pushing their own idea and you step back to soften the mood.",
     "After your friend’s fifth suggestion is rejected and they say “then you pick,” your mind goes blank.",
     "Having taste is a good thing. Instead of “anything,” name one thing you don’t want, like “nothing spicy.” It helps everyone and gets you your answer faster.",
     "Drip coffee gift set"
    ],
    "base": [
     76,
     52
    ]
   },
   {
    "text": [
     "The 300-review analyst",
     "Compares until it sells out",
     "You want a choice that can’t fail. You need to read reviews, prices and downsides before you relax, and twenty open tabs is normal. It takes a while, but once you choose you can explain exactly why.",
     "When you find the thing everyone asks “where did you get that?”",
     "You agonise over the final two for a week until both sell out or close.",
     "You’re already thorough. Give small decisions a time limit, like ten minutes. You’ll save energy for big choices, and small misses matter less than you think.",
     "Pomodoro timer"
    ],
    "base": [
     88,
     36
    ]
   },
   {
    "text": [
     "The three-second decider",
     "Three seconds to choose, a week to regret",
     "You trust your first feeling and move right away. Your order is in before the menu opens, and people envy your speed. You save the energy others spend deliberating, though “I should’ve looked longer” sometimes arrives late.",
     "When everyone is hesitating and you end it with “let’s go with this.”",
     "You buy something non-refundable in three seconds and find a better one that night.",
     "Decisiveness is a big asset. For choices that are hard to undo, add a “sleep on it” rule. Same speed, fewer regrets.",
     "Engraved pen"
    ],
    "base": [
     14,
     78
    ]
   },
   {
    "text": [
     "The poll-your-five-friends type",
     "Asks everyone, then goes with the first choice anyway",
     "Before a choice you want to hear what others think. You send two photos and ask “1 or 2?”, and if the answer isn’t what you hoped, you ask another friend. What you really need isn’t an answer but someone saying “good choice.”",
     "When you gather opinions and find an answer everyone can live with.",
     "When your friends split exactly fifty-fifty, you end up more torn than before.",
     "Listening is a strength. Before you ask, write down which way you’re already leaning. Whether a friend’s answer feels like relief or disappointment tells you your real answer.",
     "Ceramic mug set"
    ],
    "base": [
     68,
     44
    ]
   }
  ],
  "eb": [
   [
    -1,
    1
   ],
   [
    -3,
    4
   ],
   [
    2,
    -3
   ],
   [
    -6,
    -2
   ],
   [
    5,
    1
   ]
  ],
  "style": "new",
  "flag": {
   "on": "cheongan",
   "list": [
    "갑",
    "병",
    "무",
    "경",
    "임"
   ],
   "bonus": -3,
   "miss": 3,
   "heading": "Yin or yang day stem",
   "yes": "Your day stem ({v}) is yang. Here that means you lean toward moving outward first and deciding as you go.",
   "no": "Your day stem ({v}) is yin. Here that means you lean toward taking one more look inside before you decide."
  }
 },
 "dopamine": {
  "title": "How hooked on dopamine are you?",
  "sub": "1.5x speed, endless scrolling, phone in hand while watching TV? Check your dopamine score and how many minutes you can really focus.",
  "action": "Check my dopamine level",
  "animal": "monkey",
  "label": "Dopamine",
  "heading": "Your dopamine type",
  "cat": "fun",
  "q": [
   [
    "What speed do you watch YouTube at?",
    [
     "No time to adjust. I just swipe through short videos",
     0
    ],
    [
     "Anything below 1.5x is unbearable",
     1
    ],
    [
     "It’s on in the background, so speed doesn’t matter",
     2
    ],
    [
     "Normal speed, start to finish",
     3
    ]
   ],
   [
    "You open short videos to watch “just one.”",
    [
     "Watch two seconds and swipe if it’s boring",
     1
    ],
    [
     "Share it with friends and leave comments as you go",
     2
    ],
    [
     "Actually watch one and close the app",
     3
    ],
    [
     "Snap out of it an hour later",
     0
    ]
   ],
   [
    "What are your hands doing while you watch a drama?",
    [
     "Replying to messages and browsing a shopping app",
     2
    ],
    [
     "Quietly eating a snack",
     3
    ],
    [
     "Still swiping the short videos you opened during the ad",
     0
    ],
    [
     "Skipping boring scenes ten seconds at a time",
     1
    ]
   ],
   [
    "A notification goes off while you’re concentrating.",
    [
     "Didn’t hear it, or check it when you’re done",
     3
    ],
    [
     "Go to check it and end up watching short videos",
     0
    ],
    [
     "Check it in one second, reply in one second",
     1
    ],
    [
     "Reply while carrying on with the task",
     2
    ]
   ],
   [
    "Thirty seconds waiting for the lift, you…",
    [
     "Open a short-video app out of habit",
     0
    ],
    [
     "Get ready to press the close button",
     1
    ],
    [
     "Check messages, weather and stocks in turn",
     2
    ],
    [
     "Just stand there, zoned out",
     3
    ]
   ],
   [
    "You have to spend a day without your phone.",
    [
     "Can’t stand not being able to look things up",
     1
    ],
    [
     "Feels strange doing only one thing at a time",
     2
    ],
    [
     "Great. I’d come back well rested",
     3
    ],
    [
     "Keep patting my pocket because my hand feels empty",
     0
    ]
   ]
  ],
  "metrics": [
   "Dopamine hook",
   "Focus window"
  ],
  "units": [
   "%",
   " min"
  ],
  "heads": [
   "When you focus best",
   "Your weak spot"
  ],
  "r": [
   {
    "text": [
     "The short-video lifer",
     "“Just one more” until it’s 2 a.m.",
     "Short videos you open for a quick break swallow an hour. It isn’t that they’re so fun; there’s just never a moment to stop. Afterwards you can’t remember what you watched, but your thumb is already on the next one.",
     "The first 30 minutes after you leave your phone in another room.",
     "Lying in bed thinking “just one before sleep.” The algorithm will never end it first.",
     "Changing your surroundings is easier than willpower. Move short-video apps off your home screen and charge your phone away from the bed. Even 30 minutes of greyscale mode makes the screen far less gripping.",
     "Pomodoro timer"
    ],
    "base": [
     86,
     9
    ]
   },
   {
    "text": [
     "The 1.5x speed rusher",
     "Can’t bear watching at normal speed",
     "You fast-forward every video and look for the summary before reading. You skim information quickly, but if anything slows down your thumb hits skip. Films become plot summaries, and few scenes stay with you.",
     "When there’s a clear deadline and the work is broken into clear pieces.",
     "Opening another app because you can’t wait out a five-second ad or a three-second load. Getting back takes ages.",
     "Speed is a real strength. Use it at work, but on your downtime watch one episode a day at normal speed. Sitting through slow scenes stretches your focus.",
     "Wooden book stand"
    ],
    "base": [
     76,
     16
    ]
   },
   {
    "text": [
     "The multitasking acrobat",
     "Watching, scrolling and daydreaming all at once",
     "A drama is on, your phone is in your hand and you’re planning tomorrow in your head. It feels like you’re getting a lot done, but at the end of the day it’s hard to name what you finished. When a notification pings, you forget what you were doing.",
     "With every notification off and only one screen on.",
     "One notification at work leads to a search, a shopping app and a group chat. The original task disappears.",
     "Juggling is a useful skill. For important work, try “one screen, one task.” Checking notifications at set times alone keeps you far less scattered.",
     "Blue-light glasses"
    ],
    "base": [
     70,
     20
    ]
   },
   {
    "text": [
     "The digital monk",
     "Forgets where the phone is and stays perfectly calm",
     "You don’t mind hearing about a viral video a week late. You look up what you need and stop, and once you sit down to something you stay with it. Friends sometimes text “are you alive?” because your replies are slow.",
     "When you start something you love and lose track of time.",
     "The rare series that hits exactly your taste. Once hooked, you binge for nights.",
     "You already have great balance. Point that focus at something you’ve wanted to learn. Set two check-in times a day so you don’t miss anything urgent.",
     "Lutein eye supplement"
    ],
    "base": [
     24,
     52
    ]
   }
  ],
  "eb": [
   [
    4,
    -2
   ],
   [
    5,
    -3
   ],
   [
    -4,
    4
   ],
   [
    -5,
    5
   ],
   [
    1,
    1
   ]
  ],
  "style": "new"
 },
 "drinking": {
  "title": "Who are you at a night out?",
  "sub": "Does a drink or two bring out the real you? From the one who buys the round to the one who slips home early, find your night-out character and your cringe risk.",
  "action": "Find my night-out character",
  "animal": "pig",
  "label": "Night out",
  "heading": "Your night-out character",
  "cat": "fun",
  "q": [
   [
    "The first round ends and someone says, “Next place!”",
    [
     "“Next round’s on me!” and lead the way",
     0
    ],
    [
     "Say you’re going to the loo and get in a taxi",
     1
    ],
    [
     "“Wait, let’s invite one more” and open your contacts",
     2
    ],
    [
     "Count heads and search for a place nearby",
     3
    ]
   ],
   [
    "11 p.m., a few drinks in. What’s on your phone screen?",
    [
     "“Everyone come out!! I’m buying” in the group chat",
     0
    ],
    [
     "The taxi app and its arrival time",
     1
    ],
    [
     "An ex’s or crush’s profile photos",
     2
    ],
    [
     "A note asking everyone to say when they’re home",
     3
    ]
   ],
   [
    "You get the menu. How do you order snacks?",
    [
     "“Everything from here to here, please”",
     0
    ],
    [
     "Quietly share whatever others order",
     1
    ],
    [
     "Add comfort food to match the mood",
     2
    ],
    [
     "Order exactly enough for the number of people",
     3
    ]
   ],
   [
    "The party is at its peak. You…",
    [
     "Lead a toast and get everyone to drink up",
     0
    ],
    [
     "Smile along and plan your exit",
     1
    ],
    [
     "Suddenly start a serious heart-to-heart",
     2
    ],
    [
     "Order water and move next to the drunkest friend",
     3
    ]
   ],
   [
    "The next morning, the first thing you do is…",
    [
     "Check the card payment texts and panic",
     0
    ],
    [
     "Wake up fine and enjoy the embarrassing photos in the group chat",
     1
    ],
    [
     "Open your sent messages and cringe",
     2
    ],
    [
     "“Did everyone get home okay?”",
     3
    ]
   ],
   [
    "Your hangover routine?",
    [
     "“Breakfast is on me too” and round everyone up for soup",
     0
    ],
    [
     "Went to bed early, so not much to recover from",
     1
    ],
    [
     "Iced coffee in one hand, deleting messages with the other",
     2
    ],
    [
     "Honey water or warm tea, checking on friends",
     3
    ]
   ]
  ],
  "metrics": [
   "Party energy",
   "Next-day cringe"
  ],
  "heads": [
   "Your best moment",
   "What to watch"
  ],
  "r": [
   {
    "text": [
     "The round-buyer",
     "“Tonight’s on me!” comes out the moment the drinks kick in",
     "A drink or two wakes up your generous side, and you become the life of the party. Toasts, the second round, paying the bill: you lead it all, and everyone says it was a great night. The next morning, you’re also the one most shocked by the card statement.",
     "Turning an awkward first meet-up into a group of friends with a single toast.",
     "When the mood peaks and “I’ll get all of this” slips out, the next day you cringe along with your bank balance.",
     "You already know how to lift a room. Before you go out, set a spending limit and bring just one card. Same energy, half the regret.",
     "Engraved leather card wallet"
    ],
    "base": [
     90,
     70
    ]
   },
   {
    "text": [
     "The silent ninja exit",
     "Right next to you a minute ago, already home now",
     "You laugh and drink just enough, then vanish before things fall apart. Embarrassing photos land in the group chat the next day, but you’re never in them. Instead you get asked, “When did you leave?” more than anyone.",
     "Waking up fresh the next day and checking on everyone while they recover.",
     "Disappearing without a word, again and again, can make friends think you were uncomfortable or upset.",
     "Your self-control is top tier. On your way out, just say, “Heading home, this was fun!” Ninja-level neatness, now with manners.",
     "Heated sleep mask"
    ],
    "base": [
     40,
     16
    ]
   },
   {
    "text": [
     "The late-night texter",
     "A few drinks in, scrolling contacts and sending “you up?”",
     "Feelings you normally keep pressed down all flow out with the drinks. Old friends, crushes, even exes suddenly feel close, and you can’t help messaging them. Opening your sent messages the next day is the longest minute of your life.",
     "Finally telling friends how grateful you are, honestly.",
     "Late-night texts can feel like pressure to the other person, and become a record you want to erase.",
     "Being honest about your feelings is a strength. Write it in your notes app first and decide whether to send it the next day, sober. Keep the sincerity, skip the cringe.",
     "Drip coffee gift set"
    ],
    "base": [
     78,
     88
    ]
   },
   {
    "text": [
     "The keeper of everyone’s secrets",
     "Stays clear-headed, calls the taxis and settles the bill",
     "From start to finish you keep an eye on everyone. You order water, sit beside whoever’s had too much and check that everyone got home. Thanks to you, your friends’ worst moments stay safely sealed.",
     "2 a.m., putting friends in taxis one by one: “Text me when you’re home.”",
     "Always being the caretaker means you don’t get to enjoy the night, and tiredness and hurt can build up.",
     "Your sense of responsibility is irreplaceable. Next time, name a second person to help wrap things up, and let yourself laugh freely for once. Caretakers need nights off too.",
     "Herbal tea gift set"
    ],
    "base": [
     52,
     8
    ]
   }
  ],
  "eb": [
   [
    3,
    2
   ],
   [
    5,
    3
   ],
   [
    0,
    -2
   ],
   [
    -3,
    -3
   ],
   [
    -4,
    2
   ]
  ],
  "style": "new"
 },
 "foodie": {
  "title": "How big is your food luck?",
  "sub": "Full, but there’s always room for dessert? Check your food-luck score and your “just one bite” risk.",
  "action": "Check my food luck",
  "animal": "ox",
  "label": "Food luck",
  "heading": "Your foodie type",
  "cat": "fun",
  "q": [
   [
    "You said you were full, then your friend’s food arrives.",
    [
     "“Just one bite” and pick up a spoon",
     0
    ],
    [
     "Save that dish for next time",
     1
    ],
    [
     "Happy with mine, not that interested",
     2
    ],
    [
     "Push the rest of mine towards my friend too",
     3
    ]
   ],
   [
    "What’s the first thing you do at a new restaurant?",
    [
     "Order the signature dish I looked up in advance",
     1
    ],
    [
     "Look for something like what I usually eat",
     2
    ],
    [
     "Order plenty so everyone can share",
     3
    ],
    [
     "See what the next table got",
     0
    ]
   ],
   [
    "One delicious dessert left in the fridge.",
    [
     "Ask if anyone else wants it first",
     3
    ],
    [
     "If it’s my favourite, put my name on it",
     2
    ],
    [
     "Just ate a corner, and somehow it’s all gone",
     0
    ],
    [
     "Plan when and with what to enjoy it",
     1
    ]
   ],
   [
    "You can only eat one meal on a trip.",
    [
     "A safe, familiar dish",
     2
    ],
    [
     "Order several and try a bit of everything",
     0
    ],
    [
     "The place I picked a month ago",
     1
    ],
    [
     "Whatever my travel buddy wants",
     3
    ]
   ],
   [
    "What do friends say most often when eating with you?",
    [
     "“You’re ordering that again?”",
     2
    ],
    [
     "“Stop, I’m really full”",
     3
    ],
    [
     "“You choose where we go”",
     1
    ],
    [
     "“You said you weren’t eating!”",
     0
    ]
   ],
   [
    "The food photos in your camera roll are mostly…",
    [
     "Every dish on the table, including friends’ orders",
     0
    ],
    [
     "Photos with the restaurant’s name and location noted",
     1
    ],
    [
     "A generous spread I made for people",
     3
    ],
    [
     "The same dish on different dates",
     2
    ]
   ]
  ],
  "metrics": [
   "Food luck",
   "“Just one bite” risk"
  ],
  "heads": [
   "Your best moment",
   "Your classic slip"
  ],
  "r": [
   {
    "text": [
     "The “just one bite” repeat offender",
     "Said they weren’t eating, already holding a spoon",
     "You said you were full, but your eyes change when someone else’s food arrives. You chose your dish, yet you’re curious about everyone else’s, and “just one bite” becomes three in a flash. The upside: you get to taste several dishes in one meal.",
     "When four people order four dishes and you suggest everyone tries them all.",
     "You absent-mindedly take the last piece your friend was saving, and the table goes quiet.",
     "Curiosity about flavour is a joy. When ordering, ask first: “Want to share?” Then every bite is fair game.",
     "Ceramic mug set"
    ],
    "base": [
     76,
     92
    ]
   },
   {
    "text": [
     "The menu researcher",
     "Plans dinner while eating lunch",
     "You take food more seriously than anyone and prepare thoroughly. You check reviews and signature dishes before you go, and plan the next course while eating. People say if they follow you, they’ll never have a bad meal.",
     "When everyone at the place you chose asks, “How did you find this?”",
     "Finding out at the door that the place you were excited about is closed ruins your whole day.",
     "Preparing is half the flavour. Now and then, walk into somewhere without searching. You might find an unexpected regular spot.",
     "Drip coffee gift set"
    ],
    "base": [
     84,
     48
    ]
   },
   {
    "text": [
     "The one-favourite loyalist",
     "The owner asks “the usual?” before you order",
     "Once a dish wins you over, you stay with it. You may hesitate over something new, but you end up saying the familiar name. People ask if you get bored; you know how happy it is to have it taste great every time.",
     "When your regular place serves it just how you like it without you saying a word.",
     "The day your favourite disappears from the menu, the world stops for a moment.",
     "Knowing what you like is a steady joy. One time in ten, pick the dish right next to it. You might find a second favourite.",
     "Classic tumbler"
    ],
    "base": [
     66,
     26
    ]
   },
   {
    "text": [
     "The generous feeder",
     "Happier feeding others than eating",
     "When you see something delicious, someone’s face comes to mind first. You prepare food for four when it’s two of you, and can’t relax until guests leave with something in hand. Nobody near you remembers being hungry.",
     "When everyone eats what you made and silently gives a thumbs up.",
     "Hearing “I’m full” as politeness and serving another bowl.",
     "Sharing is the best seasoning. This time, eat the best bite yourself first. When you enjoy the meal, the table enjoys it more.",
     "Herbal tea gift set"
    ],
    "base": [
     80,
     38
    ]
   }
  ],
  "eb": [
   [
    2,
    3
   ],
   [
    3,
    4
   ],
   [
    5,
    0
   ],
   [
    1,
    -3
   ],
   [
    2,
    1
   ]
  ],
  "style": "new",
  "flag": {
   "on": "ilju",
   "list": [
    "병진",
    "병술",
    "정축",
    "정미",
    "무신",
    "기유",
    "임인",
    "계묘"
   ],
   "bonus": 9,
   "heading": "Siksin in your day pillar",
   "yes": "Your day pillar ({v}) is one of eight where the branch’s main energy is siksin to your day stem, the saju sign traditionally linked to food and enjoyment. It lifts your food-luck score.",
   "no": "Your day pillar ({v}) isn’t one of the eight siksin day pillars. Your food luck comes from your habits and taste rather than a birth sign."
  }
 },
 "gift-sense": {
  "title": "How good is your gift sense?",
  "sub": "How many points does your gift-picking sense score? Find your gifting style and a lucky item for 2027 that suits you.",
  "action": "Score my gift sense",
  "animal": "rooster",
  "label": "Gift sense",
  "heading": "Your gifting style",
  "cat": "saju",
  "q": [
   [
    "A week before a friend’s birthday, you…",
    [
     "Remember something they mentioned and lock in the gift",
     0
    ],
    [
     "Compare prices on practical items with lots of reviews",
     1
    ],
    [
     "Plan a surprise party before the gift",
     2
    ],
    [
     "Text: “Send me a link to what you want”",
     3
    ]
   ],
   [
    "What does your wishlist look like?",
    [
     "Neatly organised so anyone can understand it",
     3
    ],
    [
     "Full of things to give friends",
     0
    ],
    [
     "Mostly everyday items with price alerts on",
     1
    ],
    [
     "A mix of pretty wrapping and party props",
     2
    ]
   ],
   [
    "You have a set gift budget.",
    [
     "For the same price, whatever lasts longest",
     1
    ],
    [
     "A small gift, with care put into the card and wrapping",
     2
    ],
    [
     "Send a list and let them pick within budget",
     3
    ],
    [
     "Even if it’s small, something that fits their taste exactly",
     0
    ]
   ],
   [
    "Someone throws you a surprise.",
    [
     "Love it, but I’d prefer a heads-up",
     3
    ],
    [
     "So happy I start planning how to return the favour",
     2
    ],
    [
     "A useful gift moves me more than an event",
     1
    ],
    [
     "What moves me is that they remembered my taste",
     0
    ]
   ],
   [
    "Which gift review makes you proudest?",
    [
     "“I was so surprised that day!”",
     2
    ],
    [
     "“I still use this every day”",
     1
    ],
    [
     "“How do you know my taste so well?”",
     0
    ],
    [
     "“It’s exactly the colour I wanted!”",
     3
    ]
   ],
   [
    "You’re stuck choosing a gift.",
    [
     "Go back through their social media and our chats",
     0
    ],
    [
     "Just ask them honestly",
     3
    ],
    [
     "Switch to booking somewhere with a great atmosphere",
     2
    ],
    [
     "Pick a proven bestseller everyone uses",
     1
    ]
   ]
  ],
  "metrics": [
   "Gift sense"
  ],
  "units": [
   " pts"
  ],
  "heads": [
   "Your proudest moment",
   "Where it trips you up"
  ],
  "r": [
   {
    "text": [
     "The taste sniper",
     "Remembers a comment from three months ago and gifts it",
     "You remember when someone says “that’s pretty” in passing. Even if it’s not expensive, you choose gifts that make people say “how do you know me so well?” Seeing them smile as they unwrap it is the best part.",
     "When a friend opens your gift and asks, “How did you know I wanted this?”",
     "Because you put so much into choosing, your own expectations quietly rise when it’s your turn.",
     "Your eye for detail is top level. This time, drop a hint about what you’d like. Thoughtful people deserve hints too.",
     ""
    ],
    "base": [
     90
    ]
   },
   {
    "text": [
     "The practical value fairy",
     "Loves hearing “I use this every day!”",
     "Things that are only pretty don’t win you over easily. You compare reviews and prices and ask whether they’ll use it every day. It may not be flashy, but most gifts still in use a year later came from you.",
     "Visiting a friend months later and seeing your gift is the most used thing in the house.",
     "Focusing only on usefulness, you hand over a household item on an anniversary and it gets a bit awkward.",
     "Your eye for usefulness is clear. Add a short handwritten note to the practical gift. The same item feels far more special.",
     ""
    ],
    "base": [
     80
    ]
   },
   {
    "text": [
     "The surprise director",
     "Plans the moment of giving before the gift",
     "How you give matters as much as what you give. You already have a storyboard for where to hide it, when to hand it over and what the card says. People may forget the gift, but they remember that day for a long time.",
     "When a friend who had no idea covers their mouth and laughs in surprise.",
     "You can’t hide your excitement, so the guest of honour figures it out the day before.",
     "You have a gift for making people’s hearts race. For someone who prefers quiet, halve the production. A small card can be just as moving.",
     ""
    ],
    "base": [
     84
    ]
   },
   {
    "text": [
     "The wishlist link requester",
     "“Send me the link” is how you show love",
     "Rather than guess wrong, you ask outright. You check their wishlist and match the exact colour and option. Some say it isn’t romantic, but your gifts never need exchanging.",
     "When it arrives in exactly the colour and option they wanted and your friend cheers.",
     "You ask for a link and the reply is “anything’s fine.” Your mind goes blank.",
     "Accuracy is also a kind of care. Slip a small treat in with the gift from their link. Certainty plus a little thrill.",
     ""
    ],
    "base": [
     72
    ]
   }
  ],
  "eb": [
   [
    2
   ],
   [
    4
   ],
   [
    1
   ],
   [
    4
   ],
   [
    2
   ]
  ],
  "style": "new",
  "lucky": [
   [
    "Custom hardcover journal",
    "In 2027 the year stem jeong (丁) is a sikssang (expression) energy for Wood day stems, so the lucky item is something for writing down and keeping your ideas."
   ],
   [
    "Perfume hand cream",
    "In 2027 the year stem jeong (丁) is a bigeop (self) energy for Fire day stems, so the lucky item is something that helps you take care of yourself."
   ],
   [
    "Mini mood lamp",
    "In 2027 the year stem jeong (丁) is an inseong (learning and rest) energy for Earth day stems, so the lucky item is something that makes quiet time cosy."
   ],
   [
    "Engraved leather card wallet",
    "In 2027 the year stem jeong (丁) is a gwanseong (order and responsibility) energy for Metal day stems, so the lucky item is something neat that keeps you put together."
   ],
   [
    "MagSafe wireless charging stand",
    "In 2027 the year stem jeong (丁) is a jaeseong (wealth and practicality) energy for Water day stems, so the lucky item is something practical you use every day."
   ]
  ]
 },
 "groupchat": {
  "title": "What’s your group-chat role?",
  "sub": "Are you the group chat’s mood maker or the silent reader? Find your group-chat role and your presence score.",
  "action": "Find my group-chat role",
  "animal": "rat",
  "label": "Group chat",
  "heading": "Your group-chat role",
  "cat": "fun",
  "q": [
   [
    "300 unread messages are waiting in the group chat.",
    [
     "Read from the top and react to each one",
     0
    ],
    [
     "Scroll down, read everything and leave quietly",
     1
    ],
    [
     "“So to sum up…?” and post a summary",
     2
    ],
    [
     "Read the last few and drop a one-line conclusion",
     3
    ]
   ],
   [
    "A friend posts a selfie in the group chat.",
    [
     "“Stunning, is this a photoshoot?” plus three emojis",
     0
    ],
    [
     "Think “nice photo” and just mark it read",
     1
    ],
    [
     "“Profile pic material” then move on to planning the next meet-up",
     2
    ],
    [
     "“Where is that, though?” and ask about the background",
     3
    ]
   ],
   [
    "The date for a meet-up still isn’t set after a week.",
    [
     "“I’m good with anything!!!” and let others decide",
     0
    ],
    [
     "Wait for someone to tell me",
     1
    ],
    [
     "Post a poll with a deadline",
     2
    ],
    [
     "“Saturday at 7. Speak up only if you can’t make it.”",
     3
    ]
   ],
   [
    "Two friends’ argument in the chat drags on.",
    [
     "“Haha you’re both cute” to lighten things",
     0
    ],
    [
     "Grab popcorn and watch silently to the end",
     1
    ],
    [
     "“Okay, to sum up…” and mediate between both sides",
     2
    ],
    [
     "“Verdict: you’re both right and both wrong.” End of thread",
     3
    ]
   ],
   [
    "Your group-chat notification settings?",
    [
     "Always on. I check the moment it buzzes",
     0
    ],
    [
     "All off. I catch up when I remember",
     1
    ],
    [
     "Pin the important chats and manage them",
     2
    ],
    [
     "On, but I only reply when needed",
     3
    ]
   ],
   [
    "Which nickname is closest to what your group chat calls you?",
    [
     "“Human emoji”",
     0
    ],
    [
     "“The one who just marks it read”",
     1
    ],
    [
     "“Our treasurer”",
     2
    ],
    [
     "“Master of the mic drop”",
     3
    ]
   ]
  ],
  "metrics": [
   "Chat presence",
   "Left-on-read risk"
  ],
  "heads": [
   "When you shine",
   "What to watch"
  ],
  "r": [
   {
    "text": [
     "The reaction machine",
     "Without you, the chat would go quiet in three days",
     "Whatever anyone says, you react first and loudest. Every time the chat is about to go flat, you bring it back, and people want to keep talking there. You’re the quiet hero of the group.",
     "Being the first to cheer when a friend works up the courage to share a selfie or news.",
     "If a laugh reaction goes out first even on a serious post, people may think you’re brushing it off.",
     "You already keep the mood alive. On serious posts, reply with one sincere line instead of “haha.” From funny friend to trusted friend.",
     "MagSafe mirror phone grip"
    ],
    "base": [
     88,
     6
    ]
   },
   {
    "text": [
     "The hidden lurker",
     "Reads all 300 messages, marks them read and vanishes",
     "You barely speak, but you know the flow of the chat better than anyone. Who’s on whose side, which plan changed: you know it all and rarely step in. When you do say something, people go, “You’re alive?”",
     "When everyone’s confused and you point out exactly: “That changed last Tuesday.”",
     "Reading without reacting can make friends think you’re not interested or upset.",
     "Your observation skills are maxed out. Leave even one emoji a day. Small traces build presence better than long messages.",
     "Wireless charging stand"
    ],
    "base": [
     31,
     82
    ]
   },
   {
    "text": [
     "The admin",
     "The unofficial chat leader who finally pins down when, where and what time",
     "You gather scattered opinions into a date, a place and the split bill. Without you, “let’s meet up sometime” would stay “sometime” forever. Most plans actually happen because of you.",
     "Sorting ten people’s schedules with one poll and posting the confirmed booking.",
     "Handling all the organising alone can wear you out and leave you feeling nobody helps.",
     "Your organising skill is irreplaceable. Next time, ask, “Who wants to handle the bill split?” and hand one job over. No burnout, and the group lasts longer.",
     "Weekly planner"
    ],
    "base": [
     74,
     14
    ]
   },
   {
    "text": [
     "The mic-drop truth teller",
     "Ends a 30-minute argument with one line",
     "You don’t say much, but every line carries weight. When everyone is talking in circles, you hit the point and clear the air in one go. That’s why people quietly wait for your one line.",
     "Ending a circular discussion with “Saturday at 7, speak up only if you can’t make it.”",
     "If your tone is too short and firm, people can feel the coldness before the facts and get hurt.",
     "You’re great at getting to the point. Add a “haha” or one emoji after a blunt truth. Same refreshment, half the sting.",
     "Insulated tumbler"
    ],
    "base": [
     66,
     38
    ]
   }
  ],
  "eb": [
   [
    2,
    -2
   ],
   [
    4,
    -4
   ],
   [
    0,
    0
   ],
   [
    1,
    2
   ],
   [
    -3,
    5
   ]
  ],
  "style": "new"
 },
 "helper": {
  "title": "Who will help you in 2027?",
  "sub": "Spot the kind of person who will open doors for you in 2027, and the energy vampire you should avoid at all costs.",
  "action": "Find my 2027 helper",
  "animal": "dragon",
  "label": "Helper",
  "heading": "Your 2027 helper",
  "cat": "saju",
  "q": [
   [
    "Facing an important decision, who do you look for first?",
    [
     "Someone experienced who can show me a realistic way through",
     0
    ],
    [
     "Someone warm who takes my side and comforts me first",
     1
    ],
    [
     "Someone who gives me a perspective I’d never thought of",
     2
    ],
    [
     "A straight talker who lays out pros, cons and risks without emotion",
     3
    ]
   ],
   [
    "What do the people you get along with longest have in common?",
    [
     "They work hard in their own fields and inspire each other",
     0
    ],
    [
     "I can relax and laugh with them without second-guessing",
     1
    ],
    [
     "They’re curious and always open to new trends and fun things",
     2
    ],
    [
     "We understand each other, they respect boundaries and talk is easy",
     3
    ]
   ],
   [
    "What kind of person has burned or drained you the most?",
    [
     "All talk, gone the moment responsibility arrives",
     0
    ],
    [
     "Pours out negativity every time and drains my energy",
     1
    ],
    [
     "Says “that won’t work” whenever I try something",
     2
    ],
    [
     "Argues emotionally without logic and meddles in my choices",
     3
    ]
   ],
   [
    "Meeting someone new, what do you notice first without thinking?",
    [
     "Basic trustworthiness, like punctuality, attitude and how they get things done",
     0
    ],
    [
     "The warmth in their face and their consideration",
     1
    ],
    [
     "Their wit, energy and fresh ideas in conversation",
     2
    ],
    [
     "Whether their story adds up, and any exaggeration or lies",
     3
    ]
   ],
   [
    "If one helper appeared in your life in 2027, what would you want most?",
    [
     "A decisive connection that lifts my career and finances",
     0
    ],
    [
     "Someone who’s always on my side and picks me up when I’m worn out",
     1
    ],
    [
     "A partner who breaks my routine and takes me into a new world",
     2
    ],
    [
     "The best adviser to keep me from going wrong at life’s crossroads",
     3
    ]
   ],
   [
    "When someone does you a favour, how do you naturally respond?",
    [
     "Remember it and repay it with even more practical help",
     0
    ],
    [
     "Thank them sincerely and try to look after how they feel",
     1
    ],
    [
     "Introduce them to useful information or good people and grow things together",
     2
    ],
    [
     "Return it neatly and precisely, without making it heavy",
     3
    ]
   ]
  ],
  "metrics": [
   "2027 helper luck",
   "Eye for people",
   "Bad-tie shield"
  ],
  "units": [
   " pts",
   "%",
   "%"
  ],
  "heads": [
   "Where you’re likely to meet them",
   "Energy vampire warning sign"
  ],
  "r": [
   {
    "text": [
     "The opportunity maker",
     "In 2027, a hands-on helper who grows your career through actions, not words",
     "This person skips the emotional fuss and simply passes you key information, good positions and real opportunities. They may seem a little blunt, but behind the scenes they’ll be the first to recommend you.",
     "Work collaborations, study groups or meet-ups, or a skilled acquaintance who gets back in touch after a long time.",
     "They keep saying “I’ll treat you big one day” or “let’s hit it big together” with no concrete action.",
     "In 2027, stick close to people who prove themselves with promises kept and results, not people who just seem nice. Offer a small favour or tip first and it can come back many times over.",
     "Leather business card holder"
    ],
    "base": [
     89,
     84,
     78
    ]
   },
   {
    "text": [
     "The sunshine healer",
     "In 2027, a helper who takes your side unconditionally and gets your luck flowing",
     "When you doubt yourself and feel worn out, this person brings back your laugh and confidence: “You’re doing more than enough.” One meal with them and stuck feelings and plans somehow loosen.",
     "Hobby or sports groups, casual introductions, or a neighbourhood friend you chat with easily.",
     "Pretending to compliment you while chipping away at your confidence: “That’s your problem” or “I’m only saying it for your own good.”",
     "Other people’s moods affect you a lot. In 2027, simply keeping your distance from people who leave you feeling off can make a big difference.",
     "Citrus reed diffuser"
    ],
    "base": [
     87,
     76,
     71
    ]
   },
   {
    "text": [
     "The connector and spark",
     "In 2027, a helper who lifts you with new opportunities and income you never imagined",
     "They work in a completely different field or have a different temperament, yet a few words from them switch on a light in your head. In 2027, the fire energy of the jeongmi year makes them especially likely to connect you to a new project or income idea.",
     "New communities, social media and online conversations, or unfamiliar groups you don’t usually join.",
     "Whenever you try to start something, they deflate you: “That always fails” or “just stick to what you do.”",
     "If you only see familiar faces, you’ll miss your 2027 helper. This year, make a point of having coffee with someone from a new field, even if it feels awkward.",
     "Hardcover idea notebook"
    ],
    "base": [
     91,
     81,
     74
    ]
   },
   {
    "text": [
     "The clear-eyed compass",
     "In 2027, a strategist who stops big mistakes and shows you the shortcut",
     "Instead of nice-sounding words, this person points out the risks you’re missing and the real answer. They may sound a bit blunt at first, but that one comment helps you avoid big losses and land a decisive win.",
     "Professional networks, a trusted senior or mentor, or a calm one-to-one conversation.",
     "Taking credit when things go well and saying “I told you so” when they don’t.",
     "Tell apart someone who gives tough advice because they care about your interests, and someone who just wants to control you. In 2027, a calm, logical adviser is your best shield.",
     "Minimal desk organizer"
    ],
    "base": [
     86,
     89,
     88
    ]
   }
  ],
  "eb": [
   [],
   [],
   [],
   [],
   []
  ],
  "style": "old"
 },
 "hwagae": {
  "title": "How deep does your fandom go?",
  "sub": "Once you’re hooked, do you go all the way? Find your hwagae score from saju and your fan pattern, from falling in to moving on.",
  "action": "Find my fan DNA",
  "animal": "snake",
  "label": "Fandom",
  "heading": "Your fan type",
  "cat": "saju",
  "q": [
   [
    "The night you get truly hooked on a new show, you…",
    [
     "Work tomorrow? Next episode first",
     0
    ],
    [
     "Look up the characters and behind-the-scenes info",
     1
    ],
    [
     "Watch quietly alone and tell no one",
     2
    ],
    [
     "Enjoy it, and also save another show that pops up",
     3
    ]
   ],
   [
    "A friend sees your favourite for the first time and asks, “Who’s that?”",
    [
     "Start the full timeline from debut to now",
     1
    ],
    [
     "“Hmm, not sure” and casually move on",
     2
    ],
    [
     "“Oh, that was my last favourite. Right now it’s…”",
     3
    ],
    [
     "Send a playlist and tell them to start with this video",
     0
    ]
   ],
   [
    "Buying merch or hobby gear, you…",
    [
     "Keep it at home where nobody can see it",
     2
    ],
    [
     "Buy a beginner’s kit for a new hobby",
     3
    ],
    [
     "Add every version to the cart that same day",
     0
    ],
    [
     "Compare editions and contents before buying",
     1
    ]
   ],
   [
    "Your favourite series finally ends.",
    [
     "Already hunting for the next one before it feels empty",
     3
    ],
    [
     "Go straight back to episode 1",
     0
    ],
    [
     "Read analyses and interviews",
     1
    ],
    [
     "Sit quietly with the afterglow alone",
     2
    ]
   ],
   [
    "Where on your phone does your fandom show most?",
    [
     "Watch history that runs until dawn",
     0
    ],
    [
     "A notes app packed with organised info",
     1
    ],
    [
     "A password-protected photo album",
     2
    ],
    [
     "Subscriptions to completely different things",
     3
    ]
   ],
   [
    "How do friends describe your fan style?",
    [
     "The expert who knows everything you ask",
     1
    ],
    [
     "“I had no idea you liked that!”",
     2
    ],
    [
     "“What are you into this time?”",
     3
    ],
    [
     "Once you’re in, you go off the grid",
     0
    ]
   ]
  ],
  "metrics": [
   "Hwagae score",
   "Over-immersion risk"
  ],
  "heads": [
   "Your proudest fan moment",
   "Where it goes too far"
  ],
  "r": [
   {
    "text": [
     "The midnight binger",
     "Finishes everything within a day of falling in and watches the sunrise",
     "When you love something, your sense of time disappears first. You start with “just one episode” and run to the finale, then start recruiting friends the next day with tired eyes. Nobody matches your short, intense focus.",
     "Finishing in a weekend what takes others a month, and reciting the best scenes.",
     "You cut sleep to keep going, then emptiness hits at the finale and there’s no energy left to enjoy the afterglow.",
     "Your focus is top level. Before you start, decide how many episodes you’ll watch tonight. Leave a little for tomorrow and you get something to look forward to.",
     "Heated sleep mask"
    ],
    "base": [
     74,
     88
    ]
   },
   {
    "text": [
     "The walking fan wiki",
     "Asked one thing, answers for thirty minutes",
     "When you love something, you don’t stop at enjoying it; you start researching. You need the dates, the lore and the production stories, and your eyes light up when someone asks. Fandom is study, and study is rest.",
     "Explaining a hidden detail nobody knew and watching everyone be impressed.",
     "They asked lightly, but your explanation goes on, and suddenly you’re giving a solo presentation.",
     "You have plenty of depth. When you talk about it, share the single most fun detail first. If they ask “and then?”, there’s time for the rest.",
     "Hardcover journal"
    ],
    "base": [
     80,
     62
    ]
   },
   {
    "text": [
     "The secret superfan",
     "Acts uninterested, photo album full of favourites",
     "You keep what you love quietly to yourself. At work you say “what’s that?” and move on, but at home you check updates first thing. You don’t need anyone to know; time alone with it is your best recharge.",
     "Meeting someone with the same taste by chance and recognising each other with a single look.",
     "Hiding it so carefully means that when there’s happy news you really want to share, there’s nobody to tell.",
     "Guarding your own world is a great skill. Let just one person in. With one person who knows your secret, the fun doubles.",
     "Engraved leather card wallet"
    ],
    "base": [
     70,
     48
    ]
   },
   {
    "text": [
     "The seasonal hobby hopper",
     "Says “this time it’s for real” every time",
     "There are just too many fun things in the world. Last season knitting, this season board games: your interests change with the seasons, but every time you mean it. Thanks to that, you never run out of things to talk about in any group.",
     "Quickly bonding with someone new over “oh, I’ve tried that!”",
     "If you buy all the gear first, traces of old hobbies pile up in a corner after you move on.",
     "Wide curiosity is a big asset. Start new hobbies by borrowing or trying a class, and buy gear only if you still love it a month later. Same fun, less spending.",
     "Four-leaf clover key ring"
    ],
    "base": [
     54,
     70
    ]
   }
  ],
  "eb": [
   [
    1,
    1
   ],
   [
    1,
    5
   ],
   [
    4,
    -2
   ],
   [
    2,
    -4
   ],
   [
    4,
    2
   ]
  ],
  "style": "new",
  "flag": {
   "on": "jiji",
   "list": [
    "진",
    "술",
    "축",
    "미"
   ],
   "bonus": 10,
   "heading": "Hwagae in your day branch",
   "yes": "Your day branch ({v}) is one of the hwagae branches. Here it’s read as a talent for diving deep into what you love alone, which lifts your hwagae score.",
   "no": "Your day branch ({v}) isn’t one of the hwagae branches (jin, sul, chuk, mi). Here it’s read as enjoying what you love by sharing it with others."
  }
 },
 "ideal-love": {
  "title": "Your 2027 Love Fortune",
  "sub": "Discover the qualities you fall for and your love score for 2027.",
  "action": "Read my love radar",
  "animal": "rabbit",
  "label": "Ideal type",
  "heading": "Your love radar",
  "cat": "relation",
  "q": [
   [
    "Your blind date walks through the door. What switches on in your head first?",
    [
     "“Oh, nice style.” A first-impression score in 0.3 seconds",
     0
    ],
    [
     "“Let’s see how they open.” You check their tone and conversation sense",
     1
    ],
    [
     "“I hope they’re easy to be around.” You check if they seem gentle and well-mannered",
     2
    ],
    [
     "“Something’s intriguing.” Their unreadable vibe makes you curious",
     3
    ]
   ],
   [
    "Texting someone you’re seeing, what gives you butterflies?",
    [
     "When they send a selfie or today’s outfit",
     0
    ],
    [
     "When they catch my joke and throw back a funnier one",
     1
    ],
    [
     "When they check in on my day: “Done with work? You worked hard today”",
     2
    ],
    [
     "When they go quiet for ages, then send one meaningful line",
     3
    ]
   ],
   [
    "A friend asks, “What’s your type?” What comes out?",
    [
     "“They have to be attractive to me first. That’s where it starts”",
     0
    ],
    [
     "“Someone I click with and who gets my sense of humour”",
     1
    ],
    [
     "“Kind and good at keeping in touch. That’s the hardest part”",
     2
    ],
    [
     "“Nothing specific, but I know it when I see it. Some people just pull me in”",
     3
    ]
   ],
   [
    "If you could pick the first-date plan, what appeals most?",
    [
     "A photogenic café and a restaurant with great atmosphere",
     0
    ],
    [
     "A quiet wine bar or a walk where we can talk for hours",
     1
    ],
    [
     "A relaxed meal at a no-pressure local favourite",
     2
    ],
    [
     "Escape rooms or a theme park, something heart-pounding",
     3
    ]
   ],
   [
    "When do your feelings suddenly cool in a relationship?",
    [
     "When they stop taking care of themselves and show up sloppy",
     0
    ],
    [
     "When they look at their phone with no reaction while we talk",
     1
    ],
    [
     "When they keep postponing plans and their texts are hot and cold",
     2
    ],
    [
     "When everything becomes too predictable and boring",
     3
    ]
   ],
   [
    "Looking back at a past relationship or crush, which rings truest?",
    [
     "“I started with their looks and learned their personality later”",
     0
    ],
    [
     "“When the conversation stopped, my heart cooled too”",
     1
    ],
    [
     "“I knew they were good, but I couldn’t make the first move”",
     2
    ],
    [
     "“I knew it was hard, but I couldn’t pull away from them”",
     3
    ]
   ]
  ],
  "metrics": [
   "2027 love luck",
   "Radar accuracy",
   "Crush-to-couple rate"
  ],
  "units": [
   " pts",
   "%",
   "%"
  ],
  "heads": [
   "Your ideal type",
   "Your red-flag blind spot"
  ],
  "r": [
   {
    "text": [
     "The 0.3-second visual radar",
     "At first sight you think “that’s them,” and their photo is saved in your heart",
     "Your ideal-type radar lives in your eyes. You catch visual signals like vibe, style and smile faster than anyone, so you find people you’re drawn to at lightning speed. But when the first-impression score is high, you tend to brush off later signals with “it’ll be fine.”",
     "Someone well put-together with presence, who makes you stand a little taller walking beside them.",
     "Getting so caught up in looks that you ignore warning lights like texting patterns and habits of speech.",
     "Your radar is already strong. When you meet someone you’re drawn to, meet three more times and check whether conversation feels easy. Choose with your eyes, confirm with your ears.",
     "Perfume discovery set"
    ],
    "base": [
     71,
     63,
     78
    ]
   },
   {
    "text": [
     "The banter detector",
     "Three minutes of talk and the verdict is in",
     "Your radar lives in your ears and brain. You instinctively test whether you click, whether they return your jokes and whether silence feels comfortable. When you think “we can really talk,” you fall fast; when the humour doesn’t match, you lose interest even if everything else looks good.",
     "Someone who reacts to your jokes in a second and never tires of chatting until 2 a.m.",
     "Mistaking someone who’s just a smooth talker for someone you truly click with.",
     "Clicking in conversation and acting consistently are different things. When talking with someone is fun, also check whether they keep their promises. The person whose words and actions match is the real one.",
     "Conversation card game for couples"
    ],
    "base": [
     76,
     84,
     66
    ]
   },
   {
    "text": [
     "The kindness melts-you type",
     "A simple “have you eaten?” moves you more than any flash",
     "Your radar lives in your heart. You feel love in comfort more than thrills, in consistency more than games, so once you start, your relationships last. But you often wait a long time for the other person to approach, and good connections can slip away on timing.",
     "Someone who texts consistently and keeps promises, whose presence actually lowers your heart rate.",
     "During lonely times, believing anyone who’s nice to you must be a good person.",
     "You’re great at spotting steady people. In 2027, add just one act of courage: be the first to say “let’s grab dinner sometime.” Less waiting turns love luck into reality.",
     "Mood lamp and diffuser set"
    ],
    "base": [
     82,
     77,
     58
    ]
   },
   {
    "text": [
     "The moth to the flame",
     "The less likely it is, the more curious you get",
     "Your radar runs on adrenaline. You’re strongly drawn to unpredictable people who play hard to get and are hard to pin down. You start relationships fast and with passion, but you often mistake anxiety for butterflies and end up heartsick.",
     "Someone with a strong world of their own and a touch of mystery, a new twist every day.",
     "Calling irregular texting “playing hard to get” and indifference “cool.”",
     "You have plenty of spark. Now add a second test: “Do I feel at ease beside this person?” When butterflies and calm arrive together, that’s the one.",
     "Instant camera"
    ],
    "base": [
     68,
     52,
     88
    ]
   }
  ],
  "eb": [
   [],
   [],
   [],
   [],
   []
  ],
  "style": "old"
 },
 "impression": {
  "title": "First impression vs. the real you",
  "sub": "The gap between how people see you at first and who you are once they know you, plus the misunderstanding you hear most from new people.",
  "action": "Reveal my gap",
  "animal": "horse",
  "label": "First impression",
  "heading": "Your first-impression twist",
  "cat": "relation",
  "q": [
   [
    "What misunderstanding do new people most often tell you about?",
    [
     "“You looked a bit scary and cold at first, so you were hard to approach”",
     0
    ],
    [
     "“You seem so gentle, like you’d never get angry!”",
     1
    ],
    [
     "“You seem great at your job, a natural leader”",
     2
    ],
    [
     "“You’re quiet. I can’t tell what you’re thinking”",
     3
    ]
   ],
   [
    "At a gathering full of strangers, what are you like in the first 30 minutes?",
    [
     "Smiling, but quietly observing while thinking “I want to go home”",
     3
    ],
    [
     "Nervous, with a stiff face that reads as aloof",
     0
    ],
    [
     "Can’t stand the awkwardness, so you react first and match the mood",
     1
    ],
    [
     "Naturally offer topics and steer the flow of the group",
     2
    ]
   ],
   [
    "What do friends of more than a year all say about you?",
    [
     "“Your first impression is a total scam, haha. I had no idea you were this funny”",
     0
    ],
    [
     "“You’re secretly a master of blunt truths, and so stubborn”",
     1
    ],
    [
     "“Why are you so different outside compared to with me?”",
     2
    ],
    [
     "“Once you start talking, nobody can stop you. A secret chatterbox”",
     3
    ]
   ],
   [
    "What comes out around the people you’re truly comfortable with?",
    [
     "You drop the tough act and whine and joke about little things",
     2
    ],
    [
     "Unfiltered jokes and even physical comedy, no holding back",
     0
    ],
    [
     "You explain the hobby or topic you’re into for hours, delighted",
     3
    ],
    [
     "Sweet on the outside, but you give your best friend a reality check when needed",
     1
    ]
   ],
   [
    "Zoning out alone on the street or in a café, your expression is…",
    [
     "Blank, yet people ask, “Did something bad happen?”",
     0
    ],
    [
     "Calm to me, but people say I look serious and imposing",
     2
    ],
    [
     "A little dreamy, like I’m lost in my own world",
     3
    ],
    [
     "I smile automatically when I meet someone’s eye, so people often ask me for directions",
     1
    ]
   ],
   [
    "What do you think is your biggest charm?",
    [
     "The clumsiness and kindness that keep surfacing the more people know me",
     0
    ],
    [
     "Soft most of the time, but firm convictions when it counts",
     1
    ],
    [
     "Dependable, with a surprisingly cute side only my people see",
     2
    ],
    [
     "Unusual taste and a love of deep conversation",
     3
    ]
   ]
  ],
  "metrics": [
   "Gap",
   "Fall-for-you charm",
   "Misread score"
  ],
  "heads": [
   "What new people assume",
   "What close friends say"
  ],
  "r": [
   {
    "text": [
     "The ice-cold first look",
     "At first people ask “are you mad?”, then you’re the loudest one in the group",
     "When your face is at rest you have presence, so new people find you hard to approach. But once you start talking and get close, you’re goofy and warm, and you’ll hear “wait, you were like this all along?!” for life.",
     "“Seems really prickly and sensitive” or “Are they in a bad mood?”",
     "“They’re the funniest and softest of us all. Don’t be fooled by the look, haha.”",
     "At a first meeting, smile with your eyes for just three seconds first. Your hidden charm will land twice as fast.",
     "Citrus hand cream set"
    ],
    "base": [
     89,
     87,
     84
    ]
   },
   {
    "text": [
     "The sweet face with a spicy core",
     "Everyone thinks you’re just nice, but you’ve done the maths and drawn the line",
     "At first your warm reactions make everyone feel comfortable approaching you. In reality your opinions and stubbornness are rock solid, so people who get close think, “Wow, they’re much colder and firmer than I thought.” A surprising kind of charisma.",
     "“Can’t say no and will go along with anything” or “So innocent.”",
     "“Kind, yes, but the scariest if you cross them. A master of blunt truths.”",
     "A friendly first impression is a powerful weapon. Sometimes show your standards firmly from the start to filter out people who’d take you for granted.",
     "Leather key ring"
    ],
    "base": [
     82,
     84,
     76
    ]
   },
   {
    "text": [
     "Charisma outside, sweetheart inside",
     "A total pro at work, a lovable klutz once you’re close",
     "Wherever you go, you seem solid and flawless, so people naturally lean on you. With your closest friends or partner, though, your guard drops and you whine and act cute, a fatal gap that’s hard to escape the closer people get.",
     "“Looks like they can do everything alone” or “Not a single gap.”",
     "“Only acts tough outside. Really a big puppy who wants attention.”",
     "Now and then, even with people you’re less close to, let slip a cute flaw like “I actually have no sense of direction.” Watch how much more people warm to you.",
     "Woody niche perfume"
    ],
    "base": [
     78,
     90,
     69
    ]
   },
   {
    "text": [
     "The quicksand charmer",
     "Quiet at first, then a hidden social butterfly once the vibe matches",
     "You’re shy or like to watch first, so your first impression is quiet and mysterious. But once you open up, surprising wit and unusual taste pour out, and you get the reputation of “the more you know them, the more fun they are.”",
     "“They like being alone, so they’re probably not interested in me.”",
     "“A quiet attention-seeker, haha. Bring up the right topic and there’s no stopping them.”",
     "Your mysterious first impression already makes people curious. With someone you like, ask one short question first and they’ll be hooked.",
     "Mood lamp"
    ],
    "base": [
     86,
     91,
     79
    ]
   }
  ],
  "eb": [
   [],
   [],
   [],
   [],
   []
  ],
  "style": "old"
 },
 "intuition": {
  "title": "Sixth sense or easily swayed?",
  "sub": "Is your gut about people eerily right, or do a few words win you over? See your intuition hit rate and the line that always gets you.",
  "action": "Test my gut",
  "animal": "monkey",
  "label": "Intuition",
  "heading": "Your intuition type",
  "cat": "fun",
  "q": [
   [
    "Someone you just met is unusually friendly. What’s in your head?",
    [
     "“Something feels off.” The feeling arrives before the reason",
     0
    ],
    [
     "“Why so friendly?” You work out what they want",
     1
    ],
    [
     "“They must be nice!” You open up quickly",
     2
    ],
    [
     "Even if it’s a bit odd, you assume they’re just a friendly person",
     3
    ]
   ],
   [
    "A shop assistant says, “This price is only for today.”",
    [
     "You can already tell from their tone and leave with a smile",
     0
    ],
    [
     "Check prices elsewhere on your phone first",
     1
    ],
    [
     "“Only today?” You rush right up to paying",
     2
    ],
    [
     "They explained so hard that you buy out of guilt",
     3
    ]
   ],
   [
    "A friend says “just between us” and tells you about another friend.",
    [
     "The moment you hear it, you think “I’m not the only one they told”",
     0
    ],
    [
     "Line up the details to check whether it’s true",
     1
    ],
    [
     "As you listen, you start disliking that friend without meaning to",
     2
    ],
    [
     "You feel for them, thinking they must have been struggling to confide in you",
     3
    ]
   ],
   [
    "Your partner or friend gives a vague excuse.",
    [
     "Their face already gave you the answer",
     0
    ],
    [
     "“You said something different earlier,” and point out the mismatch",
     1
    ],
    [
     "It sounds plausible, so it becomes “fair enough”",
     2
    ],
    [
     "You know it’s odd, but decide to believe them just this once",
     3
    ]
   ],
   [
    "A link saying “this is a huge opportunity” is going round the group chat.",
    [
     "Before you even open it, your gut says no",
     0
    ],
    [
     "Check the source, then search for reviews and facts",
     1
    ],
    [
     "Everyone’s interested, so you click it too",
     2
    ],
    [
     "Out of respect for the friend who sent it, you reply “thanks for the tip”",
     3
    ]
   ],
   [
    "Looking back on a time you were fooled, how did you feel?",
    [
     "“My first feeling was right.” A pity you ignored it",
     0
    ],
    [
     "Go over what evidence you missed and prepare for next time",
     1
    ],
    [
     "“Anyone would’ve fallen for it in that atmosphere,” and move on",
     2
    ],
    [
     "They must have had their reasons, so the resentment doesn’t last",
     3
    ]
   ]
  ],
  "metrics": [
   "Gut hit rate",
   "Swayed defence"
  ],
  "units": [
   "%",
   " pts"
  ],
  "heads": [
   "What your gut catches",
   "Your blind spot"
  ],
  "r": [
   {
    "text": [
     "The psychic-level gut",
     "If someone seems off at first sight, you’re usually right",
     "Your first feelings are uncannily accurate, even when you can’t explain them. You unconsciously gather tiny signals like a slight mismatch in tone, a look or the atmosphere, and judge in an instant. People often ask “how did you know?”, and often you can’t put it into words yourself.",
     "A new person’s real intentions, a group whose mood suddenly shifts, a moment when words and face don’t match.",
     "Trusting your gut too much can screen out good people who simply made a poor first impression.",
     "Your gut is already top tier. When a strong feeling comes, don’t conclude right away; jot one line on why you felt it. With reasons attached, your hit rate rises further.",
     "Custom hardcover journal"
    ],
    "base": [
     86,
     78
    ]
   },
   {
    "text": [
     "The fact-checking detective",
     "“Today only” and “everyone’s doing it” only raise your suspicion",
     "You judge by evidence rather than feeling. You check first whether a story adds up and whether the numbers and facts hold, so sales pitches and exaggeration rarely work on you. But when an authoritative-looking source is attached, you sometimes skip the check.",
     "Changing stories, excuses that don’t add up, offers with conditions that seem too good.",
     "Trying to verify everything slows your decisions and can leave people close to you asking “don’t you trust me?”",
     "Your verification skills are top level. When judging people, look not only at words but at their track record of actions. With evidence and time together, you’re almost never wrong.",
     "Engraved pen"
    ],
    "base": [
     80,
     90
    ]
   },
   {
    "text": [
     "The easily swayed",
     "Walks out of the shop, looks at the bag and thinks “why did I buy this?”",
     "You easily blend into the mood and flow of the conversation. When someone explains passionately or everyone around says it’s good, you lean their way without realising. It’s not that you lack instinct; the mood of the moment decides before your instinct can.",
     "When you think again quietly on your own. Your next-morning judgement is pretty accurate.",
     "Limited stock, last chance and “everyone’s doing it” cloud your judgement most easily.",
     "The fix is simple. For important decisions, keep one rule: sleep on it. Once the mood fades, your real instinct works properly again.",
     "Four-leaf clover key ring"
    ],
    "base": [
     58,
     48
    ]
   },
   {
    "text": [
     "The soft-hearted angel",
     "Knows it’s odd, still thinks “they must have a reason” and believes again",
     "Your gut is actually quite accurate. The problem is that even when it rings, the wish to believe in someone is stronger. You worry that saying no will hurt them, or that doubting makes you the bad person, so you give one more chance even when you know better.",
     "Other people’s situations. When friends ask for advice, you read people more accurately than anyone.",
     "Emotional appeals like “you’re the only one I have” or “just this once” break your judgement most easily.",
     "Don’t doubt your gut. When it rings but you still want to believe, ask yourself what you’d advise a friend in this situation. Seen from the outside, the answer comes right away.",
     "Drip coffee gift set"
    ],
    "base": [
     72,
     40
    ]
   }
  ],
  "eb": [
   [
    3
   ],
   [
    4
   ],
   [
    2
   ],
   [
    4
   ],
   [
    6
   ]
  ],
  "style": "intuition"
 },
 "jealousy": {
  "title": "How jealous do you get?",
  "sub": "Acting cool, burning inside? Find how you show jealousy with partners and friends, and your attachment temperature.",
  "action": "Take my jealousy temperature",
  "animal": "tiger",
  "label": "Jealousy",
  "heading": "Your jealousy type",
  "cat": "relation",
  "q": [
   [
    "You find out later your partner had a one-on-one meal with a friend of the opposite sex.",
    [
     "“Sounds fun!” then scroll that friend’s social media all night",
     0
    ],
    [
     "“Who? Why didn’t you tell me?” You ask right away",
     1
    ],
    [
     "Let it go, but note it in your mental ledger",
     2
    ],
    [
     "“Was it good? Take me next time.” And you mean it",
     3
    ]
   ],
   [
    "Your best friend has been hanging out more with someone else lately.",
    [
     "Act fine, but check every story they post",
     0
    ],
    [
     "“You only hang out with them now?” you say, half joking",
     1
    ],
    [
     "Quietly text them less and store up the hurt",
     2
    ],
    [
     "Everyone has other friends. It doesn’t bother you",
     3
    ]
   ],
   [
    "You’re together and your partner’s phone keeps buzzing.",
    [
     "Pretend not to care while glancing at the name",
     0
    ],
    [
     "“Who’s messaging you so much?” you ask straight away",
     1
    ],
    [
     "Don’t ask, but remember it and bring it up later",
     2
    ],
    [
     "Must be urgent. You carry on with what you’re doing",
     3
    ]
   ],
   [
    "What do you do without realising when you’re jealous?",
    [
     "Your tone turns subtly cold and your replies get short",
     0
    ],
    [
     "Just say it: “I’m jealous right now”",
     1
    ],
    [
     "Smile in the moment, then chew it over at home",
     2
    ],
    [
     "Don’t even notice it’s jealousy and move on",
     3
    ]
   ],
   [
    "What do partners or friends often say to you?",
    [
     "“You’re sulking, aren’t you? It shows”",
     0
    ],
    [
     "“I love that you don’t hold grudges”",
     1
    ],
    [
     "“You still remember that?”",
     2
    ],
    [
     "“Do you even care about me?”",
     3
    ]
   ],
   [
    "After a fight about jealousy, how do you want to make up?",
    [
     "They notice without me saying anything and comfort me",
     0
    ],
    [
     "Talk it through right there and be done",
     1
    ],
    [
     "Take some time, then sort out everything at once",
     2
    ],
    [
     "We rarely fight about jealousy in the first place",
     3
    ]
   ]
  ],
  "metrics": [
   "Attachment temperature",
   "Jealousy openness"
  ],
  "units": [
   "°C",
   "%"
  ],
  "heads": [
   "When it’s actually cute",
   "What to watch"
  ],
  "r": [
   {
    "text": [
     "The cool-faced volcano",
     "Says “it’s fine” and visits their profile three times",
     "On the outside you’re cooler than anyone, but inside the lava is already boiling. Being caught jealous hurts your pride, so instead of words you send signals through your tone and the number of emojis. If they miss the signal, you heat up even more alone.",
     "When your little sulk shows in a cute way, and you finally admit “honestly, it bothered me.”",
     "Waiting for them to just know means they only feel the chill without knowing why.",
     "Your cool act is maxed out. When you start to boil, say one sentence first: “I’m feeling a bit hurt right now.” Let off steam before it erupts.",
     "Chamomile tea set"
    ],
    "base": [
     38.6,
     18
    ]
   },
   {
    "text": [
     "The straight-shot checker",
     "Asks “who’s that?” right away and is over it in three seconds",
     "You neither hide jealousy nor store it up. You ask what you want to know, and once you’re satisfied you forget it cleanly. Because you hold no grudges, people find you easy to be with, though if your timing or tone is strong, it can sound like an interrogation.",
     "Saying “I got jealous” with a smile, then warming right back up once you’ve checked.",
     "When questions come one after another, it feels like an interrogation and the other person gets defensive.",
     "Honesty is already your best weapon. Start with “just curious,” and after you ask once, trust once. The same directness lands much more warmly.",
     "Silver bracelet"
    ],
    "base": [
     37.4,
     88
    ]
   },
   {
    "text": [
     "The hurt-feelings saver",
     "Laughs it off then, and three months later brings it up with the exact date",
     "You don’t want to ruin the mood, so you hold back in the moment, but you don’t throw away a single hurt; you write it in your mental ledger. You seem very understanding, until the balance passes the limit and it all gets settled at once.",
     "When people feel your patience, and when you lay out your feelings calmly.",
     "When long-stored hurts come out all at once, the other person’s first thought is “why bring it up now?”",
     "You’re already considerate. Make a rule to mention hurt feelings within the same week, even briefly. Settle as you go and big fights drop noticeably.",
     "Mood journal"
    ],
    "base": [
     38.1,
     34
    ]
   },
   {
    "text": [
     "The jealousy-free zone",
     "Genuinely not bothered, and so gets asked “do you even care?”",
     "Trust is your default setting, so you rarely feel jealous. You respect each other’s time and friendships in a mature way, but you can stay so calm, even when they’d like you to be a little jealous, that it gets misunderstood.",
     "When you cheer on their plans and friendships, and offer the comfort of a relationship without fights.",
     "If you never react, they may read it as indifference rather than trust and feel hurt.",
     "Your trust already scores full marks. Now and then, deliberately say something cute like “Who’s that? I got a little jealous.” It tells them they’re loved.",
     "Drip coffee gift set"
    ],
    "base": [
     35.9,
     12
    ]
   }
  ],
  "eb": [
   [
    0.3,
    -3
   ],
   [
    0.6,
    6
   ],
   [
    0.2,
    -2
   ],
   [
    0,
    4
   ],
   [
    -0.2,
    -4
   ]
  ],
  "style": "temp"
 },
 "kkondae": {
  "title": "How “old-school boss” are you really?",
  "sub": "Are you genuinely laid-back, or a traditionalist in trendy clothes? Find your real mental age and the things that set you off.",
  "action": "Check my mental age",
  "animal": "ox",
  "label": "Mental age",
  "heading": "Your mental-age type",
  "cat": "fun",
  "q": [
   [
    "A junior sees you in the lift and gives a lazy nod with earbuds still in.",
    [
     "Smile it off, but note “kids these days have no manners”",
     0
    ],
    [
     "“Hey, take out your earbuds when you say hello!” You call them over",
     1
    ],
    [
     "“Must not have seen me over the music.” Forgotten in a second",
     2
    ],
    [
     "“Ooh, what are they listening to? Nice earbuds.” Your mind wanders",
     3
    ]
   ],
   [
    "Paying at a café, a younger friend doesn’t even pretend to reach for their wallet.",
    [
     "Even if you planned to pay, you think “they could at least pretend”",
     0
    ],
    [
     "“Next time the coffee’s on you!” you say with a smile, making the point",
     1
    ],
    [
     "If it was my treat, no problem; if we’re splitting, I ask neatly",
     2
    ],
    [
     "Too busy chatting and choosing to care who pays",
     3
    ]
   ],
   [
    "Someone replies to a work or plans message with “Yep!” or “k.”",
    [
     "Fine with friends, but in a work setting it feels a bit casual",
     0
    ],
    [
     "Basic business manners matter! You give polite feedback later",
     1
    ],
    [
     "As long as the meaning is clear, done. Short is cleaner anyway",
     2
    ],
    [
     "Reply with “okie dokie!” and a flood of emojis",
     3
    ]
   ],
   [
    "You see the latest slang or short-video meme. Honest reaction?",
    [
     "Inside: “how is that funny?” but you look it up so you don’t fall behind",
     0
    ],
    [
     "“We had fun without that stuff in my day,” and you tut at the trend",
     1
    ],
    [
     "Use it if it’s funny, skip it if it’s not",
     2
    ],
    [
     "Been using it in my group chat for two weeks already",
     3
    ]
   ],
   [
    "A junior is making the exact mistake you made three years ago.",
    [
     "Try not to interfere, then can’t stand it and drop a hint",
     0
    ],
    [
     "“Wait, that’ll waste all your time. Try it my way.” Coaching starts",
     1
    ],
    [
     "Let them learn it themselves unless they ask",
     2
    ],
    [
     "“Ooh, does that work? Let me watch!” and you watch with interest",
     3
    ]
   ],
   [
    "Someone jokes, “You’ve got a bit of an old-school boss in you, haha.”",
    [
     "“Me?! Who’s more open-minded than me!” You blow up",
     0
    ],
    [
     "“Yep, I am. But have I ever been wrong?” You own it",
     1
    ],
    [
     "“Really? What made it look that way?” You ask calmly and move on",
     2
    ],
    [
     "“No way! I’ve finally grown up, haha,” and laugh it off",
     3
    ]
   ]
  ],
  "metrics": [
   "Mental age",
   "Hidden lecture power",
   "Nag restraint"
  ],
  "units": [
   "",
   "%",
   "%"
  ],
  "heads": [
   "What sets you off",
   "Your classic line"
  ],
  "r": [
   {
    "text": [
     "Trendy outside, traditionalist inside",
     "Says “I get young people” while secretly grading their manners",
     "You hate being called old-fashioned, so you play the cool, trendy part perfectly. But if someone skips a greeting or sends a careless message, you quietly mark them down: “no basic manners.” A formidable traditionalist streak.",
     "Lazy greetings, mumbled endings, crossed legs and phone out in front of seniors.",
     "“I’m really not old-school. Isn’t this just basic manners?”",
     "Valuing basic courtesy is a good trait. But your “basic” may not be someone else’s, so let it go for three seconds and your blood pressure will thank you.",
     "Traditional Korean tea set"
    ],
    "base": [
     44,
     76,
     88
    ]
   },
   {
    "text": [
     "The “back in my day” tiger senior",
     "Can’t stand watching someone struggle and ends up saying “come here a sec”",
     "Experience shows you the efficient answer, so when others flounder you can’t keep quiet. You mean no harm at all; you’re telling them for their own good, but it easily sounds like a barrage of nagging.",
     "Not doing it the way you showed them and repeating the same mistake, or skimming without asking questions.",
     "“I’ve done this before, and if you do it that way you’ll suffer later.”",
     "When you want to give advice, ask first, just once: “Mind if I share what I think?” The same words go from nagging to top-tier mentoring.",
     "Drip coffee gift set"
    ],
    "base": [
     51,
     89,
     32
    ]
   },
   {
    "text": [
     "The breezy individualist",
     "Do what you want, as long as it doesn’t affect me. Lecture power: unmeasurable",
     "Lecturing others is a hassle, and you can’t stand being told what to do. Regardless of age or rank, you accept what’s reasonable and ask “why?” when it isn’t. A clean, modern sensibility.",
     "Forced after-work dinners, and “that’s just how it’s done” with no logic.",
     "“Can’t everyone just handle their own stuff? Why bother?”",
     "Your cool, rational attitude is your best charm. Add a spoonful of polite reactions in front of elders and social life gets a lot easier.",
     "Wireless charging stand"
    ],
    "base": [
     25,
     24,
     74
    ]
   },
   {
    "text": [
     "The forever free spirit",
     "Only your ID card got old. Too busy having fun to lecture anyone",
     "You don’t care about authority or appearances; what matters is what’s fun and tasty today. Even as you age you pick up memes, trends and hobbies first, so you mix easily with younger friends. Forever young.",
     "Solemn, stiff occasions, and endless sermons and lectures.",
     "“Who cares? If it’s fun, that’s all that matters, haha.”",
     "Your zero-lecture energy lifts everyone around you. Just switch on serious mode for five minutes at important contracts or formal occasions, and you’re perfect.",
     "Retro mini game console"
    ],
    "base": [
     17,
     14,
     61
    ]
   }
  ],
  "eb": [
   [],
   [],
   [],
   [],
   []
  ],
  "style": "old"
 },
 "love": {
  "title": "Your dating history pattern",
  "sub": "Why do you keep falling for the same type and having the same fights? Find the relationship pattern in your saju and the partner who suits you.",
  "action": "Read my love pattern",
  "animal": "sheep",
  "label": "Love pattern",
  "heading": "Your love pattern",
  "cat": "relation",
  "q": [
   [
    "Someone you’re seeing texts a flat “night” instead of their usual warm “night~”.",
    [
     "The tilde is gone… did I mess up? You reread the last 100 messages",
     1
    ],
    [
     "“Must be tired! I’ll treat you to something tasty tomorrow, sleep well :)”",
     3
    ],
    [
     "“Okay, night.” Equally plain, and the phone goes down",
     2
    ]
   ],
   [
    "You meet someone exactly your type on a blind date. Before setting up a second date, you…",
    [
     "Have already simulated a 100-day trip and couple rings in your head",
     0
    ],
    [
     "Like them, but showing it feels like losing, so you time your replies",
     2
    ],
    [
     "Analyse whether they really like you or were just being polite",
     1
    ]
   ],
   [
    "Your partner breaks a small promise. Your first thought?",
    [
     "“Work must be rough lately; they forgot.” You understand and move on",
     3
    ],
    [
     "“Are they losing interest?” You say it’s fine but store up the hurt",
     1
    ],
    [
     "Instantly put off. Not worth arguing; you half-close your heart",
     2
    ]
   ],
   [
    "What do friends say most when they hear about your past relationships?",
    [
     "“Why do you always give everything at the start and regret it later?”",
     0
    ],
    [
     "“Are you dating or doing volunteer work?”",
     3
    ],
    [
     "“Who could get past walls like yours, haha. Show some feelings!”",
     2
    ]
   ],
   [
    "You’re in a cold war after a big fight.",
    [
     "Can’t bear it! Contact them first and settle it today, one way or another",
     0
    ],
    [
     "Wait for them to reach out, imagining every way it could end",
     1
    ],
    [
     "Need time alone to think, so you avoid contact and retreat into your cave",
     2
    ]
   ],
   [
    "What makes you weak at the knees?",
    [
     "Bulldozer charm: they come straight at me and show affection freely",
     0
    ],
    [
     "They act tough but show only me their soft side and worries",
     3
    ],
    [
     "They notice my mood change before I say anything and quietly take care of me",
     1
    ]
   ]
  ],
  "metrics": [
   "Falls fast",
   "Cringe-history risk",
   "Overthinking"
  ],
  "heads": [
   "The type that hurts you",
   "The type that suits you"
  ],
  "r": [
   {
    "text": [
     "The no-brakes fast faller",
     "One reply, and you’ve already booked the wedding venue",
     "Once you like someone, you throw away the calculator and give your whole heart. Your early energy is so high that they can feel pressured, or you only spot their flaws three months in and cringe: “why did I do that…”",
     "Players who enjoy mind games, and avoidant types who reply slowly.",
     "Direct types who express themselves openly and match your energy.",
     "For the first two weeks of anything new, wait ten minutes before you reply. Halve your emotional speed and most cringe moments disappear.",
     "Rose perfume miniature"
    ],
    "base": [
     88,
     82,
     76
    ]
   },
   {
    "text": [
     "The breakup screenwriter",
     "One full stop in a text and you’ve rehearsed the breakup all night",
     "You pick up on everything and have a vivid imagination, so you read a hundred meanings into a small change in expression or reply time. When you actually ask, it’s usually nothing, but by then you’ve been hurt alone and gone cold, tangling things up.",
     "Unexpressive, blunt types, and free spirits whose texting is all over the place.",
     "Warm, steady types who share even the small details of their day first.",
     "When the story in your head passes three lines, stop guessing and ask lightly: “Busy day today?” Nine times out of ten it’s a misunderstanding.",
     "Pillow mist"
    ],
    "base": [
     64,
     79,
     89
    ]
   },
   {
    "text": [
     "The cat who runs when it likes you",
     "Misses them inside, then goes stiff and keeps distance when they get close",
     "Your defences against getting hurt are strong, so around someone you really like you freeze up or act cold. Regretting it only after they’ve tired and left, “I really liked them,” is your recurring chapter.",
     "Clingy types with big mood swings, and controlling types who invade your privacy.",
     "Mature types who respect your cave time and wait patiently.",
     "Don’t only show your perfectly cool side. Sometimes show one small crack first, like “today was a bit hard.”",
     "Bluetooth speaker"
    ],
    "base": [
     32,
     71,
     41
    ]
   },
   {
    "text": [
     "The rescuer who burns out",
     "“If I’m good to them they’ll change,” and you end up their emotional dumping ground",
     "Your caring instincts are strong, so you’re drawn to people who seem to carry a story or need looking after. You end up as their counsellor and mental-health carer, and when they’re finally okay, you’re the one left exhausted.",
     "Self-pitying complainers, and avoidant types with no sense of responsibility.",
     "Independent types who take care of themselves and appreciate your care.",
     "You don’t fix people; you choose them. Next time, choose someone who makes you feel at ease, not someone you want to look after.",
     "Body care gift set"
    ],
    "base": [
     73,
     87,
     68
    ]
   }
  ],
  "eb": [
   [],
   [],
   [],
   [],
   []
  ],
  "style": "old"
 },
 "money": {
  "title": "Your 2027 Money Fortune",
  "sub": "Explore your money habits and find one small change to try in 2027.",
  "action": "Read my wealth DNA",
  "animal": "rat",
  "label": "Wealth",
  "heading": "Your wealth type",
  "cat": "saju",
  "q": [
   [
    "A surprise bonus lands in your account. Your first thought?",
    [
     "Park it in a high-interest savings account and don’t touch it",
     2
    ],
    [
     "Time staggered buys of the stocks or ETFs I’ve been watching",
     1
    ],
    [
     "Use it as seed money for the side project I’ve wanted to try?",
     0
    ],
    [
     "A gift to myself for working so hard! Buy one thing and plan a trip",
     3
    ]
   ],
   [
    "On the Monday commute, what do you daydream about most?",
    [
     "“If one business or passive income stream takes off, I’m out”",
     0
    ],
    [
     "“If dividends and interest paid my monthly bills, I wouldn’t worry about work”",
     1
    ],
    [
     "“A steady paycheck is still the best… let’s get through today”",
     2
    ],
    [
     "“What’s for lunch? I’ll order something good after work”",
     3
    ]
   ],
   [
    "A friend says, “This is going to be huge!” and recommends a hot investment or coin.",
    [
     "Dig into the financials, charts and risks myself; no evidence, no entry",
     1
    ],
    [
     "Can’t stand losing the principal! Laugh it off and check when my savings mature",
     2
    ],
    [
     "“Sounds fun!” Put in a small amount just for the experience",
     3
    ],
    [
     "Instead of investing, think about a business I could run in that market",
     0
    ]
   ],
   [
    "After a late night and huge stress at work, where do your fingers go?",
    [
     "Delivery app plus the shopping cart’s checkout button (stress becomes spending)",
     3
    ],
    [
     "Binge videos about side hustles, start-ups and quitting",
     0
    ],
    [
     "Open the stock app and find peace checking my portfolio returns",
     1
    ],
    [
     "Look at my budget and balance and vow to save up and move out",
     2
    ]
   ],
   [
    "When are you most recognised, or proudest, at work?",
    [
     "When I propose a brand-new plan, flip the game and lead it",
     0
    ],
    [
     "When I clean up messy data or inefficiency and cut cost and time",
     1
    ],
    [
     "When I meet a deadline flawlessly and hear “I can always count on you”",
     2
    ],
    [
     "When I leave on time and enjoy chatting and outings with a happy team",
     3
    ]
   ],
   [
    "What does your ideal wealthy self look like in ten years?",
    [
     "Running several brands or systems and working freely as the boss",
     0
    ],
    [
     "A quiet asset holder with monthly cash flow from solid property and stocks",
     1
    ],
    [
     "Debt-free, home owned, no worries about retirement",
     2
    ],
    [
     "Eating and going wherever I like without checking price tags",
     3
    ]
   ]
  ],
  "metrics": [
   "Wealth bowl",
   "Side-hustle fit",
   "Money-leak risk"
  ],
  "units": [
   " pts",
   "%",
   "%"
  ],
  "heads": [
   "Where money leaks",
   "Your best strategy"
  ],
  "r": [
   {
    "text": [
     "The ambitious founder",
     "Grateful on payday, but plotting your own venture every day",
     "Repeating tasks under someone else drains your energy fast. Your wealth luck takes off when you run income streams or side projects in your own name: a classic owner temperament.",
     "Impulsive investing: burning big start-up costs on conviction before testing the idea.",
     "Before quitting, build monthly cash flow with a low-cost side project.",
     "No need to quit right away. Think of your salary as the investor funding your venture, and build your own assets for an hour a day after work.",
     "Leather card wallet"
    ],
    "base": [
     89,
     92,
     61
    ]
   },
   {
    "text": [
     "The cool-headed strategist",
     "Labour income is just the start; you win with compounding and systems",
     "You move by numbers and probabilities rather than emotion. While others spend on trends, you quietly grow assets and pull ahead three to five years later: a late-blooming wealth DNA.",
     "Perfectionism: waiting for perfect timing and missing a golden chance right in front of you.",
     "Automatic regular investing plus a full set of tax-advantaged accounts.",
     "Your analysis is already enough. Rather than wait for perfect timing, set up even a small automatic transfer; that’s when your wealth clock speeds up.",
     "Mini gold bar key ring"
    ],
    "base": [
     87,
     78,
     44
    ]
   },
   {
    "text": [
     "The wall-of-steel saver",
     "You win with a safety margin that never fails, not with a big hit",
     "Your wealth bowl is a sturdy safe: money that comes in doesn’t leak out easily. At work you build trust, and you’re strong at growing steady cash flow through raises and promotions.",
     "Putting everything in overly conservative savings and watching inflation eat away at it.",
     "Set aside time to review what you’re saving for and when you’ll need it.",
     "Give yourself credit for what you’ve already saved. Choose a small milestone you can celebrate this year.",
     "Fountain pen set"
    ],
    "base": [
     79,
     62,
     28
    ]
   },
   {
    "text": [
     "The mood-boosting splurger",
     "Gifts to your hard-working self arrive by courier three times a week",
     "You have a great sense for trends and making money, but it flows straight out to mood-lifting purchases, like a leaky jar. Turn that sense toward content or a side hustle instead of spending, and it can pay off surprisingly well.",
     "Late-night shopping after overtime, delivery fees and small subscriptions that add up.",
     "Automatic saving on payday, plus a separate debit card for spending.",
     "Try one rule: anything in your cart gets paid for at 9 a.m. tomorrow. By morning you’ll delete most of it yourself.",
     "Desk clock and timer"
    ],
    "base": [
     74,
     81,
     88
    ]
   }
  ],
  "eb": [
   [],
   [],
   [],
   [],
   []
  ],
  "style": "old"
 },
 "nunchi": {
  "title": "How well do you read the room, and can you say no?",
  "sub": "Can’t turn down a favour and suffer alone? Check your room-reading radar and how hard it is for you to say no.",
  "action": "Test my radar",
  "animal": "rabbit",
  "label": "Reading the room",
  "heading": "Your room-reading type",
  "cat": "relation",
  "q": [
   [
    "Someone close asks you an awkward, inconvenient favour.",
    [
     "Inside I hate it, but my mouth already said “sure!”",
     0
    ],
    [
     "Picture their face if I say no first",
     1
    ],
    [
     "“That’s going to be hard,” right away",
     2
    ],
    [
     "“Oh, I happen to have plans that day…”",
     3
    ]
   ],
   [
    "The restaurant brings a dish you didn’t order.",
    [
     "Check first whether the staff look busy",
     1
    ],
    [
     "“I didn’t order this,” straight away",
     2
    ],
    [
     "“Um, is this maybe what I ordered…?” you say indirectly",
     3
    ],
    [
     "Just enjoy it anyway",
     0
    ]
   ],
   [
    "A friend cancels an hour before you meet.",
    [
     "“Please tell me earlier next time”",
     2
    ],
    [
     "“Actually, something came up for me too,” and match them",
     3
    ],
    [
     "“No problem!” and head back home",
     0
    ],
    [
     "Wonder if they’re upset with me",
     1
    ]
   ],
   [
    "You’re praised in front of everyone.",
    [
     "Slide the topic away with a joke",
     3
    ],
    [
     "“No, no, it’s all thanks to you,” on repeat",
     0
    ],
    [
     "Check everyone else’s faces first",
     1
    ],
    [
     "“Thank you!” and take it coolly",
     2
    ]
   ],
   [
    "Their reply is shorter than usual.",
    [
     "Look for something to apologise for first",
     0
    ],
    [
     "Reread the whole conversation from the start",
     1
    ],
    [
     "“Must be busy,” and that’s it",
     2
    ],
    [
     "Send a funny photo to test the mood",
     3
    ]
   ],
   [
    "You want to leave a gathering early.",
    [
     "Calculate the moment the mood loosens",
     1
    ],
    [
     "“I’m heading off first!” and stand up",
     2
    ],
    [
     "Play the “oh, the last train…” card",
     3
    ],
    [
     "Can’t bring it up, so you stay to the end",
     0
    ]
   ]
  ],
  "metrics": [
   "Room-reading radar",
   "Saying-no difficulty"
  ],
  "units": [
   "%",
   ""
  ],
  "heads": [
   "When you shine",
   "When it costs you"
  ],
  "r": [
   {
    "text": [
     "The yes-person who says no inside",
     "Mouth says “of course!”, heart says “no…”",
     "Even imagining saying no makes you feel guilty. When someone asks, you resolve to refuse this time, but “sure, I’ll do it” is already out. On the way home you craft the perfect refusal in your head.",
     "Stepping up first for the job nobody wants and hearing “thanks to you.”",
     "The day you take on a third favour with your own work piling up. You can’t get angry, so you stare at the ceiling at night.",
     "Keep your kind heart and just delay your answer. Say “let me check my schedule and get back to you” and breathe for three seconds. With time, saying no gets much gentler.",
     "Journal"
    ],
    "base": [
     78,
     92
    ]
   },
   {
    "text": [
     "The human radar",
     "Always first to notice the air has changed",
     "Tone, expressions and reply gaps get read automatically. When “hahaha” shrinks to “ha,” you start looking for reasons, and you sense a room’s temperature change before anyone. Your care for others is a strength; the problem is there’s no off switch.",
     "Noticing a friend’s struggle that everyone else missed and looking after them.",
     "They were just tired, yet you reread the whole conversation looking for the cause.",
     "Your reading skills are maxed out. When the guessing drags on, ask once: “Is something up?” One question brings more peace than ten deductions.",
     "Heated sleep mask"
    ],
    "base": [
     94,
     70
    ]
   },
   {
    "text": [
     "The three-second firm no",
     "“That’ll be hard for me” comes out instantly",
     "You’re clear about what works and what doesn’t. A no is just a no and separate from the relationship, and you believe beating around the bush wastes everyone’s time. Thanks to that, you’re known as someone who always keeps promises.",
     "Neatly raising the uncomfortable topic nobody else would mention.",
     "You felt you said it plainly, then hear days later that they’ve been hurt.",
     "Clarity is a big strength. Add one line before your no: “Thanks for asking me.” Same message, warmer landing.",
     "Drip coffee gift set"
    ],
    "base": [
     32,
     12
    ]
   },
   {
    "text": [
     "The excuse screenwriter",
     "Invents a schedule instead of saying no",
     "You can’t say no, but you don’t want to just do it either. Stories that start with “that day I happen to have a family thing…” flow easily, and you’re great at keeping them consistent. It protects everyone’s feelings, but remembering the plot is all on you.",
     "Getting past a situation that nearly turned awkward with one witty line.",
     "“Didn’t you say you were busy that day?” and an excuse you’d forgotten comes back.",
     "You’re tactful and considerate. The longer the excuse, the more places it can crack, so try one sentence: “I can’t this time, let’s do it next time.” Nothing to remember, lighter heart.",
     "Herbal tea gift set"
    ],
    "base": [
     64,
     58
    ]
   }
  ],
  "eb": [
   [
    3,
    4
   ],
   [
    -3,
    -4
   ],
   [
    0,
    2
   ],
   [
    -3,
    -6
   ],
   [
    5,
    3
   ]
  ],
  "style": "new",
  "tiers": {
   "i": 1,
   "cut": [
    [
     85,
     "Extreme"
    ],
    [
     60,
     "Hard"
    ],
    [
     35,
     "Medium"
    ],
    [
     0,
     "Easy"
    ]
   ]
  }
 },
 "persona": {
  "title": "Your true self vs. your social mask",
  "sub": "How closely does your inborn saju temperament match the mask you wear in social life? Find both sides of you.",
  "action": "Compare my two selves",
  "animal": "monkey",
  "label": "True self vs. mask",
  "heading": "Your true self and social mask",
  "cat": "saju",
  "q": [
   [
    "At work or in a group, someone insists on something absurd.",
    [
     "Smile and say “ah, could be,” then quietly add them to my cut-off list",
     2
    ],
    [
     "Point out the contradiction logically and wrap it up cleanly",
     3
    ],
    [
     "Smooth it over with a joke or a change of topic before it gets awkward",
     1
    ]
   ],
   [
    "Your weekend plans get cancelled on the day. What do you really feel?",
    [
     "Even better! A perfect day alone under the covers with my phone",
     4
    ],
    [
     "A bit disappointed, but I call someone else or find something spontaneous to do",
     1
    ],
    [
     "A chance to catch up on chores or the self-improvement I planned",
     0
    ]
   ],
   [
    "You join a new team or unfamiliar group. Where do you stand?",
    [
     "Talk first and lead the ice-breaking",
     1
    ],
    [
     "Quietly read people and the dynamics first, then fit in",
     4
    ],
    [
     "If I see a role that needs filling, I quietly step up and organise",
     2
    ]
   ],
   [
    "When stress peaks, what’s the first reaction?",
    [
     "Cut off all contact and retreat into my cave, not wanting to talk",
     4
    ],
    [
     "My tone turns cold and I snap at even small inefficiencies",
     3
    ],
    [
     "I want to start something new or change my surroundings completely",
     0
    ]
   ],
   [
    "Someone asks you for advice.",
    [
     "Take their side completely, empathise and get angry with them",
     2
    ],
    [
     "Point out the root cause and offer a fix they can act on now",
     3
    ],
    [
     "Offer a new perspective or a breakthrough idea and cheer them on",
     0
    ]
   ],
   [
    "The moment you shut your front door after work, you think…",
    [
     "“Wore the social mask well again today…” and collapse into bed",
     2
    ],
    [
     "“I should have handled that differently earlier,” replaying the day",
     3
    ],
    [
     "“My time now!” and dive straight into a hobby or side project",
     0
    ]
   ]
  ],
  "persona": [
   [
    "The my-way pioneer",
    "Rather than reading the room, you need to charge down the path you’re hooked on: a growth-driven temperament.",
    "The passionate idea bank",
    "A proactive problem-solver mask that lifts the mood and sets up new plans in meetings and groups.",
    "Aroma diffuser"
   ],
   [
    "The inner bulldozer",
    "Honest feelings and explosive drive; frustration is what you can stand least.",
    "The life of the party",
    "A maxed-out energy mask: you lift the vibe, react to everything and look after people.",
    "Cooling eye mask"
   ],
   [
    "The deep-down realist",
    "You don’t show it, but you’re calculating everything inside and value trust above all: a steady temperament.",
    "The peacekeeper who reads every room",
    "An all-purpose mediator mask that avoids conflict at all costs and smiles through with “yes, sounds good.”",
    "Herbal tea gift set"
   ],
   [
    "The razor-sharp truth teller",
    "A clear line between work and personal life, a strong dislike of inefficiency and firm standards: a perfectionist temperament.",
    "The flawless pro",
    "A cool, polished mask of competence that leaves emotion out and proves itself with results.",
    "Premium tumbler"
   ],
   [
    "The unreadable strategist",
    "Time alone is a must; quick to read situations, sharp and flexible.",
    "The chameleon who fits in anywhere",
    "A tactful mask that freely changes tone and energy to match whoever you’re with.",
    "Mood lamp humidifier"
   ]
  ],
  "r": [
   {
    "text": [],
    "base": []
   },
   {
    "text": [],
    "base": []
   },
   {
    "text": [],
    "base": []
   },
   {
    "text": [],
    "base": []
   },
   {
    "text": [],
    "base": []
   }
  ],
  "metrics": [],
  "heads": [
   "",
   ""
  ],
  "eb": []
 },
 "pokerface": {
  "title": "Where does your lie give you away?",
  "sub": "The tell everyone sees but you. Check your poker-face score and your chance of getting caught.",
  "action": "Test my poker face",
  "animal": "snake",
  "label": "Poker face",
  "heading": "Your poker-face type",
  "cat": "fun",
  "q": [
   [
    "A friend asks, “Does my hair look weird?” and it really does.",
    [
     "“It suits you,” calmly",
     0
    ],
    [
     "Said it’s fine, but already bursting with laughter",
     1
    ],
    [
     "Start complimenting it, citing face shape and trends",
     2
    ],
    [
     "“Honestly… a little?” you confess right away",
     3
    ]
   ],
   [
    "You’re late because you overslept.",
    [
     "Face is red before you say a word",
     1
    ],
    [
     "Detailed story from a broken-down bus to roadworks",
     2
    ],
    [
     "“Sorry, I overslept,” confessed before you even arrive",
     3
    ],
    [
     "“Traffic was bad,” and you sit down naturally",
     0
    ]
   ],
   [
    "You’re planning a surprise birthday party and the birthday friend asks, “What are you doing today?”",
    [
     "Invent a schedule: doctor, groceries, a family gathering",
     2
    ],
    [
     "Can’t resist dropping a hint: “Keep your evening free”",
     3
    ],
    [
     "“Nothing much,” and change the subject",
     0
    ],
    [
     "The corners of your mouth rise, so you escape to a phone call",
     1
    ]
   ],
   [
    "You receive a gift you don’t like.",
    [
     "“Um, can I exchange it?” you ask carefully",
     3
    ],
    [
     "“Thanks, I’ll use it well,” with a perfect smile",
     0
    ],
    [
     "Say thanks, but your eyes waver",
     1
    ],
    [
     "Present a ten-minute talk on where and how you’ll use it",
     2
    ]
   ],
   [
    "You’re the mafia in a game of Mafia.",
    [
     "Play an innocent villager to the end and win",
     0
    ],
    [
     "Eliminated in round one the moment someone meets your eye",
     1
    ],
    [
     "Defend yourself logically, get tangled and get voted out",
     2
    ],
    [
     "Too frustrating, so you declare, “It’s me”",
     3
    ]
   ],
   [
    "Someone asks who ate the pudding in the fridge, and it was you.",
    [
     "You said nothing, yet everyone looks at you",
     1
    ],
    [
     "Invent a sighting: “It was still there around 3 yesterday”",
     2
    ],
    [
     "Buy a new pudding before anyone even asks",
     3
    ],
    [
     "“No idea?” and carry on with what you were doing",
     0
    ]
   ]
  ],
  "metrics": [
   "Poker face",
   "Caught rate"
  ],
  "heads": [
   "When it works for you",
   "When you get caught"
  ],
  "r": [
   {
    "text": [
     "The award-winning poker face",
     "Chaos inside, not a blink outside",
     "Even when you’re flustered, it barely shows. Planning a surprise party or facing an awkward question, you move on in your usual tone. Close friends, though, sometimes sense something odd precisely because you’re so calm.",
     "Keeping the birthday friend completely unaware right up to the surprise party.",
     "When everyone is surprised and only you don’t react. You’re so calm they ask, “You knew, didn’t you?”",
     "Composure is a big weapon. But if you also hide when you’re upset or hurt, nobody can notice. With close people, add one line: “Actually, I was a bit shocked.”",
     "Engraved leather card wallet"
    ],
    "base": [
     86,
     16
    ]
   },
   {
    "text": [
     "The blushing tomato",
     "Your face confesses before you open your mouth",
     "Your head has the perfect excuse ready, but your face won’t cooperate. Your ears go red and your lips twitch, so they’re laughing before you speak. Because of that, people trust what you say and feel at ease with you.",
     "When your delight at a gift shows so clearly that the giver is happy too.",
     "The moment someone asks “why are you smiling?” The harder you try, the higher your mouth goes.",
     "A face that can’t hide isn’t a weakness; it’s proof you can be trusted. For awkward questions, instead of lying, try “I can’t really talk about that right now.” When face and words match, there’s nothing to catch.",
     "Ceramic mug"
    ],
    "base": [
     22,
     88
    ]
   },
   {
    "text": [
     "The over-plotting novelist",
     "Explains things nobody asked about and trips themselves up",
     "Where “sorry I’m late” would do, you add the bus number, the weather and the passenger next to you. Your imagination and storytelling are great, but the more details you add, the less they line up. A few days later, you forget your own story.",
     "Turning an ordinary day into a gripping story that makes everyone laugh.",
     "When a follow-up comes: “Didn’t you say it was the subway last time?” The more characters, the faster it collapses.",
     "Your storytelling talent is real. Use it for writing or presentations rather than excuses. When you’re on the spot, saying one sentence and stopping is the strongest defence.",
     "Hardcover journal"
    ],
    "base": [
     54,
     70
    ]
   },
   {
    "text": [
     "The three-second confessor",
     "“Actually…” comes out before anyone even asks",
     "Hiding things is more tiring for you than the truth. Even a small secret weighs on you, so you end up telling first, and then you sleep soundly. People often say, “We can’t let you help plan a surprise party.”",
     "Admitting a mistake first and ending a problem before it grows.",
     "When you hear someone else’s secret. Your mouth can move before your face and get you into trouble.",
     "The courage to speak first is rare. Just separate your own stories from other people’s secrets. If a friend trusted you with it, draw the line: “That’s not mine to tell.”",
     "Drip coffee gift set"
    ],
    "base": [
     34,
     95
    ]
   }
  ],
  "eb": [
   [
    -2,
    2
   ],
   [
    -5,
    3
   ],
   [
    3,
    -2
   ],
   [
    5,
    -4
   ],
   [
    3,
    -1
   ]
  ],
  "style": "new"
 },
 "procrastination": {
  "title": "Productive powerhouse or born procrastinator?",
  "sub": "What are the odds your resolution lasts three days? Find the real reason you keep putting things off, and your personal productivity cheat code.",
  "action": "Find my procrastination DNA",
  "animal": "pig",
  "label": "Procrastination",
  "heading": "Your procrastination type",
  "cat": "fun",
  "q": [
   [
    "You get an important task due in a week. What do you actually do?",
    [
     "Think “I should start…” for six days, then finish at lightning speed the night before",
     0
    ],
    [
     "Keep researching how to make it perfect, so starting keeps slipping",
     1
    ],
    [
     "Make a perfect day-by-day plan, and fall behind from day two",
     2
    ],
    [
     "Can’t stand putting it off! Finish over half a draft the day I get it",
     3
    ]
   ],
   [
    "How long do your New Year or Monday resolutions (exercise, study, diet) usually last?",
    [
     "Exactly three days! Buying the gear and installing the app was the best part",
     2
    ],
    [
     "Gym, outfit and meal plan must all be perfectly set up first, so I’m still preparing",
     1
    ],
    [
     "Superhuman willpower only kicks in two weeks before a big event or trip",
     0
    ],
    [
     "Once I start, I keep it going three or four times a week for months",
     3
    ]
   ],
   [
    "Weekend morning. How do you get out of bed?",
    [
     "One with the bed until 40 minutes before plans, then out the door at supersonic speed",
     0
    ],
    [
     "Last night I vowed to rise at 8, and it’s already past noon",
     2
    ],
    [
     "Lying there planning the most efficient order for the day, and an hour passes",
     1
    ],
    [
     "Get up when the alarm goes, make the bed and start my routine",
     3
    ]
   ],
   [
    "Chores you hate (dishes, folding laundry, tidying) are piling up.",
    [
     "Do it all at once an hour before guests arrive or when I run out of clothes",
     0
    ],
    [
     "If I’m doing it, it has to be a perfect deep clean, so “this weekend”",
     1
    ],
    [
     "Get fired up watching cleaning videos, while my room stays the same",
     2
    ],
    [
     "Can’t stand seeing it, so I tidy it the same day",
     3
    ]
   ],
   [
    "Which excuse plays in your head most when you’re putting something off?",
    [
     "“Thirty more minutes of rest, then I’ll start on the hour!” (Then the next hour)",
     2
    ],
    [
     "“If I focus later I’ll finish in two hours. Plenty of time”",
     0
    ],
    [
     "“Let me research a little more and start cleanly once I’m sure”",
     1
    ],
    [
     "I don’t like putting things off, so I just do it instead of making excuses",
     3
    ]
   ],
   [
    "Even so, what surprising strength do people admit you have?",
    [
     "Last-minute focus and improvisation that’s honestly genius-level",
     0
    ],
    [
     "Once I finish something, the quality and detail are incredible",
     1
    ],
    [
     "Ideas, planning and positive energy for new challenges",
     2
    ],
    [
     "Overwhelming reliability and self-discipline: I do what I say",
     3
    ]
   ]
  ],
  "metrics": [
   "Productivity now",
   "Three-day quit rate",
   "Last-minute power"
  ],
  "units": [
   " pts",
   "%",
   "%"
  ],
  "heads": [
   "The real reason you delay",
   "Your killer habit"
  ],
  "r": [
   {
    "text": [
     "The deadline genius",
     "Glued to the bed normally, a superhero when the pressure’s on",
     "When there’s plenty of time, your brain goes into power-saving mode and won’t start. But when the deadline is right there and the adrenaline hits, you finish in three hours, and well, what takes others three days. A miraculous clutch ability.",
     "It isn’t laziness. Your brain doesn’t release dopamine without the right tension and reward.",
     "Delaying one minute and losing two hours to the short-video algorithm.",
     "Grand long-term plans will fail. Chop the work into fake deadlines, like “set a 15-minute timer and finish step one,” and you can use your awakened mode every day.",
     "Visual countdown timer"
    ],
    "base": [
     54,
     86,
     94
    ]
   },
   {
    "text": [
     "The perfectionist who can’t start",
     "The masterpiece is done in your head, but page one isn’t even open",
     "Your standards are high and you want to do it well, so you tell yourself “better to wait until I’m fully ready,” keep researching and miss the moment. It looks like procrastinating, but inside you’re thinking harder than anyone.",
     "An unconscious defence against facing failure or a clumsy result.",
     "Not doing the work, just decorating templates, searching for gear and paying for courses.",
     "Set a goal of making a rough 60% first draft. Once you get even 10% moving, your perfectionist engine will push it to 100.",
     "Desktop whiteboard"
    ],
    "base": [
     67,
     72,
     82
    ]
   },
   {
    "text": [
     "The midnight planner",
     "At 2 a.m. you could conquer the universe; at the 8 a.m. alarm you negotiate",
     "Your motivation and imagination are top 1%. Buying a planner, installing routine apps and drawing up a timetable already gives you the dopamine of a life well lived. Then real life starts, and the moment the first plan slips you cry, “Fine, I’ll start again tomorrow!”",
     "Making the plan already spends the dopamine of achievement in advance.",
     "Writing ten tasks a day, then giving up the whole day when one slips.",
     "Lower your daily goal to one thing at a level you can’t fail, like reading two pages or five push-ups. As the streak builds, momentum takes off.",
     "Undated daily planner"
    ],
    "base": [
     61,
     91,
     71
    ]
   },
   {
    "text": [
     "The rock-solid routine machine",
     "While others say “starting tomorrow,” you’ve already worked out, studied and got ready for work",
     "You can’t stand seeing tasks pile up. Even when it’s a hassle, you get moving and finish so you can relax: born with peak follow-through. Friends ask in awe, “Do your days have 48 hours?”",
     "You feel the thrill of finishing now more strongly than the unease of putting it off.",
     "Feeling guilty even while resting: “I should be doing something productive.”",
     "Your follow-through is already top-tier. Now put proper rest on the calendar as one of your productive tasks, so you win to the end without burning out.",
     "Massage gun and foam roller"
    ],
    "base": [
     92,
     19,
     88
    ]
   }
  ],
  "eb": [
   [],
   [],
   [],
   [],
   []
  ],
  "style": "old"
 },
 "recharge": {
  "title": "How do you recharge?",
  "sub": "If you’re still tired after resting, you’re recharging the wrong way. A user manual for your mental battery, through saju.",
  "action": "Read my battery manual",
  "animal": "ox",
  "label": "Recharge",
  "heading": "Your recharge type",
  "cat": "fun",
  "q": [
   [
    "Friday night after a week of late nights. What do you want most?",
    [
     "Phone on silent, see nobody, straight to bed",
     0
    ],
    [
     "Text a friend: “Come out, I have so much to tell you”",
     1
    ],
    [
     "Gym or riverside, just go for a run",
     2
    ],
    [
     "Buy myself a present on the way home",
     3
    ]
   ],
   [
    "What’s the sign that stress has reached the top?",
    [
     "Every message feels like a chore and my replies slow down",
     0
    ],
    [
     "I want to grab anyone and vent",
     1
    ],
    [
     "My body feels stiff and I can’t sit still",
     2
    ],
    [
     "I keep adding things to my shopping cart",
     3
    ]
   ],
   [
    "Pick your perfect day off.",
    [
     "Doing nothing at home",
     0
    ],
    [
     "A chat tour with friends from brunch to dinner",
     1
    ],
    [
     "Outside all day hiking, running or cycling",
     2
    ],
    [
     "Great food plus browsing little shops",
     3
    ]
   ],
   [
    "A friend says, “You look like you’re having a hard time lately.”",
    [
     "“I’m fine, I just need some rest,” and sort it out alone",
     0
    ],
    [
     "Pour out everything that’s happened as if I’d been waiting",
     1
    ],
    [
     "“Want to go for a walk together?”",
     2
    ],
    [
     "“Let’s go eat something good”",
     3
    ]
   ],
   [
    "When did resting leave you more tired?",
    [
     "A weekend packed with plans",
     0
    ],
    [
     "A day where I didn’t talk to anyone",
     1
    ],
    [
     "A whole weekend lying down",
     2
    ],
    [
     "A day exactly like every other, with nothing special",
     3
    ]
   ],
   [
    "If you could pick only one charger for your mind?",
    [
     "Blackout curtains and a thick duvet",
     0
    ],
    [
     "An unlimited calling plan",
     1
    ],
    [
     "Light running shoes",
     2
    ],
    [
     "A little gift box addressed to myself",
     3
    ]
   ]
  ],
  "metrics": [
   "Drain speed",
   "Recharge efficiency"
  ],
  "heads": [
   "Your best recharge",
   "What drains you"
  ],
  "r": [
   {
    "text": [
     "The cave diver",
     "Only fully charged after cutting contact and getting under the covers",
     "You don’t dislike people, but after seeing them your battery drops noticeably. You need quiet time when nobody is looking for you to sort out your thoughts and find the energy to smile again. If you’re extra tired the week after a fully booked weekend, this is why.",
     "A Sunday with no plans, phone on silent, doing only what you love.",
     "When you’re tired but can’t say no and book plan after plan, even days off stop restoring you.",
     "You clearly know how to recharge alone. Write one day a week on the calendar as a date with yourself. When cave time is protected, time with people becomes far more enjoyable.",
     "Scented candle"
    ],
    "base": [
     82,
     90
    ]
   },
   {
    "text": [
     "The chatterbox charger",
     "Struggling alone, then fine after two hours of talking with a friend",
     "Your feelings only settle once you say them out loud. Even after a hard day, the moment you tell someone your heart lightens, and between laughs you even find solutions. Alone for too long, your thoughts spiral and your battery drains fast.",
     "Calling a friend on the way home and telling them everything about your day.",
     "When there’s nobody to talk to or a busy stretch drags on, you swallow your feelings and then suddenly hit a wall.",
     "Drawing energy from people is a real strength. Choose two or three chat mates to lean on, and listen to them just as much. Two-way talk is the longest-lasting charger.",
     "Ceramic mug set"
    ],
    "base": [
     70,
     88
    ]
   },
   {
    "text": [
     "The sweat-it-out charger",
     "The more you think, the more you need to get outside and walk",
     "Moving your body clears your mind better than thinking things through. After walking, running and sweating, tangled thoughts get simple and you sleep well. Sitting or lying around all day actually makes you more tired.",
     "On a stuffy evening, walking for an hour with earbuds in, then coming home to a shower.",
     "When you start skipping exercise because you’re busy, your mind gets heavy before your body does.",
     "You already know how to work it out physically. On days with no time, keep at least a 10-minute walk or stretch as your routine. Short but unbroken movement protects your battery.",
     "Mini massage gun"
    ],
    "base": [
     64,
     85
    ]
   },
   {
    "text": [
     "The little-treat charger",
     "One great dessert or small gift and your mood resets",
     "You get energy from small joys in daily life more than big holidays. A new café, a pretty knick-knack or a small gift for surviving today gives you a reason to go again. Your battery drains fastest when every day is the same.",
     "Choosing a small gift for yourself at the end of a hard day and unwrapping it.",
     "If spending is your only stress relief, the card bill can come back as new stress.",
     "You have a great sense for small joys. Set a monthly little-treat budget and enjoy it within that. Guilt-free treats are the surest recharge.",
     "Bath bomb set"
    ],
    "base": [
     58,
     80
    ]
   }
  ],
  "eb": [
   [
    1,
    2
   ],
   [
    3,
    3
   ],
   [
    -2,
    0
   ],
   [
    0,
    -1
   ],
   [
    2,
    4
   ]
  ],
  "style": "new"
 },
 "reconcile": {
  "title": "How do you make up after a fight?",
  "sub": "Who reaches out first after a fight? Find your make-up pattern with partners and friends, and your grudge score.",
  "action": "Find my make-up style",
  "animal": "dog",
  "label": "Making up",
  "heading": "Your make-up style",
  "cat": "relation",
  "q": [
   [
    "You get home after an argument with a friend.",
    [
     "“Was I a bit harsh…” Straight into reflection mode",
     0
    ],
    [
     "Phone face down. I won’t look first",
     1
    ],
    [
     "Note down who did what wrong",
     2
    ],
    [
     "Sleep on it and think tomorrow",
     3
    ]
   ],
   [
    "There’s still no word from them the next day.",
    [
     "Send “sorry about yesterday” first",
     0
    ],
    [
     "I won’t either. Let’s see who wins",
     1
    ],
    [
     "“Can we talk?”",
     2
    ],
    [
     "“What are you having for lunch?” as if nothing happened",
     3
    ]
   ],
   [
    "They apologise first. How do you respond?",
    [
     "“No, I’m sorry too,” right away",
     0
    ],
    [
     "“Okay.” One word, and cool for a few more days",
     1
    ],
    [
     "“But why did you say that back then?” and finish the point",
     2
    ],
    [
     "“Forget it, let’s just get something good to eat”",
     3
    ]
   ],
   [
    "What’s hardest for you to bear in a fight?",
    [
     "The awkward, cold atmosphere",
     0
    ],
    [
     "Having my pride bent",
     1
    ],
    [
     "Moving on with the misunderstanding still there",
     2
    ],
    [
     "A heavy conversation that drags on",
     3
    ]
   ],
   [
    "How do you usually make up?",
    [
     "A sincere apology message",
     0
    ],
    [
     "Wait until they come to me first",
     1
    ],
    [
     "A long talk to sort out where we each stand",
     2
    ],
    [
     "Change the mood with good food or a small gift",
     3
    ]
   ],
   [
    "What nickname do friends give your fighting style?",
    [
     "“The peacekeeper”",
     0
    ],
    [
     "“The human freezer”",
     1
    ],
    [
     "“The automatic lawyer”",
     2
    ],
    [
     "“The reset button”",
     3
    ]
   ]
  ],
  "metrics": [
   "Reach-out-first rate",
   "Grudge score"
  ],
  "heads": [
   "When you’re at your best",
   "What to watch"
  ],
  "r": [
   {
    "text": [
     "The apologise-first peacekeeper",
     "Whoever was wrong, sends “sorry” first because the awkward air is unbearable",
     "Keeping the relationship intact matters more to you than winning. You can’t stand the cold air, so you reach out first, and most fights around you don’t last past a day. But your own hurt often goes unsaid.",
     "On a night of sharp words, melting the mood by sending “sorry about earlier” first.",
     "If you always apologise first, they may never learn what hurt you and keep repeating the same mistake.",
     "Your heart for protecting relationships is the best. When you apologise, add one line: “That part hurt me too.” Keep the peace and protect your own feelings.",
     "Drip coffee gift set"
    ],
    "base": [
     90,
     14
    ]
   },
   {
    "text": [
     "The long cold war",
     "Believes reaching out first means losing, and holds out with the phone face down",
     "You don’t easily show that you’re hurt, and with strong pride you wait for them to come first. You act like nothing’s wrong, but inside you keep checking your phone. So the longer the cold war, the more it actually hurts you.",
     "When you’ve calmed down and restart the conversation from sincerity rather than emotion.",
     "When the standoff over who calls first drags on, the cold war itself hurts more than the original fight.",
     "Time to cool down is necessary. Just tell them the timeframe first, like “give me a day to think.” Then waiting becomes processing time, not a cold war.",
     "Herbal tea gift set"
    ],
    "base": [
     14,
     84
    ]
   },
   {
    "text": [
     "The logical debater",
     "Can only make up once it’s clear who did what wrong",
     "Your heart settles only after the facts are sorted. You dislike glossing over misunderstandings, so it only feels like real reconciliation once you’ve talked about what went wrong and what to do next. Thanks to that, you rarely fight about the same thing twice.",
     "When emotions have cooled and you agree on your own rules: “Let’s do it this way.”",
     "If you bring out logic while they’re still upset, even when you’re right it can feel like you just want to win.",
     "You’re excellent at solving problems. Before you start sorting it out, say: “I understand you were upset.” Your logic will land much more softly.",
     "Mood journal"
    ],
    "base": [
     62,
     60
    ]
   },
   {
    "text": [
     "The act-like-nothing-happened reset",
     "Covers everything the next day with “Have you eaten?”",
     "You’d rather get back to normal fast than drag out a heavy talk. After a night’s sleep your feelings are mostly sorted, and you shift the mood over something tasty together. Fights don’t last long, but sometimes the cause is left untouched.",
     "Bringing back the laughter amid the awkwardness with “Want to go get some spicy rice cakes?”",
     "If you keep acting like nothing happened, they feel brushed off, and the same fight comes back.",
     "You’re brilliant at bringing the mood back. Before you reset, agree on one line: “About yesterday, let’s do it like this.” Same lightness, fewer repeat fights.",
     "Hand cream"
    ],
    "base": [
     72,
     22
    ]
   }
  ],
  "eb": [
   [
    -2,
    3
   ],
   [
    4,
    -3
   ],
   [
    3,
    -1
   ],
   [
    -4,
    4
   ],
   [
    1,
    -2
   ]
  ],
  "style": "new"
 },
 "scent-aura": {
  "title": "Your aura and life scent",
  "sub": "Enter your birth date and find the life scent that matches the mood of your saju, plus your aura temperature.",
  "action": "Find my aura scent",
  "animal": "sheep",
  "label": "Aura scent",
  "heading": "Your aura scent",
  "cat": "saju",
  "q": [
   [
    "What did friends most often say about you when you first met?",
    [
     "“You were quiet, but seemed to have real depth”",
     0
    ],
    [
     "“You looked cold at first, then completely surprised me”",
     1
    ],
    [
     "“You seemed easy-going and kind from the start”",
     2
    ],
    [
     "“You stood out the moment you walked in”",
     3
    ]
   ],
   [
    "Where are you most drawn to on the weekend?",
    [
     "A forest path after rain or a quiet arboretum",
     0
    ],
    [
     "A clean café with sunlight through big windows",
     1
    ],
    [
     "Under a cosy duvet, my own bed",
     2
    ],
    [
     "A flower market or a rooftop with great atmosphere",
     3
    ]
   ],
   [
    "Which colours fill most of your wardrobe?",
    [
     "Earth tones like khaki, brown and beige",
     0
    ],
    [
     "Monotones like white, black and grey",
     1
    ],
    [
     "Ivory, cream and soft pastels",
     2
    ],
    [
     "Burgundy, pink and accent colours",
     3
    ]
   ],
   [
    "What scent on someone you like would give you butterflies?",
    [
     "A calm scent with a soft note of wood",
     0
    ],
    [
     "Fresh and cool, like they just showered",
     1
    ],
    [
     "Cosy and clean, like fabric softener",
     2
    ],
    [
     "A sweet floral that hits you up close",
     3
    ]
   ],
   [
    "When do you look most attractive?",
    [
     "When I’m quietly absorbed in something",
     0
    ],
    [
     "When I finish work neatly and smile",
     1
    ],
    [
     "When I take kind care of someone",
     2
    ],
    [
     "When I talk excitedly about something I love",
     3
    ]
   ],
   [
    "What matters most when choosing a perfume?",
    [
     "A calm scent I never tire of",
     0
    ],
    [
     "A refined first impression that isn’t too much",
     1
    ],
    [
     "A soft trail that lasts all day",
     2
    ],
    [
     "A presence that’s unforgettable after one sniff",
     3
    ]
   ]
  ],
  "metrics": [
   "Aura temperature"
  ],
  "units": [
   "°C"
  ],
  "heads": [
   "When your aura shines",
   "What can dim it"
  ],
  "r": [
   {
    "text": [
     "Woody forest after rain",
     "Few words, yet people strangely relax beside you",
     "A quiet, deep mood seeps out naturally. Rather than grabbing attention, you’re the type people come to call “quietly attractive” over time. Calm and steady like a forest after rain: that’s your biggest strength.",
     "Deep conversations in a quiet café, or when someone happens to see you absorbed in something.",
     "Staying with very safe outfits and scents can leave you as just “a nice person” with your presence buried.",
     "You already give off trust. Add a distinct woody scent like cedarwood or vetiver to your wrist, just once. Calm gains a quiet presence.",
     "Woody reed diffuser set"
    ],
    "base": [
     22
    ]
   },
   {
    "text": [
     "Cool, fresh citrus",
     "Chic at first sight, then the room brightens when you smile",
     "Your clean, refined first impression lingers strongly. Your tidy way of speaking and clear taste get you called cool, but up close a surprisingly playful side appears. Your charm is refreshing energy, like lemon and bergamot.",
     "Meetings or presentations that need focus, or a first meeting where you must leave a short, strong impression.",
     "Only showing a perfectly put-together side can make people think you’re hard to approach.",
     "Your first impression is already top-tier. Choose a fresh citrus with a soft musk drydown. A gentle trail behind the cool first impression completes your twist.",
     "Perfume discovery set"
    ],
    "base": [
     27
    ]
   },
   {
    "text": [
     "Cosy white musk",
     "Like freshly washed bedding, people want to lean in",
     "A warm, kind mood comes across first. You have a comfort that lets even strangers open up quickly, so in any group you naturally soften the atmosphere. A clean, cosy, memorable trail like musk is your weapon.",
     "Comforting a worn-out friend, or relaxing at home with someone close.",
     "Settling into being only “the comfortable one” can get you filed as “a good friend” when butterflies are needed.",
     "You already have plenty of comfort. Wear a cosy musk on your body and a slightly different scent in your hair. A layered scent noticed up close becomes the butterfly moment.",
     "Body and hair mist"
    ],
    "base": [
     33
    ]
   },
   {
    "text": [
     "Eye-catching floral amber",
     "The air changes when you walk in; your presence is a scent",
     "Bright, warm energy naturally draws the eye. You’re expressive and honest about your feelings, so the mood comes alive around you and people remember you long after one meeting. A warm, radiant presence like flowers mixed with amber is your biggest charm.",
     "Parties or crowded gatherings, or when you talk excitedly about what you love.",
     "If your energy spreads too strongly, it can seem like too much in calm settings.",
     "Your presence is already the best. Use a soft room spray in your space and a light floral on your body to balance strong and soft. Add ease to brightness and your aura turns luxurious.",
     "Floral room spray"
    ],
    "base": [
     37
    ]
   }
  ],
  "eb": [
   [
    0
   ],
   [
    3
   ],
   [
    1
   ],
   [
    -2
   ],
   [
    -1
   ]
  ],
  "style": "aura"
 },
 "scent": {
  "title": "Your 2027 lucky scent and signature perfume",
  "sub": "Find the 2027 lucky scent that fills in the element your saju lacks, your lingering-appeal score, and the clashing scent to avoid.",
  "action": "Find my lucky scent",
  "animal": "rooster",
  "label": "Lucky scent",
  "heading": "Your signature scent",
  "cat": "saju",
  "q": [
   [
    "What change do you want most in 2027?",
    [
     "A tidy, uncluttered daily life",
     0
    ],
    [
     "A new connection that makes my heart race",
     1
    ],
    [
     "A vibe of my own that nobody else has",
     2
    ],
    [
     "A cosy space to rest the moment I get home",
     3
    ]
   ],
   [
    "The air of which season do you love most?",
    [
     "A fresh early-summer morning after rain",
     0
    ],
    [
     "A spring evening as the flowers start to bloom",
     1
    ],
    [
     "A late-autumn night with leaves underfoot",
     2
    ],
    [
     "Warm indoor air on a snowy day",
     3
    ]
   ],
   [
    "What’s the real reason you wear scent?",
    [
     "I want to be remembered as clean",
     0
    ],
    [
     "To give butterflies to whoever comes close",
     1
    ],
    [
     "For a vibe that’s mine, different from everyone",
     2
    ],
    [
     "To lift my own mood more than anyone else’s",
     3
    ]
   ],
   [
    "Which clothes do you reach for most?",
    [
     "A white shirt, a clean basic tee",
     0
    ],
    [
     "A soft knit or a flowy dress or shirt",
     1
    ],
    [
     "A chic black or charcoal jacket",
     2
    ],
    [
     "Comfy loungewear and a loose hoodie",
     3
    ]
   ],
   [
    "Which compliment makes you happiest?",
    [
     "“You smell like nice soap”",
     0
    ],
    [
     "“Why are you giving me butterflies today?”",
     1
    ],
    [
     "“Your vibe is really something else”",
     2
    ],
    [
     "“Coming to your place makes me feel at ease”",
     3
    ]
   ],
   [
    "Your style when shopping for scent?",
    [
     "One reliable everyday scent is enough",
     0
    ],
    [
     "Add an exciting new scent each season",
     1
    ],
    [
     "Go on sniffing tours for brands nobody knows",
     2
    ],
    [
     "I reach for diffusers and room scents more than perfume",
     3
    ]
   ]
  ],
  "metrics": [
   "Lingering appeal"
  ],
  "heads": [
   "Where your scent shines",
   "What to watch"
  ],
  "r": [
   {
    "text": [
     "Fresh-from-the-shower clean",
     "Seems to wear no perfume, yet smells good every time you get close",
     "Your signature is remembered for a clean, tidy trail rather than a loud scent. Your presence may seem quiet at first, but the longer people spend with you, the more they say “you smell nice.” An everyday scent you never tire of suits you best.",
     "The lift on the way to work, sitting beside someone, a hug goodbye.",
     "If you only stick to safe scents, you stay “the clean one” and are hard to remember by a signature of your own.",
     "Your clean base is already perfect. Add one layer of a scent with your 2027 lucky note where it’s often seen, like your hands. A soft trail with every brush becomes your signature.",
     "Perfume hand cream"
    ],
    "base": [
     86
    ]
   },
   {
    "text": [
     "The head-turning floral",
     "After you pass, people wonder “what was that scent?”",
     "Your signature leaves butterflies with a bright, soft trail. The scent noticed up close is remembered longer than your first impression. Florals that drift softly from your hair and collar lift your charm the most.",
     "Blind dates and first meetings, a windy day with your hair blowing.",
     "Reapplying several times in a small space can feel like pressure instead of butterflies.",
     "You already have plenty of spark. Go light on your body and spritz a hair mist with your 2027 lucky note just once. The scent follows you as you move: the head-turner, complete.",
     "Body and hair mist"
    ],
    "base": [
     89
    ]
   },
   {
    "text": [
     "The niche woody you want to smell again",
     "Hears “where’s that perfume from?” ten times a year",
     "Your signature completes your vibe with a deep, unusual trail that doesn’t overlap with anyone’s. Your charm comes alive in distinctive scents rather than mass-market ones. People who smell it once think of you every time they smell it again.",
     "A quiet bar or exhibition, pulling up a winter coat collar, inviting someone into your space for the first time.",
     "Choosing something too experimental can get you “love it or hate it” before “great vibe.”",
     "Your vibe is already one of a kind. Choose a scent with your 2027 lucky note as the top over a deep woody base. The depth stays, the opening gets lighter, and the appeal rises with it.",
     "Niche eau de parfum"
    ],
    "base": [
     84
    ]
   },
   {
    "text": [
     "The scent that stays in the space",
     "Leave their home or car and the good scent follows on your clothes",
     "Your signature is remembered through the scent of the places you spend time, more than the scent you wear. Your room, desk and car are your vibe. When your space feels cosy your mood and energy come alive, so changing the room scent alone can change the flow of your days.",
     "Inviting friends over, driving, opening your door after work.",
     "If you only scent your space and wear nothing outside, the out-of-home you can seem a little faint.",
     "Your space already has the best atmosphere. Put a diffuser with your 2027 lucky note in your room and car. Smelling it where you spend the most time is the steadiest lucky routine.",
     "Room and car diffuser set"
    ],
    "base": [
     87
    ]
   }
  ],
  "eb": [
   [],
   [],
   [],
   [],
   []
  ],
  "style": "new",
  "scent": {
   "accent": [
    "White musk",
    "Peony",
    "Sandalwood",
    "Earl Grey tea"
   ],
   "el": [
    {
     "name": "wood",
     "meaning": "the energy of reaching out and beginning",
     "family": "woody and citrus",
     "main": "Cedarwood",
     "heavy": "Heavy green, grassy notes"
    },
    {
     "name": "fire",
     "meaning": "the energy of showing and expressing",
     "family": "floral and spicy",
     "main": "Pink pepper",
     "heavy": "Heavy spice and cinnamon"
    },
    {
     "name": "earth",
     "meaning": "the energy of grounding and embracing",
     "family": "musk and amber",
     "main": "Amber",
     "heavy": "Heavy vanilla and smoky notes"
    },
    {
     "name": "metal",
     "meaning": "the energy of sorting things out and deciding",
     "family": "clean and soapy",
     "main": "White soap",
     "heavy": "Heavy aldehydes and metallic notes"
    },
    {
     "name": "water",
     "meaning": "the energy of flowing and thinking",
     "family": "aquatic and marine",
     "main": "Marine aqua",
     "heavy": "Heavy ozone and cold marine notes"
    }
   ]
  }
 },
 "secret-keeper": {
  "title": "Can you keep a secret?",
  "sub": "How many people have you told “I’m only telling you”? Check how tight your lips are and your secret-leak risk.",
  "action": "Test my lips",
  "animal": "rooster",
  "label": "Secrets",
  "heading": "Your secret-keeping type",
  "cat": "relation",
  "q": [
   [
    "A friend says, “I’m only telling you this.”",
    [
     "The moment I hear it, it goes into the vault, locked",
     0
    ],
    [
     "One face already comes to mind",
     1
    ],
    [
     "Too busy hiding my surprised face",
     2
    ],
    [
     "I listen closely, but by tomorrow it’s hazy",
     3
    ]
   ],
   [
    "The person the secret is about shows up at a gathering.",
    [
     "Can’t meet their eye and fake-cough",
     2
    ],
    [
     "Forgot there was a secret at all",
     3
    ],
    [
     "Greet them naturally, same as always",
     0
    ],
    [
     "Exchange looks with others who know",
     1
    ]
   ],
   [
    "Someone fishes: “You know about that, right?”",
    [
     "“You know too?” and get excited",
     1
    ],
    [
     "“About what?” without a flicker",
     0
    ],
    [
     "Genuinely don’t know: “What’s that?”",
     3
    ],
    [
     "“No?” but my voice cracks",
     2
    ]
   ],
   [
    "The night you hear shocking news, you…",
    [
     "Wash up as usual and fall into a deep sleep",
     3
    ],
    [
     "Worry how to keep a straight face tomorrow",
     2
    ],
    [
     "Open and close my best friend’s chat",
     1
    ],
    [
     "Tell no one and wrap up the day",
     0
    ]
   ],
   [
    "What do friends add when telling you a secret?",
    [
     "“I’m telling you because it’s you”",
     0
    ],
    [
     "“This time, really, don’t tell anyone”",
     1
    ],
    [
     "“Keep your face under control”",
     2
    ],
    [
     "“You’ll forget anyway”",
     3
    ]
   ],
   [
    "What’s the most common reason your secrets get out?",
    [
     "My face goes red whenever that name comes up",
     2
    ],
    [
     "The one person I trusted told one more person",
     1
    ],
    [
     "It’s never happened, so I wouldn’t know",
     0
    ],
    [
     "I forgot it was a secret and just said it",
     3
    ]
   ]
  ],
  "metrics": [
   "Lip tightness",
   "Leak risk"
  ],
  "heads": [
   "Your finest moment",
   "How it slips"
  ],
  "r": [
   {
    "text": [
     "The vault to the grave",
     "Even the fact that you heard it is a secret",
     "Once you hear a secret, it goes straight into the vault. Even when someone else brings it up first, you say “oh, really?” as if hearing it for the first time. That’s why people’s worries keep finding their way to you.",
     "Being the only one who kept a story to the end when you thought everyone knew.",
     "Nothing leaks, but the weight you carry alone keeps growing.",
     "Your power to keep trust is top level. Just don’t lock your own worries in the vault too. It’s okay to give one person a key.",
     "Leather hardcover journal"
    ],
    "base": [
     88,
     4
    ]
   },
   {
    "text": [
     "The “only you” relay",
     "Told just one person, and it’s a different one every time",
     "When you hear something interesting, it’s hard not to share. You mean no harm; you just want to be surprised together with someone close. The problem is you’re close to more people than you think.",
     "Delivering good news faster and more vividly than anyone and making everyone smile.",
     "The story you passed on goes all the way round and comes back from the person it was about.",
     "Enjoying sharing stories is a strength. When you hear a secret, check first: “Is this okay to share?” That one question protects your friendships.",
     "MagSafe mirror phone grip"
    ],
    "base": [
     34,
     86
    ]
   },
   {
    "text": [
     "The face that leaks",
     "Lips sealed, face tells all",
     "Your lips stay shut but your face spreads the news first. Your eyes widen at the mere mention of a name, and one “what’s wrong?” sends your voice up a tone. You’ve never told, but you’ve been found out plenty.",
     "Your honesty you can’t hide earns you even more trust.",
     "You said nothing, yet they walk away thinking “so it’s true.”",
     "An honest face is a real charm. For awkward questions, use a pre-set line: “Ask them yourself.” When words come before your face, less gets out.",
     "Mini pouch"
    ],
    "base": [
     70,
     74
    ]
   },
   {
    "text": [
     "The auto-delete listener",
     "The safest person alive, because you don’t remember",
     "When you hear a secret you sympathise sincerely, but by the next day it’s wiped clean. You’re not trying to keep it; you genuinely don’t remember. Leaks almost never happen, and you’re surprised afresh every time you hear the same story.",
     "When someone presses you and the secret is perfectly safe because you truly don’t know.",
     "Asking “what was that about?” after a friend bravely confided a worry, and hurting them.",
     "Not holding on to things is an enviable gift. If you hear an important worry, just jot down “check in on them later.” Remember the care, not the content.",
     "Four-leaf clover pen"
    ],
    "base": [
     80,
     10
    ]
   }
  ],
  "eb": [
   [
    -2,
    3
   ],
   [
    -4,
    5
   ],
   [
    2,
    0
   ],
   [
    4,
    -2
   ],
   [
    3,
    -2
   ]
  ],
  "style": "new",
  "flag": {
   "on": "cheongan",
   "list": [
    "갑",
    "병",
    "무",
    "경",
    "임"
   ],
   "bonus": 0,
   "bonus2": 4,
   "miss": 4,
   "miss2": 0,
   "heading": "Yin or yang day stem",
   "yes": "Your day stem ({v}) is yang. Here it’s read as an outward-showing energy, which nudges your leak risk up a little.",
   "no": "Your day stem ({v}) is yin. Here it’s read as an inward-keeping energy, which nudges your lip tightness up a little."
  }
 },
 "spending": {
  "title": "Late-night splurges and your 2027 spending luck",
  "sub": "The person who spends an extra $30 to get free shipping? Find your splurge odds and the kind of spending that brings you luck in 2027.",
  "action": "Read my spending type",
  "animal": "pig",
  "label": "Spending",
  "heading": "Your spending type",
  "cat": "fun",
  "q": [
   [
    "How long do items usually sit in your cart?",
    [
     "A few days, then I pay for everything at once in the middle of the night",
     0
    ],
    [
     "Until it reaches the free-shipping amount",
     1
    ],
    [
     "Indefinitely, until the lowest price appears",
     2
    ],
    [
     "If it’s pretty, I pay the moment I add it",
     3
    ]
   ],
   [
    "You’re $3 short of free shipping.",
    [
     "Add a pair of socks or something",
     1
    ],
    [
     "Search again for the cheapest price including shipping",
     2
    ],
    [
     "Fill it with something pretty I just spotted",
     3
    ],
    [
     "Leave it in the cart and look again tonight",
     0
    ]
   ],
   [
    "How far do you read product reviews?",
    [
     "Read the low-star reviews first, carefully",
     2
    ],
    [
     "Only check the colours in photo reviews",
     3
    ],
    [
     "Glance at the star rating with sleepy eyes",
     0
    ],
    [
     "Focus on “bought again” reviews and bundle discounts",
     1
    ]
   ],
   [
    "The night after a very stressful day, you…",
    [
     "Buy myself one pretty gift",
     3
    ],
    [
     "Pay for everything in my cart from bed",
     0
    ],
    [
     "Stock up on essentials for peace of mind",
     1
    ],
    [
     "Heal by comparing prices on things I want",
     2
    ]
   ],
   [
    "Your first words opening a delivery box?",
    [
     "“When did I buy this?”",
     0
    ],
    [
     "“This one was just to hit free shipping”",
     1
    ],
    [
     "“Exactly like the reviews. Pass”",
     2
    ],
    [
     "“Even the packaging is so pretty!”",
     3
    ]
   ],
   [
    "What shows up most on your end-of-month card statement?",
    [
     "Small orders that never end",
     1
    ],
    [
     "Only a few, each with a good reason",
     2
    ],
    [
     "Similar knick-knacks, bought in every colour",
     3
    ],
    [
     "Payments stamped after midnight",
     0
    ]
   ]
  ],
  "metrics": [
   "Splurge odds",
   "Value vs. feel-good"
  ],
  "units": [
   "%",
   ""
  ],
  "heads": [
   "Your best buy moment",
   "When it gets you"
  ],
  "r": [
   {
    "text": [
     "The 2 a.m. checkout",
     "Adds by day, pays for it all at night",
     "By day you’re as rational as anyone, but at night it’s a different story. You empty the cart you’ve built over days in one go after midnight, and two days later you look at the pile of boxes thinking “what did I buy?” The reward for surviving the day arrives at dawn.",
     "When you finally buy something you’d hesitated over, and it becomes the best purchase of the year.",
     "On a tired, empty night, a “today only” alert pops up and your hand moves before your head.",
     "At night, only add to the cart and wait until morning to pay. If you still want it after sleeping, you really need it. Spend on things you reach for every day and the satisfaction lasts.",
     "Wireless charging stand"
    ],
    "base": [
     90,
     66
    ]
   },
   {
    "text": [
     "The free-shipping trap regular",
     "Adds one more item to save on shipping",
     "Paying for shipping feels like a loss. When you’re a little short of free shipping you think “I’ll use it anyway” and add one more, and by the time the coupon conditions are met you’ve forgotten what you came for. Your thrifty heart is sincere, but the cart keeps growing.",
     "Lining up coupons, points and bundle deals perfectly and teaching friends your tricks.",
     "Adding something pricier than the shipping fee for “free shipping,” then feeling proud of saving.",
     "Thrift is a good habit. Keep a list of essentials and order them all at once when you hit the free-shipping amount. When the filler items disappear, your bank balance notices first.",
     "Everyday tumbler"
    ],
    "base": [
     64,
     32
    ]
   },
   {
    "text": [
     "The lowest-price review detective",
     "Reads the low-star reviews first",
     "You’re already an expert before you buy. You read the low-star reviews, check price history and only then move. Impulse buys are rare, but the time you spend saving small differences adds up.",
     "Pointing out the flaws of what a friend wanted to buy, plus a better option, in one go.",
     "Finding the thing you compared for a week got cheaper the next day ruins your whole day.",
     "Your eye for choosing is trustworthy. For daily-use items, choose the one that lasts rather than the cheapest. Real saving includes not searching the price again after you buy.",
     "Mini humidifier"
    ],
    "base": [
     26,
     12
    ]
   },
   {
    "text": [
     "Pretty is everything",
     "Doesn’t know the features, but deliberates over the colour three times",
     "You choose on excitement rather than usefulness. Pretty packaging is already half the sale, and if the colour is different, it’s a different item, even if you have a similar one at home. Your surroundings always look lovely, but so do the pretty new things piling up in drawers.",
     "Hearing “you have such good taste” every time you pick a gift.",
     "Words like limited edition or seasonal colour skip the “do I need it?” step entirely.",
     "Knowing your taste is a big plus. Instead of one-off knick-knacks, make the things you touch every day the pretty ones. The excitement lasts daily and the drawers get lighter.",
     "Perfume hand cream"
    ],
    "base": [
     76,
     90
    ]
   }
  ],
  "eb": [
   [
    3,
    3
   ],
   [
    5,
    4
   ],
   [
    -4,
    -4
   ],
   [
    -5,
    -5
   ],
   [
    2,
    2
   ]
  ],
  "style": "new",
  "ratio": {
   "i": 1,
   "hi": "Feel-good",
   "lo": "Value"
  },
  "notes": {
   "on": "cheongan",
   "heading": "2027 spending flow",
   "map": {
    "갑": "In 2027 the year stem jeong (丁) is sanggwan (expression) for your gap day stem. Here that means money spent on tools for learning and making suits you.",
    "을": "In 2027 the year stem jeong (丁) is siksin (enjoyment) for your eul day stem. Here that means spending that looks after everyday eating and resting suits you.",
    "병": "In 2027 the year stem jeong (丁) is geopjae (sharing) for your byeong day stem. Here that means simply cutting purchases made on the mood of the moment will help.",
    "정": "In 2027 the year stem jeong (丁) is bigyeon (self) for your jeong day stem. Here that means things you’ll use every day suit you better than buying what others buy.",
    "무": "In 2027 the year stem jeong (丁) is jeongin (learning) for your mu day stem. Here that means money spent on books, learning and rest suits you.",
    "기": "In 2027 the year stem jeong (丁) is pyeonin (deep interest) for your gi day stem. Here that means one thing you truly love suits you better than many.",
    "경": "In 2027 the year stem jeong (丁) is jeonggwan (order) for your gyeong day stem. Here that means spending within a budget you set in advance suits you.",
    "신": "In 2027 the year stem jeong (丁) is pyeongwan (pressure) for your sin day stem. Here that means spending that rests your body suits you better than stress buying.",
    "임": "In 2027 the year stem jeong (丁) is jeongjae (steady wealth) for your im day stem. Here that means long-lasting everyday items and steady record-keeping suit you.",
    "계": "In 2027 the year stem jeong (丁) is pyeonjae (moving wealth) for your gye day stem. Here that means a habit of waiting one day before spending suits you."
   }
  }
 },
 "travel": {
  "title": "Wanderlust and your travel style",
  "sub": "Do you have yeokma, the restless-traveller energy, in your saju? Find your wanderlust score and the real you that comes out on trips.",
  "action": "Find my travel style",
  "animal": "horse",
  "label": "Travel",
  "heading": "Your travel style",
  "cat": "saju",
  "q": [
   [
    "A friend asks, “Want to go on a trip this weekend?”",
    [
     "Ask what time we leave and arrive",
     0
    ],
    [
     "“Deal!” and I’m already packing",
     1
    ],
    [
     "Look up the place’s famous food",
     2
    ],
    [
     "Ask them to send photos of where we’re staying first",
     3
    ]
   ],
   [
    "The night before the trip, you…",
    [
     "Tomorrow’s me will handle tomorrow",
     1
    ],
    [
     "Check the closing days and queue tips for the restaurants I saved",
     2
    ],
    [
     "Pack pyjamas and chargers first and sleep early",
     3
    ],
    [
     "Final check of the itinerary and packing list",
     0
    ]
   ],
   [
    "What’s the first thing you do when you arrive?",
    [
     "Head straight to the first meal",
     2
    ],
    [
     "Drop the bags at the room and try out the bed",
     3
    ],
    [
     "Work out how much time is left before the next stop",
     0
    ],
    [
     "Just start walking wherever my feet take me",
     1
    ]
   ],
   [
    "A sudden downpour wrecks the plan.",
    [
     "Even better. Back to the room",
     3
    ],
    [
     "Pull out my prepared rainy-day plan B",
     0
    ],
    [
     "Buy an umbrella and start a walk in the rain",
     1
    ],
    [
     "Rainy days call for a hot soup place",
     2
    ]
   ],
   [
    "Open your travel album. What are most of the photos?",
    [
     "Proof I hit every landmark on the schedule",
     0
    ],
    [
     "Alleys and skies I can’t place",
     1
    ],
    [
     "Food just before the first bite",
     2
    ],
    [
     "The view from the room and selfies on the bed",
     3
    ]
   ],
   [
    "When the group disagrees, what will you never give up?",
    [
     "Free time with no plan",
     1
    ],
    [
     "That dish we agreed we must eat",
     2
    ],
    [
     "Sleeping in, breakfast and a nap",
     3
    ],
    [
     "The time slot I booked in advance",
     0
    ]
   ]
  ],
  "metrics": [
   "Wanderlust",
   "Spontaneous departure"
  ],
  "heads": [
   "Your best trip moment",
   "When it goes wrong"
  ],
  "r": [
   {
    "text": [
     "The minute-by-minute spreadsheet planner",
     "Even toilet breaks are on the itinerary",
     "You believe half of travel is preparation. You only relax once flights, rooms, routes and rainy-day backups are sorted. Your companions just need to show up, but you’re the one checking the clock most on the whole trip.",
     "Quietly pulling out plan B when a booking goes wrong.",
     "If a companion oversleeps and the first stop slips, you spend the rest of the day reworking the schedule in your head and miss the view.",
     "Your preparation is top level. Leave two hours a day completely unplanned. Write slack into the schedule and surprises become part of the plan.",
     "Passport wallet"
    ],
    "base": [
     56,
     24
    ]
   },
   {
    "text": [
     "The wander-where-you-will",
     "Books the room on the day; having no plan is the plan",
     "Leaving matters more to you than the destination. Even lost, your first thought is “this is nice too,” and a random alley becomes the highlight of the trip. Following a fixed route actually wears you out fast.",
     "Getting off somewhere unplanned and stumbling on the view of a lifetime.",
     "Leaving in peak season with no room booked and hunting for one late at night turns romance into survival.",
     "Spontaneity is a big charm. Book just two things in advance: the first night’s room and the ride home. Fix the two ends and you can wander freely in between.",
     "Waterproof camera"
    ],
    "base": [
     78,
     88
    ]
   },
   {
    "text": [
     "The food pilgrim",
     "Will skip the sights, but never the queue",
     "Most of the stars on your map are restaurants. Even choosing a destination starts with “what’s good to eat there?” Three meals a day aren’t enough, so you plan a snack route too, and you remember trips by the order of what you ate.",
     "Finding a place only locals queue for and hearing your companions’ amazement.",
     "When the place you were excited about happens to be closed. Choosing the next spot while hungry, it’s easy to get snappy.",
     "Your sense for flavour is excellent. Save one nearby backup for every place you want to visit, and check closing days the night before. One perfect meal can save the whole trip.",
     "Travel tumbler"
    ],
    "base": [
     66,
     58
    ]
   },
   {
    "text": [
     "The hotel homebody",
     "Even on a trip, the hotel bed comes first",
     "You define travel as resting well somewhere new. Bedding and the view matter more than the number of sights, and the moment you check in, the trip is half a success. A packed itinerary tires you out before you even leave.",
     "A late morning, opening the curtains and getting back into bed with no plans.",
     "Being dragged through four or five stops a day means you need another holiday to recover when you get home.",
     "Knowing how to rest is a skill too. Choose just one must-see place a day. Rest proudly the rest of the time, and the gap with your companions shrinks.",
     "Heated sleep mask"
    ],
    "base": [
     42,
     40
    ]
   }
  ],
  "eb": [
   [
    4,
    3
   ],
   [
    4,
    5
   ],
   [
    -4,
    -4
   ],
   [
    -1,
    -3
   ],
   [
    3,
    2
   ]
  ],
  "style": "new",
  "flag": {
   "on": "jiji",
   "list": [
    "인",
    "신",
    "사",
    "해"
   ],
   "bonus": 10,
   "heading": "Yeokma in your day branch",
   "yes": "Your day branch ({v}) is one of the yeokma branches. Here it’s read as a saju where energy flows the more you move, which lifts your wanderlust score.",
   "no": "Your day branch ({v}) isn’t one of the yeokma branches (in, sin, sa, hae). Here it’s read as a saju with the strength to put down roots in one place."
  }
 },
 "villain": {
  "title": "What kind of villain are you when pushed too far?",
  "sub": "Gentle most of the time, but scary once someone crosses the line? Find your villain type and the one thing nobody should ever touch.",
  "action": "Reveal my villain side",
  "animal": "dragon",
  "label": "Villain",
  "heading": "Your villain type",
  "cat": "relation",
  "q": [
   [
    "Someone makes a joke in the group chat that subtly puts you down.",
    [
     "Laugh it off, but remember exactly who said it",
     0
    ],
    [
     "“What do you mean by that?” and address it right away",
     1
    ],
    [
     "No reply. I just quietly leave their messages on read",
     2
    ],
    [
     "Hold it in, but silently count that this is the third time",
     3
    ]
   ],
   [
    "A colleague presents your idea as their own.",
    [
     "At the next meeting, casually share the original record and set things straight",
     0
    ],
    [
     "Correct it on the spot: “That’s what I suggested last week, right?”",
     1
    ],
    [
     "Stop discussing work with them altogether",
     2
    ],
    [
     "Let it go that day, but the more I think about it at home, the angrier I get",
     3
    ]
   ],
   [
    "A friend cancels at the last minute, again: “Sorry, can’t make it.”",
    [
     "Reply “No worries~” and never be the first to suggest plans again",
     0
    ],
    [
     "“Do you know how many times this is?” with the dates listed",
     1
    ],
    [
     "Don’t reply. Just lower this friend’s priority",
     2
    ],
    [
     "Say it’s fine, but everything piled up is about to burst",
     3
    ]
   ],
   [
    "You overhear someone badmouthing your family or a close friend.",
    [
     "Listen first, then set things up so their words come back to them",
     0
    ],
    [
     "“Are you saying that from experience?” Ask for evidence first",
     1
    ],
    [
     "Without a flicker, get up and keep my distance from them",
     2
    ],
    [
     "I meant to hold it in, but my voice rises first",
     3
    ]
   ],
   [
    "Which film villain is most “your style”?",
    [
     "The smiling mastermind who designed the whole game",
     0
    ],
    [
     "The cool judge who freezes people with one sentence",
     1
    ],
    [
     "The cold stranger who silently turns their back",
     2
    ],
    [
     "The hero who was once kind and finally snapped",
     3
    ]
   ],
   [
    "After it’s over, they apologise. You…",
    [
     "Accept it. Their trust score has already been quietly adjusted",
     0
    ],
    [
     "Accept it if they admit exactly what was wrong",
     1
    ],
    [
     "Say “it’s fine,” but never return to the old closeness",
     2
    ],
    [
     "Feel bad for exploding and end up apologising first",
     3
    ]
   ]
  ],
  "metrics": [
   "Danger when pushed"
  ],
  "heads": [
   "What flips the switch",
   "The cost"
  ],
  "r": [
   {
    "text": [
     "The smiling mastermind",
     "Remembers everything with a smile, and repays it with interest",
     "You keep a smiling face to the end, but inside you’re organising everything. You don’t get angry right away; instead you remember every line crossed and quietly flip the table at the most effective moment. People often don’t realise you’ve turned until they see the outcome.",
     "When someone repeats the same mistake without apologising, and takes your patience for granted.",
     "Storing it up for so long, you miss the moment to let it go, wear yourself out and let the relationship slowly cool.",
     "Your calculations are done. Now add one rule: on the third time, say it. Address small crossings as they happen and big villain turns won’t be needed.",
     "Scented candle gift set"
    ],
    "base": [
     74
    ]
   },
   {
    "text": [
     "The fact-wielding executioner",
     "Never raises your voice. Just dismantles their logic in one sentence",
     "When you turn, logic comes out before emotion. You pinpoint contradictions in what they say and push back with dates, tone and promises as evidence. Fights don’t drag on and are settled on the spot, but the other person is left speechless for a while.",
     "Obvious lies, changing stories, being blamed for something that isn’t your fault.",
     "You may win and lose the relationship. Even when you’re right, your tone can cement a “scary person” image.",
     "Facts are already your weapon. Change your final sentence to “so from now on, let’s do it this way.” End with resolution instead of execution, and you win without losing people.",
     "Mini massage gun"
    ],
    "base": [
     82
    ]
   },
   {
    "text": [
     "The ice-cold one",
     "Not angry. You’ve just disappeared from my world as of today",
     "When you turn, you go cold instead of hot. You don’t yell or argue; you drop the emotional temperature to zero and treat them as invisible. Only necessary words remain, and they never even get the chance to ask what went wrong.",
     "When someone takes your sincerity lightly, or passes on something you confided in trust.",
     "Even things that started with a misunderstanding end with no chance to explain, leaving some relationships with regrets later.",
     "Coolness is the shield that protects you. But for someone you truly care about, leave one line before you close the door: “This is what hurt me.” That line filters out misunderstandings.",
     "Heated sleep mask"
    ],
    "base": [
     78
    ]
   },
   {
    "text": [
     "The volcano that finally blows",
     "Smiles through 99 times, then it all erupts on the hundredth",
     "Most of the time you’re more forgiving than anyone and laugh most things off. The problem is that the hurt piles up meanwhile. When the last drop falls, everything you held back bursts out at once, and people are left wondering “where did that come from?”",
     "When someone keeps crossing the line knowing you’re holding back, or mistreats your people.",
     "After the eruption, guilt and regret rush in, and even your good reasons for being angry get blurred.",
     "You already have plenty of patience. Make a habit of bringing up hurt feelings lightly within the same week. Release the pressure bit by bit and the volcano becomes a warm hot spring.",
     "Herbal tea gift set"
    ],
    "base": [
     88
    ]
   }
  ],
  "eb": [
   [
    3
   ],
   [
    6
   ],
   [
    1
   ],
   [
    5
   ],
   [
    2
   ]
  ],
  "style": "new",
  "notes": {
   "on": "element",
   "heading": "Your absolute trigger",
   "map": {
    "목": "Being looked down on. With wood at the centre, your self-respect grows straight and strong. You’re flexible most of the time, but when someone belittles your growth and effort, the switch flips.",
    "화": "Betrayal. With fire at the centre, your emotions run hot and react fast. The more you trusted someone, the bigger the disappointment burns.",
    "토": "Touching your people. With earth at the centre, you want to protect everyone inside your fence. You get far scarier when your people are attacked than when you are.",
    "금": "Lies and broken promises. With metal at the centre, your sense of right and wrong is razor sharp. You turn firm when someone breaks the standard, especially when words and actions don’t match.",
    "수": "Gossip and stirring up trouble. With water at the centre, you read moods and hidden feelings deeply. You’re hurt most by people who smile to your face and spread words behind your back."
   }
  }
 }
};
