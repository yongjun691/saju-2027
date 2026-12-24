import {pageMeta} from "@/lib/siteInfo";
export const metadata=pageMeta("",true,"Korean Saju & Free Personality Quizzes | K-Saju.zip","Explore daily readings, friendship matches and Korean personality tests.");
import { menu } from "./quizzes";
import { Original } from "./original";
import Hub from "@/components/Hub";

export default function Home(){
  const items=Object.entries(menu).map(([id,q])=>({id,title:q.title,icon:""}));
  return <><Original/><Hub english items={items}/></>;
}
