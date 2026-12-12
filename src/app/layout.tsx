import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://saju-2027app.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "사주×심리.zip | 2027 사주 수호령 · 무료 사주 심리테스트 모음",
    template: "%s | 사주×심리.zip",
  },
  description:
    "2027 정미년 사주 수호령부터 본캐 vs 부캐, 연애 흑역사, 직장인 부자 DNA까지! 가입 없이 1분 만에 확인하는 무료 사주·심리테스트 모음집.",
  openGraph: {
    title: "사주×심리.zip | 무료 사주·심리테스트 모음 🔮",
    description:
      "2027 사주 수호령, 본캐·부캐, 연애 흑역사, 부자 DNA 테스트와 1:1 궁합까지 무료로 확인해 보세요!",
    url: SITE_URL,
    siteName: "사주×심리.zip",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "사주×심리.zip 무료 사주·심리테스트 모음",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "사주×심리.zip | 무료 사주·심리테스트 모음 🔮",
    description:
      "2027 사주 수호령부터 본캐·부캐, 연애, 부자 DNA까지 1분 만에 확인하는 무료 사주 심리테스트!",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "FQKZ_JDzbCs01aM70YsuLLOdR8Nm-sB8E4MSoRGAm40",
    other: {
      "naver-site-verification": "b7c98919331c5f1ab07a618d97e6c909e4b5e7d5",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased bg-slate-950 text-slate-100">
        <Navbar />
        {children}
      </body>
    </html>
  );
}