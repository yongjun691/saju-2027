"use client";
import StoryCard from "@/components/StoryCard";
import { useBirthDate } from "@/components/useBirthDate";
import { DateEcho } from "@/components/DateEcho";
import ReturnLinks from "@/components/ReturnLinks";
import { RelatedQuizzes } from "./related";
import { useRef, useState, useEffect, type FormEvent } from "react";
import KoreanLunarCalendar from "korean-lunar-calendar";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Copy, Download, RotateCcw } from "lucide-react";
import { calculateIlju, calculateCompatibility, type SajuResult } from "@/lib/saju";
import { quizEvent } from "@/lib/quiz-events";
import { forgetResult, keepResult, returningResult } from "@/lib/result-return";
import { menu, questions, reading, type Quiz } from "./quizzes";
import { guardian } from "./guardian";
import { Picks } from "./shop";

type Result = ReturnType<typeof reading>;
type Phase = "birth" | "questions" | "result";

const topics = [
  {name:"Money", id:"money", link:"Explore my money habits",
   high:"Look back at the last thing you made that someone asked to borrow or buy. What would it take to offer it again?",
   low:"Pick one purchase you keep putting off. Give it a place in your budget before smaller things take its place."},
  {name:"Love", id:"ideal-love", link:"Explore my love life",
   high:"Think of someone you always mean to see. Send a specific invitation, down to the café and the day.",
   low:"Notice who makes an ordinary errand feel like a good afternoon. That ease is worth a second look."},
  {name:"Career", id:"helper", link:"Who will help me in 2027?",
   high:"What do colleagues already come to you for? Put one example in writing before your next conversation about your role.",
   low:"Show someone an early draft of a project. Ask which part they would keep if you had to cut half of it."}
];
function ScoreNotes({scores}:{scores:(number|string)[]}){
  const values=scores.map(Number);
  const [index,pick]=useState(()=>values.indexOf(Math.max(...values)));
  const note=topics[index];
  return <section className="knotes" aria-label="Your year ahead">
    <h2>Where to focus in 2027</h2>
    <div>{topics.map((t,i)=><button key={t.id} type="button" aria-pressed={i===index}
      onClick={()=>pick(i)}>{t.name}</button>)}</div>
    <p aria-live="polite"><strong>{note.name} · {scores[index]}/100</strong> {values[index]>=85?note.high:note.low}</p>
    <Link href={"/en/"+note.id} data-recommendation="score">{note.link}<ArrowRight size={16}/></Link>
  </section>;
}

