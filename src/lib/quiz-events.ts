import { sendGAEvent } from "@next/third-parties/google";
import type { AffiliateMeta } from "./affiliate-tracking";

type AffiliateFields = AffiliateMeta & { page_path: string };
export function trackAffiliateClick(quiz:string, store:string, slot:string, fields:AffiliateFields) {
  quizEvent("affiliate_click",quiz,"en",store,undefined,slot,fields);
}

type EventName="story_open"|"story_save"|"story_share"|"story_link"|"daily_checkin"|"daily_calendar"|"tomorrow_preview"|"test_start"|"test_complete"|"result_view"|"share_click"|"card_save"|"affiliate_view"|"affiliate_click"|"invite_open"|"invite_copy"|"daily_return"|"period_select"|"quiz_visit"|"home_select"|"next_quiz"|"banner_view"|"recommendation_view"|"ad_slot_view";
export function quizEvent(event:EventName,quiz:string,locale:"ko"|"en",store?:string,destination?:string,placement?:string,fields?:AffiliateFields){
 if(!process.env.NEXT_PUBLIC_GA_ID)return;
 const send=()=>sendGAEvent("event",event,{quiz_id:quiz,quiz_language:locale,...fields,...(placement?{placement}:{}),...(store?{store}:{}),...(destination?{next_quiz_id:destination}:{})});
 let tries=0;
 function deliver(){
   if("dataLayer" in window)send();
   else if(++tries<30)window.setTimeout(deliver,100);
 }
 deliver();
}
