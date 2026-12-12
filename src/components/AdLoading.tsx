"use client";

import { useEffect, useState } from "react";

interface AdLoadingProps {
  emoji?: string;
  messages?: string[];
  onComplete: () => void;
}

const DEFAULT_MESSAGES = [
  "만세력 데이터와 답변을 대조하는 중...",
  "숨겨진 사주 기질과 심리 패턴을 분석 중...",
  "당신만의 결과 카드를 생성하고 있어요...",
];

export default function AdLoading({
  emoji = "🔮",
  messages = DEFAULT_MESSAGES,
  onComplete,
}: AdLoadingProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 2));
    }, 100);

    const timer = setTimeout(() => {
      clearInterval(interval);
      onComplete();
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  const currentMessage =
    progress < 35
      ? messages[0] || DEFAULT_MESSAGES[0]
      : progress < 70
      ? messages[1] || DEFAULT_MESSAGES[1]
      : messages[2] || DEFAULT_MESSAGES[2];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-5">
      <div className="text-5xl animate-bounce">{emoji}</div>
      <div className="space-y-2">
        <p className="text-lg font-bold text-white">{currentMessage}</p>
        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-rose-500 to-amber-400 h-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-slate-400">{progress}% 분석 완료</p>
      </div>

      <div className="flex flex-col items-center justify-center space-y-2 pt-2">
        <div className="rounded-2xl overflow-hidden bg-white shadow-md">
          <iframe
            src="https://ads-partners.coupang.com/widgets.html?id=1064484&template=carousel&trackingCode=AF2146858&subId=&width=320&height=150&tsource="
            width="320"
            height="150"
            frameBorder="0"
            scrolling="no"
            referrerPolicy="unsafe-url"
            title="쿠팡 파트너스 추천 상품"
          />
        </div>
        <p className="text-[11px] text-slate-500 leading-snug">
          이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
        </p>
      </div>
    </div>
  );
}