export default function QuizScreen({quiz}:{quiz:Quiz}) {
  const entry = menu[quiz], qs=questions[quiz];
  const started=useRef(false);
  function begin(){
    if(started.current) return;
    started.current=true;
    quizEvent("test_start",quiz,"en");
  }
  const [step,setStep]=useState<Phase>("birth");
  const birth = useBirthDate("en");
  const {date, setDate, lunar, setLunar, leap, setLeap} = birth;
  const [day,setDay]=useState<SajuResult|null>(null);
  const [answers,setAnswers]=useState<number[]>([]);
  const [message,setMessage]=useState("");
  const [shareFallback,setShareFallback]=useState("");
  const [invite,setInvite]=useState("");
  const card=useRef<HTMLDivElement>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  const [result,setResult]=useState<Result|null>(null);
  useEffect(()=>{
    if(step!=="birth"){
      heading.current?.focus({preventScroll:true});
      window.scrollTo(0,0);
    }
  },[answers.length,step]);

  // Restoring is not a new completion, so it sends no quiz events.
  useEffect(()=>{
    const frame=requestAnimationFrame(()=>{
      const saved=returningResult(quiz);
      if(!saved || !guardian(saved.day.ilju) || saved.answers.length!==qs.length) return;
      setDay(saved.day);
      setAnswers(saved.answers);
      setResult(reading(quiz,saved.day,saved.answers));
      setStep("result");
    });
    return ()=>cancelAnimationFrame(frame);
  },[quiz,qs.length]);

  function finish(s:SajuResult, choices:number[]){
    setResult(reading(quiz,s,choices));
    keepResult(quiz,s,choices);
    quizEvent("test_complete",quiz,"en");
    setStep("result");
    quizEvent("result_view",quiz,"en");
  }
  function start(e:FormEvent) {
    e.preventDefault();
    if(!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(date)) {
      setMessage("Enter all 8 digits of your birth date: year, month, day (YYYYMMDD).");
      return;
    }
    const [year,month,d]=date.split("-").map(Number);
    const now = new Date();
    const s=year>=1000 && calculateIlju(year,month,d,lunar?"lunar":"solar",lunar&&leap);
    let solar={year,month,day:d};
    if(s && lunar) {
      const calendar = new KoreanLunarCalendar();
      calendar.setLunarDate(year,month,d,leap);
      solar=calendar.getSolarCalendar();
    }
    if(s && new Date(solar.year,solar.month-1,solar.day)>now){
      setMessage("Choose a birth date no later than today.");
      return;
    }
    if(!s || !guardian(s.ilju)) {
      setMessage("Check your birth date and calendar. Please enter a valid date in the past.");
      return;
    }
    const friend=new URLSearchParams(window.location.hash.slice(1)).get("match") || new URLSearchParams(window.location.search).get("from");
    setInvite(quiz==="saju-2027" && friend && guardian(friend) ? friend : "");
    birth.commit();
    setDay(s);
    setAnswers([]);
    setMessage("");
    begin();
    if(qs.length) setStep("questions");
    else finish(s,[]);
  }
  function choose(value:number) {
    if(!day || answers.length>=qs.length) return;
    const next=[...answers,value];
    setAnswers(next);
    if(next.length===qs.length)finish(day,next);
  }
  async function save(){
    if(!card.current) return;
    try{
      const {toPng}=await import("html-to-image");
      await Promise.all(Array.from(card.current.querySelectorAll("img")).map(img=>img.decode()));
      const image=await toPng(card.current,{pixelRatio:2,skipFonts:true});
      const a=document.createElement("a");
      a.download="K-Saju-"+quiz+".png";
      a.href=image;
      a.click();
      quizEvent("card_save",quiz,"en");
      setMessage("Card ready. Check your downloads.");
    } catch {setMessage("Your browser couldn’t save this card. Try taking a screenshot.");}
  }
  async function share(){
    if(!day)return;
    quizEvent("share_click",quiz,"en");
    const url=new URL("/en/"+quiz,location.origin);
    if(quiz==="saju-2027")url.searchParams.set("from",day.ilju);
    try{
      await navigator.clipboard.writeText(url.href);
      setMessage("Link copied. Send it to a friend!");
      setShareFallback("");
    } catch {
      setMessage("Copy the link below to share.");
      setShareFallback(url.href);
    }
  }
  const q=qs[answers.length];
  const match=invite && day ? calculateCompatibility(invite,day.ilju).score : null;
  const annual=quiz==="saju-2027";
  return <main className={"kmain kquiz k"+quiz+" phase-"+step}>
    <header className="kopening">
    <p className="kover">{step==="questions"?"Question "+(answers.length+1)+" of "+qs.length:step==="birth"?(annual?"Korean Saju   /   Year of the Sheep":entry.label+" · "+(qs.length?qs.length+" questions":"Birth date only")):entry.label}</p>
    <h1 tabIndex={-1} ref={heading}>{step==="birth"?(annual?"Your 2027 fortune":entry.title):step==="questions"?q[0]:entry.heading}</h1>
    {step==="birth" && <p className="klead">{annual?"Find your guardian and your scores for love, money and work.":entry.sub}</p>}
    </header>
    {step==="birth" && <>
      <form className="kbox" onSubmit={start}>
        <label>Birth date <span className="kformat">Year / Month / Day</span>
          <input required type="text" inputMode="numeric" autoComplete="bday" maxLength={10} placeholder="YYYY-MM-DD" value={date}
            onChange={e=>{
              begin();
              const n=e.target.value.replace(/[^0-9]/g,"").slice(0,8);
              setDate([n.slice(0,4),n.slice(4,6),n.slice(6)].filter(Boolean).join("-"));
              setMessage("");
            }} /></label>
        <DateEcho value={date} lunar={lunar}/>
        <div className="kcalendar"><label>Calendar<select value={lunar?"lunar":"solar"} onChange={e=>{setLunar(e.target.value==="lunar");setMessage("");}}>
          <option value="solar">Gregorian (standard)</option><option value="lunar">Korean lunar</option>
        </select><ChevronDown size={16} aria-hidden/></label></div>
        {lunar && <label className="kcheck"><input type="checkbox" checked={leap} onChange={e=>setLeap(e.target.checked)}/> Lunar leap month</label>}
        {birth.controls}

        {message && <p role="alert">{message}</p>}
        <button className="kcta" type="submit">{annual?"Reveal my guardian":qs.length?"Start quiz":entry.action}<ArrowRight size={18}/></button>
        <p className="khint">Free · No sign-up or birth time needed</p>
      </form>
      {annual && <div className="kafter">
        <details><summary>How does this reading work?</summary>
          <p>In Korean saju, each day has a place in a 60-day cycle. We pair your birth day with an animal and an element. The guardian and scores are a playful interpretation of that pairing, not a prediction.</p>
          <Link href="/en/guide">Read the saju guide →</Link>
        </details>
        <ReturnLinks en/>
      </div>}
    </>}
    {step==="questions" && <div className="kstack">
      <progress max={qs.length} value={answers.length+1}/>
      {q.slice(1).map((answer,i)=>{
        if(typeof answer==="string")return null;
        return <button type="button" key={answers.length+"-"+i} className="kanswer" onClick={()=>choose(answer[1])}>
          <span>{"ABCD"[i]}</span>{answer[0]}</button>;
      })}
      <button className="kplain" onClick={()=>answers.length?setAnswers(answers.slice(0,-1)):setStep("birth")}>← Back</button>
    </div>}

    {step==="result" && result && day && <>
      <div className="kcard" ref={card}>
        <small>{entry.label} · {result.element}</small>
        <Image src={"/images/animals/"+result.animal+".webp"} width={136} height={136} alt={result.animal}/>
        <h2>{result.title}</h2><p>{result.story}</p>
        {result.labels.length>0 && <div className="kscores" style={{gridTemplateColumns:"repeat("+result.labels.length+",1fr)"}}>{result.labels.map((label,i)=><div key={label}><span>{label}</span><b className={String(result.scores[i]).length>10?"ktext":undefined}>{result.scores[i]}{result.units[i]}</b></div>)}</div>}
        <div className="kdomain">SAJU2027.COM</div>
      </div>
      <div className="kactions"><button onClick={save}><Download size={16}/>Save card</button>
      <button onClick={share}><Copy size={16}/>{quiz==="saju-2027"?"Copy match link":"Copy quiz link"}</button></div>
      <p role="status">{message}</p>
      {shareFallback && <input aria-label="Share link" readOnly value={shareFallback} onFocus={e=>e.target.select()}/>}
      {match!==null && <div className="knotice"><strong>You and {guardian(invite)?.[0]} · {match}/100</strong>
        <p>{match>=90?"A natural team. Try making something together.":match>=75?"An easy rhythm. Take turns planning a day out.":"A lively contrast. Compare what each of you finds fun."}</p></div>}
      {annual && <ScoreNotes scores={result.scores}/>}
      <StoryCard en quiz={quiz} category={entry.label} title={result.title} body={result.story} animal={result.animal} stats={result.labels.slice(0,3).map((label,i)=>[label,String(result.scores[i])+result.units[i]])}/>
      {quiz==="saju-2027" && <p className="khint">Your match link shares your guardian type, never your birth date.</p>}
      <div className="kbox">{result.lines.map(([title,body])=><section key={title}><h3>{title}</h3><p>{body}</p></section>)}</div>
      <RelatedQuizzes current={quiz} signal={{ element: day.element, profile: result.profile, annual: quiz==="saju-2027" ? result.scores.map(Number) : undefined }}>
        <Picks day={day} items={[result.item]} quiz={quiz}/>
      </RelatedQuizzes>
      <ReturnLinks en/>
      <button className="kplain" onClick={()=>{forgetResult();started.current=false;setStep("birth");setResult(null);setMessage("");setShareFallback("");birth.reset();setAnswers([]);setDay(null);window.scrollTo(0,0);}}><RotateCcw size={15}/>Try again</button>
      <Link href="/en" className="kcta">Explore all quizzes <ArrowRight size={17}/></Link>
    </>}
  </main>;
}
