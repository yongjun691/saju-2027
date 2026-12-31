"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { quizEvent } from "@/lib/quiz-events";
import FortuneBanner from "./FortuneBanner";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nextTests, type Signal } from "@/lib/related";
import NextPick from "@/components/NextPick";
import { menu } from "./quizzes";

export function RelatedQuizzes({ current,signal,children }: { current:string;signal?:Signal;children?:ReactNode }) {
  const {ids:[first,...more],why} = nextTests(current,Object.keys(menu),signal,true);
  const section = useRef<HTMLElement>(null);
  const destinations = [first,...more].join(",");
  useEffect(() => {
    if (!section.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.5 || !entry.isIntersecting) continue;
        const link = entry.target as HTMLAnchorElement;
        observer.unobserve(link);
        const id = link.pathname.split("/")[2];
        if (id && destinations.split(",").includes(id))
          quizEvent("recommendation_view",current,"en",undefined,id,link.dataset.recommendation);
      }
    }, {threshold:0.5});
    section.current.querySelectorAll("a[data-recommendation]").forEach(link=>observer.observe(link));
    return () => observer.disconnect();
  },[current,destinations]);
  return <><section ref={section} aria-label="Explore your results">
    <div className="krelated"><NextPick href={"/en/"+first} title={menu[first].title} why={why} en/></div>
    {children}
    <div className="krelated">
    <h2>More quizzes to try</h2>
    {more.map(id => <Link key={id} className="kfeature" href={"/en/" + id} data-recommendation="secondary">
      <Image src={"/images/animals/" + menu[id].animal + ".webp"} width={52} height={52} alt=""/>
      <span>{menu[id].title}</span>
      <ArrowUpRight size={18} aria-hidden />
    </Link>)}
    </div>
  </section>
    <FortuneBanner key={current} quiz={current} />
  </>;
}
