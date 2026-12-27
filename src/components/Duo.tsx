"use client";
import StoryCard from "@/components/StoryCard";
import {useState,useEffect} from "react";
import {RelatedQuizzes} from "@/app/en/related";
import {RelatedTests} from "./TestFooter";
import Link from "next/link";
import {quizEvent} from "@/lib/quiz-events";
import s from "./Return.module.css";
const prompts=[
 ["토요일 오후가 비었어. 어디 갈까?","익숙한 단골집","처음 보는 골목","A free Saturday. Where to?","Our usual spot","An unfamiliar street"],
 ["여행은 어떻게 준비해?","일정표부터","일단 출발","How do you travel?","Make a plan","Figure it out on the way"],
 ["친구가 속상한 얘길 꺼내면?","가만히 들어주기","해결책 같이 찾기","A friend had a rough day.","Listen first","Look for a fix together"],
 ["오랜만에 만나면?","둘이서 깊은 얘기","여럿이 모여 놀기","Time to catch up.","One deep conversation","A whole group hangout"],
 ["식당에서 메뉴 고를 때는?","각자 한 그릇","여러 개 시켜 나눠 먹기","Dinner together?","One dish each","Share a few plates"],
 ["하루를 마무리하는 방법은?","야경 산책","집에서 영화","End the day with…","A moonlit walk","A movie at home"]
];
export default function Duo({en=false}:{en?:boolean}){
 const t=(k:string,e:string)=>en?e:k;
 const [code,setCode]=useState<number|null>(null),[bits,answer]=useState(""),[url,setUrl]=useState(""),[msg,message]=useState("");
 const ev=(key:Parameters<typeof quizEvent>[0])=>quizEvent(key,"duo",en?"en":"ko");
 useEffect(()=>{
   const ready=requestAnimationFrame(()=>{
    const value=new URLSearchParams(location.hash.slice(1)).get("pair");
    if(value!==null&&/^[0-9]{1,2}$/.test(value)&&Number(value)<64){setCode(Number(value));quizEvent("invite_open","duo",en?"en":"ko")}
    else if(value!==null)message(en?"Invalid link. Start a new round.":"초대 링크를 확인할 수 없어 새 게임을 시작해요.");
   });
   return ()=>cancelAnimationFrame(ready);
 },[en]);
 const n=bits.length,offset=en?3:0;
 const other=code?.toString(2).padStart(6,"0");
 const count=bits.split("").filter((v,i)=>v===other?.[i]).length;
 function pick(bit:string){
   if(!n)ev("test_start");
   const next=bits+bit;answer(next);
   if(next.length===6){
     ev("test_complete");ev("result_view");
     setUrl(location.origin+location.pathname+"?utm_source=friend&utm_medium=share&utm_campaign=duo#pair="+parseInt(next,2));
   }
 }
 async function copy(){
   ev("share_click");
   try{await navigator.clipboard.writeText(url);message(t("복사했어요. 친구에게 보내 보세요!","Copied! Send it to a friend."));ev("invite_copy")}
   catch{message(t("아래 주소를 길게 눌러 복사해 주세요.","Select and copy the link below."))}
 }
 return <main className={s.frame}>
 <Link href={en?"/en":"/"}>← {t("전체 테스트","All quizzes")}</Link>
 <h1>{t("우리 둘, 얼마나 통할까?","Are we on the same wavelength?")}</h1>
 {n<6?<div className={s.panel}>
 <small>{code!==null?t("친구의 선택이 도착했어요","A friend sent their picks"):t("친구 궁합","Friend match")} · {n+1} / 6</small>
 <progress max={6} value={n+1}/>
 <h2 aria-live="polite">{prompts[n][offset]}</h2>
 {[0,1].map(i=><button key={i} onClick={()=>pick(String(i))}>{i?"B":"A"}　{prompts[n][offset+i+1]}</button>)}
 {n>0&&<button onClick={()=>answer(bits.slice(0,-1))}>← {t("이전 질문","Back")}</button>}
 <p>{t("여섯 가지 취향을 비교하는 놀이예요. 이름이나 생년월일은 필요 없어요.","Compare six preferences for fun. No names or dates of birth.")}</p>
 </div>:<div className={s.panel}>
 <small>{t("친구 궁합 · 6문항","Friend match · 6 choices")}</small>
 <h2 aria-live="polite">{other?t("6개 중 "+count+"개가 같아요!",count+" out of 6 matches!"):t("내 선택이 완성됐어요","Your picks are ready")}</h2>
 <p>{other?t("같은 취향은 다음 약속에, 다른 취향은 대화 소재로 써봐요.","Plan around a match and talk about a difference."):t("친구가 아래 링크에서 답하면 친구 화면에 비교 결과가 나와요. 결과를 캡처해서 보내 달라고 해보세요.","Your friend sees the comparison after answering. Ask them to send a screenshot back.")}</p>
 {prompts.map((p,i)=><section key={i}><b>{other?(bits[i]===other[i]?t("같음 · ","Match · "):t("다름 · ","Different · ")):""}{p[offset]}</b><p>{t("나 · ","Me · ")}{p[offset+1+Number(bits[i])]}{other&&<><br/>{t("친구 · ","Friend · ")}{p[offset+1+Number(other[i])]}</>}</p></section>)}
 <p className={s.note}>{t("링크에는 내 선택 6개가 들어 있어요. 링크를 가진 누구나 확인할 수 있어요.","Anyone with the link can read your six choices.")}</p>
 <button className={s.primary} onClick={copy}>{t("내 선택으로 초대 링크 복사","Copy my invite link")}</button>
 <button onClick={async()=>{if(!navigator.share)return copy();try{await navigator.share({title:t("우리 취향은 얼마나 같을까?","How alike are we?"),url});ev("share_click")}catch(e){if((e as Error).name!=="AbortError")await copy()}}}>{t("친구에게 바로 공유","Share invitation")}</button>
 <input aria-label={t("초대 링크","Invite link")} type="text" readOnly value={url} onFocus={e=>e.target.select()}/>
 <StoryCard en={en} quiz="duo" category={t("친구 궁합","Friend match")} animal="dog"
 title={other?t("6개 중 "+count+"개 일치",count+" out of 6 matches"):t("내 취향을 맞혀 봐","Guess my picks")}
 body={other?t("같은 취향은 다음 약속에, 다른 취향은 대화 소재로.","Plan a day around what we love and trade stories about our differences."):t("여섯 번의 선택, 우리는 몇 개나 통할까?","Six tiny decisions. How often would we agree?")}/>
 {en?<RelatedQuizzes current="duo" signal={{target:other?(count>3?"roommate":"empathy"):"impression"}}/>
 :<RelatedTests currentPath="/duo" signal={{target:other?(count>3?"roommate":"empathy"):"impression"}}/>}
 <button onClick={()=>{answer("");message("")}}>{t("다시 해보기","Try again")}</button>
 </div>}
 <p role="status">{msg}</p>
 <Link href={en?"/en/daily":"/daily"}>{t("오늘의 운세도 보기","Read today’s fortune")} →</Link>
 </main>
}
