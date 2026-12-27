"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  Download,
  Share2,
  RotateCcw,
  Check,
  Sparkles,
  Target,
  Shield,
  Package,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "storage" | "museum" | "chair" | "minimal";
type Step = "input" | "quiz" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  metric1Base: number;
  metric1Sub: string;
  typeText: string;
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
  "storage": {
    "key": "storage",
    "emoji": "📦",
    "title": "언젠가 쓰겠지 창고형",
    "oneLiner": "빈 상자와 쇼핑백이 재산인 사람",
    "colorFrom": "#7c2d12",
    "metric1Base": 86,
    "metric1Sub": "수납공간 늘 부족",
    "typeText": "튼튼한 택배 상자",
    "story": "'언젠가 쓰겠지'가 인생 모토인 타입입니다. 튼튼한 택배 상자, 예쁜 쇼핑백, 여분 충전 케이블까지 버리기엔 너무 아깝죠. 실제로 가끔 요긴하게 쓰이기도 해서, 버리지 못할 이유가 매번 하나씩 더 생깁니다.",
    "pointTitle": "✨ 정리력이 빛나는 순간",
    "point": "친구가 급하게 상자를 찾을 때 바로 꺼내 줄 수 있을 때",
    "warningTitle": "⚠️ 방이 꼬이는 순간",
    "warning": "보관해 둔 물건이 어디 있는지 몰라서 똑같은 걸 또 샀을 때",
    "advice": "물건을 아끼는 마음은 장점입니다. 다만 '1년 동안 한 번도 안 쓴 물건'은 이번 기회에 비워 보세요. 남길 물건은 정리함에 이름표를 붙여 두면 창고가 보물 창고로 바뀝니다.",
    "giftItem": "데스크 정리함",
    "giftReason": "쌓아 둔 물건에 제자리를 만들어 줄 창고형 아이템"
  },
  "museum": {
    "key": "museum",
    "emoji": "🎟️",
    "title": "추억 박물관장형",
    "oneLiner": "영화표 한 장에도 사연이 있어 못 버리는 사람",
    "colorFrom": "#9a3412",
    "metric1Base": 70,
    "metric1Sub": "물건마다 사연 있음",
    "typeText": "수학여행 단체티",
    "story": "물건마다 사연이 있어 쉽게 버리지 못하는 타입입니다. 영화표 한 장, 수학여행 단체티 하나에도 그날의 공기가 담겨 있죠. 방이 조금 복잡해도, 그 안에는 당신만의 연대기가 고스란히 보관되어 있습니다.",
    "pointTitle": "✨ 정리력이 빛나는 순간",
    "point": "옛날 편지를 꺼내 보며 친구와 그 시절 이야기로 밤을 새울 때",
    "warningTitle": "⚠️ 방이 꼬이는 순간",
    "warning": "대청소하러 들어갔다가 사진첩만 보다 하루가 끝났을 때",
    "advice": "추억을 소중히 여기는 마음은 큰 장점입니다. 모든 물건을 남기기보다 사진으로 찍어 기록하고, 정말 아끼는 몇 가지만 추억 상자에 담아 보세요. 추억은 그대로, 방은 가벼워집니다.",
    "giftItem": "폴라로이드 카메라",
    "giftReason": "물건 대신 사진으로 추억을 남길 박물관장 아이템"
  },
  "chair": {
    "key": "chair",
    "emoji": "🪑",
    "title": "의자 위 옷산 등반형",
    "oneLiner": "옷장은 비어 있고 의자가 옷장인 사람",
    "colorFrom": "#431407",
    "metric1Base": 90,
    "metric1Sub": "옷산 높이 갱신 중",
    "typeText": "한 번 입은 니트",
    "story": "옷장은 텅 비어 있는데 의자 위에는 옷이 산처럼 쌓여 있는 타입입니다. '한 번 입었지만 빨기엔 아까운 옷'이 모이는 곳이죠. 본인은 어디에 뭐가 있는지 다 안다고 하지만, 산은 매일 조금씩 높아집니다.",
    "pointTitle": "✨ 정리력이 빛나는 순간",
    "point": "의자 위 옷산에서 찾던 옷을 단번에 꺼냈을 때",
    "warningTitle": "⚠️ 방이 꼬이는 순간",
    "warning": "앉을 의자가 없어서 침대에 앉아 일하게 됐을 때",
    "advice": "바쁜 하루를 사는 당신에게 의자는 임시 보관소였을 뿐입니다. 의자 옆에 행거나 바구니 하나를 두고 '한 번 입은 옷 자리'를 정해 보세요. 옷산이 사라지면 방이 훨씬 넓어 보입니다.",
    "giftItem": "룸스프레이",
    "giftReason": "한 번 입은 옷에 상쾌함을 더해 줄 옷산 등반가 아이템"
  },
  "minimal": {
    "key": "minimal",
    "emoji": "🧹",
    "title": "비움의 칼날 미니멀형",
    "oneLiner": "버리고 나서 꼭 다시 사는 사람",
    "colorFrom": "#c2410c",
    "metric1Base": 18,
    "metric1Sub": "가끔 너무 버림",
    "typeText": "없음 (어제 버림)",
    "story": "버리는 데는 망설임이 없는 타입입니다. 대청소 날이면 쓰레기봉투가 금세 차고, 방은 늘 깔끔하죠. 문제는 버리고 나서 '그거 어디 갔지?' 하며 같은 물건을 다시 산다는 것. 비움의 칼날이 가끔 너무 날카롭습니다.",
    "pointTitle": "✨ 정리력이 빛나는 순간",
    "point": "이사할 때 짐이 상자 몇 개로 끝났을 때",
    "warningTitle": "⚠️ 방이 꼬이는 순간",
    "warning": "지난주에 버린 물건을 오늘 새로 주문하고 있을 때",
    "advice": "비우는 결단력은 이미 최고 수준입니다. 버리기 전에 '하루 보류함'에 넣어 두고, 다음 날에도 필요 없으면 그때 비우세요. 후회 없는 미니멀이 완성됩니다.",
    "giftItem": "미니멀 탁상 화이트보드",
    "giftReason": "버리기 전 '진짜 필요한 것' 목록을 적어 둘 미니멀 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  metric1Bonus: number;
  elementText: string;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  wood: {
    label: "목(木) 일간",
    note: "자라고 뻗어 가는 나무의 기운이라, 물건도 계속 늘어나기 쉬운 쪽으로 풀이해요.",
    metric1Bonus: 2,
    elementText: "선반 한 칸 비우기",
  },
  fire: {
    label: "화(火) 일간",
    note: "확 타오르는 불의 기운이라, 정리도 몰아서 한 번에 하는 쪽으로 풀이해요.",
    metric1Bonus: 1,
    elementText: "15분 타이머 정리",
  },
  earth: {
    label: "토(土) 일간",
    note: "쌓고 품는 흙의 기운이라, 물건을 모아 두기 쉬운 쪽으로 풀이해요.",
    metric1Bonus: 3,
    elementText: "1개 사면 1개 비우기",
  },
  metal: {
    label: "금(金) 일간",
    note: "단단하게 가르는 쇠의 기운이라, 버릴 땐 과감한 쪽으로 풀이해요.",
    metric1Bonus: 0,
    elementText: "버리기 전 하루 보류함",
  },
  water: {
    label: "수(水) 일간",
    note: "흘러가는 물의 기운이라, 물건이 들어오고 나가는 흐름을 만드는 쪽으로 풀이해요.",
    metric1Bonus: 1,
    elementText: "중고 거래로 흘려보내기",
  },
};

