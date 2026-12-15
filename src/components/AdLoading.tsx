"use client";

import { useEffect, useState } from "react";
import CoupangBanner from "@/components/CoupangBanner";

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

  const isDone = progress >= 100;

  // 5초 동안 게이지를 채우고, 다 차면 '결과 확인하기' 버튼을 켭니다(자동 이동 없음).
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(100, prev + 2));
    }, 100);
    return () => clearInterval(interval);
  }, []);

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

      {/* 버튼 자리는 처음부터 잡아 둬서 화면이 밀리지 않게 하고, 배너와는 선과 여백으로 떨어뜨립니다. */}
      <button
        type="button"
        onClick={onComplete}
        disabled={!isDone}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-400 text-slate-950 font-extrabold text-base transition enabled:cursor-pointer enabled:hover:opacity-95 disabled:opacity-40"
      >
        {isDone ? "결과 확인하기 →" : "분석 중..."}
      </button>

      <div className="pt-12">
        <div className="border-t border-slate-800 pt-8">
          <CoupangBanner />
        </div>
      </div>
    </div>
  );
}
