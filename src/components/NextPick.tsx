import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import css from "./NextPick.module.css";

export default function NextPick({href,title,why,en=false}:{href:string;title:string;why:string;en?:boolean}) {
  return <Link href={href} prefetch={false} className={css.pick} data-recommendation="primary">
    <span className={css.label}><Sparkles size={15} aria-hidden />{en ? "Picked for you" : "나를 위한 다음 테스트"}</span>
    <span className={css.title}>{title}</span>
    <span className={css.why}>{why}</span>
    <span className={css.action}>{en ? "Take the quiz" : "이어서 해보기"} <ArrowRight size={16} aria-hidden /></span>
  </Link>;
}
