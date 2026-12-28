"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { ArrowRight, Check, Copy, Droplets, Flame, Gem, Leaf, Mountain, Sparkles } from "lucide-react";
import StoryCard from "@/components/StoryCard";
import { GiftCards } from "@/components/AmazonRecommendationSection";
import { RelatedQuizzes } from "../related";
import { GiftSearch, useAmazonMarket } from "../shop";
import { quizEvent } from "@/lib/quiz-events";
import { collectionFor, collections, type Collection } from "./collections";
import { giftArt } from "./art";
import styles from "./gift.module.css";

const icons = { Wood: Leaf, Fire: Flame, Earth: Mountain, Metal: Gem, Water: Droplets };
const tabs = [
  { group: "element", title: "Five Elements", first: "element-wood" },
  { group: "zodiac", title: "Zodiac", first: "zodiac-rat" },
  { group: "budget", title: "Under $30", first: "budget-friend" },
] as const;

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}
const readHash = () => window.location.hash;
const initialHash = () => "";

function writeSelection(key: string) {
  window.location.hash = key;
}

function CollectionPicker({ current }: { current: Collection }) {
  const { group, key } = current;
  function switchTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowRight" ? (index+1)%tabs.length
      : event.key === "ArrowLeft" ? (index+tabs.length-1)%tabs.length
      : event.key === "Home" ? 0 : event.key === "End" ? tabs.length-1 : -1;
    if (next < 0) return;
    event.preventDefault();
    if (tabs[next].group !== group) writeSelection(tabs[next].first);
    document.getElementById("tab-" + tabs[next].group)?.focus();
  }

  return <>
    <div role="tablist" aria-label="Browse gifts" className={styles.tabs}>
      {tabs.map((tab, i) => <button type="button" role="tab" id={"tab-" + tab.group} key={tab.group}
        aria-selected={group === tab.group} aria-controls="gift-ideas" tabIndex={group === tab.group ? 0 : -1}
        onKeyDown={event=>switchTab(event, i)}
        onClick={()=>{if (group !== tab.group) writeSelection(tab.first);}}>{tab.title}</button>)}
    </div>
    <div role="group" className={styles.options} data-mode={group}
      aria-label={group === "element" ? "Choose an element" : group === "zodiac" ? "Choose a birth-year animal" : "Choose a recipient"}>
      {collections.filter(item=>item.group === group).map(item=>{
        const Icon = item.element && icons[item.element];
        return <button type="button" key={item.key} aria-pressed={key === item.key} data-tone={item.element}
          onClick={()=>writeSelection(item.key)}>
          {Icon && <Icon size={20} strokeWidth={1.7} aria-hidden/>}
          {item.sign && <Image src={"/images/animals/"+item.sign.toLowerCase()+".webp"} width={47} height={47} alt=""/>}
          {item.label}
        </button>;
      })}
    </div>
  </>;
}

function GiftNote({ note }: { note: string }) {
  const [status, update] = useState<"ready"|"copied"|"manual">("ready");
  async function copy() {
    try {
      await navigator.clipboard.writeText(note);
      update("copied");
    } catch {
      update("manual");
    }
  }
  return <div className={styles.note}>
    <div>
      <p className={styles.kicker}>For the card</p>
      <blockquote>{note}</blockquote>
    </div>
    <button type="button" onClick={copy} aria-live="polite">
      {status === "copied" ? <Check size={16} aria-hidden/> : <Copy size={16} aria-hidden/>}
      {status === "copied" ? "Copied" : "Copy note"}
    </button>
    {status === "manual" && <p role="status">Select the note above to copy it on your device.</p>}
  </div>;
}

const ideas = {
  "Quiet evenings":["Chamomile tea sampler","Silk sleep mask","Soft reading blanket","Bedside lamp","Ceramic teapot"],
  "Fresh scents":["White musk hand cream","Scented sachets","Lavender candle","Reed diffuser","Discovery perfume set"],
  "A tidy desk":["Pocket notebook","Metal pen","Wooden organizer","Leather desk mat","Adjustable reading lamp"],
  "Weekend trips":["Travel pouch","Luggage tag","Travel journal","Insulated bottle","Canvas weekender bag"],
  "Little treats":["Chocolate sampler","Tea biscuits","Coffee dripper","Ceramic mug set","Hand grinder"],
};