// 진술축미 = 고지(庫地). 각각 수·화·금·목의 창고로 본다.
const STORAGE_BRANCHES: Record<string, { hanja: string; holds: string }> = {
  진: { hanja: "辰", holds: "수(水)" },
  술: { hanja: "戌", holds: "화(火)" },
  축: { hanja: "丑", holds: "금(金)" },
  미: { hanja: "未", holds: "목(木)" },
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "택배 상자를 뜯고 난 뒤 나는?",
    "options": [
      {
        "text": "튼튼한 상자는 언젠가 쓰니까 접어서 보관",
        "target": "storage"
      },
      {
        "text": "선물 받은 상자라면 리본까지 그대로 보관",
        "target": "museum"
      },
      {
        "text": "일단 현관에 두고 3일째 방치",
        "target": "chair"
      },
      {
        "text": "뜯자마자 바로 분리수거",
        "target": "minimal"
      }
    ]
  },
  {
    "q": "옷장 문을 열면?",
    "options": [
      {
        "text": "텅 비어 있다. 옷은 다 의자 위에 있으니까",
        "target": "chair"
      },
      {
        "text": "계절별로 딱 필요한 옷만 걸려 있다",
        "target": "minimal"
      },
      {
        "text": "언젠가 살 빠지면 입을 옷이 한가득",
        "target": "storage"
      },
      {
        "text": "수학여행 단체티, 첫 출근 정장까지 그대로",
        "target": "museum"
      }
    ]
  },
  {
    "q": "친구가 갑자기 집에 온다면? 10분 남았다!",
    "options": [
      {
        "text": "보이는 물건을 전부 옷장과 침대 밑에 밀어 넣는다",
        "target": "chair"
      },
      {
        "text": "어차피 치울 게 별로 없다",
        "target": "minimal"
      },
      {
        "text": "베란다 창고 문만 절대 안 열리게 한다",
        "target": "storage"
      },
      {
        "text": "추억 상자 꺼내서 같이 구경할 생각에 설렌다",
        "target": "museum"
      }
    ]
  },
  {
    "q": "서랍 속에서 가장 많이 나오는 것은?",
    "options": [
      {
        "text": "고무줄, 일회용 수저, 여분 충전 케이블",
        "target": "storage"
      },
      {
        "text": "편지, 영화표, 여행지 티켓",
        "target": "museum"
      },
      {
        "text": "영수증과 언제 넣었는지 모를 간식",
        "target": "chair"
      },
      {
        "text": "거의 비어 있다",
        "target": "minimal"
      }
    ]
  },
  {
    "q": "대청소 날, 나의 모습은?",
    "options": [
      {
        "text": "버릴 물건 고르다가 옛날 사진첩 보느라 하루 끝",
        "target": "museum"
      },
      {
        "text": "쓰레기봉투 세 개 꽉 채우고 개운함",
        "target": "minimal"
      },
      {
        "text": "버리려고 꺼냈다가 '아까운데…' 하고 다시 넣는다",
        "target": "storage"
      },
      {
        "text": "청소 시작 전에 의자 위 옷산부터 침대로 옮긴다",
        "target": "chair"
      }
    ]
  },
  {
    "q": "2027년, 내 방의 목표는?",
    "options": [
      {
        "text": "물건 개수 100개 이하 도전",
        "target": "minimal"
      },
      {
        "text": "추억 물건 전용 수납함 마련",
        "target": "museum"
      },
      {
        "text": "의자에 옷 안 쌓기… 할 수 있을까?",
        "target": "chair"
      },
      {
        "text": "창고 정리해서 중고 거래로 용돈 벌기",
        "target": "storage"
      }
    ]
  }
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { storage: 0, museum: 0, chair: 0, minimal: 0 };

