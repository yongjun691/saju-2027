import { getIljuData, ANIMAL_MAP } from "@/data/iljuData";
import type { SajuResult } from "@/lib/saju";

// Title, 2027 theme, lucky colour and item. Scores and matches come from the Korean deck.
const deck: Record<string, [string,string,string,string]> = {
 갑자:["Rat of the Morning Mist","An idea you kept to yourself is ready for a first audience.","Burgundy","Leather card wallet"],
 을축:["Ox of the Winter Fields","Your quiet persistence pays off when a familiar task gets harder.","Warm orange","Wooden tray"],
 병인:["Sunlit Tiger","Take the lead on something a little bigger than your last project.","Deep navy","Stainless steel tumbler"],
 정묘:["Moonlit Rabbit","A small creative detail could turn a passing interest into a craft.","Cream","Aroma diffuser"],
 무진:["Cloudbreaker Dragon","Make room for the ambitious project you keep putting off.","Silver grey","Metal key ring"],
 기사:["Jewel Keeper Snake","A careful plan gives you room to change course at just the right time.","Mint blue","Wireless mouse"],
 경오:["White Horse of Fire","Show people the skill you spent last year polishing.","Forest green","Woody room spray"],
 신미:["Desert Pearl Sheep","A talent your closest friends know about is ready for a bigger stage.","Ocean blue","Silver bracelet"],
 임신:["Wave Rider Monkey","Your eye for a new trend is sharp. Test one idea on a small scale.","Warm yellow","Mood lamp"],
 계유:["Rooster of the Dawn Dew","Notice the tiny detail that tells you when to make a move.","Olive green","Mini humidifier"],
 갑술:["Dog of the Golden Hill","An old promise kept brings a new invitation.","Cobalt blue","Insulated mug"],
 을해:["Lakeside Pig","Give the people who make you curious more of your time.","Coral pink","Hand cream"],
 병자:["Red Rat of the Night Sea","As the fog lifts, someone notices how well you handle a reversal.","Emerald green","Desk mat"],
 정축:["Ember Ox","A change of plans reveals how much you have learned in private.","Golden beige","Leather passport cover"],
 무인:["Tiger of the Plains","Find a reliable ally and take the first step together.","Sky blue","Wireless earbud case"],
 기묘:["Garden Rabbit","Ask for a second pair of eyes on the problem you keep circling.","Ivory","Ceramic mug"],
 경진:["Storm Rider Dragon","Choose one bold move that shows what you stand for.","Deep green","Leather belt"],
 신사:["Ivory Serpent","Let the work you love doing double as your portfolio.","Navy","Travel perfume"],
 임오:["Midday Black Horse","Make time for a new connection alongside a busy work calendar.","Silver white","Long wallet"],
 계미:["Starlight Sheep","A project tucked away for years gets a second chance.","Sky blue","Scented candle"],
 갑신:["Jungle Scout Monkey","A fast first draft puts your skills in front of the right people.","Burgundy","Laptop stand"],
 을유:["Dawn Caller Rooster","One precise improvement makes your whole project stand out.","Coral orange","Fountain pen"],
 병술:["Sunset Watchdog","A friend becomes a collaborator when you tell them what you want to build.","Cool blue","Cold cup tumbler"],
 정해:["Starlit Lake Pig","Let someone help you with a task you usually take on alone.","Lavender","Silk sleep mask"],
 무자:["Treasure Keeper Rat","Look for overlooked value in the tools you already own.","Golden yellow","Business card holder"],
 기축:["Harvest Field Ox","Keep the steady rhythm. Change the routine that no longer works.","Silver grey","Phone grip"],
 경인:["Snow Tiger","Name the role you want and make your first move toward it.","Emerald green","Sports watch"],
 신묘:["Moon Carver Rabbit","Your sense of beauty draws people into your orbit.","Mint","Fabric pouch"],
 임진:["Deep Sea Dragon","A creative partnership could let you work on a much larger scale.","Warm gold","Leather desk pad"],
 계사:["Mist Walker Snake","One well-timed question introduces you to a useful mentor.","Cream beige","Wireless charging stand"],
 갑오:["Wild Meadow Horse","A talent you treat as a hobby deserves a proper trial run.","Deep blue","Sports bottle"],
 을미:["Sunbeam Sheep","Let people see the work behind your easygoing style.","Mint blue","Desk humidifier"],
 병신:["Sunset Monkey","Two very different talents fit together in a surprising collaboration.","Charcoal","Card holder"],
 정유:["Candlelight Rooster","A detail you spot earns the trust of someone experienced.","Navy","Scented hand soap"],
 무술:["Highland Dog","An assignment that calls for patience plays to your expertise.","Silver white","Steel tumbler"],
 기해:["Treasure Island Pig","Make space at the table for a friend with a fresh perspective.","Warm beige","Coin purse"],
 경자:["Moonbeam Rat","A clean solution to a messy problem makes your skills visible.","Forest green","Wooden desk clock"],
 신축:["Snow Peak Ox","Question the rule that has kept you in the same place.","Sky blue","Portable speaker"],
 임인:["River Crossing Tiger","Follow a creative impulse to an unfamiliar place.","Golden yellow","Leather notebook cover"],
 계묘:["Spring Rain Rabbit","A gentle introduction opens a door you had almost given up on.","Soft pink","Reed diffuser"],
 갑진:["Forest Dragon","Invite a team into your vision and give everyone a clear part.","Cobalt blue","Leather document pouch"],
 을사:["Fire Blossom Snake","Your personal style may be the best introduction to your work.","Aqua","Cooling mist"],
 병오:["Solar Horse","Give your biggest burst of energy a destination and a finish line.","Deep navy","Insulated tumbler"],
 정미:["Fire Sheep of 2027","Your own year invites a fresh chapter. Decide what comes with you.","Ocean blue","Silver key ring"],
 무신:["Golden Ridge Monkey","A hands-on experiment helps you see how versatile you are.","Ivory","Wireless keyboard"],
 기유:["Golden Field Rooster","A polished finishing touch is what people remember about your work.","Cream","Leather pen case"],
 경술:["Steel Watchdog","Stand by a thoughtful decision even when the room is divided.","Deep green","Woody hand cream"],
 신해:["Silver Lake Pig","Share your inspiration with a person who enjoys making things too.","Silver blue","Bath salts"],
 임자:["Midnight Rat","Put a date on the ambition you have been keeping quiet.","Warm yellow","Leather wallet"],
 계축:["Frost Walker Ox","Return to a stalled plan when conditions start to thaw.","Burgundy","Insulated tumbler"],
 갑인:["Sun Chaser Tiger","Start with the part of the project everyone else is hesitant to try.","Cobalt blue","Watch strap"],
 을묘:["Spring Breeze Rabbit","Your talents grow in the company of people who encourage you.","Coral pink","Canvas mini bag"],
 병진:["Skybound Dragon","People rally around you when you turn a big idea into a clear plan.","Deep navy","Steel tumbler"],
 정사:["Stargazer Snake","Trust your instincts about when to step into the spotlight.","Aqua","Mini humidifier"],
 무오:["Volcanic Horse","Consistency in a demanding role brings well-earned recognition.","Silver white","Metal wristwatch"],
 기미:["Golden Meadow Sheep","Bring an old skill back into your weekly routine.","Mint blue","Iced coffee tumbler"],
 경신:["Quicksilver Monkey","Your gift for a clear decision matters most when time is short.","Forest green","Wooden desk organizer"],
 신유:["Diamond Rooster","Refine the detail that makes your work unmistakably yours.","Ocean blue","Travel perfume"],
 임술:["Night Watch Dog","Draw on past experience when an unusually big opportunity appears.","Golden beige","Leather card wallet"],
 계해:["Milky Way Pig","Being willing to change your route helps you find a better destination.","Warm yellow","Ambient lamp"],
};