export default function Gifts(){
  const market = useAmazonMarket();
  const current = collectionFor(useSyncExternalStore(subscribe, readHash, initialHash));
  const [interest,setInterest]=useState<keyof typeof ideas>("Fresh scents");
  const [size,setSize]=useState(0);
  const [picks,setPicks]=useState<string[]>([]);
  return <main className={styles.page}>
    <header className={styles.hero}>
      <div>
        <p className={styles.kicker}><Sparkles size={15} aria-hidden/> Korean gift guide</p>
        <h1>A little luck,<br/><em>wrapped for them.</em></h1>
        <p className={styles.intro}>Pick an element, a birth-year animal or a budget. Get three gift ideas and a note for the card.</p>
      </div>
      <Image src="/images/saju-bojagi.svg" width={370} height={252} alt="" unoptimized loading="eager"/>
    </header>
    <CollectionPicker current={current}/>
    <section role="tabpanel" id="gift-ideas" aria-labelledby={"tab-" + current.group} tabIndex={0}>
      <div className={styles.row}>
        <h2 aria-live="polite" aria-atomic="true">{current.title}</h2>
        {current.group === "element" && <Link href="/en/saju-2027">Find my element <ArrowRight size={14} aria-hidden/></Link>}
        {current.group === "zodiac" && <Link href="/en/zodiac">Find my animal <ArrowRight size={14} aria-hidden/></Link>}
      </div>
      {current.group === "budget" && <div className={styles.budget}>
        <p><strong>Planning to spend under US$30?</strong> Choose one idea and add a personal touch.
          This is a suggested budget. Check the current price and delivery costs before you decide.</p>
        <p>{current.detail}</p>
      </div>}
      <GiftCards placement={current.group} products={current.products} sign={current.sign}
        element={current.element} market={market} renderArt={giftArt}/>
      <GiftNote key={current.key} note={current.note}/>
    </section>

    <section className={styles.finder} aria-labelledby="finder-title">
      <p className={styles.kicker}>Gift finder</p>
      <h2 id="finder-title">What do they love?</h2>
      <p className={styles.intro}>Try their favorite pastime and the occasion for three more ideas.</p>
      <div className={styles.form}>
        <label>What do they enjoy?<select value={interest} onChange={e=>{setInterest(e.target.value as keyof typeof ideas);setPicks([]);}}>
          {Object.keys(ideas).map(k=><option key={k}>{k}</option>)}</select></label>
        <label>What’s the occasion?<select value={size} onChange={e=>{setSize(Number(e.target.value));setPicks([]);}}>
          {["Just because","Birthday","Something special"].map((t,i)=><option key={t} value={i}>{t}</option>)}</select></label>
        <button type="button" className="kcta" onClick={()=>{setPicks(ideas[interest].slice(size,size+3));quizEvent("result_view","gift","en");}}>
          Find three gifts <ArrowRight aria-hidden size={16}/>
        </button>
      </div>
      <div aria-live="polite">{picks.length > 0 && <GiftSearch market={market} picks={picks}/>}</div>
      {market && !picks.length && <p className={styles.fine}>Some links may earn me a commission.{" "}
        <Link href="/en/affiliate-disclosure">How affiliate links work</Link></p>}
      {picks.length>0 && <StoryCard en quiz="gift" category="Gift finder" title={interest} body={picks.join(" · ")} animal="rabbit"/>}
      {picks.length>0 && <RelatedQuizzes current="gift" signal={{target:{"Fresh scents":"scent","A tidy desk":"clutter","Quiet evenings":"recharge","Weekend trips":"travel","Little treats":"foodie"}[interest]}}/>}
    </section>
  </main>;
}