export default function ClutterTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("storage");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const [y, m, d] = birthDate.split("-").map(Number);
    if (!y || !m || !d) return alert("생년월일을 정확히 입력해 주세요.");

    const result = calculateIlju(y, m, d, calendarType);
    if (!result) return alert("유효하지 않은 날짜입니다.");

    birth.commit();
    setSaju(result);
    setCurrentQ(0);
    setScores(EMPTY_SCORES);
    { setStep("quiz"); quizEvent("test_start", "clutter", "ko"); }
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
      quizEvent("test_complete", "clutter", "ko");
      setStep("result");
      quizEvent("result_view", "clutter", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `방꼬라지-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "clutter", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "clutter", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/clutter`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const storage = saju ? STORAGE_BRANCHES[saju.jiji] : undefined;
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + (storage ? 4 : 0) + seed));
  const metrics = [
    { label: "방 혼돈 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-orange-300", isText: false },
    { label: "못 버린 물건 1위", value: profile.typeText, sub: "", color: "text-yellow-300", isText: true },
    { label: "정리 오행 처방", value: element.elementText, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-semibold">
            <Package className="w-3.5 h-3.5" />
            사주 × 일지 · 창고 사주
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 방 꼬라지 & 물건 못 버리는 DNA 테스트
          </h1>
          <p className="text-xs text-slate-400">
            ‘언젠가 쓰겠지’ 하고 모아 둔 쇼핑백, 몇 개? 내 방 혼돈 지수와 물건 못 버리는 진짜 이유!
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-orange-500"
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
                        ? "bg-orange-500 border-orange-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (창고 사주 판독)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-orange-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-400 to-amber-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-orange-900/30 transition cursor-pointer"
            >
              정리 습관 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-orange-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-orange-400 to-amber-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-orange-500 hover:bg-orange-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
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
                  {saju.ilju} 일주 · 방 꼬라지
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-orange-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 방 정리 유형
                </p>
                <h2 className="text-2xl font-black text-white break-keep">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                {metrics.map((metric) => (
                  <div key={metric.label} className="p-2.5 rounded-2xl bg-black/25 flex flex-col justify-center">
                    <p className="text-[11px] text-white/60 break-keep">{metric.label}</p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-orange-400 hover:bg-orange-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="clutter" category="방 꼬라지 & 물건 못 버리는 DNA" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-orange-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> 방 꼬라지 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 창고 사주 판독 ({saju.ilju} 일주 · {element.label})
                </p>
                {storage ? (
                  <p className="text-xs text-slate-400">
                    {`📦 창고 사주 ✔ 일지 ${saju.jiji}(${storage.hanja}) · ${storage.holds}의 창고. 진·술·축·미는 명리에서 고지(庫地), 곧 창고에 빗대는 글자예요(진=수, 술=화, 축=금, 미=목의 창고). 그래서 물건을 차곡차곡 모아 두는 '창고 사주'로 재미있게 풀이하고, 방 혼돈 지수에 4를 더했어요.`}
                  </p>
                ) : (
                  <p className="text-xs text-slate-400">
                    {`창고 글자(진·술·축·미)가 일지에 없어요. 그래서 정리 스타일은 일간 오행으로 풀이해요.`}
                  </p>
                )}
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {`🧹 ${element.label}에게 어울리는 정리 처방은 '${element.elementText}'예요.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-orange-950/35 border border-orange-800/40 space-y-1">
                  <p className="text-xs font-bold text-orange-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-800/40 space-y-1.5">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 방 정리 처방전
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 방 혼돈 지수는 재미로 본 점수이고, 창고 사주는 진·술·축·미를 창고(고지)에 빗대는 명리 용어를 빌린 재미 풀이예요.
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
              signal={{ element: saju.element, profile: resultKey }}
              currentPath="/clutter"
              giftTitle={`정리 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
