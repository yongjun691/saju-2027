"use client";
import {useEffect,useState,useRef} from "react";
import DailyVisit from "./DailyVisit";
import StoryCard from "./StoryCard";
import Link from "next/link";
import {cycle,inspect,iso,label,pillars,reading,zodiac} from "@/lib/fortune";
import {quizEvent} from "@/lib/quiz-events";
import TestFooter from "./TestFooter";
import {useBirthDate} from "./useBirthDate";
import {RelatedQuizzes} from "@/app/en/related";
import {Picks} from "@/app/en/shop";
import s from "./Return.module.css";
import f from "./Daily.module.css";

const key="saju.pillars.v1",old="saju.day.index";
function today(){const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
export default function Daily({en=false}:{en?:boolean}){
 const t=(k:string,e:string)=>en?e:k,base=en?"/en":"";
 const [now,tick]=useState(0),[profile,set]=useState<string[]>([]),[offset,choose]=useState(0),[msg,note]=useState(""),[remember,save]=useState(false);
 const birth=useBirthDate(en?"daily-en":"daily-ko");
 const card=useRef<HTMLDivElement>(null);
 const started=useRef(false);
 const event=(k:Parameters<typeof quizEvent>[0])=>quizEvent(k,"daily",en?"en":"ko");
 function begin(){if(started.current)return;started.current=true;event("test_start")}
 useEffect(()=>{
  function refresh(){if(!document.hidden)tick(today())}
  const timer=setInterval(refresh,30000);
  document.addEventListener("visibilitychange",refresh);
  const initial=requestAnimationFrame(()=>{
   tick(today());
   try{
    const legacy=localStorage.getItem(old),v=JSON.parse(localStorage.getItem(key)||"[]");
    const p=Array.isArray(v)&&[3,4].includes(v.length)&&v.every(x=>cycle.includes(x))?v:legacy&&/^[0-5]?[0-9]$/.test(legacy)?["","",cycle[+legacy]]:[];
    if(p.length){set(p);save(true);quizEvent("daily_return","daily",en?"en":"ko");quizEvent("result_view","daily",en?"en":"ko")}
   }catch{}
  });
  return ()=>{cancelAnimationFrame(initial);clearInterval(timer);document.removeEventListener("visibilitychange",refresh)};
 },[en]);
 function reset(){note("");try{localStorage.removeItem(key);localStorage.removeItem(old)}catch{note(t("저장소 삭제를 확인해 주세요.","Check your browser storage."))}set([]);save(false);choose(0);started.current=false}
 const n=now+offset;
 const show=(d:number)=>new Date(d*86400000).toLocaleDateString(en?"en-US":"ko-KR",{timeZone:"UTC",month:"short",day:"numeric",weekday:"short"});
 const a=profile.length?inspect(profile,n,en):null,r=a&&reading(a,en);
 const tomorrow=profile.length?reading(inspect(profile,now+1,en),en):null;
 const selected=new Date(n*86400000),first=n-selected.getUTCDate()+1,weekday=(d:number)=>(new Date(d*86400000).getUTCDay()+6)%7;
 const days=Array.from({length:new Date(Date.UTC(selected.getUTCFullYear(),selected.getUTCMonth()+1,0)).getUTCDate()},(_,i)=>first+i);
 const scores=new Map<number,number>();
 const score=(d:number)=>{if(!scores.has(d))scores.set(d,inspect(profile,d,en).score);return scores.get(d)!};
 const top=a?[...days].sort((x,y)=>score(y)-score(x)).slice(0,3):[];
 function go(d:number){choose(d-now);event("period_select");note("");card.current?.scrollIntoView({block:"center"})}
 async function share(){
  const url=location.origin+base+"/daily?utm_source=friend&utm_medium=share&utm_campaign=daily";
  event("share_click");
  try{if(navigator.share)await navigator.share({url,title:t("오늘의 운세","Daily fortune")});else{await navigator.clipboard.writeText(url);note(t("테스트 링크를 복사했어요.","Quiz link copied."))}}catch(e){if((e as Error).name!=="AbortError")note(url)}
 }
 async function image(){
  if(!card.current)return;
  try{const {toPng}=await import("html-to-image");const link=document.createElement("a");link.download="saju-"+iso(n)+".png";link.href=await toPng(card.current,{pixelRatio:3,skipFonts:true});link.click();event("card_save")}catch{note(t("카드를 캡처해 주세요.","Please take a screenshot."))}
 }
 return <main className={s.frame+" "+f.page}>
 <Link href={base||"/"}>← {t("전체 테스트","All quizzes")}</Link>
 <h1>{t("오늘의 운세","Daily fortune")}</h1>
 <small>{!!now&&show(now)} · {t("기기 현지 날짜 기준","Your local date")}</small>
 {!a||!r?<form onSubmit={e=>{
  e.preventDefault();const data=new FormData(e.currentTarget);
  const value=String(data.get("day")).trim();
  const date=en?value.replace(/^(\d{4})([- /]?)(\d{2})\2(\d{2})$/,"$1-$3-$4"):value;
  if(en && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10)!==date)){
    note("Enter a valid date in YYYYMMDD format.");
    return;
  }
  if(!now||date<"1900-01-01"||date>iso(now)){note(t("생년월일을 확인해 주세요.","Check your date."));return}
  const p=pillars(date,String(data.get("time")||""));birth.commit(date);set(p);note("");
  if(remember)try{localStorage.setItem(key,JSON.stringify(p));localStorage.removeItem(old)}catch{note(t("이 기기에 저장할 수 없어요.","Storage unavailable."))}
  begin();event("test_complete");event("result_view");
 }}>
 <h2>{t("오늘은 어디에 힘을 쓸까요?","Where will you focus today?")}</h2>
 <p>{t("내 사주와 오늘의 일진을 나란히 읽어봐요. 연애와 돈, 일에 대한 조언부터 이번 달 눈여겨볼 세 날까지.","Read your birth pillars alongside today’s signs. Explore love, money, work and three dates to notice this month.")}</p>
 <label>{t("양력 생년월일","Birth date (Gregorian)")}{en ? <input required type="text" inputMode="numeric" autoComplete="bday" maxLength={10} placeholder="YYYYMMDD · e.g. 19950715" name="day" value={birth.date} onChange={e=>birth.setDate(e.target.value)} onFocus={begin}/> : <input required type="date" min="1900-01-01" max={now?iso(now):undefined} name="day" value={birth.date} onChange={e=>birth.setDate(e.target.value)} onFocus={begin}/>}</label>
 <label>{t("출생 시각 · 모르면 비워두세요","Birth time · optional")}<input type="time" name="time"/></label>
 {birth.controls}
 <label><input type="checkbox" checked={remember} onChange={e=>save(e.target.checked)}/> {t("계산된 사주를 저장하고 다음에는 바로 보기","Save my calculated pillars and skip this form next time")}</label>
 <button disabled={!now} className={s.primary}>{t("내 운세 펼쳐보기","Read my fortune")} →</button>
 </form>:<>
 <div className={s.row}>{[-1,0,1].map(i=><button key={i} aria-pressed={offset===i} onClick={()=>go(now+i)}>{t("어제 오늘 내일","Yesterday Today Tomorrow").split(" ")[i+1]}<br/>{score(now+i)}</button>)}</div>
 <div ref={card} className={f.card}>
 <small>✦　{show(n)}　·　{label(a.day,en)}</small>
 <h2>{r.theme}</h2><strong>{a.score}</strong> / 100
 <p>{r.times[1]}</p>
 <small>{r.luck.join("　·　")}</small>
 <div>SAJU2027.COM　✧　{t("재미로 보는 운세","For fun")}</div>
 </div>
 <div className={s.row}><button onClick={image}>{t("카드 저장","Save card")}</button><button onClick={share}>{t("친구에게 테스트 공유","Share quiz")}</button></div>
 <StoryCard quiz="daily" en={en} category={t("운세","Daily fortune")+" · "+show(n)} day={iso(n)}
   branch={a.day[1]} title={r.theme} body={r.task.split(". ")[0].replace(/\.$/,"")+"."}
   stats={[[t("운세","Score"),a.score+"/100"],[t("행운의 색","Color"),r.luck[0]],[t("행운의 숫자","Number"),r.luck[1]]]}/>
 <div role="status">{msg}</div>
 {tomorrow&&<DailyVisit now={now} en={en} chosen={n} tomorrow={tomorrow} onSelect={go}/>}
 <div className={s.panel}>
 <h2>{t("이렇게 읽었어요","Behind your reading")}</h2>
 <div className={f.pillars}>{t("년주 월주 일주 시주","Year Month Day Hour").split(" ").map((x,i)=><div key={x}><small>{x}</small><br/>{label(profile[i],en)}</div>)}</div>
 {!profile[0]&&<p>{t("전에 저장한 일주만 사용 중이에요. 아래에서 다시 입력하면 나머지 기둥도 볼 수 있어요.","Using your saved day pillar. Reset to add the rest.")}</p>}
 <p>{t("세운","Year")} {label(a.year,en)} · {t("월운","Month")} {label(a.month,en)}<br/>{t("일진","Day")} {label(a.day,en)} · {t("십성","Role")} {a.name}</p>
 <p>{t("내 일지와 이날의 지지","Day branches")} · {zodiac(profile[2],en)} × {zodiac(a.day,en)} · {a.links.join(" / ")||t("표시할 관계 없음","No listed pairing")}</p>
 <Link href={base+"/guide"}>{t("일주와 십성 읽는 법","How to read these signs")} →</Link>
 </div>
 <h2>{t("종합운","Your outlook")}</h2>
 {r.paragraphs.map(p=><p key={p}>{p}</p>)}
 <div className={s.panel}><h2>{t("분야별 운세","Life & relationships")}</h2>
 {r.rows.map(([title,text])=><section key={title}><b>{title}</b><p>{text}</p></section>)}</div>
 <h2>{t("하루의 리듬","Daily rhythm")}</h2>
 {r.times.map((x,i)=><p key={x}><b>{t("오전 오후 저녁","Morning Afternoon Evening").split(" ")[i]}</b>　{x}</p>)}
 <div className={s.panel}><b>{t("해볼 일","Try")}</b><p>{r.task.split(". ")[0].replace(/\.$/,"")}.</p><b>{t("피할 일","Avoid")}</b><p>{r.avoid}</p>
 <section>{r.luck.map((x,i)=><p key={x}>{t("색상 숫자 방향 아이템","Color Number Direction Item").split(" ")[i]}　<b>{x}</b></p>)}</section></div>
 <h2>{t("선택한 주의 흐름","Week at a glance")}</h2>
 <div className={f.grid}>{Array.from({length:7},(_,i)=>{const d=n-weekday(n)+i,x=score(d);return <button key={i} onClick={()=>go(d)} aria-label={show(d)+" "+x} aria-pressed={n===d}>{x}<i style={{height:(x-50)*1.6}}/>{t("월화수목금토일","MTWTFSS")[i]}</button>})}</div>
 <h2>{iso(n).slice(0,7)} · {t("운세 달력","Calendar")}</h2>
 <small>{t("점수가 높은 세 날","Top three")} ✦ {top.map(d=>iso(d).slice(-2)).join(" · ")}</small>
 <div className={f.grid}>{Array.from(t("월화수목금토일","MTWTFSS")).map((v,i)=><span key={i}>{v}</span>)}
 {days.map((d,i)=><button key={d} style={i?{}:{gridColumnStart:weekday(first)+1}} aria-pressed={d===n} onClick={()=>go(d)}>{i+1}<br/><small>{top.includes(d)?"✦":""}{score(d)}</small></button>)}</div>
 <button onClick={reset}>{t("저장한 사주 지우고 다시 보기","Clear saved pillars and start over")}</button>
 {en ? <><Picks profile={profile} quiz="daily" items={[r.luck[3]]}/><RelatedQuizzes current="daily" signal={{daily:a.group}}/></>
 : <TestFooter currentPath="/daily" signal={{daily:a.group}} giftTitle={r.luck[3]} giftReason="오늘의 행운 아이템을 일상에서 찾아보세요." coupangKeyword={r.luck[3]}/>}
 <div className={s.shortcuts}><Link href={base+"/duo"}>{t("친구와 취향 궁합","Friend match")} →</Link><Link href={base+"/saju-2027"}>{t("2027 신년운세","2027 reading")} →</Link></div>
 </>}
 {!a&&<p role="status">{msg}</p>}
 <p className={s.note}>{t("입력은 브라우저에서만 처리해요. 양력과 입력 시각을 그대로 쓰고 자정에 일주를 바꿔요. 시각이 없으면 정오로 계산하고 시주는 생략해요. 출생지·시차 보정이 없어 절기 경계에서는 다른 만세력과 다를 수 있어요. 점수와 행운 항목은 사주와 날짜를 조합한 오락용 지표예요. 실제 확률이나 전문적인 조언은 아니에요.","Calculated in your browser using the entered civil time and a midnight day boundary. Missing time uses noon and omits the hour pillar. No location or time-zone adjustment, so solar-term boundaries may vary. Scores and symbols combine pillars and dates for entertainment. They are not probabilities or professional advice.")}</p>
 </main>
}
