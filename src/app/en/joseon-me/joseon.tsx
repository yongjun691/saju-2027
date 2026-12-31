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
import { calculateIlju, type SajuResult } from "@/lib/saju";
import { quizEvent } from "@/lib/quiz-events";
import { Picks } from "../shop";
import { ELEMENT_EN } from "../solo-data";
import { AXES, type Axis } from "@/app/joseon-me/figures";
import { AXIS_EN, FIGURES_EN } from "./figures-en";

// English version of /joseon-me: 10 questions build a 6-trait profile (plus a saju bonus),
// then the closest of 50 historical figures is found by correlation, exactly as on the Korean page.

const QUIZ = "joseon-me";
type Phase = "birth" | "questions" | "result";
type Scores = Record<Axis, number>;

const QUESTIONS: [string, [string, Partial<Scores>][]][] = [
  ["You wake up in the middle of Joseon-era Seoul! What do you do first?", [
    ["Gather people and work out how we’ll survive", { lead: 2, rule: 1 }],
    ["Tour the market for things I could sell with modern know-how", { create: 2, adv: 1 }],
    ["Sit in a tavern and people-watch to read the vibe", { heart: 2, care: 1 }],
    ["Palace or mountains, go wherever looks interesting", { adv: 2, lead: 1 }]]],
  ["In a group project, you’re usually…", [
    ["The leader who splits roles and sets deadlines", { lead: 2, rule: 1 }],
    ["The ideas person throwing out plans", { create: 2, heart: 1 }],
    ["The one checking on everyone and keeping spirits up", { care: 2, heart: 1 }],
    ["The fact-checker reviewing every detail", { rule: 2, create: 1 }]]],
  ["A friend gets treated unfairly. You…", [
    ["Go with them and confront it right now", { adv: 2, lead: 1 }],
    ["Collect evidence and set it right step by step", { rule: 2, lead: 1 }],
    ["Buy them food and listen to the whole story", { care: 2, heart: 1 }],
    ["Write or draw about it so people know", { heart: 2, create: 1 }]]],
  ["Your ideal weekend?", [
    ["Making or fixing something on my own", { create: 2, rule: 1 }],
    ["Galleries or a show to recharge my soul", { heart: 2, create: 1 }],
    ["A spontaneous trip somewhere new", { adv: 2, heart: 1 }],
    ["Hosting a get-together for friends", { lead: 2, care: 1 }]]],
  ["When a rule seems strange, you…", [
    ["Follow it for now and suggest a change later", { rule: 2, care: 1 }],
    ["Design a better rule and propose it", { create: 2, lead: 1 }],
    ["Break it if needed and own the consequences", { adv: 2, lead: 1 }],
    ["Check whether it’s bothering everyone else", { care: 2, heart: 1 }]]],
  ["The compliment you most want to hear?", [
    ["“This team falls apart without you”", { lead: 2, care: 1 }],
    ["“How did you even think of that?”", { create: 2, adv: 1 }],
    ["“I feel so much better thanks to you”", { care: 2, heart: 1 }],
    ["“You never change, in the best way”", { rule: 2, lead: 1 }]]],
  ["Your ship is about to sink. You…", [
    ["Stay calm and direct everyone out in order", { lead: 2, rule: 1 }],
    ["Build a life raft from whatever’s around", { create: 2, adv: 1 }],
    ["Grab the hand of whoever looks most scared", { care: 2, heart: 1 }],
    ["Jump in first and pull people out", { adv: 2, care: 1 }]]],
  ["Your desk right now?", [
    ["Everything in its place, spotless", { rule: 2, lead: 1 }],
    ["A lab full of half-finished projects", { create: 2, rule: 1 }],
    ["A cozy shrine of photos and favorite things", { heart: 2, create: 1 }],
    ["Minimal enough to pack up and leave anytime", { adv: 2, rule: 1 }]]],
  ["You suddenly get $100,000. You…", [
    ["Grow it into a business", { lead: 2, adv: 1 }],
    ["Help family and neighbors who are struggling", { care: 2, rule: 1 }],
    ["Save it with a plan and invest in learning", { rule: 2, create: 1 }],
    ["Spend it on travel and art experiences", { heart: 2, adv: 1 }]]],
  ["If history books gave you one line, it would say…", [
    ["Led and protected their people", { lead: 2, care: 1 }],
    ["Made something the world had never seen", { create: 2, adv: 1 }],
    ["Moved people’s hearts", { heart: 2, care: 1 }],
    ["Kept their convictions to the end", { rule: 2, adv: 1 }]]],
];

