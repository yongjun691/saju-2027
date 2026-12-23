import { menu } from "./quizzes";
import { Original } from "./original";
import Hub from "@/components/Hub";

export default function Home(){
  const items=Object.entries(menu).map(([id,q])=>({id,title:q.title,icon:""}));
  return <><Original/><Hub english items={items}/></>;
}
