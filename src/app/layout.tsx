import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "사주×심리.zip | 가입 없이 1분 무료 사주·심리테스트",
  description:
    "생년월일 8자리와 6가지 질문으로 확인하는 2027 사주 수호령, 손절 버튼, 전생 직업, 도화살, 부자 DNA 등 25종 무료 테스트 모음집",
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
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1150977996356081"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className="bg-slate-950 text-white antialiased">
        <Navbar />
        {children}
        <Analytics />
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      )}
    </html>
  );
}
