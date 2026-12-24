import {pageMeta} from "@/lib/siteInfo";
export const metadata=pageMeta("/daily",false,"오늘의 운세 · 주간 그래프와 월간 운세 달력 | 사주×심리.zip","일주와 일진으로 보는 오늘의 연애운, 재물운, 직장운과 이번 달 눈여겨볼 세 날을 확인하세요.");
import Daily from "@/components/Daily";
export default function Page(){return <Daily/>}
