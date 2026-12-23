"use client";
import ReturnLinks from "@/components/ReturnLinks";
import { RelatedQuizzes } from "../related";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { quizEvent } from "@/lib/quiz-events";

// A quick, unofficial 16-type quiz for visitors who don't know their MBTI.
// 8 questions, 2 per axis. The first question of each axis scores ±3/±1 and the second ±4/±2,
// so an axis total is always odd and can never tie. Positive = E, S, T, J.

const QUIZ = "mbti";
type Phase = "intro" | "questions" | "loading" | "result";
type Axis = 0 | 1 | 2 | 3;
const AXES: [string, string, string, string][] = [
  ["E", "I", "Extraversion", "Introversion"],
  ["S", "N", "Sensing", "Intuition"],
  ["T", "F", "Thinking", "Feeling"],
  ["J", "P", "Judging", "Perceiving"],
];
const MAX = 7;

const QUESTIONS: [Axis, string, [string, number][]][] = [
  [0, "You have a free Saturday. What sounds best?", [["Brunch with a few people, then home", 1], ["A whole day alone to recharge", -3], ["A packed day out with friends", 3], ["Mostly me-time, maybe one phone call", -1]]],
  [1, "When you learn something new, you prefer…", [["The big idea first, details later", -1], ["Clear step-by-step instructions", 3], ["Working out the theory myself", -3], ["A real example I can copy", 1]]],
  [2, "A friend asks for feedback on a shaky plan. You…", [["Encourage them first, then suggest changes", -1], ["Point out the problems clearly", 3], ["Back them up. Their feelings come first.", -3], ["Fix the logic, but gently", 1]]],
  [3, "Your trip planning style?", [["Main stops planned, the rest flexible", 1], ["A rough idea and a good vibe", -1], ["A full itinerary, booked early", 3], ["Plan? I’ll decide when I land.", -3]]],
  [0, "At a party where you only know the host, you…", [["Stick close to the host", -2], ["Introduce yourself to everyone", 4], ["Find the pet and leave early", -4], ["Chat with whoever comes over", 2]]],
  [1, "Your friends would describe you as more…", [["Curious about what could be", -2], ["Observant of small details", 2], ["A head-in-the-clouds idea person", -4], ["Practical and down-to-earth", 4]]],
  [2, "When you face a tough decision, you trust…", [["Facts and a pros-and-cons list", 4], ["How it will affect the people involved", -2], ["What’s fair and consistent", 2], ["My heart, every time", -4]]],
  [3, "A deadline is two weeks away. You…", [["Start halfway through and finish on time", -2], ["Finish it this week", 4], ["Pull it off the night before", -4], ["Work steadily and finish early", 2]]],
];

