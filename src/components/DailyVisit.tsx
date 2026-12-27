"use client";
import {useEffect,useState,useSyncExternalStore} from "react";
import {ArrowUpRight, CalendarPlus, Check, MoonStar} from "lucide-react";
import {calendarText,googleCalendarLink,visitDays,visitKey} from "@/lib/daily-visit";
import {quizEvent} from "@/lib/quiz-events";
import css from "./DailyVisit.module.css";

const change="daily-visits-changed";
function read(){
  try{return localStorage.getItem(visitKey);}catch{return null;}
}
function subscribe(fn:()=>void) {
  window.addEventListener(change,fn);
  window.addEventListener("storage",fn);
  return ()=>{window.removeEventListener(change,fn);window.removeEventListener("storage",fn);};
}
function record(now:number,en:boolean,activate=false){
  const days=visitDays(read(),now);
  if((!days&&!activate)||days?.includes(now))return;
  localStorage.setItem(visitKey,JSON.stringify([...(days??[]),now]));
  window.dispatchEvent(new Event(change));
  quizEvent("daily_checkin","daily",en?"en":"ko");
}
export default function DailyVisit({now,en,chosen,tomorrow,onSelect}:{
  now:number;en:boolean;chosen:number;tomorrow:{theme:string;luck:string[]};onSelect:(n:number)=>void;
}){
  const t=(ko:string,english:string)=>en?english:ko;
  const [msg,note]=useState("");
  const days=visitDays(useSyncExternalStore(subscribe,read,()=>null),now);
  useEffect(()=>{
    function checkIn() {
      if (!document.hidden) {
        try {record(now,en);}catch {note(en?"Could not update your check-in.":"방문 기록을 갱신하지 못했어요.");}
      }
    }
    const frame=requestAnimationFrame(checkIn);
    document.addEventListener("visibilitychange",checkIn);
    return ()=>{cancelAnimationFrame(frame);document.removeEventListener("visibilitychange",checkIn);};
  },[now,en]);
  function toggle(){
    note("");
    try {
      if (days) {
        localStorage.removeItem(visitKey);
        window.dispatchEvent(new Event(change));
      } else record(now,en,true);
    } catch {note(t("브라우저 저장 설정을 확인해 주세요.","Check your browser storage settings."));}
  }
  const site=()=>location.hostname==="127.0.0.1"||location.hostname==="localhost"?"https://www.saju2027.com":location.origin;
  function remind() {
    const origin=site();
    const data=calendarText(now,en,origin);
    const link=document.createElement("a");
    const url=URL.createObjectURL(new Blob([data],{type:"text/calendar;charset=utf-8"}));
    link.href=url;link.download="saju2027-daily.ics";document.body.append(link);link.click();link.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),60000);
    quizEvent("daily_calendar","daily",en?"en":"ko");
    note(t("받은 .ics 파일을 캘린더에서 열어 일정을 추가해 주세요. 알림은 캘린더 설정에 따라 달라져요.","Open the .ics file in your calendar and add the events. Alerts depend on your calendar settings."));
  }
  function google() {
    window.open(googleCalendarLink(now,en,site()),"_blank","noopener,noreferrer");
    quizEvent("daily_calendar","daily",en?"en":"ko","google");
    note(t("구글 캘린더에서 저장을 눌러야 일정이 추가돼요.","Tap Save in Google Calendar to add the events."));
  }
  const next=chosen===now+1?now:now+1;
  return <section className={css.visit} aria-label={t("매일 운세 보기","Daily check-ins")}>
    <button type="button" className={css.tomorrow} onClick={()=>{
      if(next!==now)quizEvent("tomorrow_preview","daily",en?"en":"ko");
      onSelect(next);
    }}>
      <MoonStar size={26} aria-hidden/>
      <span>{next===now?<strong>{t("오늘의 운세로 돌아가기","Back to today’s reading")}</strong>:<>
        <small>{t("내일 미리보기","Tomorrow’s preview")}</small>
        <strong>{tomorrow.theme}</strong>
        <em>{t("행운의 색","Lucky color")} · {tomorrow.luck[0]}</em></>}</span>
      <ArrowUpRight size={20} aria-hidden/>
    </button>
    <div className={css.track}>
      <div className={css.head}>
        <strong>{t("최근 7일","Last 7 days")}{days && " · "+days.length+"/7"}</strong>
        <button type="button" aria-pressed={!!days} onClick={toggle}>
          {days?t("기록 끄고 지우기","Stop & clear"):t("방문 기록 켜기","Track visits")}
        </button>
      </div>
      {days?<div className={css.week}>
        {Array.from({length:7},(_,i)=>{
          const day=now-6+i;
          const hit=days.includes(day);
          const date=new Date(day*86400000);
          const text=day===now?t("오늘","Today"):date.toLocaleDateString(en?"en-US":"ko-KR",{timeZone:"UTC",weekday:"short"});
          return <div key={day} aria-label={text+" "+(hit?t("방문","Visited"):t("미방문","No visit"))}>
            <i data-hit={hit}>{hit?<Check size={16} strokeWidth={3}/>:date.getUTCDate()}</i><span>{text}</span>
          </div>;
        })}
      </div>:<p>{t("켜면 운세를 읽은 날만 이 기기에 기록해요. 생년월일 저장과 별개예요.","Keep the dates you read your fortune in this browser. Your birth date is separate.")}</p>}
      <button type="button" className={css.calendar} onClick={remind}><CalendarPlus size={18}/>{t("내일부터 7일간 오전 9시 알림 받기","7 mornings at 9 AM, starting tomorrow")}</button>
      <button type="button" className={css.google} onClick={google}>{t("파일이 안 받아지면 구글 캘린더로 추가","No download? Add with Google Calendar")}</button>
      <p role="status">{msg||t("캘린더용 일정 파일을 내려받아요. 직접 추가해야 알림이 시작돼요.","Download a calendar file. Add it to your calendar to enable reminders.")}</p>
    </div>
  </section>;
}
