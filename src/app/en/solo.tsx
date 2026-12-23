"use client";
import ReturnLinks from "@/components/ReturnLinks";
import { RelatedQuizzes } from "./related";
import { useEffect, useRef, useState, type FormEvent } from "react";
import KoreanLunarCalendar from "korean-lunar-calendar";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { calculateIlju, type SajuResult } from "@/lib/saju";
import { quizEvent } from "@/lib/quiz-events";
import { Picks } from "./shop";
import { SOLO, ELEMENT_EN, type SoloId } from "./solo-data";

// Shared screen for English-only quizzes in solo-data.ts (same flow as korea-match).
// Amazon links come from <Picks>, which uses the Associates tag set in src/lib/amazon.ts.

type Phase = "birth" | "questions" | "loading" | "result";
const STEM_RR: Record<string, string> = { 갑: "Gap", 을: "Eul", 병: "Byeong", 정: "Jeong", 무: "Mu", 기: "Gi", 경: "Gyeong", 신: "Sin", 임: "Im", 계: "Gye" };
const BRANCH_RR: Record<string, string> = { 자: "ja", 축: "chuk", 인: "in", 묘: "myo", 진: "jin", 사: "sa", 오: "o", 미: "mi", 신: "sin", 유: "yu", 술: "sul", 해: "hae" };

