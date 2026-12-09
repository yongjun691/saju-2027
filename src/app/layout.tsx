import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://saju-2027.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "2027 정미년 내 사주 수호령 찾기 | 60갑자 신년운세 & 궁합",
    template: "%s | 2027 사주 수호령",
  },
  description:
    "2027년 정미년(붉은 양의 해) 생년월일로 확인하는 나의 60갑자 일주 수호령 캐릭터 카드, 2027년 재물·연애·직장운과 1:1 사주 궁합 테스트.",
  keywords: [
    "2027년 신년운세",
    "정미년 운세",
    "60갑자 일주",
    "사주 수호령",
    "사주 궁합 테스트",
    "무료 사주",
    "일주 캐릭터",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: "2027 사주 수호령",
    title: "2027 정미년 내 사주 수호령 찾기 🔮",
    description: "붉은 양의 해, 내 사주를 지키는 캐릭터 카드와 2027년 대박 타이밍·궁합을 확인해 보세요!",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "2027 정미년 내 사주 수호령 찾기",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "2027 정미년 내 사주 수호령 찾기 🔮",
    description: "생년월일로 뽑는 나의 2027 60갑자 수호령 카드 & 1:1 궁합",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
