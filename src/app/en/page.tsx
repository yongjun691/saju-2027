import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { menu } from "./quizzes";
import { Original } from "./original";

const featured = ["saju-2027", "pastlife", "flirting"];
const sections: [string, "saju" | "relation" | "fun"][] = [
  ["Saju & fortune", "saju"], ["Love & people", "relation"], ["Just for fun", "fun"],
];

export default function Home() {
  return <main className="kmain">
    <Original/>
    <p className="kover">Korean astrology · 2027</p>
    <h1>What’s written in<br/><em>your birthday?</em></h1>
    <p className="klead">In Korean saju, each day pairs an element with an animal. Discover yours in a minute.</p>
    <div className="kstack">{featured.map((id,i)=>{ const q=menu[id];
      return <Link key={id} className={"kentry kentry"+i} href={"/en/"+id}>
        <Image src={"/images/animals/"+q.animal+".webp"} width={i===0?152:96} height={i===0?152:96} priority={i===0} alt=""/>
        <div><small>{i===0?"Birth date only":"6 questions"}</small>
        <h2>{q.title}</h2><p>{q.sub}</p>
        {i===0 && <strong>{q.action} <ArrowRight size={17}/></strong>}</div>
        {i!==0 && <ArrowUpRight size={19}/>}
      </Link>;})}</div>
    {sections.map(([heading,cat])=>{
      const ids=Object.keys(menu).filter(id=>!featured.includes(id) && menu[id].cat===cat);
      return ids.length>0 && <section key={cat} className="ksection">
        <p className="kover">{heading} · {ids.length}</p>
        <div className="kstack">{ids.map(id=>{ const q=menu[id];
          return <Link key={id} className="kentry kmini" href={"/en/"+id}>
            <Image src={"/images/animals/"+q.animal+".webp"} width={64} height={64} alt=""/>
            <div><h2>{q.title}</h2><p>{q.sub}</p></div>
            <ArrowUpRight size={19}/>
          </Link>;})}</div>
      </section>;
    })}
    <p className="kfoot">{Object.keys(menu).length} free quizzes · No sign-up · Shareable cards</p>
  </main>;
}
