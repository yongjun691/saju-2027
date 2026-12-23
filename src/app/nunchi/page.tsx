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
  Radar,
  Shield,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "yesman" | "radar" | "cutter" | "dodger";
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
  "yesman": {
    "key": "yesman",
    "emoji": "🙇",
    "title": "속으로 100번 거절하는 예스맨",
    "oneLiner": "입은 '그럼요!', 마음은 '안 돼요…'인 사람",
    "colorFrom": "#3730a3",
    "metric1Base": 78,
    "metric1Sub": "부탁하려는 기색도 감지",
    "metric2Base": 92,
    "metric2Sub": "죄송합니다 5연타",
    "textMetric": "\"생각해 보고 연락할게\" 3초 룰",
    "story": "거절하는 상상만으로도 미안해지는 타입입니다. 부탁을 듣는 순간 '이번엔 안 된다고 해야지' 다짐하지만, 입에서는 이미 '괜찮아, 해 줄게'가 나와 있죠. 집에 오는 길에 속으로 거절 멘트를 완벽하게 완성합니다.",
    "pointTitle": "📡 눈치가 빛나는 순간",
    "point": "모두가 꺼리는 일에 먼저 손을 내밀어 '네 덕분이야'라는 말을 듣는 순간",
    "warningTitle": "⚠️ 혼자 앓게 되는 순간",
    "warning": "내 일도 밀려 있는데 부탁을 세 개째 받아 온 날. 화도 못 내고 밤에 혼자 천장만 봅니다.",
    "advice": "착한 마음은 그대로 두고 대답 시간만 늦춰 보세요. 바로 답하지 말고 '일정 보고 연락할게'라고 말한 뒤 3초만 숨을 고르면 됩니다. 시간을 벌면 거절도 훨씬 부드러워집니다.",
    "giftItem": "거절 멘트 연습용 다이어리",
    "giftReason": "하고 싶었던 거절을 먼저 글로 연습해 보고 싶은 사람에게 맞는 아이템"
  },
  "radar": {
    "key": "radar",
    "emoji": "📡",
    "title": "분위기 1초 컷 인간 레이더",
    "oneLiner": "공기 흐름이 바뀐 걸 제일 먼저 아는 사람",
    "colorFrom": "#312e81",
    "metric1Base": 94,
    "metric1Sub": "공기 흐름까지 읽음",
    "metric2Base": 70,
    "metric2Sub": "상대 표정부터 계산",
    "textMetric": "\"내 탓 아님\" 하루 한 번 외치기",
    "story": "말투, 표정, 답장 간격까지 자동으로 읽히는 타입입니다. 'ㅋㅋㅋ'가 'ㅋ'으로 줄면 이유를 찾기 시작하고, 자리의 온도가 변하면 누구보다 먼저 알아채죠. 섬세한 배려가 강점이지만 레이더를 끄는 버튼이 없다는 게 고민입니다.",
    "pointTitle": "📡 눈치가 빛나는 순간",
    "point": "다들 모르고 지나친 친구의 힘든 기색을 먼저 알아보고 챙기는 순간",
    "warningTitle": "⚠️ 혼자 앓게 되는 순간",
    "warning": "상대는 그냥 피곤했을 뿐인데, 혼자 지난 대화를 처음부터 다시 읽으며 원인을 찾습니다.",
    "advice": "읽어 내는 힘은 이미 만렙입니다. 추측이 길어지면 '혹시 무슨 일 있어?' 하고 한 번만 물어보세요. 열 번의 추리보다 한 번의 질문이 마음을 편하게 해 줍니다.",
    "giftItem": "온열 수면안대",
    "giftReason": "온종일 켜 둔 레이더를 잠시 꺼 두고 싶은 사람에게 맞는 아이템"
  },
  "cutter": {
    "key": "cutter",
    "emoji": "🧊",
    "title": "3초 칼답 단호박",
    "oneLiner": "'그건 어려울 것 같아요'가 바로 나오는 사람",
    "colorFrom": "#134e4a",
    "metric1Base": 32,
    "metric1Sub": "읽었지만 신경 안 씀",
    "metric2Base": 12,
    "metric2Sub": "안 돼요, 끝",
    "textMetric": "거절 뒤에 \"대신 이건 어때?\"",
    "story": "되는 것과 안 되는 것이 분명한 타입입니다. 거절은 거절일 뿐 관계와는 별개라고 생각하고, 돌려 말하는 시간이 오히려 서로에게 손해라고 믿죠. 덕분에 약속한 일은 반드시 지키는 믿음직한 사람으로 통합니다.",
    "pointTitle": "📡 눈치가 빛나는 순간",
    "point": "아무도 말 못 하던 불편한 이야기를 깔끔하게 꺼내 정리하는 순간",
    "warningTitle": "⚠️ 혼자 앓게 되는 순간",
    "warning": "내 기준으로는 담백하게 말했는데, 상대가 며칠째 서운해하고 있다는 걸 뒤늦게 전해 듣습니다.",
    "advice": "분명함은 큰 장점입니다. 거절 앞에 '말해 줘서 고마워' 한마디만 붙여 보세요. 내용은 그대로인데 듣는 사람의 온도가 달라집니다.",
    "giftItem": "드립백 커피 선물세트",
    "giftReason": "단호한 한마디 뒤에 부드럽게 건네기 좋은 아이템"
  },
  "dodger": {
    "key": "dodger",
    "emoji": "🎭",
    "title": "핑계 제조 시나리오 작가",
    "oneLiner": "거절 대신 없던 일정을 만들어 내는 사람",
    "colorFrom": "#115e59",
    "metric1Base": 64,
    "metric1Sub": "빠져나갈 타이밍을 앎",
    "metric2Base": 58,
    "metric2Sub": "돌려 말하기 3단 콤보",
    "textMetric": "핑계는 한 문장까지만",
    "story": "싫다는 말은 못 하지만 그냥 해 주기도 싫은 타입입니다. '그날 마침 가족 모임이…'로 시작하는 설정이 술술 나오고, 앞뒤를 맞추는 솜씨도 훌륭하죠. 모두의 기분을 지키는 기술이지만, 설정을 기억하는 건 전부 내 몫입니다.",
    "pointTitle": "📡 눈치가 빛나는 순간",
    "point": "서로 얼굴 붉힐 뻔한 상황을 재치 있는 한마디로 넘기는 순간",
    "warningTitle": "⚠️ 혼자 앓게 되는 순간",
    "warning": "'그날 바쁘다며?'라는 말과 함께 내가 잊고 있던 핑계가 되돌아옵니다.",
    "advice": "상대를 배려하는 재치는 충분합니다. 핑계가 길어질수록 들킬 곳도 늘어나니 '이번엔 어렵겠어, 다음에 같이하자' 한 문장으로 끝내 보세요. 기억할 설정이 없으면 마음도 가벼워집니다.",
    "giftItem": "릴랙스 허브티 선물세트",
    "giftReason": "머릿속 시나리오를 잠시 멈추고 쉬어 가게 해 주는 아이템"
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
    "note": "곁으로 뻗는 나무의 기운이라, 상대를 배려하고 맞춰 주는 쪽에 힘이 실립니다.",
    "metric1Bonus": 3,
    "metric2Bonus": 4
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "환하게 드러나는 불의 기운이라, 마음에 있는 말을 바로 꺼내는 쪽에 힘이 실립니다.",
    "metric1Bonus": -3,
    "metric2Bonus": -4
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "가운데서 받아 주는 흙의 기운이라, 양쪽을 중재하며 묵묵히 떠안는 쪽에 힘이 실립니다.",
    "metric1Bonus": 0,
    "metric2Bonus": 2
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 되는 것과 안 되는 것을 분명히 나누는 쪽에 힘이 실립니다.",
    "metric1Bonus": -3,
    "metric2Bonus": -6
  },
  "water": {
    "label": "수(水) 일간",
    "note": "틈새로 스며드는 물의 기운이라, 말하지 않은 분위기까지 읽어 내는 쪽에 힘이 실립니다.",
    "metric1Bonus": 5,
    "metric2Bonus": 3
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "친한 사람이 애매하게 곤란한 부탁을 하면?",
    "options": [
      {
        "text": "속으론 싫은데 입은 이미 '그래!'",
        "target": "yesman"
      },
      {
        "text": "거절하면 어떤 표정일지부터 상상",
        "target": "radar"
      },
      {
        "text": "'그건 좀 어렵겠다' 하고 바로 답함",
        "target": "cutter"
      },
      {
        "text": "'아, 하필 그날 일정이…'",
        "target": "dodger"
      }
    ]
  },
  {
    "q": "식당에서 주문한 것과 다른 메뉴가 나왔다. 나는?",
    "options": [
      {
        "text": "직원이 바쁜지부터 살핌",
        "target": "radar"
      },
      {
        "text": "바로 '이거 안 시켰어요'",
        "target": "cutter"
      },
      {
        "text": "'혹시 이게 제가 시킨 건가요…?' 하고 돌려 말함",
        "target": "dodger"
      },
      {
        "text": "그냥 맛있게 먹음",
        "target": "yesman"
      }
    ]
  },
  {
    "q": "친구가 약속 한 시간 전에 취소하자고 하면?",
    "options": [
      {
        "text": "'다음엔 미리 말해 줘' 하고 말함",
        "target": "cutter"
      },
      {
        "text": "'나도 마침 일이 생겼어' 하고 맞춰 줌",
        "target": "dodger"
      },
      {
        "text": "'괜찮아!' 하고 다시 집으로",
        "target": "yesman"
      },
      {
        "text": "혹시 나한테 서운한 게 있나 생각",
        "target": "radar"
      }
    ]
  },
  {
    "q": "모두 앞에서 칭찬을 받았을 때 나는?",
    "options": [
      {
        "text": "농담으로 슬쩍 화제를 돌림",
        "target": "dodger"
      },
      {
        "text": "'아니에요, 다 덕분이에요' 무한 반복",
        "target": "yesman"
      },
      {
        "text": "다른 사람들 표정부터 확인",
        "target": "radar"
      },
      {
        "text": "'감사합니다!' 하고 쿨하게 받음",
        "target": "cutter"
      }
    ]
  },
  {
    "q": "상대의 답장이 평소보다 짧다. 나는?",
    "options": [
      {
        "text": "내가 먼저 사과할 거리를 찾음",
        "target": "yesman"
      },
      {
        "text": "지난 대화를 처음부터 다시 읽음",
        "target": "radar"
      },
      {
        "text": "'바쁜가 보다' 하고 끝",
        "target": "cutter"
      },
      {
        "text": "웃긴 사진을 보내 분위기를 떠봄",
        "target": "dodger"
      }
    ]
  },
  {
    "q": "모임을 먼저 나가고 싶을 때 나는?",
    "options": [
      {
        "text": "분위기가 풀리는 타이밍을 계산",
        "target": "radar"
      },
      {
        "text": "'나 먼저 갈게!' 하고 일어남",
        "target": "cutter"
      },
      {
        "text": "'아, 막차 시간이…' 카드 사용",
        "target": "dodger"
      },
      {
        "text": "말을 못 꺼내고 끝까지 남음",
        "target": "yesman"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간 오행으로 눈치 기질 확인 중...",
  "6가지 상황 답변으로 눈치 레이더 감도와 거절 난이도 측정 중...",
  "당신만의 눈치·거절 유형 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { yesman: 0, radar: 0, cutter: 0, dodger: 0 };

export default function NunchiTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("yesman");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "nunchi", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "nunchi", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "nunchi", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `눈치거절유형-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "nunchi", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "nunchi", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/nunchi`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metric2 = Math.min(99, Math.max(1, profile.metric2Base + element.metric2Bonus + (seed % 4)));
  // 거절 난이도 점수를 4단계 이름으로 바꿔 보여 줍니다.
  const refuseLevel = metric2 >= 85 ? "극악" : metric2 >= 60 ? "상" : metric2 >= 35 ? "중" : "하";
  const metrics = [
    { label: "눈치 레이더 감도", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-indigo-300", isText: false },
    { label: "거절 발사 난이도", value: refuseLevel, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "2027 멘탈 보호 치트키", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Radar className="w-3.5 h-3.5" />
            사주 × 눈치력 · 거절 난이도
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 눈치력 만렙 & 거절 난이도
          </h1>
          <p className="text-xs text-slate-400">
            말투 0.1초만 달라져도 ‘나한테 화났나?’ 생각하는 사람 모여라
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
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
                        ? "bg-indigo-500 border-indigo-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 눈치 기운 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-400 to-teal-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-indigo-900/30 transition cursor-pointer"
            >
              눈치 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-indigo-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-400 to-teal-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:bg-indigo-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="📡"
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
                  {saju.ilju} 일주 · 눈치·거절 유형
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-indigo-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 눈치·거절 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-indigo-400 hover:bg-indigo-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> 눈치·거절 유형 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 눈치 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-indigo-950/35 border border-indigo-800/40 space-y-1">
                  <p className="text-xs font-bold text-indigo-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-teal-950/30 border border-teal-800/40 space-y-1.5">
                <p className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 관계는 지키고 나도 지키는 거절법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 태어난 날의 천간(일간) 오행만 본 간이 풀이입니다.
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
              currentPath="/nunchi"
              giftTitle={`눈치·거절 유형 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
