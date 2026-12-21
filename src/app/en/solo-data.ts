import type { ElementType } from "@/lib/saju";

// English-only quizzes that share one screen (solo.tsx).
// Six answers pick one of four types (1 point each). The saju day master adds 0.5 to one type,
// which only breaks ties, so the answers always decide a clear result.

export type SoloId = "roman-empire" | "battery" | "bag";
type Four<T> = [T, T, T, T];
type Metric =
  | { label: string; from: "type"; values: Four<string> }
  | { label: string; from: "element"; values: Record<ElementType, string> }
  | { label: string; from: "score"; base: Four<number>; show: (n: number, type: number, seed: number) => string };

export type SoloType = {
  emoji: string; name: string; line: string; story: string;
  plus: [string, string]; minus: [string, string]; tip: string; items: [string, string, string];
};
export type Solo = {
  title: string; kicker: string; lead: string; action: string; loading: string; heading: string;
  questions: [string, [string, number][]][];
  types: Four<SoloType>;
  tieBreak: Record<ElementType, number>;
  metrics: [Metric, Metric, Metric];
  dayMaster: Record<ElementType, string>;
  share: (name: string) => string;
  note: string;
};

export const ELEMENT_EN: Record<ElementType, string> = { 목: "Wood (木)", 화: "Fire (火)", 토: "Earth (土)", 금: "Metal (金)", 수: "Water (水)" };

