"use client";
import StoryCard from "@/components/StoryCard";
import { useBirthDate } from "@/components/useBirthDate";
import { DateEcho } from "@/components/DateEcho";
import ReturnLinks from "@/components/ReturnLinks";
import { RelatedQuizzes } from "../related";
import { useEffect, useRef, useState, type FormEvent } from "react";
import KoreanLunarCalendar from "korean-lunar-calendar";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { calculateIlju, type SajuResult, type ElementType } from "@/lib/saju";
import { quizEvent } from "@/lib/quiz-events";
import { Picks } from "../shop";

// Amazon links come from <Picks>, which uses the Associates tag set in src/lib/amazon.ts
// (default saju2027-20, override with the AMAZON_TAG_US environment variable).

type City = "seoul" | "busan" | "jeju" | "jeonju";
type Phase = "birth" | "questions" | "result";
const QUIZ = "korea-match";
const CITY_ORDER: City[] = ["seoul", "busan", "jeju", "jeonju"];
const ELEMENT_BONUS = 1.5;

const CITIES: Record<City, {
  emoji: string; name: string; area: string; food: string; season: string; element: string; elements: ElementType[];
  line: string; story: string; bucket: [string, string, string]; items: [string, string, string];
}> = {
  seoul: {
    emoji: "🌃", name: "Seoul", area: "Seongsu-dong & Hongdae", food: "Sizzling K-BBQ & chimaek (fried chicken + beer)",
    season: "October 2027", element: "Fire", elements: ["화"],
    line: "Neon nights, rooftop views and a calendar that never sleeps.",
    story: "You run on energy, momentum and new ideas. Seoul matches that pace: pop-up stores that change every week, late-night grills and a skyline that keeps you inspired. Crisp autumn days make October an easy month to explore on foot.",
    bucket: ["Café- and pop-up-hop around Seongsu-dong", "Have a chimaek picnic at Yeouido Hangang Park", "Watch the city lights from N Seoul Tower on Namsan"],
    items: ["Korean sheet mask set", "Portable power bank", "Crossbody travel bag"],
  },
  busan: {
    emoji: "🌊", name: "Busan", area: "Haeundae & Gwangalli Beach", food: "Dwaeji-gukbap (pork rice soup) & spicy tteokbokki",
    season: "May 2027", element: "Water", elements: ["수"],
    line: "Sea breeze, spontaneous plans and bridge lights over the water.",
    story: "You follow the flow and love a plan that changes halfway. Busan gives you beaches, hillside villages and street food on every corner. Mild late-spring weather makes May a comfortable time for beach walks.",
    bucket: ["Watch Gwangan Bridge light up from Gwangalli Beach", "Wander the colourful alleys of Gamcheon Culture Village", "Eat fresh seafood at Jagalchi Fish Market"],
    items: ["Waterproof phone pouch", "Quick-dry beach towel", "Korean street food cookbook"],
  },
  jeju: {
    emoji: "🌿", name: "Jeju Island", area: "Aewol Coast & Seongsan", food: "Jeju black pork & Hallabong ade",
    season: "April 2027", element: "Wood", elements: ["목"],
    line: "Volcanic coastlines, slow drives and room to breathe.",
    story: "You recharge in open space and come back with fresh ideas. Jeju’s volcanic coast, quiet cafés and long coastal roads give you room to reset. Spring blooms make April one of the most loved times to visit.",
    bucket: ["Catch the sunrise at Seongsan Ilchulbong", "Café-hop along the Aewol coastal road", "Have a Jeju black pork BBQ dinner"],
    items: ["Instant camera", "Packable sun hat", "Insulated water bottle"],
  },
  jeonju: {
    emoji: "🏯", name: "Jeonju & Gyeongju", area: "Jeonju Hanok Village & Hwangnidan-gil", food: "Jeonju bibimbap & traditional Korean desserts",
    season: "November 2027", element: "Earth · Metal", elements: ["토", "금"],
    line: "Tiled roofs, slow mornings and craft that lasts.",
    story: "You value depth, craft and things that last. Jeonju’s hanok streets and Gyeongju’s historic sites reward a slower, curated trip. Autumn colours make November a beautiful time to stroll the old towns.",
    bucket: ["Stay overnight in a hanok in Jeonju Hanok Village", "See Donggung Palace and Wolji Pond lit up at night in Gyeongju", "Stroll the cafés and shops of Hwangnidan-gil"],
    items: ["Korean ceramic tea set", "Travel journal", "Tea infuser bottle"],
  },
};