export const elements = {
  목: ["Wood","You spot a fresh direction before anyone else. Pick one seed and give it time to grow.","People warm to your unforced curiosity."],
  화: ["Fire","You bring energy to a room. Give others a chance to match your pace.","Your face lights up when you talk about something you love."],
  토: ["Earth","Your steady presence helps a group feel safe. Let people return the favour.","Your quiet reliability makes it easy to relax around you."],
  금: ["Metal","You notice what needs refining. Leave a little space for a happy accident.","You have a way of making the simplest gesture feel intentional."],
  수: ["Water","You sense a shift in the room and adapt. Remember to say what you want, too.","Your timing makes people feel understood."],
} as const;

export function guardian(id: string) {
  return Object.hasOwn(deck,id) ? deck[id] : undefined;
}
export function details(s: SajuResult) {
  const data = getIljuData(s.ilju, s.element);
  const [title, story, colour, item] = deck[s.ilju];
  return { title, story, colour, item, animal: ANIMAL_MAP[s.jiji].file,
    number:data.lucky.number, scores:[data.scores.wealth,data.scores.love,data.scores.career],
    friends:data.bestMatches.map(id => guardian(id)?.[0]).filter(Boolean).join(" and "),
    opposite:guardian(data.worstMatch)?.[0] };
}
