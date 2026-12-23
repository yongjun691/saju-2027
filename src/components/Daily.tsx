"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {calculateIlju} from "@/lib/saju";
import {quizEvent} from "@/lib/quiz-events";
import s from "./Return.module.css";
const lines=[
 ["한 가지를 시작하기 좋은 흐름이에요. 미뤄 둔 일에 딱 10분만 써 보세요.","Make a small start. Give a postponed task just ten minutes.","다음 약속은 두 가지 날짜를 먼저 제안해 봐요.","Offer two dates for your next meet-up.","장바구니에서 이번 주에 꼭 쓸 것만 골라요.","Keep only what you’ll use this week in your cart.","연둣빛","Leaf green","작은 노트","Pocket notebook","#b4dc98"],
 ["표현에 힘이 실리는 날이에요. 아이디어 하나를 말로 꺼내 보세요.","Give one idea a voice. Say it to someone you trust.","기분 좋았던 순간을 콕 집어 고맙다고 말해요.","Thank someone for a specific moment you loved.","세일 문구보다 평소 가격을 먼저 확인해 봐요.","Compare the regular price before chasing a sale.","산호색","Coral","머그컵","Mug","#ff8e86"],
 ["속도를 늦추면 빠뜨린 게 보여요. 일정 사이에 빈칸을 남겨요.","Leave space between plans to notice what you missed.","오늘은 익숙한 장소에서 편하게 대화해 봐요.","Try a relaxed conversation in a familiar spot.","자동 결제 목록에서 잊고 있던 항목을 찾아봐요.","Review recurring charges for forgotten subscriptions.","모래색","Sand","파우치","Pouch","#efcb92"],
 ["덜어내는 날이에요. 할 일 목록에서 미뤄도 되는 일 하나를 빼요.","Simplify the day. Drop one optional task from your list.","혼자 짐작하지 말고 상대의 생각을 물어봐요.","Ask what they meant before jumping to conclusions.","이번 주 가장 자주 쓴 항목을 확인해 봐요.","Find your most frequent expense this week.","은빛","Silver","카드지갑","Card holder","#d3dbea"],
 ["새로운 관점을 찾아봐요. 평소와 다른 길로 걸어보면 어때요?","Try a different route and notice one new detail.","대화가 막히면 좋아하는 노래 한 곡을 나눠요.","If words run out, swap a favorite song.","결제 전에 내일도 갖고 싶을지 한 번 더 생각해요.","Pause before checkout. Will you still want it tomorrow?","하늘색","Sky blue","이어폰","Earbuds","#89cfef"]
];
const key="saju.day.index";
function today(){const now=new Date();return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000}
export default function Daily({en=false}:{en?:boolean}){
 const t=(k:string,e:string)=>en?e:k;
 const [day,tick]=useState(0),[id,set]=useState(-1),[remember,save]=useState(false),[tab,choose]=useState(0),[msg,note]=useState("");
 const event=(k:Parameters<typeof quizEvent>[0])=>quizEvent(k,"daily",en?"en":"ko");
 useEffect(()=>{
  tick(today());const timer=setInterval(()=>tick(today()),30000);
  try{const v=localStorage.getItem(key);if(v&&/^[0-5]?[0-9]$/.test(v)){set(Number(v));save(true);quizEvent("daily_return","daily",en?"en":"ko");quizEvent("result_view","daily",en?"en":"ko")}}catch{}
  return ()=>clearInterval(timer);
 },[en]);

 const anchor=tab===2?day-(new Date(day*86400000).getUTCDay()+6)%7:day+tab;
 const o=en?1:0;
 const index=(id+anchor+(tab===2?2:5))%5;
 const row=lines[index];
 const label=(n:number)=>new Date(n*86400000).toLocaleDateString(en?"en-US":"ko-KR",{timeZone:"UTC",month:"short",day:"numeric"});
 function reset(){try{localStorage.removeItem(key);note("")}catch{note(t("브라우저에서 사이트 데이터를 삭제하세요.","Clear site storage in your browser."))}set(-1);save(false);choose(0)}
 return <main className={s.frame}><Link href={en?"/en":"/"}>← {t("전체 테스트","All quizzes")}</Link>
 <h1>{t("오늘의 운세","Daily fortune")}</h1>
 <small>✦ {label(day)} · {t("기기 현지 날짜 기준","Your local date")}</small>
 {id<0?<form onSubmit={e=>{
 e.preventDefault();event("test_start");
 const value=String(new FormData(e.currentTarget).get("day"));
 const [y,m,a]=value.split("-").map(Number);
 const r=calculateIlju(y,m,a);
 if(!r||Date.UTC(y,m-1,a)>day*86400000){note(t("양력 생년월일을 확인해 주세요.","Check your birth date."));return}
 const i=Array.from({length:60},(_,n)=>n).find(n=>"갑을병정무기경신임계"[n%10]===r.cheongan&&"자축인묘진사오미신유술해"[n%12]===r.jiji);
 if(i===undefined)return;
 set(i);note("");if(remember)try{localStorage.setItem(key,String(i))}catch{note(t("이 기기에 저장할 수 없어요.","Storage is unavailable."))}
 event("test_complete");event("result_view");
 }}>
 <h2>{t("오늘, 어디에 마음을 쓸까요?","Where will you put your energy?")}</h2>
 <p>{t("종합운과 연애운, 재물운을 보고 내일과 이번 주도 살펴보세요.","Explore love, spending and a small ritual for today, tomorrow or this week.")}</p>
 <label>{t("양력 생년월일","Birth date (Gregorian)")}<input name="day" required type="date" min="1900-01-01" max={day?new Date(day*86400000).toISOString().slice(0,10):undefined}/></label>
 <label><input type="checkbox" checked={remember} onChange={e=>save(e.target.checked)}/> {t("이 기기에 일주 번호만 기억하기","Remember only my day pillar on this device")}</label>
 <button className={s.primary}>{t("무료로 운세 보기","Read my fortune")}</button>
 </form>:<><div className={s.row}>{[t("오늘","Today"),t("내일","Tomorrow"),t("이번 주","This week")].map((v,i)=><button key={v} aria-pressed={tab===i} onClick={()=>{choose(i);event("period_select")}}>{v}</button>)}</div>
 <div className={s.panel} aria-live="polite"><small>{label(anchor)}{tab===2?" – "+label(anchor+6):""}</small>
 <h2 style={{color:row[10]}}>✦ {row[6+o]} · {row[8+o]}</h2>
 <p>{t("행운의 색과 아이템","Lucky color and item")}</p>
 {[t("종합운","Outlook"),t("연애운","Love"),t("재물운","Money")].map((v,i)=><section key={v}><b>{v}</b><p>{lines[(index+i*Math.floor((id+anchor)/5)+i*i)%5][2*i+o]}</p></section>)}
 <button onClick={reset}>{t("저장 정보 지우고 다시 보기","Clear and start over")}</button></div>
 <Link href={en?"/en/duo":"/duo"}>{t("친구와 취향 궁합 보기","Compare choices with a friend")} →</Link></>}
 <p role="status">{msg}</p><p className={s.note}>{t("생년월일은 브라우저에서만 계산해요. 일주와 날짜를 조합한 오락용 메시지이며, 주간은 월요일 기준이에요.","Your date is processed in this browser. For fun, messages combine your birth day pillar with the date. Weeks begin Monday.")}</p></main>
}