const DAY_MASTER: Record<ElementType, [string, string]> = {
  목: ["Wood", "Wood day masters grow toward new horizons. Fresh air and open views recharge you fastest."],
  화: ["Fire", "Fire day masters shine in lively places. Bright lights and good company keep your spark going."],
  토: ["Earth", "Earth day masters feel at home where things are rooted. Slow meals and familiar comforts steady you."],
  금: ["Metal", "Metal day masters appreciate refinement. Well-made things and clean design make a trip feel right."],
  수: ["Water", "Water day masters follow the flow. Being near the sea and leaving room for surprises suits you."],
};

// Revised Romanization of the day pillar, e.g. 병자 → Byeong-ja
const STEM_RR: Record<string, string> = { 갑: "Gap", 을: "Eul", 병: "Byeong", 정: "Jeong", 무: "Mu", 기: "Gi", 경: "Gyeong", 신: "Sin", 임: "Im", 계: "Gye" };
const BRANCH_RR: Record<string, string> = { 자: "ja", 축: "chuk", 인: "in", 묘: "myo", 진: "jin", 사: "sa", 오: "o", 미: "mi", 신: "sin", 유: "yu", 술: "sul", 해: "hae" };

const QUESTIONS: [string, [string, City][]][] = [
  ["10 PM on your first night in Korea. Where are you?", [["Late-night K-BBQ with a crowd", "seoul"], ["Spicy street food by the ocean", "busan"], ["Stargazing outside a quiet cabin", "jeju"], ["Sipping tea in a historic hanok", "jeonju"]]],
  ["Which flavour fixes a bad day?", [["Fiery spice and a deep ocean broth", "busan"], ["A balanced, comforting bowl", "jeonju"], ["Sizzling meat and fried chicken", "seoul"], ["Smoky grill with a citrus kick", "jeju"]]],
  ["Your ideal travel pace in 2027?", [["A slow coastal drive", "jeju"], ["Packed days and neon rooftops", "seoul"], ["Curated, aesthetic alleys", "jeonju"], ["Chasing sunsets on a whim", "busan"]]],
  ["The photo you’d post to your story instantly?", [["Golden hour over hanok roofs", "jeonju"], ["Bridge lights over the sea", "busan"], ["A cyberpunk skyline at night", "seoul"], ["An emerald volcanic coastline", "jeju"]]],
  ["The energy you’re manifesting for 2027?", [["A career glow-up", "seoul"], ["Recovering from burnout", "jeju"], ["Fearless adventure", "busan"], ["Timeless abundance", "jeonju"]]],
  ["You have 2 hours free before your flight home.", [["Browsing handmade ceramics", "jeonju"], ["K-beauty shopping in Seongsu", "seoul"], ["An ocean-view bakery", "jeju"], ["A bustling local soup market", "busan"]]],
];