export default function SoloQuiz({ quiz }: { quiz: SoloId }) {
  const x = SOLO[quiz];
  const [step, setStep] = useState<Phase>("birth");
  const [date, setDate] = useState("");
  const [lunar, setLunar] = useState(false);
  const [leap, setLeap] = useState(false);
  const [day, setDay] = useState<SajuResult | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [type, setType] = useState(0);
  const started = useRef(false);
  const card = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step !== "birth") { heading.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }, [answers.length, step]);
  useEffect(() => {
    if (step !== "loading") return;
    const timer = setTimeout(() => { setStep("result"); quizEvent("result_view", quiz, "en"); }, 2200);
    return () => clearTimeout(timer);
  }, [step, quiz]);

  function begin() {
    if (started.current) return;
    started.current = true;
    quizEvent("test_start", quiz, "en");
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
    setDay(s); setAnswers([]); setMessage(""); setStep("questions");
  }
  function choose(value: number) {
    if (!day || answers.length >= x.questions.length) return;
    const next = [...answers, value];
    setAnswers(next);
    if (next.length < x.questions.length) return;
    // 6 answers (1 point each) + 0.5 from the day master, which only breaks ties.
    const scores = [0, 0, 0, 0];
    next.forEach(t => { scores[t] += 1; });
    scores[x.tieBreak[day.element]] += 0.5;
    setType(scores.indexOf(Math.max(...scores)));
    quizEvent("test_complete", quiz, "en");
    setStep("loading");
  }
  async function save() {
    if (!card.current) return;
    try {
      const { toPng } = await import("html-to-image");
      const image = await toPng(card.current, { pixelRatio: 2, skipFonts: true });
      const a = document.createElement("a");
      a.download = "K-Saju-" + quiz + ".png"; a.href = image; a.click();
      quizEvent("card_save", quiz, "en");
      setMessage("Card ready. Check your downloads.");
    } catch { setMessage("Your browser couldn’t save this card. Try taking a screenshot."); }
  }
  async function share() {
    quizEvent("share_click", quiz, "en");
    const url = location.origin + "/en/" + quiz;
    const text = x.share(x.types[type].name);
    try {
      if (navigator.share) { await navigator.share({ title: x.title, text, url }); return; }
      await navigator.clipboard.writeText(text + " " + url);
      setMessage("Link copied. Send it to a friend!");
    } catch (error) {
      if ((error as Error)?.name !== "AbortError") setMessage("Copy this link to share: " + url);
    }
  }
  function reset() {
    started.current = false;
    setStep("birth"); setDate(""); setAnswers([]); setDay(null); setMessage("");
    window.scrollTo(0, 0);
  }

  const q = x.questions[answers.length];
  const t = x.types[type];
  const seed = day ? day.ilju.charCodeAt(0) % 7 : 0;
  const values = day ? x.metrics.map(m => m.from === "type" ? m.values[type]
    : m.from === "element" ? m.values[day.element]
    : m.show(Math.min(99, Math.max(1, m.base[type] + seed)), type, seed)) : [];

  return <main className="kmain kquiz">
    <p className="kover">{step === "questions" ? "Question " + (answers.length + 1) + " of " + x.questions.length : "K-Saju.zip · " + x.kicker + " · GLOBAL"}</p>
    <h1 tabIndex={-1} ref={heading}>{step === "birth" ? x.title : step === "questions" ? q[0] : step === "loading" ? "Reading your saju…" : x.heading}</h1>

    {step === "birth" && <>
      <p className="klead">{x.lead}</p>
      <form className="kbox" onSubmit={start}>
        <label>Birth date (year, month, day)
          <input required type="text" inputMode="numeric" autoComplete="bday" maxLength={10} placeholder="YYYYMMDD · e.g. 19950715" value={date}
            onChange={e => { begin(); const n = e.target.value.replace(/[^0-9]/g, "").slice(0, 8); setDate([n.slice(0, 4), n.slice(4, 6), n.slice(6)].filter(Boolean).join("-")); setMessage(""); }} /></label>
        <label>Calendar<select value={lunar ? "lunar" : "solar"} onChange={e => { setLunar(e.target.value === "lunar"); setLeap(false); setMessage(""); }}>
          <option value="solar">Gregorian (standard)</option><option value="lunar">Korean lunar</option>
        </select></label>
        {lunar && <label className="kcheck"><input type="checkbox" checked={leap} onChange={e => setLeap(e.target.checked)} /> Lunar leap month</label>}
        <p className="khint">No birth time or name needed. Your birth date stays in your browser.</p>
        {message && <p role="alert">{message}</p>}
        <button className="kcta" type="submit">{x.action} <ArrowRight size={18} /></button>
      </form>
    </>}

    {step === "questions" && <div className="kstack">
      <progress max={x.questions.length} value={answers.length + 1} />
      {q[1].map(([text, value], i) => <button type="button" key={answers.length + "-" + i} className="kanswer" onClick={() => choose(value)}>
        <span>{"ABCD"[i]}</span>{text}</button>)}
      <button className="kplain" onClick={() => answers.length ? setAnswers(answers.slice(0, -1)) : setStep("birth")}>← Back</button>
    </div>}

    {step === "loading" && <div className="kbox kreveal" aria-live="polite">
      <div className="kspinner" aria-hidden />
      <p>{x.loading}</p>
    </div>}

    {step === "result" && day && <>
      <div className="kcard" ref={card}>
        <small>✦ &nbsp; {x.kicker} · {ELEMENT_EN[day.element]} day master &nbsp; ✦</small>
        <div className="kbig" aria-hidden>{t.emoji}</div>
        <h2>{t.name}</h2><p>{t.line}</p>
        <div className="kscores">
          {x.metrics.map((m, i) => <div key={m.label}><span>{m.label}</span><b className="ktext">{values[i]}</b></div>)}
        </div>
        <div className="kdomain">SAJU2027.COM</div>
      </div>
      <div className="kactions"><button onClick={save}>📸 Save Card</button><button onClick={share}>🚀 Share Result</button></div>
      <p role="status">{message}</p>
      <div className="kbox">
        <section><h3>Your story</h3><p>{t.story}</p></section>
        <section><h3>{t.plus[0]}</h3><p>{t.plus[1]}</p></section>
        <section><h3>{t.minus[0]}</h3><p>{t.minus[1]}</p></section>
        <section><h3>Your day pillar · {STEM_RR[day.cheongan]}-{BRANCH_RR[day.jiji]} · {ELEMENT_EN[day.element]}</h3><p>{x.dayMaster[day.element]}</p></section>
        <section><h3>Try this in 2027</h3><p>{t.tip}</p></section>
      </div>
      <ReturnLinks en/>
      <RelatedQuizzes current={quiz} />
      <Picks items={[...t.items]} quiz={quiz} />
      <p className="khint">{x.note}</p>
      <button className="kplain" onClick={reset}><RotateCcw size={15} />Try again</button>
      <Link href="/en" className="kcta">Explore all quizzes <ArrowRight size={17} /></Link>
    </>}
  </main>;
}
