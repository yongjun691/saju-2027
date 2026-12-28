import Link from "next/link";
import type { Metadata } from "next";
import { shareImage } from "@/lib/siteInfo";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";

const title = "Affiliate Disclosure | K-Saju.zip";
const description = "How K-Saju.zip earns commissions on Amazon links, selects gift ideas and measures link activity.";
const canonical = "https://www.saju2027.com/en/affiliate-disclosure";
export const metadata: Metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: "K-Saju.zip", type: "website", locale: "en_US", images: [shareImage] },
};

export default function AffiliateDisclosure() {
  return <main className="kmain">
    <p className="kover flex items-center gap-2"><ShieldCheck size={16} aria-hidden/> K-Saju.zip</p>
    <h1>Affiliate disclosure</h1>
    <p className="klead">You can read your results, explore gifts and use the quizzes for free. Shopping is always optional.</p>
    <div className="knotice">
      <strong className="text-amber-200">As an Amazon Associate I earn from qualifying purchases.</strong>
      <p className="mt-2">If you follow a paid link and make a qualifying purchase, I may receive a commission. You don’t pay an extra fee for using the link.</p>
    </div>
    <div className="kbox">
      <section>
        <h2 className="text-2xl">Which links are paid?</h2>
        <p>Look for “Paid links” or “paid link” near Amazon buttons. Some buttons open a specific item. Others open search results so you can compare options. These links open Amazon in a new tab.</p>
      </section>
      <section>
        <h2 className="text-2xl">How are gifts chosen?</h2>
        <p>The Five Elements and birth-year animals inspire the colors, materials and themes. Illustrations show gift ideas. They may differ from the products you find on Amazon.</p>
        <p>Your quiz result is calculated before you shop. A purchase can’t change your reading or guarantee good luck.</p>
      </section>
      <section>
        <h2 className="text-2xl">Prices and delivery</h2>
        <p>“Under $30” is a planning budget in US dollars. Check the price, currency, availability, reviews, shipping and Prime eligibility on Amazon. They can vary by store, location and time.</p>
        <p>Your region helps us choose a store. Some international visitors will see the US store. Amazon or the seller handles the order, delivery and returns.</p>
      </section>
      <section>
        <h2 className="text-2xl">What gets measured?</h2>
        <p>Amazon may use cookies or other tools to attribute qualifying purchases. When analytics are enabled, this site measures link views and clicks, including the page, store, item and relevant element or zodiac animal. We don’t include your birth date in these link events.</p>
        <p>See the <Link className="underline text-amber-200 underline-offset-4" href="/en/privacy">privacy notice</Link> for more information.</p>
      </section>
    </div>
    <Link href="/en/contact" className="kplain my-3">Questions about a link? Contact us <ArrowUpRight size={15} aria-hidden/></Link>
    <Link href="/en/gift" className="kcta"><ArrowLeft size={16} aria-hidden/> Back to the gift guide</Link>
  </main>;
}
