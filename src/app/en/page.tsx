import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { menu } from "./quizzes";
import { Original } from "./original";

const featured = ["ideal-love", "money", "soulmate", "pastlife", "zodiac"];
const sections: [string, "saju" | "relation" | "fun"][] = [
  ["Saju & fortune", "saju"], ["Love & people", "relation"], ["Just for fun", "fun"],
];

export default function Home() {
  return <main className="kmain khome">
    <Original/>
    <section className="khighlights" aria-label="Featured readings">
      <Link className="khero" href="/en/saju-2027">
        <div className="khalo" aria-hidden="true">
          <Image src="/images/animals/dragon.webp" width={228} height={228} priority alt="" />
          <span>✦</span><span>✦</span>
        </div>
        <div className="kintro">
          <p className="kover">Korean astrology</p>
          <h1>2027 Korean <em>Fortune Reading</em></h1>
          <p>Meet your guardian and see what the year holds for love, money and work.</p>
          <strong>Read my fortune <ArrowRight size={18} aria-hidden /></strong>
        </div>
      </Link>
      <div className="kfeatures">{featured.map(id => {
        const q = menu[id];
        return <Link key={id} className="kfeature" href={"/en/" + id}>
          <Image src={"/images/animals/" + q.animal + ".webp"} width={72} height={72} alt=""/>
          <h2>{q.title}</h2>
          <ArrowRight size={18} aria-hidden />
        </Link>;
      })}</div>
    </section>
    <p className="ksummary">{Object.keys(menu).length} free quizzes <span>✦</span> No sign-up <span>✦</span> Shareable cards</p>
    {sections.map(([heading,cat])=>{
      const ids=Object.keys(menu).filter(id=>id !== "saju-2027" && !featured.includes(id) && menu[id].cat===cat);
      return ids.length>0 && <section key={cat} className="ksection">
        <h2 className="kover">{heading} · {ids.length}</h2>
        <div className="kstack">{ids.map(id=>{ const q=menu[id];
          return <Link key={id} className="kentry kmini" href={"/en/"+id}>
            <Image src={"/images/animals/"+q.animal+".webp"} width={64} height={64} alt=""/>
            <div><h3>{q.title}</h3><p>{q.sub}</p></div>
            <ArrowUpRight size={19} aria-hidden/>
          </Link>;})}</div>
      </section>;
    })}
  </main>;
}
