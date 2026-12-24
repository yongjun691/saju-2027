import InfoPage from "@/components/InfoPage";
import {info,pageMeta} from "@/lib/siteInfo";
const title=info.terms[1];
export const metadata=pageMeta("/terms",true,title+" | K-Saju.zip",title+" · Korean fortune and personality quizzes");
export default function Page(){return <InfoPage id="terms" en={true}/>}
