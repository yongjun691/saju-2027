"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import {quizEvent} from "@/lib/quiz-events";
import {paths,englishOnly,koreanOnly,koreanPath} from "@/lib/pilot";
export default function Visits(){
 const path=usePathname();
 useEffect(()=>{
  const lang=path.startsWith("/en")?"en":"ko";
  const route=koreanPath(path);
  const id=route.slice(1)||"home";
  if(!paths.includes(route)&&!englishOnly.includes(id)&&!koreanOnly.includes(id))return;
  quizEvent("quiz_visit",id,lang);
  function click(e:MouseEvent){
   const a=e.target instanceof Element?e.target.closest("a"):null;
   if(!a||!e.isTrusted)return;
   const u=new URL(a.href,location.href);
   if(u.hostname==="gift-link.kakao.com"||u.hostname==="link.coupang.com"){
     quizEvent("affiliate_click",id,lang,u.hostname==="gift-link.kakao.com"?"kakao":"coupang");
   }else if(u.origin===location.origin){
     const target=koreanPath(u.pathname).slice(1);
     if(target&&(paths.includes("/"+target)||englishOnly.includes(target)||koreanOnly.includes(target))){
       quizEvent(id==="home"?"home_select":"next_quiz",id,lang,undefined,target);
     }
   }
  }
  const seen=new WeakSet<Element>();
  const observer=new IntersectionObserver(entries=>entries.forEach(x=>{
    if(x.intersectionRatio>=.5&&!seen.has(x.target)){
      seen.add(x.target);quizEvent("banner_view",id,lang,"coupang");
    }
  }),{threshold:.5});
  function watch(){document.querySelectorAll("iframe[src^='https://ads-partners.coupang.com/']").forEach(el=>observer.observe(el))}
  const mo=new MutationObserver(watch);mo.observe(document.body,{childList:true,subtree:true});watch();
  document.addEventListener("click",click,true);document.addEventListener("auxclick",click,true);
  return ()=>{mo.disconnect();observer.disconnect();document.removeEventListener("click",click,true);document.removeEventListener("auxclick",click,true)};
 },[path]);
 return null;
}
