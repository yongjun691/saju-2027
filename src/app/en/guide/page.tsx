import InfoPage from "@/components/InfoPage";
import {info,pageMeta} from "@/lib/siteInfo";
const title=info.guide[1];
export const metadata=pageMeta("/guide",true,title+" | K-Saju.zip",title+" · Korean fortune and personality quizzes");
export default function Page(){return <InfoPage id="guide" en={true}/>}
