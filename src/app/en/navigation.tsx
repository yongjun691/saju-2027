"use client";
import Link from "next/link";
import { useEffect } from "react";
import { Sparkles } from "lucide-react";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export function EnglishNav() {
  useEffect(()=>{
    const root = document.documentElement;
    const old = root.lang;
    root.lang="en";
    return () => {root.lang=old;};
  },[]);
  return <header className="knav">
    <Link href="/en" className="ksbrand"><Sparkles size={21} aria-hidden/> K-Saju.zip</Link>
    <div><Link href="/en/gift">Gift finder</Link>
    <LanguageSwitch locale="en" /></div>
  </header>;
}
