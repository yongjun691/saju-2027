"use client";
import StoryCard from "@/components/StoryCard";
import { RelatedQuizzes } from "../related";
import { useState } from "react";
import { Picks } from "../shop";
import { quizEvent } from "@/lib/quiz-events";

const ideas = {
  "Quiet evenings":["Chamomile tea sampler","Silk sleep mask","Soft reading blanket","Bedside lamp","Ceramic teapot"],
  "Fresh scents":["White musk hand cream","Scented sachets","Lavender candle","Reed diffuser","Discovery perfume set"],
  "A tidy desk":["Pocket notebook","Metal pen","Wooden organizer","Leather desk mat","Adjustable reading lamp"],
  "Weekend trips":["Travel pouch","Luggage tag","Travel journal","Insulated bottle","Canvas weekender bag"],
  "Little treats":["Chocolate sampler","Tea biscuits","Coffee dripper","Ceramic mug set","Hand grinder"],
};
export default function Gifts(){
  const [interest,setInterest]=useState<keyof typeof ideas>("Fresh scents");
  const [size,setSize]=useState(0);
  const [picks,setPicks]=useState<string[]>([]);
  return <main className="kmain"><p className="kover">Gift finder</p><h1>Make it personal.</h1>
    <p className="klead">Start with one thing they love. We’ll suggest three gifts.</p>
    <div className="kbox">
      <label>What do they enjoy?<select value={interest} onChange={e=>{setInterest(e.target.value as keyof typeof ideas);setPicks([]);}}>
        {Object.keys(ideas).map(k=><option key={k}>{k}</option>)}</select></label>
      <label>What’s the occasion?<select value={size} onChange={e=>{setSize(Number(e.target.value));setPicks([]);}}>
        {["Just because","Birthday","Something special"].map((t,i)=><option key={t} value={i}>{t}</option>)}</select></label>
      <button className="kcta" onClick={()=>{setPicks(ideas[interest].slice(size,size+3));quizEvent("result_view","gift","en");}}>Find three gifts</button>
    </div>
    {picks.length>0 && <div aria-live="polite"><Picks items={picks} quiz="gift"/></div>}
    {picks.length>0 && <StoryCard en quiz="gift" category="Gift finder" title={interest} body={picks.join(" · ")} animal="rabbit"/>}
    {picks.length>0 && <RelatedQuizzes current="gift" signal={{target:{"Fresh scents":"scent","A tidy desk":"clutter","Quiet evenings":"recharge","Weekend trips":"travel","Little treats":"foodie"}[interest]}}/>}
    </main>;
}
