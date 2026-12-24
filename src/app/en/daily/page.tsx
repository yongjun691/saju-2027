import {pageMeta} from "@/lib/siteInfo";
export const metadata=pageMeta("/daily",true,"Daily fortune & monthly calendar | K-Saju.zip","Read your day pillar, love and money advice and explore the month.");
import Daily from "@/components/Daily";
export default function Page(){return <Daily en/>}