const ELEMENT_BONUS: Record<string, [Axis, string]> = {
  목: ["create", "Wood grows and reaches outward, so we read it as Creativity and added 2 points."],
  화: ["heart", "Fire burns bright, so we read it as Feeling and added 2 points."],
  토: ["care", "Earth holds and nurtures everything, so we read it as Care and added 2 points."],
  금: ["rule", "Metal is firm and decisive, so we read it as Principle and added 2 points."],
  수: ["adv", "Water flows anywhere, so we read it as Adventure and added 2 points."],
};
const YANG = ["갑", "병", "무", "경", "임"];
const STEM_RR: Record<string, string> = { 갑: "Gap", 을: "Eul", 병: "Byeong", 정: "Jeong", 무: "Mu", 기: "Gi", 경: "Gyeong", 신: "Sin", 임: "Im", 계: "Gye" };
const BRANCH_RR: Record<string, string> = { 자: "ja", 축: "chuk", 인: "in", 묘: "myo", 진: "jin", 사: "sa", 오: "o", 미: "mi", 신: "sin", 유: "yu", 술: "sul", 해: "hae" };

function centered(v: number[]) {
  const mean = v.reduce((a, b) => a + b, 0) / v.length;
  const c = v.map(x => x - mean);
  const norm = Math.sqrt(c.reduce((a, b) => a + b * b, 0)) || 1;
  return c.map(x => x / norm);
}
function topAxis(vec: number[]): Axis {
  let best = 0;
  vec.forEach((x, i) => { if (x > vec[best]) best = i; });
  return AXES[best];
}

