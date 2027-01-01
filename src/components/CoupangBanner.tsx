"use client";

import { useConsent } from "./Consent";

// 쿠팡 파트너스 다이나믹 배너.
// 배너 바로 위아래에 버튼이나 링크를 붙이지 않습니다(실수 클릭은 파트너스 정책 위반 소지).
export default function CoupangBanner() {
  const { ads } = useConsent();
  if (!ads) return null;
  return (
    <aside aria-label="광고" className="flex flex-col items-center space-y-2">
      <p className="text-[11px] font-semibold text-slate-500">광고</p>
      <div className="max-w-full rounded-2xl overflow-hidden bg-white shadow-md">
        <iframe
          src="https://ads-partners.coupang.com/widgets.html?id=1064484&template=carousel&trackingCode=AF2146858&subId=&width=320&height=150&tsource="
          width="320"
          height="150"
          frameBorder="0"
          scrolling="no"
          referrerPolicy="strict-origin-when-cross-origin"
          title="쿠팡 파트너스 추천 상품"
        />
      </div>
      <p className="text-[11px] text-slate-500 leading-snug text-center">
        이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
      </p>
    </aside>
  );
}