type Info = { name: string; line: string; strengths: [string, string, string]; watch: [string, string] };
const TYPES: Record<string, Info> = {
  ISTJ: { name: "The Reliable Planner", line: "Quiet, thorough and the person everyone counts on.", strengths: ["Keeps promises and follows through", "Organised, careful with details", "Calm and steady under pressure"], watch: ["Sudden changes can feel stressful", "Can sound blunt when being practical"] },
  ISFJ: { name: "The Quiet Caretaker", line: "Warm, loyal and remembers the little things about people.", strengths: ["Notices what others need", "Dependable and hard-working", "Protective of friends and family"], watch: ["Says yes too often", "Avoids conflict until it builds up"] },
  INFJ: { name: "The Insightful Idealist", line: "Reads people deeply and wants life to mean something.", strengths: ["Understands others’ feelings and motives", "Driven by values and purpose", "Thoughtful, private and creative"], watch: ["Can burn out absorbing others’ moods", "Holds very high standards for self"] },
  INTJ: { name: "The Strategic Mastermind", line: "Independent, long-range thinker with a plan for everything.", strengths: ["Sees the big picture and plans ahead", "Learns fast and thinks independently", "Sets high standards and meets them"], watch: ["Can seem distant or hard to read", "Impatient with inefficiency"] },
  ISTP: { name: "The Hands-On Fixer", line: "Calm in a crisis and curious about how things work.", strengths: ["Solves practical problems quickly", "Stays cool under pressure", "Adapts easily when plans change"], watch: ["Gets bored with routine", "Keeps feelings to themselves"] },
  ISFP: { name: "The Gentle Artist", line: "Kind, easy-going and true to their own taste.", strengths: ["Strong sense of beauty and style", "Accepting and warm with others", "Lives fully in the present"], watch: ["Avoids confrontation", "Long-term planning feels like a chore"] },
  INFP: { name: "The Dreamy Idealist", line: "Imaginative, values-driven and quietly passionate.", strengths: ["Deeply empathetic", "Creative with words and ideas", "Loyal to what they believe in"], watch: ["Takes criticism personally", "Puts off tasks that feel meaningless"] },
  INTP: { name: "The Curious Thinker", line: "Loves ideas, theories and figuring out why.", strengths: ["Analytical and logical", "Original, inventive thinking", "Open to new information"], watch: ["Overthinks before acting", "Forgets practical details"] },
  ESTP: { name: "The Bold Doer", line: "Action first, questions later, and somehow it works.", strengths: ["Energetic and quick to act", "Reads situations in real time", "Fun, persuasive and adaptable"], watch: ["Impatient with long discussions", "Takes risks without a backup plan"] },
  ESFP: { name: "The Life of the Party", line: "Spontaneous, warm and makes every moment more fun.", strengths: ["Brings energy and joy to a group", "Practical and generous helper", "Lives in the moment"], watch: ["Dislikes planning ahead", "Avoids heavy or serious topics"] },
  ENFP: { name: "The Spark of Ideas", line: "Enthusiastic, creative and connects with everyone.", strengths: ["Full of ideas and possibilities", "Encourages and inspires people", "Warm and curious about others"], watch: ["Starts more than they finish", "Attention gets pulled in many directions"] },
  ENTP: { name: "The Witty Challenger", line: "Quick-thinking and loves a good debate, on any side.", strengths: ["Inventive problem solver", "Quick wit and sharp questions", "Comfortable with change"], watch: ["Argues just for fun", "Loses interest in follow-through"] },
  ESTJ: { name: "The Natural Organiser", line: "Decisive and structured, and gets things done.", strengths: ["Organises people and plans", "Clear, direct communicator", "Responsible and reliable"], watch: ["Can be inflexible with new ways", "May come across as bossy"] },
  ESFJ: { name: "The Warm Host", line: "Caring and sociable, and keeps the group together.", strengths: ["Makes people feel welcome", "Loyal and supportive", "Organised and helpful"], watch: ["Needs appreciation to feel secure", "Takes conflict to heart"] },
  ENFJ: { name: "The Inspiring Mentor", line: "Charismatic and encouraging, and brings out the best in people.", strengths: ["Natural motivator and leader", "Understands what others need", "Communicates with warmth"], watch: ["Overcommits to others", "Neglects their own needs"] },
  ENTJ: { name: "The Visionary Boss", line: "Ambitious, strategic and born to lead the project.", strengths: ["Sets goals and drives results", "Confident decision-maker", "Strategic, efficient planner"], watch: ["Impatient with slower people", "Can overlook feelings"] },
};
const ORDER = ["ISTJ", "ISFJ", "INFJ", "INTJ", "ISTP", "ISFP", "INFP", "INTP", "ESTP", "ESFP", "ENFP", "ENTP", "ESTJ", "ESFJ", "ENFJ", "ENTJ"];