export default function JoseonQuiz() {
  const [step, setStep] = useState<Phase>("birth");
  const birth = useBirthDate("en");
  const {date, setDate, lunar, setLunar, leap, setLeap} = birth;
  const [day, setDay] = useState<SajuResult | null>(null);
  const [answers, setAnswers] = useState<Partial<Scores>[]>([]);
  const [message, setMessage] = useState("");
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
  function choose(add: Partial<Scores>) {
    if (!day || answers.length >= QUESTIONS.length) return;
    const next = [...answers, add];
    setAnswers(next);
    if (next.length < QUESTIONS.length) return;
    quizEvent("test_complete", QUIZ, "en");
    setStep("result");
    quizEvent("result_view", QUIZ, "en");
  }

  const scores: Scores = { lead: 0, create: 0, heart: 0, rule: 0, adv: 0, care: 0 };
  answers.forEach(add => (Object.keys(add) as Axis[]).forEach(k => { scores[k] += add[k] ?? 0; }));
  const bonus = day ? ELEMENT_BONUS[day.element] : null;
  const yang = day ? YANG.includes(day.cheongan) : false;
  if (bonus) scores[bonus[0]] += 2;
  if (day) scores[yang ? "lead" : "care"] += 1;
  const user = centered(AXES.map(a => scores[a]));
  const ranked = FIGURES_EN.map(f => ({ f, sim: centered(f.vec).reduce((acc, x, i) => acc + x * user[i], 0) })).sort((a, b) => b.sim - a.sim);
  const top = ranked[0].f;
  const sync = Math.min(99, Math.max(60, Math.round(60 + 39 * Math.max(0, ranked[0].sim))));
  const group = AXIS_EN[topAxis(top.vec)];
  const mine = AXIS_EN[topAxis(AXES.map(a => scores[a]))];
  const same = bonus ? FIGURES_EN.filter(f => topAxis(f.vec) === bonus[0] && f.name !== top.name).slice(0, 3) : [];

  async function save() {
    if (!card.current) return;
    try {
      const { toPng } = await import("html-to-image");
      const image = await toPng(card.current, { pixelRatio: 2, skipFonts: true });
      const a = document.createElement("a");
      a.download = "K-Saju-" + QUIZ + ".png"; a.href = image; a.click();
      quizEvent("card_save", QUIZ, "en");
      setMessage("Card ready. Check your downloads.");
    } catch { setMessage("Your browser couldn’t save this card. Try taking a screenshot."); }
  }
  async function share() {
    quizEvent("share_click", QUIZ, "en");
    const url = location.origin + "/en/" + QUIZ;
    const text = "In old Korea I’d be " + top.name + ". Who would you be?";
    try {
      if (navigator.share) { await navigator.share({ title: "Which Korean historical figure are you?", text, url }); return; }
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

  return <main className="kmain kquiz">
    <p className="kover">{step === "questions" ? "Question " + (answers.length + 1) + " of " + QUESTIONS.length : "K-Saju.zip · Old Korea · GLOBAL"}</p>
    <h1 tabIndex={-1} ref={heading}>{step === "birth" ? "Born in old Korea, who would you be?" : step === "questions" ? q[0] : "Your historical twin"}</h1>

    {step === "birth" && <>
      <p className="klead">From King Sejong to the poet Hwang Jini: your birth date reveals your saju day master, and ten quick questions match you with one of 50 famous figures from Korea’s Three Kingdoms, Goryeo and Joseon eras.</p>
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
        <button className="kcta" type="submit">Find my historical twin <ArrowRight size={18} /></button>
      </form>
    </>}

    {step === "questions" && <div className="kstack">
      <progress max={QUESTIONS.length} value={answers.length + 1} />
      {q[1].map(([text, add], i) => <button type="button" key={answers.length + "-" + i} className="kanswer" onClick={() => choose(add)}>
        <span>{"ABCD"[i]}</span>{text}</button>)}
      <button className="kplain" onClick={() => answers.length ? setAnswers(answers.slice(0, -1)) : setStep("birth")}>← Back</button>
    </div>}

    {step === "result" && day && bonus && <>
      <div className="kcard" ref={card}>
        <small>✦ &nbsp; Old Korea · {ELEMENT_EN[day.element]} day master &nbsp; ✦</small>
        <div className="kbig" aria-hidden>{top.emoji}</div>
        <h2>{top.name}</h2><p>{top.title} · “{top.line}”</p>
        <div className="kscores">
          <div><span>Match</span><b className="ktext">{sync}%</b></div>
          <div><span>Your strongest trait</span><b className="ktext">{mine.label}</b></div>
          <div><span>Saju bonus</span><b className="ktext">{AXIS_EN[bonus[0]].label} +2</b></div>
        </div>
        <div className="kdomain">SAJU2027.COM</div>
      </div>
      <div className="kactions"><button onClick={save}>📸 Save Card</button><button onClick={share}>🚀 Share Result</button></div>
      <StoryCard en quiz={QUIZ} category="My Joseon twin" title={top.name} body={top.line} branch={day.jiji} stats={[["Match",sync+"%"],["Strength",mine.label]]}/>
      <p role="status">{message}</p>
      <div className="kbox">
        <section><h3>Your story</h3><p>{top.story}</p></section>
        <section><h3>The real {top.name}</h3><p>{top.era} · {top.fact}</p></section>
        <section><h3>Your day pillar · {STEM_RR[day.cheongan]}-{BRANCH_RR[day.jiji]} · {ELEMENT_EN[day.element]}</h3>
          <p>{bonus[1]} Your day stem is {yang ? "yang, an outgoing energy, so Leadership got 1 point" : "yin, an inward, nurturing energy, so Care got 1 point"}.{same.length > 0 && " Other figures strong in " + AXIS_EN[bonus[0]].label + ": " + same.map(f => f.name).join(", ") + "."}</p></section>
        <section><h3>Your type</h3><p>{group.group}</p></section>
        <section><h3>Your top 3 matches</h3><p>{ranked.slice(0, 3).map((r, i) => (i + 1) + ". " + r.f.emoji + " " + r.f.name).join("   ")}</p></section>
      </div>
      <RelatedQuizzes current={QUIZ} signal={{ element: day.element }}>
        <Picks day={day} items={[...group.items]} quiz={QUIZ} />
      </RelatedQuizzes>
      <ReturnLinks en/>
      <p className="khint">Just for fun. Each figure’s trait profile is our playful interpretation, not a historical judgment, and has nothing to do with their actual birth chart. The “real” facts are widely documented ones.</p>
      <button className="kplain" onClick={reset}><RotateCcw size={15} />Try again</button>
      <Link href="/en" className="kcta">Explore all quizzes <ArrowRight size={17} /></Link>
    </>}
  </main>;
}
