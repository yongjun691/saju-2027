"use client";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef, useCallback } from "react";
import { toPng } from "html-to-image";
import {
  Download,
  Share2,
  RotateCcw,
  Check,
  Sparkles,
  Target,
  Smartphone,
  Brain,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "prison" | "speed" | "multi" | "monk";
type Step = "input" | "quiz" | "loading" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  metric1Base: number;
  metric1Sub: string;
  metric2Base: number;
  metric2Sub: string;
  textMetric: string;
  story: string;
  pointTitle: string;
  point: string;
  warningTitle: string;
  warning: string;
  advice: string;
  giftItem: string;
  giftReason: string;
}

const PROFILES: Record<ResultKey, ResultProfile> = {
  "prison": {
    "key": "prison",
    "emoji": "🔒",
    "title": "숏폼 감옥 무기수형",
    "oneLiner": "'하나만 더' 하다가 새벽 두 시를 만나는 사람",
    "colorFrom": "#86198f",
    "metric1Base": 86,
    "metric1Sub": "숏폼 감옥 수감 중",
    "metric2Base": 9,
    "metric2Sub": "영상 몇 개면 순식간",
    "textMetric": "하루 30분 흑백모드 + 산책",
    "story": "잠깐 쉬려고 켠 숏폼이 한 시간을 삼키는 타입입니다. 재미있어서라기보다 멈출 타이밍이 없어서 계속 넘기게 되죠. 다 보고 나면 뭘 봤는지 기억이 안 나는데, 손가락은 이미 다음 영상으로 가 있습니다.",
    "pointTitle": "📱 집중력이 살아나는 순간",
    "point": "폰을 다른 방에 두고 시작한 첫 30분",
    "warningTitle": "⚠️ 도파민이 폭주하는 순간",
    "warning": "침대에 누워 '자기 전에 딱 하나만' 하고 앱을 여는 순간. 알고리즘은 절대 먼저 끝내 주지 않습니다.",
    "advice": "의지보다 환경을 바꾸는 쪽이 쉽습니다. 숏폼 앱을 첫 화면에서 치우고 충전기를 침대에서 먼 곳에 두세요. 하루 30분 흑백모드만 켜도 화면이 훨씬 덜 재미있어집니다.",
    "giftItem": "뽀모도로 디지털 타이머",
    "giftReason": "'하나만 더'에 끝나는 시간을 정해 주는 아이템"
  },
  "speed": {
    "key": "speed",
    "emoji": "⏩",
    "title": "1.5배속 조급형",
    "oneLiner": "정속 재생은 답답해서 도저히 못 보는 사람",
    "colorFrom": "#701a75",
    "metric1Base": 76,
    "metric1Sub": "기다림이 가장 힘듦",
    "metric2Base": 16,
    "metric2Sub": "결론부터 보고 싶음",
    "textMetric": "하루 한 편 정속 감상",
    "story": "모든 영상을 빨리 감고, 글은 요약부터 찾는 타입입니다. 정보를 빠르게 훑는 능력은 좋지만 조금만 느려도 손이 먼저 건너뛰기를 누르죠. 영화도 줄거리로 끝내다 보니 정작 깊이 남는 장면이 적습니다.",
    "pointTitle": "📱 집중력이 살아나는 순간",
    "point": "마감이 정해져 있고 할 일이 분명하게 쪼개져 있을 때",
    "warningTitle": "⚠️ 도파민이 폭주하는 순간",
    "warning": "광고 5초와 로딩 3초를 못 참고 다른 앱을 켜는 순간. 원래 보던 것으로 돌아오기까지 한참 걸립니다.",
    "advice": "속도는 분명한 장점입니다. 일할 때는 그대로 쓰고, 쉴 때만 하루 한 편을 정속으로 끝까지 보세요. 느린 장면을 견디는 연습이 집중력을 길게 늘여 줍니다.",
    "giftItem": "원목 독서대",
    "giftReason": "건너뛰기 버튼 없는 종이책을 천천히 펼치게 해 주는 아이템"
  },
  "multi": {
    "key": "multi",
    "emoji": "🤹",
    "title": "멀티태스킹 곡예형",
    "oneLiner": "영상 보면서 폰 만지고 딴생각까지 동시에 하는 사람",
    "colorFrom": "#4a044e",
    "metric1Base": 70,
    "metric1Sub": "화면 두 개는 기본",
    "metric2Base": 20,
    "metric2Sub": "알림 한 번에 초기화",
    "textMetric": "알림 끄고 화면 하나만",
    "story": "드라마를 틀어 놓고 폰을 보며 머릿속으로는 내일 일정을 짜는 타입입니다. 바쁘게 많은 일을 하는 것 같지만, 하루가 끝나면 제대로 끝낸 일이 잘 떠오르지 않죠. 알림이 울리면 하던 일을 잊고 그쪽으로 건너갑니다.",
    "pointTitle": "📱 집중력이 살아나는 순간",
    "point": "알림을 모두 끄고 화면을 하나만 켜 두었을 때",
    "warningTitle": "⚠️ 도파민이 폭주하는 순간",
    "warning": "일하다 확인한 알림 하나가 검색, 쇼핑, 단톡방으로 이어지는 순간. 처음 하려던 일은 사라집니다.",
    "advice": "여러 일을 다루는 순발력은 좋습니다. 다만 중요한 일을 할 때는 '화면 하나, 할 일 하나' 규칙을 정해 보세요. 알림은 정해 둔 시간에 몰아서 보는 것만으로도 훨씬 덜 흩어집니다.",
    "giftItem": "블루라이트 차단 안경",
    "giftReason": "화면을 여러 개 켜 두고 사는 당신의 책상에 두기 좋은 아이템"
  },
  "monk": {
    "key": "monk",
    "emoji": "🧘",
    "title": "디지털 수도승형",
    "oneLiner": "폰을 어디 뒀는지 잊어버리고도 평온한 사람",
    "colorFrom": "#155e75",
    "metric1Base": 24,
    "metric1Sub": "알림이 와도 평온",
    "metric2Base": 52,
    "metric2Sub": "한번 앉으면 끝까지",
    "textMetric": "지금처럼 + 주말 폰 없는 산책",
    "story": "유행하는 영상을 일주일 늦게 알아도 아쉽지 않은 타입입니다. 궁금한 건 찾아보고 끝내며, 한 가지에 앉으면 꽤 오래 버티죠. 대신 답장이 늦어 친구들이 '살아 있어?'라고 확인하는 일이 종종 있습니다.",
    "pointTitle": "📱 집중력이 살아나는 순간",
    "point": "좋아하는 일을 시작해 시간 가는 줄 모르고 빠져들 때",
    "warningTitle": "⚠️ 도파민이 폭주하는 순간",
    "warning": "드물게 취향을 저격하는 시리즈를 만났을 때. 한번 빠지면 며칠 밤을 몰아서 달립니다.",
    "advice": "이미 훌륭한 균형감을 가지고 있습니다. 그 집중력을 배우고 싶던 것 하나에 써 보세요. 급한 연락을 놓치지 않도록 하루 두 번 확인 시간만 정해 두면 완벽합니다.",
    "giftItem": "루테인 눈 영양제",
    "giftReason": "책이든 화면이든 오래 들여다보는 당신에게 건네는 챙김 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  metric1Bonus: number;
  metric2Bonus: number;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "뻗어 나가는 나무의 기운이라, 새로운 것에 호기심이 빠르게 옮겨 가는 쪽에 힘이 실립니다.",
    "metric1Bonus": 4,
    "metric2Bonus": -2
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "활활 타오르는 불의 기운이라, 강한 자극에 바로 반응하고 전환이 빠른 쪽에 힘이 실립니다.",
    "metric1Bonus": 5,
    "metric2Bonus": -3
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "중심을 잡는 흙의 기운이라, 하나를 붙잡으면 묵묵히 이어 가는 뚝심 쪽에 힘이 실립니다.",
    "metric1Bonus": -4,
    "metric2Bonus": 4
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 그만 볼 때를 정하고 끊어 내는 뚝심 쪽에 힘이 실립니다.",
    "metric1Bonus": -5,
    "metric2Bonus": 5
  },
  "water": {
    "label": "수(水) 일간",
    "note": "고요히 흐르는 물의 기운이라, 한번 빠지면 깊이 잠겨 시간 가는 줄 모르는 쪽에 힘이 실립니다.",
    "metric1Bonus": 1,
    "metric2Bonus": 1
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "유튜브 영상을 볼 때 내 재생 속도는?",
    "options": [
      {
        "text": "속도 조절할 틈도 없이 숏폼만 넘김",
        "target": "prison"
      },
      {
        "text": "1.5배속 아래로는 답답해서 못 봄",
        "target": "speed"
      },
      {
        "text": "틀어 놓고 다른 일 하느라 속도는 상관없음",
        "target": "multi"
      },
      {
        "text": "정속으로 처음부터 끝까지",
        "target": "monk"
      }
    ]
  },
  {
    "q": "숏폼을 '딱 하나만' 보려고 켰다면?",
    "options": [
      {
        "text": "앞 2초 보고 재미없으면 바로 넘김",
        "target": "speed"
      },
      {
        "text": "보면서 친구에게 공유하고 댓글도 씀",
        "target": "multi"
      },
      {
        "text": "정말 하나 보고 끔",
        "target": "monk"
      },
      {
        "text": "정신 차려 보니 한 시간 경과",
        "target": "prison"
      }
    ]
  },
  {
    "q": "드라마를 보는 동안 내 손은?",
    "options": [
      {
        "text": "메시지 답장하고 쇼핑 앱도 구경 중",
        "target": "multi"
      },
      {
        "text": "얌전히 간식 먹는 중",
        "target": "monk"
      },
      {
        "text": "광고 시간에 켠 숏폼을 계속 넘기는 중",
        "target": "prison"
      },
      {
        "text": "지루한 장면은 10초씩 건너뛰는 중",
        "target": "speed"
      }
    ]
  },
  {
    "q": "집중하던 중 휴대폰 알림이 울리면?",
    "options": [
      {
        "text": "못 들었거나 끝나고 확인",
        "target": "monk"
      },
      {
        "text": "확인하러 갔다가 숏폼까지 보고 옴",
        "target": "prison"
      },
      {
        "text": "1초 만에 확인하고 1초 만에 답장",
        "target": "speed"
      },
      {
        "text": "하던 일과 답장을 동시에 진행",
        "target": "multi"
      }
    ]
  },
  {
    "q": "엘리베이터를 기다리는 30초 동안 나는?",
    "options": [
      {
        "text": "습관처럼 숏폼 앱을 켬",
        "target": "prison"
      },
      {
        "text": "닫힘 버튼 누를 준비부터 함",
        "target": "speed"
      },
      {
        "text": "메시지, 날씨, 주식을 차례로 확인",
        "target": "multi"
      },
      {
        "text": "그냥 멍하니 서 있음",
        "target": "monk"
      }
    ]
  },
  {
    "q": "폰 없이 하루를 보내야 한다면?",
    "options": [
      {
        "text": "검색을 바로 못 해서 답답해서 못 견딤",
        "target": "speed"
      },
      {
        "text": "할 일이 하나씩만 되니 어색함",
        "target": "multi"
      },
      {
        "text": "오히려 좋아, 푹 쉬다 옴",
        "target": "monk"
      },
      {
        "text": "손이 허전해서 자꾸 주머니를 더듬음",
        "target": "prison"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간 오행으로 타고난 자극 추구 성향 분석 중...",
  "6가지 디지털 습관 답변으로 도파민 중독 지수와 집중력 측정 중...",
  "당신만의 2027 뇌 휴식 처방전 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { prison: 0, speed: 0, multi: 0, monk: 0 };

export default function DopamineTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("prison");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "dopamine", "ko"); }
  }, []);

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const [y, m, d] = birthDate.split("-").map(Number);
    if (!y || !m || !d) return alert("생년월일을 정확히 입력해 주세요.");

    const result = calculateIlju(y, m, d, calendarType);
    if (!result) return alert("유효하지 않은 날짜입니다.");

    setSaju(result);
    setCurrentQ(0);
    setScores(EMPTY_SCORES);
    { setStep("quiz"); quizEvent("test_start", "dopamine", "ko"); }
  };

  const handleSelectOption = (target: ResultKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as ResultKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setResultKey(sorted[0]);
      { setStep("loading"); quizEvent("test_complete", "dopamine", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `도파민중독-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "dopamine", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "dopamine", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/dopamine`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metric2 = Math.min(99, Math.max(1, profile.metric2Base + element.metric2Bonus + (seed % 4)));
  const metrics = [
    { label: "도파민 중독 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-fuchsia-300", isText: false },
    { label: "순수 집중력 골든타임", value: `${metric2}분 컷`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "2027 뇌 휴식 처방전", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/15 border border-fuchsia-500/30 text-fuchsia-300 text-xs font-semibold">
            <Smartphone className="w-3.5 h-3.5" />
            사주 × 도파민 · 숏폼 탈출력
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 도파민 중독 & 숏폼 탈출력
          </h1>
          <p className="text-xs text-slate-400">
            1.5배속에 무한 스크롤까지, 내 집중력은 몇 분이나 버틸까?
          </p>
        </header>

        {step === "input" && (
          <form
            onSubmit={handleStartQuiz}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">이름 또는 닉네임</label>
              <input
                type="text"
                placeholder="예: 홍길동 (미입력 시 '당신')"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-fuchsia-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">양력 / 음력</label>
              <div className="grid grid-cols-2 gap-2">
                {(["solar", "lunar"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setCalendarType(type)}
                    className={`py-2.5 rounded-xl text-sm font-semibold border transition cursor-pointer ${
                      calendarType === type
                        ? "bg-fuchsia-500 border-fuchsia-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 자극 추구 성향 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-fuchsia-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-400 to-cyan-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-fuchsia-900/30 transition cursor-pointer"
            >
              디지털 습관 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-fuchsia-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-fuchsia-400 to-cyan-400 h-full transition-all duration-300"
                  style={{ width: `${((currentQ + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="text-lg font-bold text-white leading-snug">
              Q{currentQ + 1}. {QUESTIONS[currentQ].q}
            </h2>

            <div className="space-y-2.5">
              {QUESTIONS[currentQ].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.target)}
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-fuchsia-500 hover:bg-fuchsia-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="📱"
            messages={LOADING_MESSAGES}
            onComplete={handleLoadingComplete}
          />
        )}

        {step === "result" && saju && (
          <div className="space-y-6">
            <div
              ref={cardRef}
              style={{
                background: `linear-gradient(160deg, ${profile.colorFrom} 0%, #0f172a 75%)`,
              }}
              className="rounded-3xl p-6 border border-white/15 shadow-2xl space-y-5 text-center"
            >
              <div className="flex justify-between items-center text-xs text-white/70">
                <span>사주×심리.zip</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold text-white">
                  {saju.ilju} 일주 · 도파민 진단
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-fuchsia-200 font-semibold">
                  {name.trim() || "당신"}님의 도파민 상태
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                {metrics.map((metric) => (
                  <div key={metric.label} className="p-2.5 rounded-2xl bg-black/25 flex flex-col justify-center">
                    <p className="text-[11px] text-white/60">{metric.label}</p>
                    <p
                      className={`font-black ${metric.color} ${
                        metric.isText ? "text-xs leading-snug pt-0.5 break-keep" : "text-lg"
                      }`}
                    >
                      {metric.value}
                    </p>
                    {metric.sub && (
                      <p className="text-[10px] text-white/70 leading-snug break-keep">{metric.sub}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleDownloadCard}
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                카드 저장하기
              </button>
              <button
                onClick={handleShareLink}
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-fuchsia-400 hover:bg-fuchsia-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-fuchsia-300 flex items-center gap-1.5">
                  <Brain className="w-4 h-4" /> 도파민 과부하 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 자극 추구 성향 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-fuchsia-950/35 border border-fuchsia-800/40 space-y-1">
                  <p className="text-xs font-bold text-fuchsia-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-800/40 space-y-1.5">
                <p className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 집중력 되찾는 숏폼 탈출법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 의학적 진단이 아니며, 일상이 힘들 만큼 조절이 어렵다면 전문가와 상의해 주세요.
              </p>
            </section>

            <button
              onClick={() => setStep("input")}
              className="w-full py-3 rounded-2xl border border-slate-800 text-slate-400 hover:text-white text-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              다시 테스트하기
            </button>

            <TestFooter
              currentPath="/dopamine"
              giftTitle={`도파민 상태 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