export default function KoreaMatch() {
  const [step, setStep] = useState<Phase>("birth");
  const birth = useBirthDate("en");
  const {date, setDate, lunar, setLunar, leap, setLeap} = birth;
  const [day, setDay] = useState<SajuResult | null>(null);
  const [answers, setAnswers] = useState<City[]>([]);
  const [message, setMessage] = useState("");
  const [city, setCity] = useState<City>("seoul");
  const started = useRef(false);
  const card = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step !== "birth") { heading.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }, [answers.length, step]);

  function begin() {
    if (started.current) return;
    started.current = true;
    quizEvent("test_start", QUIZ, "en");
  }
  function start(e: FormEvent) {
    e.preventDefault();
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(date)) { setMessage("Enter all 8 digits of your birth date: year, month, day (YYYYMMDD)."); return; }
    const [year, month, d] = date.split("-").map(Number);
    const s = year >= 1000 ? calculateIlju(year, month, d, lunar ? "lunar" : "solar", lunar && leap) : null;
    let solar = { year, month, day: d };
    if (s && lunar) { const calendar = new KoreanLunarCalendar(); calendar.setLunarDate(year, month, d, leap); solar = calendar.getSolarCalendar(); }
    if (!s) { setMessage("Check your birth date and calendar. Please enter a valid date."); return; }
    if (new Date(solar.year, solar.month - 1, solar.day) > new Date()) { setMessage("Choose a birth date no later than today."); return; }
    begin();
    birth.commit();
    setDay(s); setAnswers([]); setMessage(""); setStep("questions");
  }
  function choose(value: City) {
    if (!day || answers.length >= QUESTIONS.length) return;
    const next = [...answers, value];
    setAnswers(next);
    if (next.length < QUESTIONS.length) return;
    // 6 answers (1 point each) + saju element bonus (+1.5) to the matching city.
    const scores: Record<City, number> = { seoul: 0, busan: 0, jeju: 0, jeonju: 0 };
    next.forEach(c => { scores[c] += 1; });
    CITY_ORDER.forEach(c => { if (CITIES[c].elements.includes(day.element)) scores[c] += ELEMENT_BONUS; });
    setCity(CITY_ORDER.reduce((best, c) => (scores[c] > scores[best] ? c : best), CITY_ORDER[0]));
    quizEvent("test_complete", QUIZ, "en");
    setStep("result");
    quizEvent("result_view", QUIZ, "en");
  }
  async function save() {
    if (!card.current) return;
    try {
      const { toPng } = await import("html-to-image");
      const image = await toPng(card.current, { pixelRatio: 2, skipFonts: true });
      const a = document.createElement("a");
      a.download = "K-Saju-korea-match.png"; a.href = image; a.click();
      quizEvent("card_save", QUIZ, "en");
      setMessage("Card ready. Check your downloads.");
    } catch { setMessage("Your browser couldn’t save this card. Try taking a screenshot."); }
  }
  async function share() {
    quizEvent("share_click", QUIZ, "en");
    const url = location.origin + "/en/korea-match";
    const text = "My Korean soul city is " + CITIES[city].name + "! Find yours with Korean saju:";
    try {
      if (navigator.share) { await navigator.share({ title: "Your Korean Soul City & K-Food Match", text, url }); return; }
      await navigator.clipboard.writeText(text + " " + url);
      setMessage("Link copied. Send it to a friend!");
    } catch (error) {
      if ((error as Error)?.name !== "AbortError") setMessage("Copy this link to share: " + url);
    }
  }
  function reset() {
    started.current = false;
    setStep("birth"); birth.reset(); setAnswers([]); setDay(null); setMessage("");
    window.scrollTo(0, 0);
  }

  const q = QUESTIONS[answers.length];
  const c = CITIES[city];
  const dm = day ? DAY_MASTER[day.element] : null;

  return <main className="kmain kquiz">
    <p className="kover">{step === "questions" ? "Question " + (answers.length + 1) + " of " + QUESTIONS.length : "K-Saju.zip · Korea match · GLOBAL"}</p>
    <h1 tabIndex={-1} ref={heading}>{step === "birth" ? "Korean Saju × Your Korean Soul City & K-Food Match" : step === "questions" ? q[0] : "Your Korean soul city"}</h1>

    {step === "birth" && <>
      <p className="klead">Your birth date reveals your saju day master. Six travel questions do the rest: your Korean city, your lucky K-food and the best time to visit in 2027.</p>
      <form className="kbox" onSubmit={start}>
        <label>Birth date (year, month, day)
          <input required type="text" inputMode="numeric" autoComplete="bday" maxLength={10} placeholder="YYYYMMDD · e.g. 19950715" value={date}
            onChange={e => { begin(); const n = e.target.value.replace(/[^0-9]/g, "").slice(0, 8); setDate([n.slice(0, 4), n.slice(4, 6), n.slice(6)].filter(Boolean).join("-")); setMessage(""); }} /></label>
        <DateEcho value={date} lunar={lunar}/>
        <label>Calendar<select value={lunar ? "lunar" : "solar"} onChange={e => { setLunar(e.target.value === "lunar"); setMessage(""); }}>
          <option value="solar">Gregorian (standard)</option><option value="lunar">Korean lunar</option>
        </select></label>
        {lunar && <label className="kcheck"><input type="checkbox" checked={leap} onChange={e => setLeap(e.target.checked)} /> Lunar leap month</label>}
        {birth.controls}
        <p className="khint">No birth time or name needed. Your birth date stays in your browser.</p>
        {message && <p role="alert">{message}</p>}
        <button className="kcta" type="submit">Find my Korean city <ArrowRight size={18} /></button>
      </form>
    </>}

    {step === "questions" && <div className="kstack">
      <progress max={QUESTIONS.length} value={answers.length + 1} />
      {q[1].map(([text, value], i) => <button type="button" key={answers.length + "-" + i} className="kanswer" onClick={() => choose(value)}>
        <span>{"ABCD"[i]}</span>{text}</button>)}
      <button className="kplain" onClick={() => answers.length ? setAnswers(answers.slice(0, -1)) : setStep("birth")}>← Back</button>
    </div>}

    {step === "result" && day && dm && <>
      <div className="kcard" ref={card}>
        <small>✦ &nbsp; Korea match · {dm[0]} day master &nbsp; ✦</small>
        <div className="kbig" aria-hidden>{c.emoji}</div>
        <h2>{c.name}</h2><p>{c.line}</p>
        <div className="kscores">
          <div><span>Your Korean Soul City</span><b className="ktext">{c.area}</b></div>
          <div><span>Lucky K-Food to Try First</span><b className="ktext">{c.food}</b></div>
          <div><span>Best Season to Visit (2027)</span><b className="ktext">{c.season}</b></div>
        </div>
        <div className="kdomain">SAJU2027.COM</div>
      </div>
      <div className="kactions"><button onClick={save}>📸 Save Card</button><button onClick={share}>🚀 Share Result</button></div>
      <StoryCard en quiz={QUIZ} category="Korea match" title={c.name} body={c.line} branch={day.jiji} stats={[["Lucky food",c.food],["Season",c.season]]}/>
      <p role="status">{message}</p>
      <div className="kbox">
        <section><h3>Why {c.name}</h3><p>{c.story}</p></section>
        <section><h3>Your day pillar · {STEM_RR[day.cheongan]}-{BRANCH_RR[day.jiji]} ({dm[0]})</h3><p>{dm[1]} {c.name} is linked to {c.element} in this quiz{c.elements.includes(day.element) ? ", so your day master added a bonus to this city." : "; your answers carried this result."}</p></section>
        <section><h3>Your 2027 Korea bucket list</h3><ol className="klist">{c.bucket.map(item => <li key={item}>{item}</li>)}</ol></section>
      </div>
      <RelatedQuizzes current={QUIZ} signal={{ element: day.element }}>
        <Picks day={day} items={[...c.items]} quiz={QUIZ} />
      </RelatedQuizzes>
      <ReturnLinks en/>
      <p className="khint">For fun and inspiration. The city–element links are a playful reading, not traditional saju.</p>
      <button className="kplain" onClick={reset}><RotateCcw size={15} />Try again</button>
      <Link href="/en" className="kcta">Explore all quizzes <ArrowRight size={17} /></Link>
    </>}
  </main>;
}
