"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {info} from "@/lib/siteInfo";
import {useConsent} from "./Consent";
export default function SiteFooter(){
 const en=usePathname().startsWith("/en");
 const {openSettings}=useConsent();
 return <footer lang={en?"en":"ko"} className="mx-auto max-w-3xl text-center px-4 py-10 text-sm text-slate-300">
 <nav className="flex flex-wrap justify-center gap-x-5 gap-y-3">{Object.entries(info).map(([slug,title])=><a className="hover:underline" key={slug} href={(en?"/en/":"/")+slug}>{title[+en]}</a>)}
 {en && <Link className="hover:underline" href="/en/affiliate-disclosure">Affiliate disclosure</Link>}
 <button type="button" className="hover:underline cursor-pointer" onClick={openSettings}>{en?"Cookie Settings":"쿠키 설정"}</button>
 </nav>
 <p className="mt-5 text-xs text-slate-400">{en?"K-Saju.zip · For entertainment and reflection":"사주×심리.zip · 재미로 즐기는 운세와 심리 테스트"}</p>
 </footer>
}
