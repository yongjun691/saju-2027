import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "선물 추천기 | 성별·연령·예산별 선물 고르기 - 사주×심리.zip",
  description:
    "누구에게 줄 선물인지 성별, 연령대, 예산만 고르면 어울리는 선물 3개를 바로 추천해 드려요. 상대 생일을 넣으면 사주 오행 한 줄까지! 가입 없이 무료.",
};

export default function GiftLayout({ children }: { children: React.ReactNode }) {
  return children;
}
