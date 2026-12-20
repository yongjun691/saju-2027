"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { relatedIds } from "@/lib/related";
import { menu } from "./quizzes";

export function RelatedQuizzes({ current }: { current: string }) {
  const ids = relatedIds(current, Object.keys(menu));
  return <section className="krelated" aria-label="Try another quiz">
    <h2>What will you discover next?</h2>
    {ids.map(id => <Link key={id} className="kfeature" href={"/en/" + id}>
      <Image src={"/images/animals/" + menu[id].animal + ".webp"} width={52} height={52} alt=""/>
      <span>{menu[id].title}</span>
      <ArrowUpRight size={18} aria-hidden />
    </Link>)}
  </section>;
}
