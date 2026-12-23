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
  Beer,
  Wine,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "goldenbell" | "ninja" | "midnight" | "keeper";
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
  "goldenbell": {
    "key": "goldenbell",
    "emoji": "🔔",
    "title": "골든벨 플렉스형",
    "oneLiner": "취기가 오르는 순간 '오늘은 내가 쏜다!'가 먼저 튀어나오는 사람",
    "colorFrom": "#166534",
    "metric1Base": 90,
    "metric1Sub": "2차부터 본캐 등판",
    "metric2Base": 70,
    "metric2Sub": "다음 날 카드 내역 확인 필수",
    "textMetric": "토(土) 일간 · 묵묵한 뒷수습 담당",
    "story": "술이 한두 잔 들어가면 숨어 있던 통 큰 본캐가 깨어나는 술자리 분위기 대장입니다. 건배사, 2차 제안, 계산까지 앞장서서 '오늘 진짜 재밌었다'는 말을 듣게 만들죠. 다만 그 다음 날 아침, 결제 문자를 보고 가장 크게 놀라는 사람도 바로 이 사람입니다.",
    "pointTitle": "🍻 텐션이 빛나는 순간",
    "point": "어색하던 첫 모임을 건배사 한 번으로 단숨에 친한 사이로 만들 때",
    "warningTitle": "⚠️ 흑역사가 생기는 순간",
    "warning": "기분이 최고조일 때 '여기 다 내가 계산할게요'가 튀어나오면, 다음 날 통장과 함께 이불킥을 하게 됩니다.",
    "advice": "분위기를 띄우는 능력은 이미 최고입니다. 술자리 시작 전에 '오늘 쓸 돈'을 미리 정하고 카드는 하나만 챙겨 보세요. 텐션은 그대로, 다음 날 후회는 절반으로 줄어듭니다.",
    "giftItem": "각인 가죽 카드지갑",
    "giftReason": "취해도 카드만큼은 꽁꽁 지키라는 의미로, 골든벨 본능을 잠가 줄 지갑"
  },
  "ninja": {
    "key": "ninja",
    "emoji": "🥷",
    "title": "소리 없는 귀가 닌자형",
    "oneLiner": "분명 아까까지 옆에 있었는데, 정신 차려 보면 이미 집에 도착해 있는 사람",
    "colorFrom": "#14532d",
    "metric1Base": 40,
    "metric1Sub": "1차까지만 풀가동",
    "metric2Base": 16,
    "metric2Sub": "흑역사 생기기 전에 퇴근",
    "textMetric": "화(火) 일간 · 분위기 담당 메이트",
    "story": "적당히 웃고 적당히 마시다가, 분위기가 무너지기 직전에 아무도 모르게 사라지는 술자리 생존 전문가입니다. 다음 날 단톡방에 흑역사가 올라와도 그 안에 내 사진은 없죠. 대신 '너 언제 갔어?'라는 질문을 가장 많이 받습니다.",
    "pointTitle": "🍻 텐션이 빛나는 순간",
    "point": "다들 지쳐 갈 때 다음 날 멀쩡한 컨디션으로 모두의 안부를 챙길 때",
    "warningTitle": "⚠️ 흑역사가 생기는 순간",
    "warning": "말없이 사라지는 일이 반복되면, 친구들은 내가 자리가 불편했거나 서운한 게 있다고 오해할 수 있습니다.",
    "advice": "자기 관리 능력은 이미 만렙입니다. 나갈 때 '나 먼저 들어갈게, 재밌었어!' 한마디만 남겨 보세요. 닌자의 깔끔함에 센스까지 더해집니다.",
    "giftItem": "온열 수면안대",
    "giftReason": "남들보다 먼저 집에 도착한 닌자의 꿀잠을 지켜 주는 아이템"
  },
  "midnight": {
    "key": "midnight",
    "emoji": "📱",
    "title": "새벽 연락 폭주형",
    "oneLiner": "술만 들어가면 연락처 목록을 정주행하며 '자니…?'를 보내는 사람",
    "colorFrom": "#15803d",
    "metric1Base": 78,
    "metric1Sub": "취하면 감성 200%",
    "metric2Base": 88,
    "metric2Sub": "폰 압수 시급",
    "textMetric": "금(金) 일간 · 단호한 폰 압수 담당",
    "story": "평소엔 꾹꾹 눌러 두던 감정이 술과 함께 한꺼번에 흘러나오는 감성 폭주 타입입니다. 옛 친구, 짝사랑, 전 애인까지 갑자기 보고 싶어지고, 그 마음을 참지 못해 메시지로 보내 버리죠. 다음 날 보낸 메시지함을 여는 순간이 하루 중 가장 긴 1분이 됩니다.",
    "pointTitle": "🍻 텐션이 빛나는 순간",
    "point": "평소 못 하던 고마운 마음을 친구들에게 솔직하게 털어놓을 때",
    "warningTitle": "⚠️ 흑역사가 생기는 순간",
    "warning": "새벽 감성으로 보낸 연락은 상대에게 부담이 되고, 다음 날의 나에게는 지우고 싶은 기록이 됩니다.",
    "advice": "솔직한 마음은 이미 큰 장점입니다. 술자리에서는 메모장에 먼저 적어 두고, 보낼지는 다음 날 맨정신으로 정해 보세요. 진심은 지키고 흑역사는 막을 수 있습니다.",
    "giftItem": "해장 드립백 커피 세트",
    "giftReason": "다음 날 아침 정신을 깨우고 보낸 메시지를 수습할 힘을 주는 아이템"
  },
  "keeper": {
    "key": "keeper",
    "emoji": "🧯",
    "title": "흑역사 봉인 지킴이형",
    "oneLiner": "모두가 취해도 끝까지 정신 붙잡고 택시 잡아 주고 계산까지 마무리하는 사람",
    "colorFrom": "#052e16",
    "metric1Base": 52,
    "metric1Sub": "분위기에만 취하는 타입",
    "metric2Base": 8,
    "metric2Sub": "흑역사 0건, 목격만 다수",
    "textMetric": "목(木) 일간 · 텐션 끌어올림 담당",
    "story": "술자리의 시작부터 끝까지 모두의 상태를 살피는 든든한 보호자입니다. 물을 시키고, 취한 친구 옆에 앉고, 마지막엔 모두가 집에 잘 들어갔는지 확인하죠. 덕분에 친구들의 흑역사는 이 사람 손에서 조용히 봉인됩니다.",
    "pointTitle": "🍻 텐션이 빛나는 순간",
    "point": "새벽 2시, 친구들을 한 명씩 택시에 태워 보내고 '도착하면 연락해' 할 때",
    "warningTitle": "⚠️ 흑역사가 생기는 순간",
    "warning": "늘 챙기는 역할만 하다 보면 정작 나는 술자리를 즐기지 못하고 피로와 서운함이 쌓일 수 있습니다.",
    "advice": "책임감은 이미 대체 불가입니다. 다음 모임에서는 뒷수습 담당을 한 명 더 정해 두고, 나도 한 번쯤은 마음 편히 웃어 보세요. 보호자에게도 쉬는 날이 필요합니다.",
    "giftItem": "해장 허브티 세트",
    "giftReason": "모두를 챙기느라 지친 지킴이의 다음 날 속을 따뜻하게 달래 주는 아이템"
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
    "note": "뻗어 나가는 나무의 기운이라, 분위기가 오르면 말과 행동이 함께 커지며 판을 키우는 쪽에 힘이 실립니다.",
    "metric1Bonus": 3,
    "metric2Bonus": 2
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "활활 타오르는 불의 기운이라, 흥이 빨리 오르고 텐션이 한 번에 폭발하는 쪽에 힘이 실립니다.",
    "metric1Bonus": 5,
    "metric2Bonus": 3
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "중심을 잡는 흙의 기운이라, 취해도 자리를 지키며 사람들을 챙기는 쪽에 힘이 실립니다.",
    "metric1Bonus": 0,
    "metric2Bonus": -2
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 취해도 포커페이스를 유지하고 선을 지키는 쪽에 힘이 실립니다.",
    "metric1Bonus": -3,
    "metric2Bonus": -3
  },
  "water": {
    "label": "수(水) 일간",
    "note": "고요히 흐르는 물의 기운이라, 겉으론 차분하지만 술이 들어가면 감성이 깊어지는 쪽에 힘이 실립니다.",
    "metric1Bonus": -4,
    "metric2Bonus": 2
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "1차가 끝나고 '2차 가자!'는 말이 나오면?",
    "options": [
      {
        "text": "'2차는 내가 쏜다!' 하고 앞장섬",
        "target": "goldenbell"
      },
      {
        "text": "화장실 간다 하고 그대로 택시 탐",
        "target": "ninja"
      },
      {
        "text": "'잠깐, 한 명 더 부르자' 연락처부터 엶",
        "target": "midnight"
      },
      {
        "text": "인원 체크하고 가까운 2차 장소 검색",
        "target": "keeper"
      }
    ]
  },
  {
    "q": "술이 좀 오른 밤 11시, 내 휴대폰 화면은?",
    "options": [
      {
        "text": "단톡방에 '다 나와!! 내가 쏜다' 소집령",
        "target": "goldenbell"
      },
      {
        "text": "택시 앱 켜고 도착 예정 시간 확인 중",
        "target": "ninja"
      },
      {
        "text": "옛 연인·짝사랑 프로필 사진 감상 중",
        "target": "midnight"
      },
      {
        "text": "친구들 귀가 확인용 공지 작성 중",
        "target": "keeper"
      }
    ]
  },
  {
    "q": "메뉴판을 받았을 때 나의 안주 주문 스타일은?",
    "options": [
      {
        "text": "'여기서부터 여기까지 다 주세요'",
        "target": "goldenbell"
      },
      {
        "text": "다들 시키는 거 조용히 같이 먹음",
        "target": "ninja"
      },
      {
        "text": "분위기 따라 감성 안주(먹태·라면) 추가",
        "target": "midnight"
      },
      {
        "text": "인원수 계산해서 양 딱 맞게 주문",
        "target": "keeper"
      }
    ]
  },
  {
    "q": "술자리 분위기가 최고조일 때 나는?",
    "options": [
      {
        "text": "건배사 외치고 다 같이 원샷 유도",
        "target": "goldenbell"
      },
      {
        "text": "적당히 웃으며 퇴장 타이밍 계산",
        "target": "ninja"
      },
      {
        "text": "갑자기 진지하게 속마음 고백 시작",
        "target": "midnight"
      },
      {
        "text": "물 시키고 취한 친구 옆자리로 이동",
        "target": "keeper"
      }
    ]
  },
  {
    "q": "다음 날 아침, 눈 뜨자마자 하는 일은?",
    "options": [
      {
        "text": "카드 결제 문자 확인하고 동공 지진",
        "target": "goldenbell"
      },
      {
        "text": "멀쩡하게 일어나 단톡방 흑역사 감상",
        "target": "ninja"
      },
      {
        "text": "보낸 메시지함 열고 이불킥",
        "target": "midnight"
      },
      {
        "text": "'다들 잘 들어갔지?' 생존 확인 메시지",
        "target": "keeper"
      }
    ]
  },
  {
    "q": "숙취가 남은 날, 나의 해장 루틴은?",
    "options": [
      {
        "text": "'해장도 내가 쏜다' 국밥집 소집",
        "target": "goldenbell"
      },
      {
        "text": "일찍 자서 해장할 것도 별로 없음",
        "target": "ninja"
      },
      {
        "text": "아이스 아메리카노 들고 메시지 삭제 작업",
        "target": "midnight"
      },
      {
        "text": "꿀물이나 따뜻한 차 마시며 친구들 안부 체크",
        "target": "keeper"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간 오행으로 타고난 발산 기질 분석 중...",
  "6가지 술자리 상황 답변으로 텐션 폭발력과 이불킥 확률 측정 중...",
  "당신만의 술자리 캐릭터 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { goldenbell: 0, ninja: 0, midnight: 0, keeper: 0 };

export default function DrinkingTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("goldenbell");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "drinking", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "drinking", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "drinking", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `술자리텐션-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "drinking", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "drinking", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/drinking`);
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
    { label: "텐션 폭발력", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-green-300", isText: false },
    { label: "이불킥 확률", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "찰떡 술친구", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/15 border border-green-500/30 text-green-300 text-xs font-semibold">
            <Beer className="w-3.5 h-3.5" />
            사주 × 술자리 · 흑역사 봉인력
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            사주 × 술자리 텐션 & 흑역사 봉인력
          </h1>
          <p className="text-xs text-slate-400">
            술만 들어가면 본캐 등판? 내 술자리 캐릭터와 다음 날 이불킥 확률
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-green-500"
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
                        ? "bg-green-500 border-green-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 발산 기질 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-green-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-green-400 to-emerald-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-green-900/30 transition cursor-pointer"
            >
              술자리 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-green-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-400 to-emerald-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-green-500 hover:bg-green-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="🍻"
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
                  {saju.ilju} 일주 · 술자리 캐릭터
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-green-200 font-semibold">
                  {name.trim() || "당신"}님의 술자리 캐릭터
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-green-400 hover:bg-green-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-green-300 flex items-center gap-1.5">
                  <Wine className="w-4 h-4" /> 술자리 캐릭터 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 발산 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-green-950/35 border border-green-800/40 space-y-1">
                  <p className="text-xs font-bold text-green-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 흑역사 봉인력 200% 끌어올리는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 과음은 건강을 해치고, 음주는 만 19세 이상만!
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
              currentPath="/drinking"
              giftTitle={`술자리 캐릭터 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
