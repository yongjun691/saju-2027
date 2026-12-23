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
  Thermometer,
  HeartCrack,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "volcano" | "direct" | "saver" | "calm";
type Step = "input" | "quiz" | "loading" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  tempBase: number;
  expressBase: number;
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
  "volcano": {
    "key": "volcano",
    "emoji": "🌋",
    "title": "쿨한 척 활화산",
    "oneLiner": "'괜찮아~' 해 놓고 그 사람 프로필을 세 번 들어가 보는 사람",
    "colorFrom": "#3f6212",
    "tempBase": 38.6,
    "expressBase": 18,
    "textMetric": "답장 없이 흐르는 1시간",
    "story": "겉으로는 누구보다 쿨하지만 속에서는 이미 용암이 끓고 있는 타입입니다. 질투를 들키는 게 자존심 상해서 말 대신 말투와 이모티콘 개수로 신호를 보내죠. 상대가 그 신호를 못 알아채면 혼자 더 뜨거워집니다.",
    "pointTitle": "💚 질투가 매력이 되는 순간",
    "point": "살짝 삐진 티가 귀엽게 드러날 때, 결국 '사실 좀 신경 쓰였어'라고 털어놓을 때",
    "warningTitle": "⚠️ 질투가 독이 되는 순간",
    "warning": "말 안 해도 알아주길 기다리다 보면, 상대는 이유도 모른 채 냉랭한 분위기만 겪게 됩니다.",
    "advice": "쿨한 척은 이미 만렙입니다. 끓기 시작할 때 '나 지금 좀 서운한데?' 한 문장만 먼저 꺼내 보세요. 용암이 터지기 전에 김이 빠지면서 관계가 훨씬 편해집니다.",
    "giftItem": "캐모마일 허브티 세트",
    "giftReason": "속에서 끓어오르는 질투 온도를 따뜻한 차 한 잔으로 차분하게 식혀 주는 아이템"
  },
  "direct": {
    "key": "direct",
    "emoji": "🎯",
    "title": "직진 확인파",
    "oneLiner": "궁금하면 바로 '그 사람 누구야?' 묻고, 대답 들으면 3초 만에 끝내는 사람",
    "colorFrom": "#365314",
    "tempBase": 37.4,
    "expressBase": 88,
    "textMetric": "뭔가 숨기는 느낌",
    "story": "질투를 숨기지도, 쌓아 두지도 않는 투명한 타입입니다. 궁금한 건 바로 묻고, 납득되면 깔끔하게 잊어버리죠. 뒤끝이 없어서 오히려 연인과 친구가 편하게 생각하지만, 묻는 타이밍과 말투가 세면 추궁처럼 들릴 수 있습니다.",
    "pointTitle": "💚 질투가 매력이 되는 순간",
    "point": "'나 질투 났어' 하고 웃으면서 솔직하게 말할 때, 확인 후 바로 기분 풀고 다정해질 때",
    "warningTitle": "⚠️ 질투가 독이 되는 순간",
    "warning": "질문이 연달아 이어지면 확인이 아니라 취조처럼 느껴져 상대가 방어적으로 변할 수 있습니다.",
    "advice": "솔직함은 이미 최고의 무기입니다. 질문 앞에 '궁금해서 그러는데'를 붙이고, 한 번 묻고 나면 한 번 믿어 주세요. 같은 직진도 훨씬 다정하게 전달됩니다.",
    "giftItem": "커플 실버 팔찌",
    "giftReason": "확인보다 믿음을 먼저 보여 줄 수 있게 서로를 이어 주는 아이템"
  },
  "saver": {
    "key": "saver",
    "emoji": "🧾",
    "title": "서운함 적립형",
    "oneLiner": "그때는 웃고 넘기고, 석 달 뒤 싸울 때 날짜까지 정확히 꺼내는 사람",
    "colorFrom": "#14532d",
    "tempBase": 38.1,
    "expressBase": 34,
    "textMetric": "약속 우선순위에서 밀릴 때",
    "story": "그 자리에서는 분위기를 깨기 싫어 참지만, 서운함을 하나도 버리지 않고 마음속 장부에 적어 두는 타입입니다. 평소엔 이해심 많은 사람으로 보이는데, 적립금이 한도를 넘는 순간 한꺼번에 정산이 시작되죠.",
    "pointTitle": "💚 질투가 매력이 되는 순간",
    "point": "참아 주는 배려가 느껴질 때, 서운한 걸 정리해서 차분하게 이야기할 때",
    "warningTitle": "⚠️ 질투가 독이 되는 순간",
    "warning": "오래 쌓아 둔 서운함을 한 번에 꺼내면, 상대는 '왜 이제 와서?'라는 생각부터 하게 됩니다.",
    "advice": "배려심은 이미 충분합니다. 서운함이 생긴 그 주 안에 짧게라도 꺼내는 걸 규칙으로 정해 보세요. 적립 대신 바로 정산하면 큰 싸움이 눈에 띄게 줄어듭니다.",
    "giftItem": "감정 기록 다이어리",
    "giftReason": "마음속 장부 대신 종이에 털어 두고 차분하게 정리하게 도와주는 아이템"
  },
  "calm": {
    "key": "calm",
    "emoji": "🍃",
    "title": "질투 무풍지대",
    "oneLiner": "진짜로 별 신경 안 쓰는데, 그래서 '나한테 관심 없어?' 소리를 듣는 사람",
    "colorFrom": "#1a2e05",
    "tempBase": 35.9,
    "expressBase": 12,
    "textMetric": "거의 없음 (진짜로)",
    "story": "상대를 믿는 마음이 기본값이라 질투할 일이 거의 없는 타입입니다. 각자의 시간과 인간관계를 존중하는 성숙한 연애·우정을 하지만, 상대가 '조금은 질투해 줬으면' 하는 순간까지 무덤덤하게 넘어가 오해를 사기도 합니다.",
    "pointTitle": "💚 질투가 매력이 되는 순간",
    "point": "상대의 일정과 친구 관계를 쿨하게 응원해 줄 때, 싸울 일 없는 편안함을 줄 때",
    "warningTitle": "⚠️ 질투가 독이 되는 순간",
    "warning": "무반응이 이어지면 상대는 신뢰가 아니라 무관심으로 받아들이고 혼자 서운해할 수 있습니다.",
    "advice": "믿음은 이미 만점입니다. 가끔은 '그 사람 누구야? 나 살짝 질투 났어' 정도의 귀여운 표현을 일부러 해 보세요. 상대가 사랑받고 있다는 확신을 얻습니다.",
    "giftItem": "마음 전하는 편지 드립백 커피",
    "giftReason": "무심해 보이는 마음을 짧은 편지와 커피 한 잔으로 표현하게 해 주는 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  tempBonus: number;
  expressBonus: number;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "곧게 뻗는 나무처럼 자존심이 단단한 기운이라, 질투를 느껴도 인정하기 싫어 '쿨한 척'으로 덮어 두는 경향이 있습니다.",
    "tempBonus": 0.3,
    "expressBonus": -3
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "불처럼 감정이 빨리 달아오르는 기운이라, 질투가 표정과 말투에 바로 드러나기 쉽습니다. 대신 식는 것도 빠른 편입니다.",
    "tempBonus": 0.6,
    "expressBonus": 6
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "넓게 품고 참는 흙의 기운이라, 그 자리에서는 넘기고 속에 담아 두기 쉽습니다. 오래 쌓이면 한 번에 무너지는 산사태형이 될 수 있습니다.",
    "tempBonus": 0.2,
    "expressBonus": -2
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "기준과 선이 분명한 쇠의 기운이라, 아닌 건 아니라고 짚고 깔끔하게 정리하려는 경향이 있습니다.",
    "tempBonus": 0,
    "expressBonus": 4
  },
  "water": {
    "label": "수(水) 일간",
    "note": "깊은 물처럼 생각이 많고 속이 깊은 기운이라, 질투해도 겉으로는 티가 잘 나지 않습니다. 대신 혼자 오래 곱씹는 편입니다.",
    "tempBonus": -0.2,
    "expressBonus": -4
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "애인이 이성 친구와 단둘이 밥 먹은 걸 나중에 알았다면?",
    "options": [
      {
        "text": "'재밌었겠네~' 하고 밤새 그 친구 SNS 정주행",
        "target": "volcano"
      },
      {
        "text": "'누구랑? 왜 미리 말 안 했어?' 바로 물어봄",
        "target": "direct"
      },
      {
        "text": "그냥 넘어가지만 마음속 장부에 기록",
        "target": "saver"
      },
      {
        "text": "'맛있었어? 다음엔 나도 데려가' 진심이다",
        "target": "calm"
      }
    ]
  },
  {
    "q": "제일 친한 친구가 요즘 다른 친구랑 더 자주 논다면?",
    "options": [
      {
        "text": "괜찮은 척하지만 스토리 올라올 때마다 확인",
        "target": "volcano"
      },
      {
        "text": "'요즘 걔랑만 놀더라?' 장난처럼 바로 말함",
        "target": "direct"
      },
      {
        "text": "말없이 연락 빈도를 줄이며 서운함 적립",
        "target": "saver"
      },
      {
        "text": "각자 놀 사람도 있는 거지, 신경 안 씀",
        "target": "calm"
      }
    ]
  },
  {
    "q": "같이 있는데 연인의 휴대폰 알림이 계속 울린다면?",
    "options": [
      {
        "text": "안 궁금한 척하며 곁눈질로 이름 확인",
        "target": "volcano"
      },
      {
        "text": "'누군데 이렇게 연락해?' 바로 물어봄",
        "target": "direct"
      },
      {
        "text": "묻진 않고 기억해 뒀다가 나중에 꺼냄",
        "target": "saver"
      },
      {
        "text": "급한 연락인가 보다 하고 내 할 일 함",
        "target": "calm"
      }
    ]
  },
  {
    "q": "질투가 났을 때 나도 모르게 나오는 행동은?",
    "options": [
      {
        "text": "말투가 미묘하게 차가워지고 답장이 짧아짐",
        "target": "volcano"
      },
      {
        "text": "'나 지금 질투 나' 솔직하게 말해 버림",
        "target": "direct"
      },
      {
        "text": "그 자리에선 웃고 집에 가서 곱씹음",
        "target": "saver"
      },
      {
        "text": "질투인지도 모르고 그냥 지나감",
        "target": "calm"
      }
    ]
  },
  {
    "q": "연인이나 친구가 나에게 자주 하는 말은?",
    "options": [
      {
        "text": "'너 지금 삐졌지? 티 다 나'",
        "target": "volcano"
      },
      {
        "text": "'너는 뒤끝 없어서 좋아'",
        "target": "direct"
      },
      {
        "text": "'그걸 아직도 기억해?'",
        "target": "saver"
      },
      {
        "text": "'너는 나한테 관심이 있긴 해?'",
        "target": "calm"
      }
    ]
  },
  {
    "q": "질투 때문에 다퉜을 때 내가 원하는 화해 방식은?",
    "options": [
      {
        "text": "말 안 해도 먼저 눈치채고 달래 주기",
        "target": "volcano"
      },
      {
        "text": "그 자리에서 바로 대화로 풀고 끝내기",
        "target": "direct"
      },
      {
        "text": "시간을 두고 쌓인 걸 한 번에 정리하기",
        "target": "saver"
      },
      {
        "text": "애초에 질투로 싸울 일이 별로 없음",
        "target": "calm"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간 오행으로 질투가 끓어오르는 방식 분석 중...",
  "6가지 상황 답변으로 집착 온도와 질투 표현 지수 측정 중...",
  "당신만의 질투 레벨 & 집착 온도 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { volcano: 0, direct: 0, saver: 0, calm: 0 };

export default function JealousyTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("volcano");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "jealousy", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "jealousy", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "jealousy", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `질투레벨-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "jealousy", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "jealousy", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/jealousy`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const obsessionTemp = (profile.tempBase + element.tempBonus + (seed % 5) * 0.1).toFixed(1);
  const expressScore = Math.min(99, Math.max(1, profile.expressBase + element.expressBonus + seed));
  const metrics = [
    { label: "집착 온도", value: `${obsessionTemp}℃`, color: "text-lime-300", isText: false },
    { label: "질투 표현 지수", value: `${expressScore}%`, color: "text-amber-300", isText: false },
    { label: "질투 발동 트리거", value: profile.textMetric, color: "text-rose-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-500/15 border border-lime-500/30 text-lime-300 text-xs font-semibold">
            <Thermometer className="w-3.5 h-3.5" />
            사주 × 질투 · 집착 온도 측정
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            질투 레벨 & 집착 온도 테스트
          </h1>
          <p className="text-xs text-slate-400">
            쿨한 척 vs 속으론 활활? 내 질투 표현 방식과 집착 온도는 몇 도일까?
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-lime-500"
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
                        ? "bg-lime-600 border-lime-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 감정 기운 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-lime-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-lime-500 to-emerald-500 hover:opacity-95 text-white font-extrabold text-base shadow-lg shadow-lime-900/30 transition cursor-pointer"
            >
              질투 상황 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-lime-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-lime-400 to-emerald-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-lime-500 hover:bg-lime-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="🌡️"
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
                  {saju.ilju} 일주 · 질투 레벨
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-lime-200 font-semibold">
                  {name.trim() || "당신"}님의 질투 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-lime-600 hover:bg-lime-500 text-white text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-lime-300 flex items-center gap-1.5">
                  <HeartCrack className="w-4 h-4" /> 질투 레벨 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 감정 기운 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-lime-950/35 border border-lime-800/40 space-y-1">
                  <p className="text-xs font-bold text-lime-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 질투를 매력으로 바꾸는 법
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
              currentPath="/jealousy"
              giftTitle={`질투 온도 조절 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
