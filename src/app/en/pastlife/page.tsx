import { quizMeta } from "@/lib/siteInfo";
import QuizScreen from "../screen";
export const metadata = quizMeta("pastlife", "Your Past Life in Korea",
  "Step into old Korea. Six choices reveal the job you held and the talent you kept. Free, no sign-up.");
export default function Page(){ return <QuizScreen quiz="pastlife"/>; }
