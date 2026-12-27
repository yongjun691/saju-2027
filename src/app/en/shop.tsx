"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Gift } from "lucide-react";
import { productSearch, type Market } from "@/lib/amazon";

const reasons:Record<string,string>={
  "saju-2027":"Choose a reminder of your reading or put one goal for 2027 on your calendar.",
  money:"Try a weekly budget check to see which spending habits match your result.",
  study:"Use this as a small cue to start the study routine in your result.",
  "ideal-love":"Turn your result into a conversation about what you each enjoy.",
  daily:"Choose a reminder of today’s theme, or write down one thing to try.",
  roommate:"Use your result as a starting point for setting up a shared space.",
  travel:"Match what you pack to the way you like to travel.",
  soulmate:"Get to know each other with a new question on your next date.",
};
const complements:Record<string,string>={
 daily:"daily reflection journal", money:"weekly budget journal", spending:"cash envelope organizer", "night-owl":"adjustable sleep mask", pet:"pet photo frame", travel:"packing cubes", "ideal-love":"conversation starter cards", soulmate:"date night cards", flirting:"pocket perfume atomizer", pastlife:"Korean folk art notebook", "saju-2027":"2027 weekly planner", manifest:"guided journal", recharge:"reading pillow", foodie:"recipe journal", helper:"thank you card set", groupchat:"party card game", persona:"reflection journal"
};
export function Picks({items,quiz}:{items:string[];quiz:string}) {
  const [market,setMarket] = useState<Market|null>(null);
  useEffect(()=>{
    const ac = new AbortController();
    fetch("/api/market",{cache:"no-store", signal:ac.signal})
      .then(r=>r.ok ? r.json() : null)
      .then(data=>{if(data?.market && !ac.signal.aborted)setMarket(data.market);})
      .catch(()=>{ /* Recommendations remain useful without a retailer. */ });
    return ()=>ac.abort();
  },[]);
  const extra=complements[quiz];
  const picks=items.length===1&&extra&&extra.toLowerCase()!==items[0].toLowerCase()?[...items,extra]:items;
  return <aside className="kpicks">
    <small><Gift size={15}/> {picks.length===1?"Your lucky pick":"Gift ideas for this result"}</small>
    {market && <p>As an Amazon Associate I earn from qualifying purchases.</p>}
    {reasons[quiz] && <p>{reasons[quiz]}</p>}
    {picks.map((item,i)=><div key={item}><b>{item}</b>
      {market && <a href={productSearch(market,item)} target="_blank" rel="sponsored noopener" referrerPolicy="origin"
        data-store={"amazon_"+market.country} data-slot={quiz==="gift"?"gift_"+(i+1):i===0?"result":"extra"}>
        Search {market.host.slice(4)} (paid link) <ArrowUpRight size={16}/></a>}
      </div>)}
  </aside>;
}
