"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import {quizEvent,trackAffiliateClick} from "@/lib/quiz-events";
import {observeAffiliates} from "@/lib/affiliate-tracking";
import {paths,englishOnly,koreanOnly,koreanPath} from "@/lib/pilot";

export default function Visits(){
  const path=usePathname();
  useEffect(()=>{
    const lang=path.startsWith("/en")?"en":"ko";
    const route=koreanPath(path);
    const id=route.slice(1)||"home";
    if(!paths.includes(route)&&!englishOnly.includes(id)&&!koreanOnly.includes(id))return;
    quizEvent("quiz_visit",id,lang);
    const affiliates=observeAffiliates((event,store,slot,meta)=>{
      // usePathname excludes invite codes, campaign parameters and fragments.
      const fields=lang==="en" && meta ? {...meta,page_path:path} : undefined;
      if(event==="affiliate_click" && fields) trackAffiliateClick(id,store,slot,fields);
      else quizEvent(event,id,lang,store,undefined,slot,fields);
    });
    function click(e:MouseEvent){
      if(!e.isTrusted || (e.type==="auxclick" && e.button!==1))return;
      const a=e.target instanceof Element?e.target.closest("a"):null;
      if(!a)return;
      const u=new URL(a.href,location.href);
      if(u.origin!==location.origin){
        affiliates.click(a);
        return;
      }
      const target=koreanPath(u.pathname).slice(1);
      if(target&&(paths.includes("/"+target)||englishOnly.includes(target)||koreanOnly.includes(target))){
        quizEvent(id==="home"?"home_select":"next_quiz",id,lang,undefined,target,a.dataset.recommendation);
      }
    }
    document.addEventListener("click",click,true);
    document.addEventListener("auxclick",click,true);
    return ()=>{
      affiliates.disconnect();
      document.removeEventListener("click",click,true);
      document.removeEventListener("auxclick",click,true);
    };
  },[path]);
  return null;
}
