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
  BookHeart,
  Flame,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "binge" | "wiki" | "secret" | "switch";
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
  "binge": {
    "key": "binge",
    "emoji": "🔥",
    "title": "심야 정주행 과몰입러",
    "oneLiner": "입덕 하루 만에 전편을 다 보고 해 뜨는 걸 보는 사람",
    "colorFrom": "#5b21b6",
    "metric1Base": 74,
    "metric1Sub": "꽂히면 문 닫고 입장",
    "metric2Base": 88,
    "metric2Sub": "다음 화가 나를 부름",
    "textMetric": "한 편만 더, 무한 반복",
    "story": "좋아하는 게 생기면 시간 감각부터 사라지는 타입입니다. '딱 한 편만'으로 시작해 완결까지 달리고, 다음 날 퀭한 눈으로 주변에 영업을 시작하죠. 짧고 굵게 불타는 집중력은 누구도 따라오기 어렵습니다.",
    "pointTitle": "✨ 덕질할 때 빛나는 순간",
    "point": "남들이 한 달 걸려 볼 작품을 주말에 끝내고 명장면을 줄줄 읊는 순간",
    "warningTitle": "⚠️ 덕질이 꼬이는 순간",
    "warning": "잠을 줄여 가며 달리다가 완결과 동시에 허무함이 몰려와, 정작 여운을 즐길 힘이 남지 않습니다.",
    "advice": "몰입하는 힘은 이미 최고 수준입니다. 시작하기 전에 '오늘은 몇 편까지'를 먼저 정해 두세요. 조금 남겨 두면 내일을 기다리는 재미까지 덤으로 생깁니다.",
    "giftItem": "온열 수면안대",
    "giftReason": "정주행 끝난 새벽, 지친 눈을 쉬게 해 줄 과몰입러용 아이템"
  },
  "wiki": {
    "key": "wiki",
    "emoji": "📖",
    "title": "걸어 다니는 덕질 백과사전",
    "oneLiner": "물어본 건 하나인데 답이 30분짜리인 사람",
    "colorFrom": "#4c1d95",
    "metric1Base": 80,
    "metric1Sub": "파고드는 깊이가 남다름",
    "metric2Base": 62,
    "metric2Sub": "설정 오류까지 찾아냄",
    "textMetric": "비하인드까지 완벽 암기",
    "story": "좋아하면 즐기는 데서 끝나지 않고 연구를 시작하는 타입입니다. 연도, 설정, 제작 비하인드까지 알아야 직성이 풀리고, 누가 관련 질문을 하면 눈빛부터 달라지죠. 덕질이 곧 공부이고 공부가 곧 휴식입니다.",
    "pointTitle": "✨ 덕질할 때 빛나는 순간",
    "point": "아무도 모르던 숨은 설정을 설명해 주고 다들 감탄하는 순간",
    "warningTitle": "⚠️ 덕질이 꼬이는 순간",
    "warning": "상대는 가볍게 물었는데 설명이 길어지면, 어느새 나 혼자 발표회를 하고 있을 수 있습니다.",
    "advice": "깊이는 충분합니다. 이야기할 때는 가장 재미있는 한 가지만 먼저 꺼내 보세요. 상대가 '그래서?'라고 물으면 그때 나머지를 풀어도 늦지 않습니다.",
    "giftItem": "덕질 기록용 양장 다이어리",
    "giftReason": "머릿속 백과사전을 한 권으로 남기고 싶은 사람에게 맞는 아이템"
  },
  "secret": {
    "key": "secret",
    "emoji": "🤫",
    "title": "일코 만렙 비밀 덕후",
    "oneLiner": "겉으론 관심 없는 척, 사진첩은 전부 최애인 사람",
    "colorFrom": "#3730a3",
    "metric1Base": 70,
    "metric1Sub": "혼자만의 세계가 단단함",
    "metric2Base": 48,
    "metric2Sub": "티는 안 나지만 진심",
    "textMetric": "무표정으로 소식 확인",
    "story": "좋아하는 마음을 조용히 간직하는 타입입니다. 회사에서는 '그게 뭐예요?' 하고 넘기지만, 집에 오면 알림부터 확인하죠. 누가 알아주지 않아도 괜찮고, 혼자 즐기는 시간이 가장 큰 충전입니다.",
    "pointTitle": "✨ 덕질할 때 빛나는 순간",
    "point": "우연히 같은 취향인 사람을 만나 눈빛만으로 서로를 알아보는 순간",
    "warningTitle": "⚠️ 덕질이 꼬이는 순간",
    "warning": "너무 꼭꼭 숨기다 보면, 정말 나누고 싶은 기쁜 소식이 있어도 말할 사람이 없어 허전해집니다.",
    "advice": "나만의 세계를 지키는 건 멋진 능력입니다. 딱 한 사람에게만 살짝 공개해 보세요. 비밀을 아는 사람이 한 명 생기면 즐거움이 두 배가 됩니다.",
    "giftItem": "각인 가죽 카드지갑",
    "giftReason": "소중한 카드 한 장을 조용히 품고 다니기 좋은 아이템"
  },
  "switch": {
    "key": "switch",
    "emoji": "🦋",
    "title": "분기별 환승 덕후",
    "oneLiner": "매번 '이번엔 진짜야'라고 말하는 사람",
    "colorFrom": "#4338ca",
    "metric1Base": 54,
    "metric1Sub": "관심의 폭이 넓음",
    "metric2Base": 70,
    "metric2Sub": "타오르는 건 매번 진심",
    "textMetric": "새 장르 3일 만에 적응",
    "story": "세상에 재미있는 게 너무 많은 타입입니다. 지난 분기엔 뜨개질, 이번 분기엔 보드게임처럼 관심사가 계절마다 바뀌지만, 좋아하는 동안의 마음은 매번 진심이죠. 덕분에 어떤 모임에서도 대화 소재가 끊이지 않습니다.",
    "pointTitle": "✨ 덕질할 때 빛나는 순간",
    "point": "처음 만난 사람과도 '저 그거 해 봤어요!'로 금방 친해지는 순간",
    "warningTitle": "⚠️ 덕질이 꼬이는 순간",
    "warning": "장비부터 갖추고 시작하면, 관심이 옮겨 간 뒤 방 한쪽에 취미의 흔적만 쌓입니다.",
    "advice": "넓은 호기심은 큰 자산입니다. 새 취미는 빌리거나 체험으로 시작하고, 한 달 뒤에도 좋으면 그때 장비를 사세요. 갈아타는 재미는 남고 지출은 줄어듭니다.",
    "giftItem": "행운의 네잎클로버 키링",
    "giftReason": "장르가 바뀌어도 가방에 그대로 달아 둘 수 있는 아이템"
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
    "note": "뻗어 나가는 나무의 기운이라, 새로운 분야를 발견하고 가지를 넓혀 가는 쪽에 힘이 실립니다.",
    "metric1Bonus": 1,
    "metric2Bonus": 1
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "밝게 타오르는 불의 기운이라, 한번 마음이 가면 순식간에 뜨거워지는 쪽에 힘이 실립니다.",
    "metric1Bonus": 1,
    "metric2Bonus": 5
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "묵묵히 품는 흙의 기운이라, 한번 좋아한 것을 오래 간직하는 쪽에 힘이 실립니다.",
    "metric1Bonus": 4,
    "metric2Bonus": -2
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 취향의 기준이 분명하고 정리도 확실한 쪽에 힘이 실립니다.",
    "metric1Bonus": 2,
    "metric2Bonus": -4
  },
  "water": {
    "label": "수(水) 일간",
    "note": "깊이 스며드는 물의 기운이라, 혼자 조용히 파고드는 쪽에 힘이 실립니다.",
    "metric1Bonus": 4,
    "metric2Bonus": 2
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "새로운 작품에 제대로 꽂힌 날 밤, 나는?",
    "options": [
      {
        "text": "내일 출근이고 뭐고 일단 다음 화",
        "target": "binge"
      },
      {
        "text": "등장인물과 비하인드부터 검색",
        "target": "wiki"
      },
      {
        "text": "아무에게도 말 안 하고 혼자 조용히 감상",
        "target": "secret"
      },
      {
        "text": "신나게 보다가 옆에 뜬 다른 작품도 저장",
        "target": "switch"
      }
    ]
  },
  {
    "q": "친구가 내 최애를 처음 보고 '얘 누구야?'라고 물으면?",
    "options": [
      {
        "text": "데뷔부터 지금까지 연대기 설명 시작",
        "target": "wiki"
      },
      {
        "text": "'글쎄, 나도 잘 몰라' 하고 태연하게 넘김",
        "target": "secret"
      },
      {
        "text": "'아, 그건 저번 최애고 지금은 말이야'",
        "target": "switch"
      },
      {
        "text": "일단 이 영상부터 보라며 정주행 목록 전송",
        "target": "binge"
      }
    ]
  },
  {
    "q": "굿즈나 취미용품을 살 때 나는?",
    "options": [
      {
        "text": "집에만 두고 아무도 못 보게 보관",
        "target": "secret"
      },
      {
        "text": "새 취미 입문용 세트부터 구매",
        "target": "switch"
      },
      {
        "text": "꽂힌 그날 바로 전 종류 담기",
        "target": "binge"
      },
      {
        "text": "판본과 구성 차이를 비교한 뒤 구매",
        "target": "wiki"
      }
    ]
  },
  {
    "q": "좋아하는 작품이 드디어 완결됐다. 나는?",
    "options": [
      {
        "text": "허전할 틈 없이 다음 작품 탐색",
        "target": "switch"
      },
      {
        "text": "바로 1화로 돌아가 다시 달림",
        "target": "binge"
      },
      {
        "text": "해석 글과 인터뷰를 찾아 읽음",
        "target": "wiki"
      },
      {
        "text": "혼자 조용히 여운에 잠김",
        "target": "secret"
      }
    ]
  },
  {
    "q": "내 휴대폰에서 덕질의 흔적이 가장 잘 드러나는 곳은?",
    "options": [
      {
        "text": "새벽까지 이어진 시청 기록",
        "target": "binge"
      },
      {
        "text": "메모장에 빼곡한 정보 정리",
        "target": "wiki"
      },
      {
        "text": "비밀번호를 걸어 둔 사진첩",
        "target": "secret"
      },
      {
        "text": "분야가 제각각인 구독 목록",
        "target": "switch"
      }
    ]
  },
  {
    "q": "친구들이 말하는 나의 덕질 스타일은?",
    "options": [
      {
        "text": "물어보면 다 알려 주는 척척박사",
        "target": "wiki"
      },
      {
        "text": "네가 그걸 좋아하는 줄 몰랐어",
        "target": "secret"
      },
      {
        "text": "이번엔 또 뭐에 빠졌어?",
        "target": "switch"
      },
      {
        "text": "한번 빠지면 연락 두절",
        "target": "binge"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일지로 화개 글자(진·술·축·미) 확인 중...",
  "6가지 덕질 상황 답변으로 화개 지수와 과몰입 위험도 측정 중...",
  "당신만의 덕질 DNA 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { binge: 0, wiki: 0, secret: 0, switch: 0 };

export default function HwagaeTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("binge");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "hwagae", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "hwagae", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "hwagae", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `덕질DNA-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "hwagae", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "hwagae", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/hwagae`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  // 간이 판정: 일지가 진·술·축·미(辰戌丑未)면 화개 글자로 봅니다.
  const hasHwagae = saju ? ["진", "술", "축", "미"].includes(saju.jiji) : false;
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + (hasHwagae ? 10 : 0) + seed));
  const metric2 = Math.min(99, Math.max(1, profile.metric2Base + element.metric2Bonus + (seed % 4)));
  const metrics = [
    { label: "화개 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-violet-300", isText: false },
    { label: "과몰입 위험도", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "덕질 필살기", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold">
            <BookHeart className="w-3.5 h-3.5" />
            사주 × 화개살 · 덕질 DNA
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 화개살 & 덕질 DNA 테스트
          </h1>
          <p className="text-xs text-slate-400">
            한번 꽂히면 끝장 보는 사주? 입덕부터 탈덕까지 내 덕질 패턴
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-violet-500"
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
                        ? "bg-violet-500 border-violet-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 몰입 기운 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-violet-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-400 to-indigo-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-violet-900/30 transition cursor-pointer"
            >
              덕질 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-violet-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-violet-400 to-indigo-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-violet-500 hover:bg-violet-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="🔮"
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
                  {saju.ilju} 일주 · 덕질 DNA
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-violet-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 덕질 DNA
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-violet-400 hover:bg-violet-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> 덕질 DNA 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 몰입 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {hasHwagae
                    ? `🪷 일지 '${saju.jiji}' · 화개 글자예요! 혼자 깊이 몰입하는 힘이 있는 사주로 풀이해 화개 지수에 반영했어요.`
                    : `🌿 일지 '${saju.jiji}' · 화개 글자(진·술·축·미)는 아니에요. 좋아하는 걸 밖으로 나누며 즐기는 쪽으로 풀이해요.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-violet-950/35 border border-violet-800/40 space-y-1">
                  <p className="text-xs font-bold text-violet-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 space-y-1.5">
                <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 오래오래 즐겁게 덕질하는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 화개는 태어난 날의 지지(일지)만 본 간이 풀이입니다.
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
              currentPath="/hwagae"
              giftTitle={`덕질 DNA 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
