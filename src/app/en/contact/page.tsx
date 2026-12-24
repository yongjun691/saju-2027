import InfoPage from "@/components/InfoPage";
import {info,pageMeta} from "@/lib/siteInfo";
const title=info.contact[1];
export const metadata=pageMeta("/contact",true,title+" | K-Saju.zip",title+" · Korean fortune and personality quizzes");
export default function Page(){return <InfoPage id="contact" en={true}/>}