export const SOLO: Record<SoloId, Solo> = {
  "roman-empire": {
    title: "Korean Saju × Your 2027 ‘Roman Empire’ & Hyperfixation",
    kicker: "Roman Empire",
    lead: "What lives rent-free in your head at 2 AM? Your birth date reveals your saju day master, and six quick questions find your 2027 ‘Roman Empire’, your hyperfixation level and your lucky rabbit-hole element.",
    action: "Find my Roman Empire",
    loading: "Counting your open tabs and reading your day master…",
    heading: "Your 2027 Roman Empire",
    questions: [
      ["It’s 2 AM and you’ve opened Wikipedia. Where do you end up?", [["An unsolved disappearance from the 1970s", 0], ["The history of one very specific colour", 1], ["The fall of an ancient empire", 2], ["How to learn lock-picking in a weekend", 3]]],
      ["A friend mentions a topic and your eyes light up. What was it?", [["A battle or a royal dynasty", 2], ["A hobby I started last week", 3], ["A cold case nobody solved", 0], ["Vintage packaging and old logos", 1]]],
      ["Be honest. What are your open browser tabs about?", [["Tutorials for three different skills", 3], ["One theory, from every possible angle", 0], ["Documentaries saved for the weekend", 2], ["A carefully curated moodboard", 1]]],
      ["Pick a weekend plan.", [["Thrift-hunting for one rare item", 1], ["A museum with a very long audio guide", 2], ["A beginner class in something new", 3], ["A true-crime podcast marathon", 0]]],
      ["What do your friends tease you about?", [["“You and your conspiracy boards”", 0], ["“Who even collects that?”", 1], ["“You quit hobbies as fast as you start them”", 3], ["“Here comes another fun fact about Rome”", 2]]],
      ["Your dream rabbit hole for 2027?", [["Walking through ancient ruins in person", 2], ["Building the perfect niche collection", 1], ["Solving a real-life mystery", 0], ["Learning five skills badly and loving it", 3]]],
    ],
    types: [
      { emoji: "🕵️", name: "2 AM Conspiracy Deep-Diver", line: "One suspicious detail and your whole night is gone.",
        story: "You can’t leave a loose thread alone. One odd detail turns into a timeline, a theory and a board of connections. By sunrise you know more about a 50-year-old mystery than most of the people who investigated it.",
        plus: ["Your superpower", "You notice what everyone else skimmed past, and you remember it."], minus: ["Your blind spot", "Not every coincidence is a clue. Sometimes you need sleep more than an answer."],
        tip: "Set one ‘last tab’ before bed and write tomorrow’s first question on paper. The mystery will still be there.",
        items: ["mystery novel", "detective puzzle game", "blue light glasses"] },
      { emoji: "🧿", name: "Niche Aesthetic Collector", line: "Your taste is so specific it has its own history.",
        story: "You fall for a look, a colour or an object and then learn everything about it: where it came from, who made it and why it matters. Your camera roll and your shelves are tiny museums only you could curate.",
        plus: ["Your superpower", "You spot beauty in details other people walk right past."], minus: ["Your blind spot", "The hunt for the perfect piece can quietly drain your wallet and your shelf space."],
        tip: "Give your collection a theme for 2027 and add only pieces that fit it. Curating beats hoarding.",
        items: ["retro desk gadget", "acrylic display case", "aesthetic desk lamp"] },
      { emoji: "🏛️", name: "Chaos History Buff", line: "You think about ancient empires more than your group chat does.",
        story: "Battles, dynasties, betrayals and lost cities live rent-free in your head. You can turn any small talk into a story about something that happened 2,000 years ago, and somehow it always fits.",
        plus: ["Your superpower", "You see today’s drama as part of a much longer story, which keeps you calm."], minus: ["Your blind spot", "Not every dinner needs a 20-minute history lesson. Read the table first."],
        tip: "Start a ‘one story a week’ habit. Share your favourite piece of history in two minutes or less.",
        items: ["3D wooden model kit", "world history book", "vintage world map poster"] },
      { emoji: "⚡", name: "Random Skill Speedrunner", line: "Last week, sourdough. This week, Japanese. Next week? Who knows.",
        story: "Your hyperfixations arrive fast and burn bright. You learn the basics of a new skill in record time, then your brain finds the next shiny thing. Your room is a museum of hobbies you were very into for nine days.",
        plus: ["Your superpower", "You aren’t afraid to be a beginner, and you learn faster than almost anyone."], minus: ["Your blind spot", "Half-finished projects pile up and start to feel like guilt."],
        tip: "Pick one hobby from 2026 and give it a 30-day finish line in 2027. Then celebrate before you switch.",
        items: ["beginner hobby kit", "visual desk timer", "habit tracker journal"] },
    ],
    tieBreak: { 수: 0, 금: 1, 토: 2, 목: 3, 화: 3 },
    metrics: [
      { label: "Your 2027 Roman Empire", from: "type", values: ["Unsolved Mysteries & Alternate Timelines", "One Hyper-Specific Aesthetic & Its Entire History", "Ancient Empires & Historical Drama", "Whatever Skill You Discovered Last Tuesday"] },
      { label: "Hyperfixation Intensity", from: "score", base: [90, 82, 86, 88], show: n => n + "% · " + (n - 50) + " Browser Tabs Open" },
      { label: "Lucky Rabbit Hole Element", from: "element", values: {
        목: "Wood (木) · Grows one fact into a whole new hobby", 화: "Fire (火) · Makes your obsession everyone’s obsession",
        토: "Earth (土) · Builds a library out of loose notes", 금: "Metal (金) · Cuts straight to the hidden detail",
        수: "Water (水) · Turns random trivia into big ideas" } },
    ],
    dayMaster: {
      목: "Wood day masters keep growing in new directions, so one question easily branches into ten.",
      화: "Fire day masters burn bright and fast. When something excites you, everyone hears about it.",
      토: "Earth day masters gather and keep. Your interests become deep, well-organised collections.",
      금: "Metal day masters love precision. You go after the one detail that makes everything make sense.",
      수: "Water day masters flow into deep places. Late-night research is where your mind feels most free.",
    },
    share: name => "My 2027 Roman Empire type is " + name + ". What lives rent-free in your head?",
    note: "For fun and inspiration. The element links are a playful reading inspired by Korean saju, not a traditional reading.",
  },
  battery: {
    title: "Korean Saju × Social Battery & Irish Exit Score",
    kicker: "Social battery",
    lead: "How long can you last at a party before you vanish? Your birth date reveals your saju day master, and six quick questions measure your social battery, your Irish exit probability and your 2027 recharge cheat code.",
    action: "Check my battery",
    loading: "Measuring your social battery and reading your day master…",
    heading: "Your social battery",
    questions: [
      ["Your plans get cancelled at the last minute. Your honest reaction?", [["Pure relief. Pyjamas on.", 0], ["Depends who cancelled", 1], ["Text three other friends to hang out", 2], ["A little sad, then a cosy night in", 3]]],
      ["Two hours into a party, you are…", [["Deep in conversation with one person", 1], ["Quietly hydrating in a corner", 3], ["Planning my exit route", 0], ["Running the playlist and the room", 2]]],
      ["When your battery hits zero, you…", [["Need just ten minutes of fresh air", 2], ["Go full Do Not Disturb for a day", 0], ["Rewatch a comfort show for the tenth time", 3], ["Call my one safe person", 1]]],
      ["The group chat is at its loudest. You…", [["Only reply to the people I like", 1], ["Send voice notes nonstop", 2], ["Mute it and read it tomorrow", 0], ["Drop one perfect meme, then vanish", 3]]],
      ["How do you leave a party?", [["Say I’m leaving at 11, still there at 1", 3], ["Disappear without a word", 0], ["Hug everyone and say goodbye twice", 2], ["Find the host, then slip out", 1]]],
      ["Your perfect Friday night in 2027?", [["Dinner with two close friends", 1], ["A big night out with the whole crew", 2], ["Totally alone, phone off", 0], ["A movie night at home with snacks", 3]]],
    ],
    types: [
      { emoji: "🪫", name: "0% Battery Ghost", line: "You were here a minute ago. Now you’re home in pyjamas.",
        story: "You enjoy people in small, meaningful doses, and crowds drain you fast. You show up, you’re genuinely present, and then your battery hits zero and you quietly disappear. Your friends have learned not to take it personally.",
        plus: ["Your superpower", "When you do show up, people get the real, focused you."], minus: ["Your blind spot", "Vanishing without a word can leave friends wondering if something is wrong."],
        tip: "Send a two-word text on the way out, like “home safe!”. You still get your quiet exit, and nobody worries.",
        items: ["noise reducing earplugs", "weighted blanket", "noise cancelling headphones"] },
      { emoji: "🦋", name: "Selective Social Butterfly", line: "Charming with the right people. Mysteriously busy with the rest.",
        story: "Your social battery depends on who is in the room. With your favourite people you can talk for hours. With strangers you’re polite, then quietly gone. You’d choose one deep conversation over a dozen small ones.",
        plus: ["Your superpower", "Your close friendships are deep, loyal and full of inside jokes."], minus: ["Your blind spot", "New people can read your selectiveness as coldness at first."],
        tip: "Give one new person in 2027 a second chance to become one of ‘your people’.",
        items: ["cozy loungewear set", "scented candle", "noise reducing earplugs"] },
      { emoji: "⚡", name: "10-Minute Recharge Pro", line: "Five minutes of fresh air and you’re back on the dance floor.",
        story: "Your battery drains like everyone else’s, but you recharge at record speed. A quick walk, a snack or a song you love and you’re back, louder than before. You’re usually the one keeping the night alive.",
        plus: ["Your superpower", "Your energy lifts the whole room, and people want you there."], minus: ["Your blind spot", "Running on fast charges for too long ends in a big crash later in the week."],
        tip: "Book one fully unplugged evening a week in 2027. Even fast chargers need a full cycle.",
        items: ["portable bluetooth speaker", "insulated tumbler", "cozy slippers"] },
      { emoji: "🔋", name: "Low-Power Mode Legend", line: "Quiet, chill and somehow still there at 1 a.m.",
        story: "You don’t burn bright and crash. You run in low-power mode: calm, easy-going and steady all night. You’re the friend who doesn’t need to be the centre of attention but somehow outlasts everyone.",
        plus: ["Your superpower", "Your calm energy makes people feel relaxed and welcome."], minus: ["Your blind spot", "You stay longer than you planned and pay for it the next morning."],
        tip: "Decide your leaving time before you arrive, and set a quiet alarm. Your future self will thank you.",
        items: ["cozy slippers", "weighted blanket", "cozy loungewear set"] },
    ],
    tieBreak: { 수: 0, 금: 1, 화: 2, 목: 2, 토: 3 },
    metrics: [
      { label: "Social Battery Capacity", from: "score", base: [0, 0, 0, 0],
        show: (_n, t, seed) => ([1.5, 4, 6, 3][t] + (seed % 4) * 0.5) + " Hours Max · " + ["Instant Drain in Crowds", "Full Charge with the Right People", "Recharges Mid-Party", "Runs Quietly All Night"][t] },
      { label: "Irish Exit Probability", from: "score", base: [86, 58, 22, 64],
        show: (n, t) => n + "% · " + ["Already in the Uber", "Leaves After the Best Part", "Last One Out", "Slips Out Around 1 AM"][t] },
      { label: "2027 Recharge Cheat Code", from: "element", values: {
        목: "Long Walk in a Park, No Headphones", 화: "Dance Break to Your Loudest Playlist",
        토: "Cosy Blanket + Home-Cooked Comfort Food", 금: "Tidy Room, Hot Shower, Early Night",
        수: "Solo Night Drive + Do Not Disturb Mode" } },
    ],
    dayMaster: {
      목: "Wood day masters recharge by growing. Fresh air, open space and something new to look at refill you.",
      화: "Fire day masters burn bright with people. Movement and music bring your spark back fastest.",
      토: "Earth day masters recharge by staying put. Familiar food and a cosy, steady routine ground you.",
      금: "Metal day masters reset through order. A clean space and a clear head feel like a full charge.",
      수: "Water day masters need flow and quiet. Time alone, especially at night, refills you best.",
    },
    share: name => "My social battery type is " + name + ". How long do you last at a party?",
    note: "For fun and inspiration. Battery hours and exit odds are a playful score, and the element links are inspired by Korean saju, not a traditional reading.",
  },
  bag: {
    title: "Korean Saju × What’s In Your Bag & 2027 Lucky Carry",
    kicker: "What’s in your bag",
    lead: "Korean saju guesses what’s in your bag right now. Your birth date reveals your saju day master, and six quick questions find your bag personality and the everyday carry linked to your element for 2027.",
    action: "Open my bag",
    loading: "Unpacking your bag and reading your day master…",
    heading: "What’s in your bag",
    questions: [
      ["Heading out for the day. Which bag do you grab?", [["A giant tote that fits my whole life", 0], ["No bag. Pockets only.", 1], ["A tiny bag that matches my outfit", 2], ["A backpack full of chargers", 3]]],
      ["The one thing you never leave home without?", [["A power bank, obviously", 3], ["Lip gloss and a mirror", 2], ["Snacks and plasters, just in case", 0], ["My phone. That’s it.", 1]]],
      ["Open your bag right now. It looks…", [["Like a small, organised tech kit", 3], ["Chaotic, but I know where everything is", 0], ["There is no bag", 1], ["Curated. Three items, perfectly placed.", 2]]],
      ["A friend needs something urgently. You…", [["Lend my lip balm. It’s all I have.", 2], ["Pull out a plaster, gum and a tissue", 0], ["Offer my hotspot and a spare cable", 3], ["Shrug. I travel light.", 1]]],
      ["Your go-to drink container?", [["A tiny cute bottle that fits my bag", 2], ["A smart bottle that tracks my water", 3], ["A huge tumbler with a handle", 0], ["A takeaway cup, then it’s gone", 1]]],
      ["Your bag goal for 2027?", [["Go fully cardless with my phone", 1], ["One bag that works anywhere in the world", 3], ["Finally organise the chaos", 0], ["Find the perfect statement bag", 2]]],
    ],
    types: [
      { emoji: "👜", name: "Prepared-For-Everything Tote Mom", line: "Headache? Snack? Sewing kit? You’ve got it.",
        story: "Your bag is a portable rescue station. Whatever anyone needs, you somehow have it, usually under three lip balms and a receipt from 2024. You carry a lot because you care about the people around you.",
        plus: ["Your superpower", "You make every outing safer and easier for everyone with you."], minus: ["Your blind spot", "Your shoulders are carrying everyone else’s ‘just in case’."],
        tip: "Do a five-minute bag reset every Sunday. Keep the rescue kit and lose the receipts.",
        items: ["bag organizer insert", "mini hand sanitizer", "lip balm set"] },
      { emoji: "🔑", name: "Pocket-Only Minimalist", line: "Phone, keys, card. Anything else is a burden.",
        story: "You move light and fast. No bag to forget, nothing to dig through. You’d rather borrow a pen than carry one, and you’ve mastered the art of fitting your life into two pockets.",
        plus: ["Your superpower", "You’re always ready to go, and you rarely lose anything."], minus: ["Your blind spot", "When your phone dies, so does your whole plan."],
        tip: "Add one tiny backup to your pocket kit for 2027, like a slim card holder with a spare card.",
        items: ["slim card holder", "magsafe wallet", "key organizer"] },
      { emoji: "👛", name: "Aesthetic Micro-Bag Icon", line: "It fits one lip gloss, and that’s the point.",
        story: "For you a bag is part of the outfit, not storage. It’s small, it’s cute and it photographs beautifully. You’ve learned to choose exactly what earns a place inside, and you never compromise on style.",
        plus: ["Your superpower", "You pull off a look with confidence, and people notice."], minus: ["Your blind spot", "You often hand your phone, keys and wallet to a friend with a bigger bag."],
        tip: "Choose one statement bag that also fits your phone and a card. Style and function can coexist.",
        items: ["mini crossbody bag", "compact mirror", "lip balm set"] },
      { emoji: "🎒", name: "Tech-Packed Digital Nomad", line: "Three chargers, two cables and a laptop, just for coffee.",
        story: "Your bag is a mobile office. You can work from any café, airport or park bench because you brought every cable you might ever need. If someone’s phone is dying, you’re the hero.",
        plus: ["Your superpower", "You turn anywhere into a productive workspace."], minus: ["Your blind spot", "A heavy backpack every day isn’t great for your back."],
        tip: "Swap bulky gear for slimmer versions in 2027, like a slim power bank and a cable pouch.",
        items: ["slim magnetic power bank", "cable organizer pouch", "insulated tumbler"] },
    ],
    tieBreak: { 토: 0, 목: 0, 금: 1, 화: 2, 수: 3 },
    metrics: [
      { label: "Bag Personality Type", from: "type", values: ["Chaotic Tote · Has Plasters & 4 Lip Balms", "No Bag · Phone, Keys, Card", "Micro Bag · Fits One Lip Gloss", "Tech Backpack · 3 Chargers, 2 Cables"] },
      { label: "2027 Lucky Everyday Carry", from: "element", values: {
        목: "Green Tumbler + Wooden Keychain", 화: "Red Lip Balm + Pocket Mirror",
        토: "Brown Leather Card Holder + Mini Hand Sanitiser", 금: "Silver Keyring + Slim Power Bank",
        수: "Black Pouch + Insulated Water Bottle" } },
      { label: "Bag Weight vs. Luck Ratio", from: "type", values: ["Heavy Bag · Heavy Blessings", "Light Bag · Fast Luck", "Tiny Bag · Big Main-Character Energy", "Fully Charged Bag · Fully Charged Luck"] },
    ],
    dayMaster: {
      목: "In the five elements, Wood is linked with green. Something green or wooden in your bag nods to your day master.",
      화: "In the five elements, Fire is linked with red. A small red item in your bag nods to your day master.",
      토: "In the five elements, Earth is linked with yellow and brown. Warm, earthy tones nod to your day master.",
      금: "In the five elements, Metal is linked with white and silver. Something silver in your bag nods to your day master.",
      수: "In the five elements, Water is linked with black and deep blue. A dark pouch or bottle nods to your day master.",
    },
    share: name => "Korean saju says my bag type is " + name + ". What’s in yours?",
    note: "For fun and inspiration. The element colours follow the traditional five-element colours, but the lucky items are a playful reading, not a traditional saju reading.",
  },
};
