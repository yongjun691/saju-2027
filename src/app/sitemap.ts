import type { MetadataRoute } from "next";
import { ILJU_DB } from "@/data/iljuData";
import {paths,englishOnly,koreanOnly,englishPath} from "@/lib/pilot";
export default function sitemap(): MetadataRoute.Sitemap {
 const routes=[...paths,...paths.map(englishPath),...englishOnly.map(x=>"/en/"+x),...koreanOnly.map(x=>"/"+x),...Object.keys(ILJU_DB).map(x=>"/ilju/"+encodeURIComponent(x))];
 return [...new Set(routes)].map(path=>({url:"https://www.saju2027.com"+path}));
}
