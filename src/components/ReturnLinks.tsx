import Link from "next/link";
import {ChevronRight} from "lucide-react";
import css from "./Return.module.css";
export default function ReturnLinks({en=false}:{en?:boolean}){
 const path=en?"/en":"";
 return <div className={css.shortcuts}>
 <Link href={path+"/daily"}><div>{en?"Daily fortune":"오늘의 운세"}<span>{en?"Love, money & a lucky color":"연애·재물운과 행운의 색"}</span></div><ChevronRight size={18}/></Link>
 <Link href={path+"/duo"}><div>{en?"Friend match":"친구와 궁합 보기"}<span>{en?"Compare six choices":"같은 질문에 우린 몇 개나 통할까?"}</span></div><ChevronRight size={18}/></Link>
 </div>
}
