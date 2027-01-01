"use client";
import ReturnLinks from "@/components/ReturnLinks";
import { Sun, Heart, Coins, Fingerprint, Users, Compass } from "lucide-react";
const marks=[Sun,Heart,Coins,Fingerprint,Users,Compass];
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronRight, Search } from "lucide-react";
import s from "./Hub.module.css";

const groups = [
  ["dragon","사주·운세","Fortune","saju-2027 helper manifest zodiac scent hwagae intuition study"],
  ["rabbit","연애·궁합","Love","ideal-love soulmate flirting love jealousy breakup reconcile spouse"],
  ["pig","재물·소비","Money","money spending gift-sense"],
  ["tiger","성격·심리","Personality","persona impression villain charisma pokerface decision kkondae mbti clutter heist"],
  ["dog","인간관계","Social","cutoff groupchat comfort empathy nunchi secret-keeper drinking roommate battery flags"],
  ["horse","취향·재미","Lifestyle","pastlife joseon-me pet travel korea-match foodie trope soundtrack scent-aura"]
];
type Item={id:string;title:string;icon:string};
function Mark({index}:{index:number}){
  const Icon=marks[index];
  return <Icon aria-hidden size={19} strokeWidth={1.65}/>;
}
function group(id:string){
  const i=groups.findIndex(g=>g[3].split(" ").includes(id));
  return i<0?5:i;
}
export default function Hub({items,english=false}:{items:Item[];english?:boolean}){
  const [active,select]=useState(-1);
  const [query,search]=useState("");
  const lang=english?2:1;
  const base=english?"/en":"";
  const picks=["ideal-love","money","pastlife","persona","flirting","helper"];
  const q=query.trim().toLowerCase().replaceAll(" ","");
  const featured=active===-1&&!q;
  const list=featured?picks.flatMap(id=>items.filter(i=>i.id===id)):
    items.filter(i=>q?(i.title+groups[group(i.id)][lang]).toLowerCase().replaceAll(" ","").includes(q):active===6||group(i.id)===active);
  function choose(i:number){
    select(i);search("");
    if(i===6) document.getElementById("quiz-index")?.scrollIntoView({block:"start"});
  }
  return <main className={s.home}>
    <Link href={base+"/saju-2027"} className={s.hero} data-recommendation="annual">
      <div>
        <small>{english?"KOREAN SAJU   /   YEAR OF THE SHEEP":"정미년 · 붉은 양의 해"}</small>
        <h1>{english?"Your 2027 fortune":"2027 신년운세"}</h1>
        <p>{english?"Which guardian shares your birthday? See what it means for love, money and work.":"내 생일에 깃든 수호령은 누구일까? 올해의 연애운과 재물운, 직장운까지 살펴보세요."}</p>
        <b>{english?"Get my free reading":"무료로 운세 보기"} <ArrowRight size={17}/></b>
      </div>
    </Link>
    <ReturnLinks en={english}/>
      <header id="quiz-index"><h2>{english?"Explore by topic":"무엇이 궁금하세요?"}</h2>
      <button onClick={()=>choose(6)}>{english?"View all":"전체 보기"} · {items.length} <ChevronRight size={15}/></button>
    </header>
    <div className={s.grid}>{groups.map(([animal],i)=>
      <button key={animal} aria-pressed={active===i&&!q} onClick={()=>choose(active===i&&!q?-1:i)}>
        <Mark index={i}/>
        <strong>{groups[i][lang]}</strong>
      </button>)}</div>
    <header>
      <h2 aria-live="polite">{q?(english?"Results":"검색 결과"):featured?(english?"Editor’s picks":"추천 테스트"):active===6?(english?"All quizzes":"전체 테스트"):groups[active][lang]}{!featured&&<small> {list.length}</small>}</h2>
      <label><Search size={16}/><input type="search" value={query} aria-label={english?"Search all":"전체 검색"} placeholder={english?"Search":"테스트 검색"} onChange={e=>{select(-1);search(e.target.value)}}/></label>
    </header>
    <div className={s.list}>{list.map(i=><Link data-recommendation={q?"search":featured?"editors":active===6?"all":"topic"} prefetch={false} key={i.id} href={base+"/"+i.id}>
      <span aria-hidden><Mark index={group(i.id)}/></span><div><small>{groups[group(i.id)][lang]}</small>{i.title}</div><ChevronRight size={18}/>
    </Link>)}</div>
    {!list.length&&<button className={s.more} onClick={()=>choose(6)}>{english?"No matches. Show all quizzes":"검색 결과가 없어요. 전체 보기"}</button>}
    {featured&&<button className={s.more} onClick={()=>choose(6)}>{english?"All quizzes":"테스트 전체 보기"} <ArrowRight size={16}/></button>}
    {!english&&<Link className={s.more} href="/ilju">60갑자 일주 도감 <ArrowRight size={16}/></Link>}
    <Link className={s.more} href={base+"/guide"}>{english?"Learn to read your four pillars":"내 사주 읽는 법 · 일주부터 십성까지"} <ArrowRight size={16}/></Link>
  </main>;
}
