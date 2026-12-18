import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { menu } from "./quizzes";
import { Original } from "./original";

export default function Home() {
  return <main className="kmain">
    <Original/>
    <p className="kover">Korean astrology · 2027</p>
    <h1>What’s written in<br/><em>your birthday?</em></h1>
    <p className="klead">In Korean saju, each day pairs an element with an animal. Discover yours in a minute.</p>
    <div className="kstack">{Object.entries(menu).map(([id,q],i)=>
      <Link key={id} className={"kentry kentry"+i} href={"/en/"+id}>
        <Image src={"/images/animals/"+q.animal+".webp"} width={i===0?152:96} height={i===0?152:96} priority={i===0} alt=""/>
        <div><small>{i===0?"Birth date only":"6 questions"}</small>
        <h2>{q.title}</h2><p>{q.sub}</p>
        {i===0 && <strong>{q.action} <ArrowRight size={17}/></strong>}</div>
        {i!==0 && <ArrowUpRight size={19}/>}
      </Link>)}</div>
      <p className="kfoot">Free · No sign-up · Shareable cards</p>
  </main>;
}
