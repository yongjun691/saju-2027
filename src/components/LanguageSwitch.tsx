"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { Globe2, ChevronDown } from "lucide-react";
import { englishRoutes, koreanPath } from "@/lib/pilot";

type Props = { locale: "ko" | "en" };

function Options({ locale }: Props) {
  const search = useSearchParams();
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const en = locale === "en";
  const exclusive = englishRoutes.includes(koreanPath(path).slice(1));
  useEffect(() => {
    const el = menu.current;
    function close(e: PointerEvent) {
      if (el && !el.contains(e.target as Node)) el.open = false;
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  function keepPair(e:React.MouseEvent<HTMLAnchorElement>){
    if(koreanPath(path)==="/duo" && /^#pair=\d{1,2}$/.test(location.hash))e.currentTarget.hash=location.hash;
  }
  function url(lang: string) {
    const params = new URLSearchParams();
    for (const [key, value] of search) {
      if (/^(utm_\w+|from|match)$/i.test(key)) params.append(key, value);
    }
    params.set("lang", lang);
    return path + "?" + params.toString();
  }

  return <details key={path} ref={menu} className="locale-switch"
    onKeyDown={e => {
      if (e.key === "Escape" && menu.current) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    }}
    onBlur={e => {
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) e.currentTarget.open = false;
    }}>
    <summary aria-label={en ? "Change language" : "언어 변경"}>
      <Globe2 size={16} aria-hidden />{en ? "English" : "한국어"}<ChevronDown size={14} aria-hidden />
    </summary>
    <div>
      <a onClick={keepPair} lang="ko" href={url("ko")}>{exclusive ? "한국어 홈" : "한국어"}</a>
      <a onClick={keepPair} lang="en" href={url("en")}>English</a>
      <a onClick={keepPair} href={url("auto")}>{en ? "Use browser language" : "브라우저 언어 사용"}</a>
    </div>
  </details>;
}

export function LanguageSwitch({ locale }: Props) {
  return <Suspense fallback={<span>{locale === "en" ? "English" : "한국어"}</span>}>
    <Options locale={locale} />
  </Suspense>;
}
