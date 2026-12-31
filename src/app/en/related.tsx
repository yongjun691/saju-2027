"use client";
import FortuneBanner from "./FortuneBanner";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nextTests, type Signal } from "@/lib/related";
import NextPick from "@/components/NextPick";
import { menu } from "./quizzes";

export function RelatedQuizzes({ current,signal }: { current:string;signal?:Signal }) {
  const {ids:[first,...more],why} = nextTests(current,Object.keys(menu),signal,true);
  return <><section className="krelated" aria-label="Try another quiz">
    <NextPick href={"/en/"+first} title={menu[first].title} why={why} en/>
    {more.map(id => <Link key={id} className="kfeature" href={"/en/" + id} data-recommendation="secondary">
      <Image src={"/images/animals/" + menu[id].animal + ".webp"} width={52} height={52} alt=""/>
      <span>{menu[id].title}</span>
      <ArrowUpRight size={18} aria-hidden />
    </Link>)}
  </section>
    <FortuneBanner key={current} />
  </>;
}
