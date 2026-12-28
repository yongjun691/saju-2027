import { quizMeta } from "@/lib/siteInfo";
import Duo from "@/components/Duo";
export const metadata = quizMeta("duo", "Friend match",
  "Answer six quick questions with a friend and see how many choices you share. Free, no sign-up.");
export default function Page(){return <Duo en/>}
