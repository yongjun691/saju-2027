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
  VenetianMask,
  Eye,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "actor" | "tomato" | "novelist" | "confess";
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
  "actor": {
    "key": "actor",
    "emoji": "🎬",
    "title": "남우주연상 포커페이스형",
    "oneLiner": "속으로는 난리가 나도 눈 하나 깜빡 안 하는 사람",
    "colorFrom": "#3f3f46",
    "metric1Base": 86,
    "metric1Sub": "표정 변화 거의 없음",
    "metric2Base": 16,
    "metric2Sub": "물증 없이는 안 잡힘",
    "textMetric": "너무 완벽한 무표정",
    "story": "당황해도 얼굴에 거의 드러나지 않는 타입입니다. 깜짝 파티를 준비할 때도, 곤란한 질문을 받았을 때도 평소와 똑같은 톤으로 넘기죠. 다만 친한 사람들은 지나치게 침착한 그 모습에서 오히려 이상한 낌새를 챕니다.",
    "pointTitle": "🃏 포커페이스가 빛나는 순간",
    "point": "서프라이즈 파티 당일까지 주인공에게 아무 눈치도 주지 않을 때",
    "warningTitle": "⚠️ 들통나는 순간",
    "warning": "다들 놀랄 일에 혼자만 반응이 없을 때. 너무 평온해서 '너 알고 있었지?'라는 말을 듣습니다.",
    "advice": "침착함은 큰 무기입니다. 다만 속상하거나 서운할 때까지 표정을 감추면 아무도 알아주지 못해요. 가까운 사람에게는 '사실 나 지금 좀 놀랐어' 한마디를 더해 보세요.",
    "giftItem": "각인 가죽 카드지갑",
    "giftReason": "끝까지 패를 보여 주지 않는 당신과 어울리는 깔끔한 아이템"
  },
  "tomato": {
    "key": "tomato",
    "emoji": "🍅",
    "title": "얼굴이 자백하는 홍당무형",
    "oneLiner": "입을 열기도 전에 표정이 먼저 자수하는 사람",
    "colorFrom": "#52525b",
    "metric1Base": 22,
    "metric1Sub": "감정이 얼굴로 생중계",
    "metric2Base": 88,
    "metric2Sub": "3초 안에 들통",
    "textMetric": "빨개진 귀와 흔들리는 눈",
    "story": "머리로는 완벽한 변명을 준비했는데 얼굴이 협조를 안 해 주는 타입입니다. 귀가 빨개지고 입꼬리가 씰룩거려서, 말을 꺼내기도 전에 상대가 이미 웃고 있죠. 그만큼 사람들이 당신의 말을 믿고 편하게 대합니다.",
    "pointTitle": "🃏 이 솔직함이 빛나는 순간",
    "point": "선물을 받고 좋아하는 표정이 그대로 드러나 준 사람까지 행복해질 때",
    "warningTitle": "⚠️ 들통나는 순간",
    "warning": "'왜 웃어?'라는 질문을 받는 순간. 참으려 할수록 입꼬리가 더 올라갑니다.",
    "advice": "숨기지 못하는 얼굴은 약점이 아니라 신뢰의 증거입니다. 곤란한 질문에는 거짓말 대신 '그건 지금 말하기 어려워'라고 해 보세요. 표정과 말이 같으면 들킬 것도 없습니다.",
    "giftItem": "토마토 머그컵",
    "giftReason": "빨개진 얼굴까지 귀여운 당신에게 어울리는 아이템"
  },
  "novelist": {
    "key": "novelist",
    "emoji": "📚",
    "title": "설정 과다 소설가형",
    "oneLiner": "안 물어본 것까지 설명하다 스스로 걸리는 사람",
    "colorFrom": "#27272a",
    "metric1Base": 54,
    "metric1Sub": "말은 유창, 설정은 과다",
    "metric2Base": 70,
    "metric2Sub": "세 번째 질문에서 무너짐",
    "textMetric": "묻지도 않은 상세 설명",
    "story": "'늦어서 미안'이면 끝날 일에 버스 번호와 날씨, 옆자리 승객 이야기까지 덧붙이는 타입입니다. 상상력과 말솜씨는 뛰어나지만 설정이 많아질수록 앞뒤가 안 맞기 시작하죠. 며칠 뒤 본인이 만든 이야기를 본인이 잊어버립니다.",
    "pointTitle": "🃏 이 재능이 빛나는 순간",
    "point": "별일 아닌 하루도 흥미진진한 이야기로 풀어내 모두를 웃게 할 때",
    "warningTitle": "⚠️ 들통나는 순간",
    "warning": "'지난번엔 지하철이라며?' 같은 확인 질문이 들어올 때. 등장인물이 많을수록 빨리 무너집니다.",
    "advice": "이야기를 만드는 재능은 진짜입니다. 변명에 쓰기보다 글이나 발표에 써 보세요. 곤란할 때는 한 문장으로만 말하고 멈추는 연습이 가장 강력한 방어입니다.",
    "giftItem": "양장 다이어리 노트",
    "giftReason": "넘치는 이야기를 변명 대신 기록으로 남기게 해 주는 아이템"
  },
  "confess": {
    "key": "confess",
    "emoji": "🏳️",
    "title": "3초 컷 자수형",
    "oneLiner": "'사실은…' 하고 묻기도 전에 먼저 털어놓는 사람",
    "colorFrom": "#18181b",
    "metric1Base": 34,
    "metric1Sub": "마음이 불편해서 못 버팀",
    "metric2Base": 95,
    "metric2Sub": "들키기 전에 자진 신고",
    "textMetric": "'사실은…'으로 시작하는 말",
    "story": "숨기는 일 자체가 더 피곤한 타입입니다. 작은 비밀도 마음에 걸려서 결국 먼저 말해 버리고, 털어놓고 나면 세상 편하게 잠들죠. 주변에서는 '너한테는 깜짝 파티 준비를 못 시키겠다'는 말을 자주 듣습니다.",
    "pointTitle": "🃏 이 솔직함이 빛나는 순간",
    "point": "실수를 먼저 인정해서 커질 뻔한 문제를 초반에 끝낼 때",
    "warningTitle": "⚠️ 들통나는 순간",
    "warning": "남의 비밀을 들었을 때. 표정보다 입이 먼저 움직여 곤란해질 수 있습니다.",
    "advice": "먼저 말하는 용기는 아무나 못 가집니다. 다만 내 이야기와 남의 비밀은 구분해 주세요. 친구가 맡긴 이야기라면 '이건 내가 말할 일이 아니야'라고 선을 그으면 됩니다.",
    "giftItem": "드립백 커피 선물세트",
    "giftReason": "솔직한 대화를 시작할 때 한 잔 건네기 좋은 아이템"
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
    "note": "뻗어 나가는 나무의 기운이라, 돌려 말하기보다 생각이 바로 말로 나오는 쪽에 힘이 실립니다.",
    "metric1Bonus": -2,
    "metric2Bonus": 2
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "활활 타오르는 불의 기운이라, 감정이 얼굴에 환하게 드러나는 쪽에 힘이 실립니다.",
    "metric1Bonus": -5,
    "metric2Bonus": 3
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "중심을 잡는 흙의 기운이라, 놀라도 티를 덜 내고 묵묵히 넘기는 쪽에 힘이 실립니다.",
    "metric1Bonus": 3,
    "metric2Bonus": -2
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "맺고 끊는 쇠의 기운이라, 표정을 다잡고 할 말만 하는 쪽에 힘이 실립니다.",
    "metric1Bonus": 5,
    "metric2Bonus": -4
  },
  "water": {
    "label": "수(水) 일간",
    "note": "고요히 흐르는 물의 기운이라, 속마음을 깊이 감추고 분위기를 살피는 쪽에 힘이 실립니다.",
    "metric1Bonus": 3,
    "metric2Bonus": -1
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "친구가 '나 머리 이상해?' 하고 물었는데 정말 이상하다면?",
    "options": [
      {
        "text": "'잘 어울려' 평온하게 한마디",
        "target": "actor"
      },
      {
        "text": "괜찮다고 했는데 이미 웃음이 터짐",
        "target": "tomato"
      },
      {
        "text": "얼굴형과 유행까지 설명하며 칭찬 시작",
        "target": "novelist"
      },
      {
        "text": "'사실… 조금?' 하고 바로 실토",
        "target": "confess"
      }
    ]
  },
  {
    "q": "약속에 늦었는데 이유가 늦잠이라면?",
    "options": [
      {
        "text": "말하기도 전에 얼굴이 빨개져 있음",
        "target": "tomato"
      },
      {
        "text": "버스 고장부터 공사 구간까지 상세 설명",
        "target": "novelist"
      },
      {
        "text": "'미안, 늦잠 잤어' 도착 전에 자백",
        "target": "confess"
      },
      {
        "text": "'차가 좀 막혔어' 자연스럽게 착석",
        "target": "actor"
      }
    ]
  },
  {
    "q": "친구 깜짝 생일 파티를 준비하는 중 주인공이 '오늘 뭐 해?' 하고 물으면?",
    "options": [
      {
        "text": "병원, 마트, 친척 모임까지 일정 창작",
        "target": "novelist"
      },
      {
        "text": "못 참고 '저녁에 시간 비워 둬' 힌트 투척",
        "target": "confess"
      },
      {
        "text": "'별거 없는데' 하고 화제 전환",
        "target": "actor"
      },
      {
        "text": "입꼬리가 올라가서 전화로 도망감",
        "target": "tomato"
      }
    ]
  },
  {
    "q": "별로인 선물을 받았을 때 내 반응은?",
    "options": [
      {
        "text": "'혹시 교환되는 거야?' 조심스럽게 질문",
        "target": "confess"
      },
      {
        "text": "'고마워, 잘 쓸게' 완벽한 미소",
        "target": "actor"
      },
      {
        "text": "고맙다고 하는데 눈이 흔들림",
        "target": "tomato"
      },
      {
        "text": "어디에 어떻게 쓸지 10분간 발표",
        "target": "novelist"
      }
    ]
  },
  {
    "q": "마피아 게임에서 내가 마피아라면?",
    "options": [
      {
        "text": "끝까지 시민인 척하다 우승",
        "target": "actor"
      },
      {
        "text": "눈 마주치는 순간 첫 판에 탈락",
        "target": "tomato"
      },
      {
        "text": "논리적으로 변호하다 말이 꼬여 탈락",
        "target": "novelist"
      },
      {
        "text": "답답해서 '그냥 나야' 선언",
        "target": "confess"
      }
    ]
  },
  {
    "q": "몰래 먹은 냉장고 속 푸딩, 누가 먹었냐고 묻는다면?",
    "options": [
      {
        "text": "아무 말 안 했는데 다들 나를 봄",
        "target": "tomato"
      },
      {
        "text": "'어제 세 시쯤엔 있었는데' 목격담 창작",
        "target": "novelist"
      },
      {
        "text": "묻기도 전에 새 푸딩을 사다 놓음",
        "target": "confess"
      },
      {
        "text": "'글쎄?' 하고 하던 일 계속함",
        "target": "actor"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 일간 오행으로 타고난 표정 기질 분석 중...",
  "6가지 곤란한 상황 답변으로 포커페이스 지수와 들통 확률 측정 중...",
  "당신만의 거짓말 들통 포인트 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { actor: 0, tomato: 0, novelist: 0, confess: 0 };

export default function PokerFaceTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("actor");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "pokerface", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "pokerface", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "pokerface", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `포커페이스-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "pokerface", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "pokerface", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/pokerface`);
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
    { label: "포커페이스 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-zinc-300", isText: false },
    { label: "들통 확률", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "들통 포인트", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-500/15 border border-zinc-500/30 text-zinc-300 text-xs font-semibold">
            <VenetianMask className="w-3.5 h-3.5" />
            사주 × 거짓말 · 포커페이스
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            거짓말 들통 포인트 & 포커페이스 테스트
          </h1>
          <p className="text-xs text-slate-400">
            나만 모르는 내 거짓말 티 나는 순간! 들통 확률은 몇 %?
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-zinc-500"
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
                        ? "bg-zinc-500 border-zinc-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 표정 기질 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-zinc-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-zinc-400 to-slate-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-zinc-900/30 transition cursor-pointer"
            >
              포커페이스 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-zinc-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-zinc-400 to-slate-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-zinc-500 hover:bg-zinc-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="🃏"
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
                  {saju.ilju} 일주 · 포커페이스
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-zinc-200 font-semibold">
                  {name.trim() || "당신"}님의 거짓말 들통 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-zinc-400 hover:bg-zinc-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                  <Eye className="w-4 h-4" /> 거짓말 들통 포인트 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 표정 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-zinc-950/35 border border-zinc-800/40 space-y-1">
                  <p className="text-xs font-bold text-zinc-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/30 border border-slate-800/40 space-y-1.5">
                <p className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 곤란한 순간을 현명하게 넘기는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 실제 거짓말 여부를 판별하지 않습니다.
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
              currentPath="/pokerface"
              giftTitle={`거짓말 들통 유형 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
