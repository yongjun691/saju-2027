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
  BatteryCharging,
  Battery,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "cave" | "talk" | "sweat" | "treat";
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
  "cave": {
    "key": "cave",
    "emoji": "🕳️",
    "title": "동굴 잠수 충전형",
    "oneLiner": "연락 다 끊고 이불 속에 들어가야 비로소 100% 충전되는 사람",
    "colorFrom": "#1e40af",
    "metric1Base": 82,
    "metric1Sub": "사람 많은 곳 2시간이면 경고등",
    "metric2Base": 90,
    "metric2Sub": "혼자 하루면 풀충전",
    "textMetric": "알림 끄고 이불 속 잠수",
    "story": "사람을 만나는 게 싫은 건 아니지만, 만나고 나면 배터리가 눈에 띄게 줄어드는 타입입니다. 아무도 나를 찾지 않는 조용한 시간이 있어야 생각이 정리되고 다시 웃을 힘이 생기죠. 주말 약속이 꽉 찬 다음 주에 유독 지쳐 있다면 바로 이 이유입니다.",
    "pointTitle": "🔋 배터리가 가득 차는 순간",
    "point": "약속 없는 일요일, 폰은 무음으로 두고 좋아하는 것만 하며 보낼 때",
    "warningTitle": "⚠️ 방전을 부르는 순간",
    "warning": "피곤한데도 거절을 못 해 약속을 연달아 잡으면, 쉬는 날에도 회복이 안 되는 상태가 이어집니다.",
    "advice": "혼자 충전하는 능력은 이미 확실합니다. 일주일에 하루는 '나와의 약속'을 달력에 먼저 적어 두세요. 동굴 시간이 보장되면 사람 만나는 시간도 훨씬 즐거워집니다.",
    "giftItem": "조용한 향초 캔들",
    "giftReason": "불 끄고 혼자만의 동굴 시간을 만들어 주는 아이템"
  },
  "talk": {
    "key": "talk",
    "emoji": "🗣️",
    "title": "수다 폭발 충전형",
    "oneLiner": "혼자 끙끙 앓다가도 친구랑 두 시간 떠들고 나면 멀쩡해지는 사람",
    "colorFrom": "#1e3a8a",
    "metric1Base": 70,
    "metric1Sub": "혼자 3일이면 방전",
    "metric2Base": 88,
    "metric2Sub": "수다 2시간이면 풀충전",
    "textMetric": "통화 2시간 + 수다 한 판",
    "story": "말로 꺼내야 비로소 감정이 정리되는 타입입니다. 힘든 일이 있어도 누군가에게 털어놓는 순간 마음이 가벼워지고, 웃고 떠들다 보면 해결책까지 떠오르죠. 반대로 혼자 오래 있으면 생각이 꼬리를 물며 배터리가 빠르게 줄어듭니다.",
    "pointTitle": "🔋 배터리가 가득 차는 순간",
    "point": "퇴근길에 친구와 통화하며 오늘 있었던 일을 전부 털어놓을 때",
    "warningTitle": "⚠️ 방전을 부르는 순간",
    "warning": "털어놓을 사람이 없거나 바쁜 시기가 길어지면, 혼자 감정을 삼키다 갑자기 크게 지칠 수 있습니다.",
    "advice": "사람에게서 힘을 얻는 능력은 큰 장점입니다. 고민을 들어 줄 '수다 메이트'를 두세 명 정해 두고, 상대의 이야기도 똑같이 들어 주세요. 주고받는 수다가 가장 오래가는 충전기입니다.",
    "giftItem": "수다용 머그잔 세트",
    "giftReason": "따뜻한 음료 한 잔 앞에 두고 수다 충전을 시작하게 해 주는 아이템"
  },
  "sweat": {
    "key": "sweat",
    "emoji": "🏃",
    "title": "땀 배출 충전형",
    "oneLiner": "생각이 많아질수록 일단 밖에 나가 걸어야 머리가 비워지는 사람",
    "colorFrom": "#1d4ed8",
    "metric1Base": 64,
    "metric1Sub": "앉아만 있으면 방전",
    "metric2Base": 85,
    "metric2Sub": "땀 한 번에 리셋",
    "textMetric": "땀 흠뻑 산책·운동",
    "story": "머리로 고민하기보다 몸을 움직일 때 마음이 정리되는 타입입니다. 걷고 뛰고 땀을 흘리고 나면 복잡하던 생각이 단순해지고 잠도 잘 오죠. 반대로 하루 종일 앉아만 있거나 누워만 있으면 오히려 더 피곤해집니다.",
    "pointTitle": "🔋 배터리가 가득 차는 순간",
    "point": "답답한 날 저녁, 이어폰 꽂고 한 시간 걷고 돌아와 샤워할 때",
    "warningTitle": "⚠️ 방전을 부르는 순간",
    "warning": "바쁘다는 이유로 운동을 건너뛰기 시작하면, 몸보다 마음이 먼저 무거워집니다.",
    "advice": "몸으로 푸는 능력은 이미 훌륭합니다. 시간이 없는 날엔 10분 산책이나 스트레칭만이라도 루틴으로 남겨 두세요. 짧아도 끊기지 않는 움직임이 배터리를 지켜 줍니다.",
    "giftItem": "무선 미니 마사지건",
    "giftReason": "땀 흘린 뒤 뭉친 근육까지 풀어 주는 충전 마무리 아이템"
  },
  "treat": {
    "key": "treat",
    "emoji": "🎁",
    "title": "소확행 지름 충전형",
    "oneLiner": "맛있는 디저트 하나, 작은 선물 하나로 기분이 리셋되는 사람",
    "colorFrom": "#172554",
    "metric1Base": 58,
    "metric1Sub": "똑같은 일상에 방전",
    "metric2Base": 80,
    "metric2Sub": "작은 행복 하나로 충전",
    "textMetric": "나에게 주는 작은 선물",
    "story": "큰 휴가보다 일상 속 작은 즐거움에서 힘을 얻는 타입입니다. 새로 생긴 카페, 예쁜 소품, 오늘을 버틴 나를 위한 작은 선물 하나가 하루를 다시 살아 볼 이유가 되죠. 변화 없이 같은 하루가 반복될 때 배터리가 가장 빨리 줄어듭니다.",
    "pointTitle": "🔋 배터리가 가득 차는 순간",
    "point": "힘든 하루 끝에 나를 위한 작은 선물을 고르고 포장을 뜯을 때",
    "warningTitle": "⚠️ 방전을 부르는 순간",
    "warning": "스트레스를 지름으로만 풀다 보면, 카드값이 새로운 스트레스가 되어 돌아올 수 있습니다.",
    "advice": "작은 행복을 찾는 감각은 이미 탁월합니다. 한 달 '소확행 예산'을 정해 두고 그 안에서 즐겨 보세요. 죄책감 없는 지름이 가장 확실한 충전입니다.",
    "giftItem": "배쓰밤 입욕제 세트",
    "giftReason": "하루 끝에 나에게 주는 가장 확실한 소확행 아이템"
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
    "note": "뻗어 나가는 나무의 기운이라, 새로운 자극과 바깥 활동으로 에너지를 채우는 쪽에 힘이 실립니다.",
    "metric1Bonus": 1,
    "metric2Bonus": 2
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "밝게 퍼지는 불의 기운이라, 사람들과 어울리며 열기를 나눌 때 에너지가 채워지는 쪽에 힘이 실립니다.",
    "metric1Bonus": 3,
    "metric2Bonus": 3
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "중심을 잡는 흙의 기운이라, 익숙한 공간과 일정한 루틴 속에서 천천히 회복하는 쪽에 힘이 실립니다.",
    "metric1Bonus": -2,
    "metric2Bonus": 0
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 주변을 정리하고 혼자만의 선을 지킬 때 에너지가 채워지는 쪽에 힘이 실립니다.",
    "metric1Bonus": 0,
    "metric2Bonus": -1
  },
  "water": {
    "label": "수(水) 일간",
    "note": "고요히 흐르는 물의 기운이라, 조용한 휴식과 충분한 잠으로 깊게 회복하는 쪽에 힘이 실립니다.",
    "metric1Bonus": 2,
    "metric2Bonus": 4
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "일주일 내내 야근한 금요일 밤, 가장 하고 싶은 건?",
    "options": [
      {
        "text": "폰 무음, 아무도 안 만나고 침대로 직행",
        "target": "cave"
      },
      {
        "text": "친구한테 '나와, 할 말 많아' 연락",
        "target": "talk"
      },
      {
        "text": "헬스장이든 한강이든 일단 뛰고 옴",
        "target": "sweat"
      },
      {
        "text": "퇴근길에 나를 위한 선물 하나 결제",
        "target": "treat"
      }
    ]
  },
  {
    "q": "스트레스가 머리끝까지 찼을 때 나타나는 신호는?",
    "options": [
      {
        "text": "모든 연락이 귀찮아지고 답장이 느려짐",
        "target": "cave"
      },
      {
        "text": "누구든 붙잡고 하소연하고 싶어짐",
        "target": "talk"
      },
      {
        "text": "몸이 찌뿌둥하고 가만히 있기 힘듦",
        "target": "sweat"
      },
      {
        "text": "장바구니에 뭔가를 계속 담고 있음",
        "target": "treat"
      }
    ]
  },
  {
    "q": "완벽한 휴일 하루를 고르라면?",
    "options": [
      {
        "text": "집에서 아무것도 안 하기",
        "target": "cave"
      },
      {
        "text": "친구들과 브런치부터 저녁까지 수다 투어",
        "target": "talk"
      },
      {
        "text": "등산·러닝·자전거로 하루 종일 바깥",
        "target": "sweat"
      },
      {
        "text": "맛집 투어 + 소품샵 구경",
        "target": "treat"
      }
    ]
  },
  {
    "q": "친구가 '요즘 힘들어 보인다'고 하면?",
    "options": [
      {
        "text": "'괜찮아, 좀 쉬면 돼' 하고 혼자 정리",
        "target": "cave"
      },
      {
        "text": "기다렸다는 듯 그간의 일 전부 털어놓음",
        "target": "talk"
      },
      {
        "text": "'같이 걸을래?' 하고 산책 제안",
        "target": "sweat"
      },
      {
        "text": "'맛있는 거 먹으러 가자'로 답함",
        "target": "treat"
      }
    ]
  },
  {
    "q": "쉬었는데도 오히려 더 피곤했던 때는?",
    "options": [
      {
        "text": "약속이 줄줄이 있던 주말을 보냈을 때",
        "target": "cave"
      },
      {
        "text": "하루 종일 아무와도 말을 안 했을 때",
        "target": "talk"
      },
      {
        "text": "주말 내내 누워만 있었을 때",
        "target": "sweat"
      },
      {
        "text": "아무 이벤트 없이 똑같은 하루였을 때",
        "target": "treat"
      }
    ]
  },
  {
    "q": "내 멘탈 충전기를 딱 하나만 고르라면?",
    "options": [
      {
        "text": "암막 커튼 + 두꺼운 이불",
        "target": "cave"
      },
      {
        "text": "무제한 통화 요금제",
        "target": "talk"
      },
      {
        "text": "가벼운 러닝화",
        "target": "sweat"
      },
      {
        "text": "나에게 보내는 작은 선물 상자",
        "target": "treat"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간 오행으로 타고난 에너지 흐름 분석 중...",
  "6가지 일상 상황 답변으로 방전 속도와 충전 효율 측정 중...",
  "당신만의 멘탈 배터리 사용 설명서 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { cave: 0, talk: 0, sweat: 0, treat: 0 };

export default function RechargeTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("cave");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "recharge", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "recharge", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "recharge", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `멘탈충전-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "recharge", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "recharge", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/recharge`);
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
    { label: "방전 속도", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-rose-300", isText: false },
    { label: "충전 효율", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-blue-300", isText: false },
    { label: "최고의 충전 버튼", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold">
            <BatteryCharging className="w-3.5 h-3.5" />
            사주 × 멘탈 배터리 · 충전 방식
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            멘탈 방전 & 충전 방식 테스트
          </h1>
          <p className="text-xs text-slate-400">
            쉬어도 피곤하다면? 사주로 보는 내 멘탈 배터리 사용 설명서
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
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
                        ? "bg-blue-500 border-blue-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 에너지 흐름 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-400 to-indigo-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-blue-900/30 transition cursor-pointer"
            >
              멘탈 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-blue-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-400 to-indigo-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500 hover:bg-blue-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="🔋"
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
                  {saju.ilju} 일주 · 멘탈 충전 방식
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-blue-200 font-semibold">
                  {name.trim() || "당신"}님의 멘탈 충전 방식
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-blue-400 hover:bg-blue-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                  <Battery className="w-4 h-4" /> 멘탈 배터리 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 에너지 흐름 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-blue-950/35 border border-blue-800/40 space-y-1">
                  <p className="text-xs font-bold text-blue-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 멘탈 배터리 200% 충전하는 법
                </p>
                <p>{profile.advice}</p>
              </div>
            </section>

            <button
              onClick={() => setStep("input")}
              className="w-full py-3 rounded-2xl border border-slate-800 text-slate-400 hover:text-white text-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              다시 테스트하기
            </button>

            <TestFooter
              currentPath="/recharge"
              giftTitle={`멘탈 충전 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
