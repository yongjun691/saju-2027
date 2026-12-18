"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Gift } from "lucide-react";
import { productSearch, type Market } from "@/lib/amazon";
import { quizEvent } from "@/lib/quiz-events";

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
  return <aside className="kpicks">
    <small><Gift size={15}/> {items.length===1?"Your lucky pick":"Three gift ideas"}</small>
    {market && <p>As an Amazon Associate I earn from qualifying purchases.</p>}
    {items.map(item=><div key={item}><b>{item}</b>
      {market && <a href={productSearch(market,item)} target="_blank" rel="sponsored noopener" referrerPolicy="origin"
        onClick={()=>quizEvent("affiliate_click",quiz,"en",market.country)}>
        Search {market.host.slice(4)} (paid link) <ArrowUpRight size={16}/></a>}
      </div>)}
  </aside>;
}
