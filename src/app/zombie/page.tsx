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
  Skull,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "vanguard" | "builder" | "brain" | "extra";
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
  "vanguard": {
    "key": "vanguard",
    "emoji": "🪓",
    "title": "선봉 돌격대",
    "oneLiner": "겁 없이 앞장서는데 생존율은 들쭉날쭉",
    "colorFrom": "#365314",
    "metric1Base": 90,
    "metric1Sub": "길은 내가 뚫는다",
    "typeText": "화끈하게 짧고 굵게",
    "story": "위기가 오면 몸이 먼저 움직이는 타입입니다. 무리 맨 앞에서 길을 뚫고, 동료가 위험하면 망설이지 않고 뛰어들죠. 덕분에 팀은 살아남지만, 본인은 늘 아슬아슬합니다.",
    "pointTitle": "✨ 생존력이 빛나는 순간",
    "point": "막힌 길을 혼자 뚫고 '따라와!'라고 외칠 때",
    "warningTitle": "⚠️ 생존이 꼬이는 순간",
    "warning": "작전 회의가 끝나기도 전에 이미 문밖으로 뛰어나갔을 때",
    "advice": "추진력은 최고 수준입니다. 행동하기 전에 딱 3초만 '퇴로는 어디지?'를 떠올려 보세요. 용기에 계획이 더해지면 끝까지 살아남습니다.",
    "giftItem": "미니 마사지건",
    "giftReason": "하루 종일 뛰어다닌 근육을 풀어 줄 돌격대 아이템"
  },
  "builder": {
    "key": "builder",
    "emoji": "🧱",
    "title": "거점 건축가",
    "oneLiner": "바리케이드와 식량 비축의 달인",
    "colorFrom": "#3f6212",
    "metric1Base": 86,
    "metric1Sub": "장기전은 내 담당",
    "typeText": "장기전 최강",
    "story": "안전한 거점을 만드는 데 진심인 타입입니다. 문을 막고 물과 식량을 비축하며, 옥상에 텃밭까지 가꾸죠. 화려하진 않지만 무리 전체를 가장 오래 살려 두는 사람입니다.",
    "pointTitle": "✨ 생존력이 빛나는 순간",
    "point": "비축해 둔 식량 덕분에 모두가 겨울을 버텨 낼 때",
    "warningTitle": "⚠️ 생존이 꼬이는 순간",
    "warning": "안전한 거점을 떠나야 하는 순간에도 짐을 못 버리고 망설일 때",
    "advice": "버티는 힘은 이미 탁월합니다. 거점이 무너질 때를 대비한 '비상 가방' 하나만 따로 싸 두세요. 지키는 힘에 떠나는 용기까지 더해집니다.",
    "giftItem": "텀블러",
    "giftReason": "물 한 모금도 아껴 비축하는 거점 건축가 아이템"
  },
  "brain": {
    "key": "brain",
    "emoji": "📡",
    "title": "정보통 브레인",
    "oneLiner": "지도와 무전으로 탈출 루트를 짜는 두뇌",
    "colorFrom": "#14532d",
    "metric1Base": 92,
    "metric1Sub": "작전은 내 머리에서",
    "typeText": "작전 성공률 1위",
    "story": "정보로 살아남는 타입입니다. 무전을 듣고 지도를 펼쳐 안전한 탈출 루트를 계산하죠. 몸싸움엔 약해도, 팀이 어디로 가야 할지는 늘 당신이 정합니다.",
    "pointTitle": "✨ 생존력이 빛나는 순간",
    "point": "내가 짠 탈출 루트로 팀 전원이 무사히 빠져나갈 때",
    "warningTitle": "⚠️ 생존이 꼬이는 순간",
    "warning": "완벽한 계획을 세우느라 출발할 타이밍을 놓칠 때",
    "advice": "판단력은 이미 최고입니다. 계획이 70%쯤 완성되면 일단 움직여 보세요. 나머지 30%는 길 위에서 채워도 충분합니다.",
    "giftItem": "무선 충전 거치대",
    "giftReason": "무전기 대신 휴대폰만큼은 늘 꽉 채워 둘 정보통 아이템"
  },
  "extra": {
    "key": "extra",
    "emoji": "🫠",
    "title": "첫날 탈락 엑스트라",
    "oneLiner": "위기에서도 해맑아서 웃픈 운명",
    "colorFrom": "#1a2e05",
    "metric1Base": 30,
    "metric1Sub": "분위기 메이커(였던 것)",
    "typeText": "첫날 퇴장",
    "story": "어떤 상황에서도 해맑은 타입입니다. 좀비 속보를 보고도 '설마~' 하고 다시 잠들고, 문 두드리는 소리에 반갑게 문을 열어 주죠. 생존은 짧지만, 웃음은 오래 남습니다.",
    "pointTitle": "✨ 생존력이 빛나는 순간",
    "point": "살벌한 상황에서도 농담 한마디로 모두를 웃게 만들 때",
    "warningTitle": "⚠️ 생존이 꼬이는 순간",
    "warning": "'누구세요?' 하고 문을 연 순간",
    "advice": "긍정 에너지는 진짜 재능입니다. 위기 상황에선 딱 한 가지, '일단 의심부터'를 기억해 두세요. 해맑음에 경계심 한 스푼이면 의외로 오래 버팁니다.",
    "giftItem": "배쓰밤 입욕제",
    "giftReason": "첫날 탈락 후 푹 쉬어 갈 엑스트라 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  metric1Bonus: number;
  elementText: string;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 일간",
    "note": "곧게 뻗는 나무의 기운이라, 나무로 된 무기가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "elementText": "나무 야구방망이"
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "타오르는 불의 기운이라, 어둠을 밝히는 장비가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 0,
    "elementText": "조명탄과 손전등"
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "묵직한 흙의 기운이라, 땅을 파고 거점을 다지는 도구가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 2,
    "elementText": "야전삽"
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "단단한 쇠의 기운이라, 쇠로 된 무기가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 1,
    "elementText": "무쇠 프라이팬"
  },
  "water": {
    "label": "수(水) 일간",
    "note": "흐르는 물의 기운이라, 물과 불을 다스리는 장비가 잘 맞는 쪽으로 풀이해요.",
    "metric1Bonus": 3,
    "elementText": "소화기와 생수 30병"
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "새벽 3시 속보, 좀비 발생! 나의 첫 행동은?",
    "options": [
      {
        "text": "야구방망이 들고 현관 앞에 선다",
        "target": "vanguard"
      },
      {
        "text": "편의점으로 달려가 물과 라면 확보",
        "target": "builder"
      },
      {
        "text": "지도 앱 켜고 탈출 루트 검색",
        "target": "brain"
      },
      {
        "text": "꿈이겠지… 다시 잔다",
        "target": "extra"
      }
    ]
  },
  {
    "q": "생존자 무리에서 내 역할은?",
    "options": [
      {
        "text": "무전 듣고 다음 행선지 결정",
        "target": "brain"
      },
      {
        "text": "분위기 메이커 (라고 쓰고 짐)",
        "target": "extra"
      },
      {
        "text": "무리 맨 앞에서 길 뚫기",
        "target": "vanguard"
      },
      {
        "text": "바리케이드 치고 식량 관리",
        "target": "builder"
      }
    ]
  },
  {
    "q": "가방에 딱 하나만 챙긴다면?",
    "options": [
      {
        "text": "통조림과 생수",
        "target": "builder"
      },
      {
        "text": "최애 굿즈",
        "target": "extra"
      },
      {
        "text": "보조배터리와 무전기",
        "target": "brain"
      },
      {
        "text": "손에 익은 무기",
        "target": "vanguard"
      }
    ]
  },
  {
    "q": "좀비가 문 앞에 왔다!",
    "options": [
      {
        "text": "'누구세요?' 하고 문을 열어 준다",
        "target": "extra"
      },
      {
        "text": "문 열고 정면 돌파",
        "target": "vanguard"
      },
      {
        "text": "가구로 문 막고 버틴다",
        "target": "builder"
      },
      {
        "text": "뒷문 위치부터 확인한다",
        "target": "brain"
      }
    ]
  },
  {
    "q": "좀비 영화를 볼 때 나는?",
    "options": [
      {
        "text": "'저 사람 물렸는데 숨기고 있다'",
        "target": "brain"
      },
      {
        "text": "'식량부터 챙겨야지…'",
        "target": "builder"
      },
      {
        "text": "제일 먼저 당하는 캐릭터에 감정 이입",
        "target": "extra"
      },
      {
        "text": "'저기서 왜 숨어? 싸워야지!'",
        "target": "vanguard"
      }
    ]
  },
  {
    "q": "생존 100일째, 내가 하고 있을 일은?",
    "options": [
      {
        "text": "옥상 텃밭 가꾸기",
        "target": "builder"
      },
      {
        "text": "백신 연구소 위치 추적",
        "target": "brain"
      },
      {
        "text": "정찰대 이끌고 밖으로",
        "target": "vanguard"
      },
      {
        "text": "…이미 좀비가 되어 동료를 쫓는 중",
        "target": "extra"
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

const EMPTY_SCORES: Record<ResultKey, number> = { vanguard: 0, builder: 0, brain: 0, extra: 0 };

export default function ZombieTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("vanguard");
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
    { setStep("quiz"); quizEvent("test_start", "zombie", "ko"); }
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
      quizEvent("test_complete", "zombie", "ko");
      setStep("result");
      quizEvent("result_view", "zombie", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `좀비생존-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "zombie", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "zombie", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/zombie`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;
  const SURVIVAL_DAYS: Record<ResultKey, number> = { vanguard: 40, builder: 300, brain: 180, extra: 1 };
  const days = resultKey === "extra" ? 1 + (seed % 3) : SURVIVAL_DAYS[resultKey] + seed * 7;
  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metrics = [
    { label: "예상 생존 일수", value: `D+${days}`, sub: profile.typeText, color: "text-lime-300", isText: false },
    { label: "팀 기여도", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-amber-300", isText: false },
    { label: "생존 무기", value: element.elementText, sub: "", color: "text-emerald-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-500/15 border border-lime-500/30 text-lime-300 text-xs font-semibold">
            <Skull className="w-3.5 h-3.5" />
            사주 × 오행 · 좀비 생존
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 좀비 아포칼립스 생존 역할 테스트
          </h1>
          <p className="text-xs text-slate-400">
            좀비 사태가 터지면 나는 어떤 역할로, 며칠이나 버틸까?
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
                        ? "bg-lime-500 border-lime-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (생존 오행 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-lime-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-lime-400 to-emerald-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-lime-900/30 transition cursor-pointer"
            >
              생존 질문 6개 시작하기 →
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
                  {saju.ilju} 일주 · 좀비 생존
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-lime-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 아포칼립스 생존 역할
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-lime-400 hover:bg-lime-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="zombie" category="좀비 아포칼립스 생존 역할" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-lime-300 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> 생존 역할 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 오행 생존 무기 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {`🛡️ ${element.label}에게 어울리는 생존 무기는 '${element.elementText}'예요.`}
                </p>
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
                  <Target className="w-4 h-4" /> 현실 생존력 올리는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 생존 일수와 팀 기여도는 재미로 본 점수이고, 오행별 생존 무기도 재미로 본 풀이예요.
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
              signal={{ element: saju.element }}
              currentPath="/zombie"
              giftTitle={`생존 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
