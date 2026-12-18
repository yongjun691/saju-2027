"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Languages, Sparkles } from "lucide-react";
import { koreanPath } from "@/lib/pilot";

export function EnglishNav() {
  const path = usePathname();
  useEffect(()=>{
    const root = document.documentElement;
    const old = root.lang;
    root.lang="en";
    return () => {root.lang=old;};
  },[]);
  return <header className="knav">
    <Link href="/en" className="ksbrand"><Sparkles size={21} aria-hidden/> K-Saju.zip</Link>
    <div><Link href="/en/gift">Gift finder</Link>
    <a href={koreanPath(path)+"?lang=ko"} lang="ko"><Languages size={15} aria-hidden/>한국어</a></div>
  </header>;
}
