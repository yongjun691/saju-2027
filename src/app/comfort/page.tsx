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
  MessageCircleHeart,
  HeartHandshake,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "empath" | "solver" | "feeder" | "clown";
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
  "empath": {
    "key": "empath",
    "emoji": "😭",
    "title": "같이 우는 공감봇형",
    "oneLiner": "고민 들어 주러 갔다가 당사자보다 먼저 우는 사람",
    "colorFrom": "#9a3412",
    "metric1Base": 88,
    "metric1Sub": "들어 주기만 해도 힐링",
    "metric2Base": 10,
    "metric2Sub": "팩폭은 마음이 아파서 못 함",
    "textMetric": "'헐, 진짜 속상했겠다'",
    "story": "상대의 감정을 그대로 받아 느끼는 타입입니다. 해결책을 말하기 전에 같이 화내고 같이 울어 주니, 친구들은 힘든 일이 생기면 당신부터 찾죠. 대신 통화를 끊고 나면 남의 고민이 내 마음에 그대로 남아 있습니다.",
    "pointTitle": "🫂 내 위로가 통하는 순간",
    "point": "조언은 필요 없고 그저 내 편이 필요한 친구 옆에 앉아 있을 때",
    "warningTitle": "⚠️ 위로가 엇나가는 순간",
    "warning": "함께 감정에 빠져들다 친구가 오히려 당신을 달래고 있을 때. 듣는 쪽도 지치기 쉽습니다.",
    "advice": "공감력은 귀한 재능입니다. 긴 통화 뒤에는 산책이나 음악처럼 내 마음을 비우는 시간을 꼭 가지세요. 내가 단단해야 다음에도 친구의 이야기를 들어 줄 수 있습니다.",
    "giftItem": "퍼퓸 핸드크림",
    "giftReason": "마음 쓰느라 지친 손끝에 작은 향을 남겨 주는 아이템"
  },
  "solver": {
    "key": "solver",
    "emoji": "🛠️",
    "title": "3단계 솔루션 해결사형",
    "oneLiner": "눈물 닦기도 전에 대책부터 꺼내는 사람",
    "colorFrom": "#7c2d12",
    "metric1Base": 64,
    "metric1Sub": "해결력은 최상위권",
    "metric2Base": 84,
    "metric2Sub": "위로하려다 회의가 됨",
    "textMetric": "장단점 정리한 해결책",
    "story": "친구가 힘들면 어떻게든 문제를 없애 주고 싶은 타입입니다. 이야기를 듣는 동안 머릿속에는 이미 원인과 대책이 정리돼 있죠. 진심으로 걱정해서 하는 말인데, 가끔 '너 지금 나 혼내는 거야?'라는 반응이 돌아와 억울합니다.",
    "pointTitle": "🫂 내 위로가 통하는 순간",
    "point": "당장 무엇부터 해야 할지 모르는 친구에게 순서를 정리해 줄 때",
    "warningTitle": "⚠️ 위로가 엇나가는 순간",
    "warning": "그냥 들어 달라는 말에 '그러니까 네가 먼저 했어야지'가 나올 때. 맞는 말이라 더 아픕니다.",
    "advice": "해결력은 이미 충분합니다. 조언하기 전에 '들어 주는 게 좋아, 같이 방법을 찾는 게 좋아?' 한 번만 물어보세요. 순서만 바꿔도 같은 말이 훨씬 따뜻하게 들립니다.",
    "giftItem": "행운의 각인 볼펜",
    "giftReason": "친구의 고민을 함께 적고 정리해 주는 해결사용 아이템"
  },
  "feeder": {
    "key": "feeder",
    "emoji": "🍗",
    "title": "말없이 밥 사주는 행동파형",
    "oneLiner": "위로는 서툴러도 치킨은 보내는 사람",
    "colorFrom": "#c2410c",
    "metric1Base": 76,
    "metric1Sub": "말보다 배달이 빠름",
    "metric2Base": 34,
    "metric2Sub": "말이 적어 사고도 적음",
    "textMetric": "'일단 먹고 얘기하자'",
    "story": "무슨 말을 해야 할지 몰라서 대신 몸이 움직이는 타입입니다. 말없이 밥을 사고, 집 앞까지 데리러 가고, 좋아하는 간식을 보내죠. 그 자리에서는 무뚝뚝해 보여도 시간이 지나면 가장 오래 기억에 남는 위로입니다.",
    "pointTitle": "🫂 내 위로가 통하는 순간",
    "point": "아무것도 못 먹고 있던 친구 앞에 따뜻한 한 끼를 놓아 줄 때",
    "warningTitle": "⚠️ 위로가 엇나가는 순간",
    "warning": "말로 듣고 싶은 친구에게 밥만 사 줄 때. 마음을 몰라 준다고 오해받을 수 있습니다.",
    "advice": "행동으로 보여 주는 진심은 강합니다. 거기에 '네 얘기 듣고 걱정돼서 왔어' 한 문장만 더해 보세요. 짧은 한마디가 따뜻한 한 끼의 의미를 완성해 줍니다.",
    "giftItem": "허브티 선물세트",
    "giftReason": "말 대신 따뜻한 한 잔으로 마음을 전하기 좋은 아이템"
  },
  "clown": {
    "key": "clown",
    "emoji": "🤡",
    "title": "개그로 덮는 분위기 전환형",
    "oneLiner": "어떻게든 한 번은 웃기고 마는 사람",
    "colorFrom": "#881337",
    "metric1Base": 70,
    "metric1Sub": "우울한 공기 환기 담당",
    "metric2Base": 56,
    "metric2Sub": "타이밍 놓치면 역효과",
    "textMetric": "눈물 쏙 들어가는 드립",
    "story": "무거운 공기를 오래 견디지 못하는 타입입니다. 친구가 울고 있으면 어떻게든 한 번 웃게 만들고 싶어서 드립과 흑역사를 총동원하죠. 덕분에 '너랑 있으면 잊게 돼'라는 말을 듣지만, 정작 진지한 이야기는 어색해합니다.",
    "pointTitle": "🫂 내 위로가 통하는 순간",
    "point": "한참 울고 난 친구가 당신의 한마디에 피식 웃음을 터뜨릴 때",
    "warningTitle": "⚠️ 위로가 엇나가는 순간",
    "warning": "아직 이야기가 끝나지 않았는데 농담이 먼저 나올 때. 가볍게 여긴다고 느낄 수 있습니다.",
    "advice": "웃음을 주는 힘은 큰 선물입니다. 드립은 친구의 이야기를 끝까지 듣고 나서 꺼내 보세요. 먼저 충분히 들어 준 사람의 농담은 훨씬 따뜻하게 전해집니다.",
    "giftItem": "피규어 배쓰밤 세트",
    "giftReason": "울적한 하루 끝에 작은 웃음을 선물하는 아이템"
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
    "note": "뻗어 나가는 나무의 기운이라, 다시 일어설 수 있다고 북돋아 주는 위로 쪽에 힘이 실립니다.",
    "metric1Bonus": 2,
    "metric2Bonus": 1
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "밝게 퍼지는 불의 기운이라, 함께 화내고 함께 웃으며 감정을 나누는 쪽에 힘이 실립니다.",
    "metric1Bonus": 3,
    "metric2Bonus": 2
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "중심을 잡는 흙의 기운이라, 묵묵히 곁을 지키며 편안하게 해 주는 쪽에 힘이 실립니다.",
    "metric1Bonus": 4,
    "metric2Bonus": -3
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 문제를 냉정하게 짚어 주는 위로 쪽에 힘이 실립니다.",
    "metric1Bonus": -2,
    "metric2Bonus": 5
  },
  "water": {
    "label": "수(水) 일간",
    "note": "고요히 흐르는 물의 기운이라, 끝까지 들어 주며 마음을 읽는 쪽에 힘이 실립니다.",
    "metric1Bonus": 4,
    "metric2Bonus": -2
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "친구가 울면서 전화했다. 내 첫마디는?",
    "options": [
      {
        "text": "'헐, 무슨 일이야…' 나도 목이 멤",
        "target": "empath"
      },
      {
        "text": "'천천히, 처음부터 말해 봐' 상황 파악",
        "target": "solver"
      },
      {
        "text": "'밥은 먹었어? 지금 갈게'",
        "target": "feeder"
      },
      {
        "text": "'누구야, 내가 대신 울어 줄까?'",
        "target": "clown"
      }
    ]
  },
  {
    "q": "시험이나 면접에 떨어진 친구에게 보내는 메시지는?",
    "options": [
      {
        "text": "'다음 일정이 언제야? 같이 준비하자'",
        "target": "solver"
      },
      {
        "text": "말없이 치킨 쿠폰부터 전송",
        "target": "feeder"
      },
      {
        "text": "'면접관이 보는 눈이 없네, 내가 혼내 줄게'",
        "target": "clown"
      },
      {
        "text": "'얼마나 속상해… 내가 다 눈물 난다'",
        "target": "empath"
      }
    ]
  },
  {
    "q": "친구가 상사 욕을 한 시간째 하고 있다면?",
    "options": [
      {
        "text": "조용히 안주를 하나 더 시켜 줌",
        "target": "feeder"
      },
      {
        "text": "상사 성대모사로 분위기를 뒤집음",
        "target": "clown"
      },
      {
        "text": "같이 화내다 내가 더 흥분함",
        "target": "empath"
      },
      {
        "text": "'그럼 이렇게 해 보는 건 어때?' 대안 제시",
        "target": "solver"
      }
    ]
  },
  {
    "q": "'나 요즘 좀 힘들어'라는 메시지를 받으면?",
    "options": [
      {
        "text": "웃긴 영상 열 개를 연달아 보냄",
        "target": "clown"
      },
      {
        "text": "바로 전화해서 두 시간 들어 줌",
        "target": "empath"
      },
      {
        "text": "무엇 때문인지 원인부터 물어봄",
        "target": "solver"
      },
      {
        "text": "'오늘 저녁 비워 둬, 내가 살게'",
        "target": "feeder"
      }
    ]
  },
  {
    "q": "위로하다가 가장 자주 하는 실수는?",
    "options": [
      {
        "text": "친구보다 내가 더 많이 울어 버림",
        "target": "empath"
      },
      {
        "text": "위로였는데 '혼내는 거야?' 소리를 들음",
        "target": "solver"
      },
      {
        "text": "무슨 말을 할지 몰라 밥만 계속 권함",
        "target": "feeder"
      },
      {
        "text": "농담을 던졌는데 분위기가 얼어붙음",
        "target": "clown"
      }
    ]
  },
  {
    "q": "반대로 내가 힘들 때 가장 듣고 싶은 말은?",
    "options": [
      {
        "text": "'내가 도와줄게, 같이 해결하자'",
        "target": "solver"
      },
      {
        "text": "'나와, 맛있는 거 먹자'",
        "target": "feeder"
      },
      {
        "text": "'야, 내 흑역사 하나 들려줄까?'",
        "target": "clown"
      },
      {
        "text": "'네 마음 다 이해해'",
        "target": "empath"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간 오행으로 타고난 위로 방식 분석 중...",
  "6가지 고민 상담 상황 답변으로 위로 능력치와 팩폭 위험도 측정 중...",
  "당신만의 위로 스타일 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { empath: 0, solver: 0, feeder: 0, clown: 0 };

export default function ComfortTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("empath");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "comfort", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "comfort", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "comfort", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `위로능력치-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "comfort", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "comfort", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/comfort`);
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
    { label: "위로 능력치", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-orange-300", isText: false },
    { label: "팩폭 위험도", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "위로 필살기", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-semibold">
            <MessageCircleHeart className="w-3.5 h-3.5" />
            사주 × 고민 상담 · 위로 능력치
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            고민 상담 스타일 & 위로 능력치 테스트
          </h1>
          <p className="text-xs text-slate-400">
            친구가 울면서 전화했을 때 나는 공감봇일까, 해결사일까?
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
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 위로 방식 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-400 to-rose-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-orange-900/30 transition cursor-pointer"
            >
              고민 상담 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-orange-400 to-rose-400 h-full transition-all duration-300"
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

        {step === "loading" && (
          <AdLoading
            emoji="🫂"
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
                  {saju.ilju} 일주 · 위로 스타일
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-orange-200 font-semibold">
                  {name.trim() || "당신"}님의 위로 스타일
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-orange-400 hover:bg-orange-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-orange-300 flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4" /> 위로 스타일 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 위로 방식 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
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

              <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-800/40 space-y-1.5">
                <p className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 내 위로가 200% 전해지는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 친구의 고민이 깊어 보이면 전문 상담도 함께 권해 주세요.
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
              currentPath="/comfort"
              giftTitle={`위로 스타일 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
