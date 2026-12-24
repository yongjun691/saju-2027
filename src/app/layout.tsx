import SiteFooter from "@/components/SiteFooter";
import Visits from "@/components/Visits";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://saju2027.com";
const ADSENSE_CLIENT = "ca-pub-1150977996356081";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "사주×심리.zip | 가입 없이 1분 무료 사주·심리테스트",
  description:
    "생년월일 8자리와 6가지 질문으로 확인하는 2027 사주 수호령, 손절 버튼, 전생 직업, 도화살, 부자 DNA 등 53종 무료 테스트 모음집",
  openGraph: {
    type: "website",
    siteName: "사주×심리.zip",
    locale: "ko_KR",
  },
  other: {
    "google-adsense-account": ADSENSE_CLIENT,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className="bg-slate-950 text-white antialiased">
        <Visits />
        <Navbar />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      )}
    </html>
  );
}
