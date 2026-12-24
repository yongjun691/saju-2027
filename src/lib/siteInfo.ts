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