export default function MbtiQuiz() {
  const [step, setStep] = useState<Phase>("intro");
  const [answers, setAnswers] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const started = useRef(false);
  const card = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step !== "intro") { heading.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }, [answers.length, step]);
  useEffect(() => {
    if (step !== "loading") return;
    const timer = setTimeout(() => { setStep("result"); quizEvent("result_view", QUIZ, "en"); }, 1800);
    return () => clearTimeout(timer);
  }, [step]);

  function begin() {
    if (!started.current) { started.current = true; quizEvent("test_start", QUIZ, "en"); }
    setAnswers([]); setMessage(""); setStep("questions");
  }
  function choose(value: number) {
    if (answers.length >= QUESTIONS.length) return;
    const next = [...answers, value];
    setAnswers(next);
    if (next.length < QUESTIONS.length) return;
    quizEvent("test_complete", QUIZ, "en");
    setStep("loading");
  }

  const totals = [0, 0, 0, 0];
  answers.forEach((v, i) => { if (QUESTIONS[i]) totals[QUESTIONS[i][0]] += v; });
  const code = totals.map((s, i) => s > 0 ? AXES[i][0] : AXES[i][1]).join("");
  const info = TYPES[code];
  const bars = totals.map((s, i) => {
    const first = Math.round(50 + (s / MAX) * 50);
    return { axis: AXES[i], first, lead: s > 0 ? 0 : 1, pct: s > 0 ? first : 100 - first };
  });

  async function save() {
    if (!card.current) return;
    try {
      const { toPng } = await import("html-to-image");
      const image = await toPng(card.current, { pixelRatio: 2, skipFonts: true });
      const a = document.createElement("a");
      a.download = "K-Saju-mbti-" + code + ".png"; a.href = image; a.click();
      quizEvent("card_save", QUIZ, "en");
      setMessage("Card ready. Check your downloads.");
    } catch { setMessage("Your browser couldn’t save this card. Try taking a screenshot."); }
  }
  async function share() {
    quizEvent("share_click", QUIZ, "en");
    const url = location.origin + "/en/mbti";
    const text = "I got " + code + " (" + info.name + ") in 8 questions. What’s yours?";
    try {
      if (navigator.share) { await navigator.share({ title: "What’s your MBTI type?", text, url }); return; }
      await navigator.clipboard.writeText(text + " " + url);
      setMessage("Link copied. Send it to a friend!");
    } catch (error) {
      if ((error as Error)?.name !== "AbortError") setMessage("Copy this link to share: " + url);
    }
  }
  function reset() {
    started.current = false;
    setStep("intro"); setAnswers([]); setMessage("");
    window.scrollTo(0, 0);
  }

  const q = QUESTIONS[answers.length];

  return <main className="kmain kquiz">
    <p className="kover">{step === "questions" ? "Question " + (answers.length + 1) + " of " + QUESTIONS.length : "K-Saju.zip · 16 types · GLOBAL"}</p>
    <h1 tabIndex={-1} ref={heading}>{step === "intro" ? "What’s Your MBTI? Quick 16-Type Personality Quiz" : step === "questions" ? q[1] : step === "loading" ? "Finding your type…" : "Your type: " + code}</h1>

    {step === "intro" && <>
      <p className="klead">Everyone in Korea asks “What’s your MBTI?” Don’t know yours? Answer 8 quick questions to find your four-letter type and what it says about you.</p>
      <div className="kbox">
        <p className="khint">No birth date or sign-up needed. Takes about one minute.</p>
        <button className="kcta" type="button" onClick={begin}>Find my type <ArrowRight size={18} /></button>
      </div>
    </>}

    {step === "questions" && <div className="kstack">
      <progress max={QUESTIONS.length} value={answers.length + 1} />
      {q[2].map(([text, value], i) => <button type="button" key={answers.length + "-" + i} className="kanswer" onClick={() => choose(value)}>
        <span>{"ABCD"[i]}</span>{text}</button>)}
      <button className="kplain" onClick={() => answers.length ? setAnswers(answers.slice(0, -1)) : setStep("intro")}>← Back</button>
    </div>}

    {step === "loading" && <div className="kbox kreveal" aria-live="polite">
      <div className="kspinner" aria-hidden />
      <p>Adding up your four preferences…</p>
    </div>}

    {step === "result" && info && <>
      <div className="kcard" ref={card}>
        <small>✦ &nbsp; 16 types · Quick quiz &nbsp; ✦</small>
        <div className="kbig" aria-hidden>{code}</div>
        <h2>{info.name}</h2><p>{info.line}</p>
        <div className="kscores" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {bars.map(b => <div key={b.axis[0]}><span>{b.axis[b.lead]}</span><b>{b.pct}%</b></div>)}
        </div>
        <div className="kdomain">SAJU2027.COM</div>
      </div>
      <div className="kactions"><button onClick={save}>📸 Save Card</button><button onClick={share}>🚀 Share Result</button></div>
      <p role="status">{message}</p>
      <div className="kbox">
        <section><h3>Your four preferences</h3><ol className="klist">{bars.map(b =>
          <li key={b.axis[0]}><b>{b.axis[b.lead]}</b> · {b.axis[b.lead + 2]} {b.pct}% (vs {b.axis[1 - b.lead + 2]} {100 - b.pct}%)</li>)}</ol></section>
        <section><h3>Strengths</h3><ol className="klist">{info.strengths.map(s => <li key={s}>{s}</li>)}</ol></section>
        <section><h3>Watch out for</h3><ol className="klist">{info.watch.map(s => <li key={s}>{s}</li>)}</ol></section>
        <section><h3>All 16 types</h3><ol className="klist">{ORDER.map(c =>
          <li key={c}><b>{c}</b> · {TYPES[c].name}: {TYPES[c].line}</li>)}</ol></section>
      </div>
      <ReturnLinks en/>
      <RelatedQuizzes current={QUIZ} />
      <p className="khint">A quick, unofficial quiz for fun. It is not the official MBTI® assessment. MBTI® and Myers-Briggs® are registered trademarks of The Myers &amp; Briggs Foundation, which is not affiliated with this site.</p>
      <button className="kplain" onClick={reset}><RotateCcw size={15} />Try again</button>
      <Link href="/en" className="kcta">Explore all quizzes <ArrowRight size={17} /></Link>
    </>}
  </main>;
}
