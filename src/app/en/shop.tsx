"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Gift } from "lucide-react";
import { productSearch, type Market } from "@/lib/amazon";

import type { SajuResult } from "@/lib/saju";
import { paidLink } from "@/utils/affiliateLink";
import { giftSignals } from "@/lib/gift-signals";
import { AmazonRecommendationSection } from "@/components/AmazonRecommendationSection";

const complements:Record<string,string>={
 daily:"daily reflection journal", money:"weekly budget journal", spending:"cash envelope organizer", "night-owl":"adjustable sleep mask", pet:"pet photo frame", travel:"packing cubes", "ideal-love":"conversation starter cards", soulmate:"date night cards", flirting:"pocket perfume atomizer", pastlife:"Korean folk art notebook", "saju-2027":"2027 weekly planner", manifest:"guided journal", recharge:"reading pillow", foodie:"recipe journal", helper:"thank you card set", groupchat:"party card game", persona:"reflection journal"
};
export function useAmazonMarket() {
  const [market,setMarket] = useState<Market|null>(null);
  useEffect(()=>{
    const ac = new AbortController();
    fetch("/api/market",{cache:"no-store", signal:ac.signal})
      .then(r=>r.ok ? r.json() : null)
      .then(data=>{if(data?.market && !ac.signal.aborted)setMarket(data.market);})
      .catch(()=>{ /* Recommendations remain useful without a retailer. */ });
    return ()=>ac.abort();
  },[]);
  return market;
}

export function Picks({items,quiz,day,profile}:{
  items: string[];
  quiz: string;
  day?: SajuResult | null;
  profile?: readonly string[];
}) {
  const market=useAmazonMarket();
  const extra=complements[quiz];
  const picks=items.length===1&&extra&&extra.toLowerCase()!==items[0].toLowerCase()?[...items,extra]:items;
  const signals = giftSignals(profile ?? (day ? [day.yearGapja, day.monthGapja, day.dayGapja] : []));
  return <AmazonRecommendationSection {...signals} market={market} searchItems={picks} />;
}

export function GiftSearch({picks,market}:{picks:readonly string[];market:Market|null}) {
  return <aside className="kpicks" aria-label="Your three gift ideas">
    <small><Gift size={15}/> Three ideas for them</small>
    {market && <p>Paid links · I may earn a commission if you shop through these links.</p>}
    {picks.map((item,i)=><div key={item}><b>{item}</b>
      {market && <a href={productSearch(market,item)} {...paidLink}
        aria-label={"Search Amazon for "+item+" (paid link)"}
        data-item-id={["finder-first","finder-second","finder-third"][i]}
        data-store={"amazon_"+market.country} data-slot={"gift_"+(i+1)}>
        Search {market.host.slice(4)} (paid link) <ArrowUpRight aria-hidden size={16}/></a>}
      </div>)}
    {market && <p>As an Amazon Associate I earn from qualifying purchases.{" "}
      <Link className="underline underline-offset-4" href="/en/affiliate-disclosure">Affiliate disclosure</Link></p>}
  </aside>;
}
