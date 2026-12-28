import { quizMeta } from "@/lib/siteInfo";
import QuizScreen from "../screen";
export const metadata = quizMeta("saju-2027", "2027 Korean Fortune Reading",
  "Meet your day guardian and read your 2027 love, money and career fortunes with Korean saju. Free, no sign-up.");
export default function Page(){ return <QuizScreen quiz="saju-2027"/>; }
