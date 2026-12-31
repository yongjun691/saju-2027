import FortuneBanner from "../FortuneBanner";
import InfoPage from "@/components/InfoPage";
import {info,pageMeta} from "@/lib/siteInfo";
const title=info.privacy[1];
export const metadata=pageMeta("/privacy",true,title+" | K-Saju.zip",title+" · Korean fortune and personality quizzes");
export default function Page(){return <><InfoPage id="privacy" en={true}/><FortuneBanner settings /></>}
