import InfoPage from "@/components/InfoPage";
import {info,pageMeta} from "@/lib/siteInfo";
const title=info.about[1];
export const metadata=pageMeta("/about",true,title+" | K-Saju.zip",title+" · Korean fortune and personality quizzes");
export default function Page(){return <InfoPage id="about" en={true}/>}
