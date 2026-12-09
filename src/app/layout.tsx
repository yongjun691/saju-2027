import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://saju-2027app.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "2027 정미년 내 사주 수호령 찾기 | 60갑자 신년운세 & 궁합",
    template: "%s | 2027 사주 수호령",
  },
  description:
    "붉은 양의 해, 내 사주를 지키는 캐릭터 카드와 2027년 대박 타임라인, 친구·연인과의 1:1 궁합까지 무료로 확인해 보세요!",
  openGraph: {
    title: "2027 정미년 내 사주 수호령 찾기 🔮",
    description:
      "붉은 양의 해, 내 사주를 지키는 캐릭터 카드와 2027년 대박 타임라인, 1:1 궁합까지 무료로 확인해 보세요!",
    url: SITE_URL,
    siteName: "2027 사주 수호령",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "2027 정미년 내 사주 수호령 찾기",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "2027 정미년 내 사주 수호령 찾기 🔮",
    description:
      "붉은 양의 해, 내 사주를 지키는 캐릭터 카드와 2027년 신년운세를 확인해 보세요!",
    images: ["/og-image.png"],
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
      <body className="antialiased bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
