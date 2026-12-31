import {englishOnly} from "@/lib/pilot";
export const ADSENSE_CLIENT="ca-pub-1150977996356081";
export const info={
 guide:["사주 읽는 법","Reading saju"],
 about:["서비스 소개","About"],
 privacy:["개인정보처리방침","Privacy"],
 terms:["이용약관","Terms"],
 contact:["문의 및 오류 제보","Contact"]
};
export function pageMeta(path:string,en:boolean,title:string,description:string){
 const host="https://www.saju2027.com";
 const ko=host+(path||"/"),english=host+"/en"+path;
 return {title,description,alternates:{canonical:en?english:ko,languages:{ko,en:english}}};
}
export const shareImage={url:"https://www.saju2027.com/og-image-en.jpg",width:1200,height:630,alt:"Korean saju readings for 2027"};
// English quiz landing pages. English exclusives have no Korean page to point search engines to.
export function quizMeta(id:string,title:string,description:string){
 const meta=pageMeta("/"+id,true,title+" | K-Saju.zip",description);
 return englishOnly.includes(id)?{...meta,alternates:{canonical:meta.alternates.canonical}}:meta;
}
