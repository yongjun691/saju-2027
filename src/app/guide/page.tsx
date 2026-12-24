import InfoPage from "@/components/InfoPage";
import {info,pageMeta} from "@/lib/siteInfo";
const title=info.guide[0];
export const metadata=pageMeta("/guide",false,title+" | 사주×심리.zip",title+" · 무료 사주와 심리 테스트");
export default function Page(){return <InfoPage id="guide" en={false}/>}
