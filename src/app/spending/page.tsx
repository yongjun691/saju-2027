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
  ShoppingCart,
  Moon,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "midnight" | "freeship" | "reviewer" | "pretty";
type Step = "input" | "quiz" | "result";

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
  "midnight": {
    "key": "midnight",
    "emoji": "🌙",
    "title": "새벽 한 방 결제형",
    "oneLiner": "낮에는 담기만, 새벽에 전부 결제하는 사람",
    "colorFrom": "#9d174d",
    "metric1Base": 90,
    "metric1Sub": "12시 넘으면 결제창 오픈",
    "metric2Base": 66,
    "metric2Sub": "그날 기분이 곧 기준",
    "textMetric": "결제는 아침 9시 이후에",
    "story": "낮에는 누구보다 이성적인데 밤만 되면 달라지는 타입입니다. 며칠 동안 담아 둔 장바구니를 자정 넘어 한 번에 비우고, 이틀 뒤 쌓인 택배를 보며 '내가 뭘 샀더라?' 하죠. 하루를 잘 버틴 나에게 주는 보상이 새벽에 도착합니다.",
    "pointTitle": "🛍️ 소비 감각이 빛나는 순간",
    "point": "망설이던 물건을 과감히 샀는데 그게 그해 가장 잘 산 물건이 되는 순간",
    "warningTitle": "⚠️ 텅장이 되는 순간",
    "warning": "피곤하고 허전한 밤, '오늘만 이 가격' 알림이 뜨면 손이 생각보다 먼저 움직입니다.",
    "advice": "밤에는 담기만 하고 결제는 다음 날 아침으로 미뤄 보세요. 자고 일어나도 갖고 싶으면 그건 진짜 필요한 물건입니다. 매일 손이 가는 물건에 쓰면 만족이 오래갑니다.",
    "giftItem": "무선 충전 거치대",
    "giftReason": "휴대폰을 침대 밖에 올려 두고 매일 쓰기 좋은 데일리템"
  },
  "freeship": {
    "key": "freeship",
    "emoji": "🚚",
    "title": "무료배송 덫 단골형",
    "oneLiner": "배송비 아끼려다 하나 더 담는 사람",
    "colorFrom": "#92400e",
    "metric1Base": 64,
    "metric1Sub": "문턱 앞에서 무너짐",
    "metric2Base": 32,
    "metric2Sub": "아꼈다고 굳게 믿음",
    "textMetric": "필요한 것 모아 한 번에 주문",
    "story": "배송비는 왠지 손해 같은 타입입니다. 무료배송까지 조금 모자라면 '어차피 쓸 거니까' 하며 하나를 더 담고, 쿠폰 조건까지 맞추다 보면 처음 사려던 물건이 기억나지 않죠. 알뜰한 마음은 진심인데 장바구니가 자꾸 커집니다.",
    "pointTitle": "🛍️ 소비 감각이 빛나는 순간",
    "point": "쿠폰, 적립, 묶음 할인을 딱 맞춰 주변에 구매 비법을 전수하는 순간",
    "warningTitle": "⚠️ 텅장이 되는 순간",
    "warning": "배송비보다 비싼 물건을 '공짜 배송'을 위해 담고는 절약했다고 뿌듯해합니다.",
    "advice": "알뜰함은 좋은 습관입니다. 생필품 목록을 메모해 두었다가 무료배송 금액이 찰 때 한 번에 주문하세요. 억지로 채우는 물건이 사라지면 통장이 먼저 알아봅니다.",
    "giftItem": "데일리 텀블러",
    "giftReason": "억지로 채운 물건 대신 매일 쓰게 되는 데일리템"
  },
  "reviewer": {
    "key": "reviewer",
    "emoji": "🔍",
    "title": "최저가 추적 리뷰 감별사",
    "oneLiner": "별점 낮은 후기부터 읽는 사람",
    "colorFrom": "#78350f",
    "metric1Base": 26,
    "metric1Sub": "지름신도 검증받고 입장",
    "metric2Base": 12,
    "metric2Sub": "100원 차이도 못 참음",
    "textMetric": "비교는 하루만, 좋은 걸로 하나",
    "story": "사기 전에 이미 전문가가 되어 있는 타입입니다. 별점 낮은 후기부터 읽고, 가격 변동까지 확인한 뒤에야 움직이죠. 충동구매는 거의 없지만, 작은 차이를 아끼려고 쓰는 시간이 만만치 않습니다.",
    "pointTitle": "🛍️ 소비 감각이 빛나는 순간",
    "point": "친구가 사려던 물건의 단점과 대안을 단번에 짚어 주는 순간",
    "warningTitle": "⚠️ 텅장이 되는 순간",
    "warning": "일주일을 비교해 산 물건이 다음 날 더 싸진 걸 발견하면, 그날 하루가 통째로 무너집니다.",
    "advice": "고르는 눈은 믿을 만합니다. 매일 쓰는 물건이라면 최저가보다 오래 쓸 하나를 골라 보세요. 산 뒤에는 가격을 다시 검색하지 않는 것까지가 진짜 절약입니다.",
    "giftItem": "미니 가습기",
    "giftReason": "꼼꼼히 비교해 하나 들여 두면 자주 쓰는 소형 가전"
  },
  "pretty": {
    "key": "pretty",
    "emoji": "🎀",
    "title": "예쁘면 장땡 가심비형",
    "oneLiner": "기능은 몰라도 색깔은 세 번 고민하는 사람",
    "colorFrom": "#be185d",
    "metric1Base": 76,
    "metric1Sub": "예쁜 걸 보면 강림",
    "metric2Base": 90,
    "metric2Sub": "예쁘면 장땡",
    "textMetric": "소모품 줄이고 데일리템 투자",
    "story": "물건을 고르는 기준이 '쓸모'보다 '설렘'인 타입입니다. 포장이 예쁘면 이미 반쯤 넘어갔고, 비슷한 물건이 집에 있어도 색이 다르면 다른 물건이죠. 덕분에 주변은 늘 보기 좋지만 서랍 속 예쁜 새것도 함께 늘어납니다.",
    "pointTitle": "🛍️ 소비 감각이 빛나는 순간",
    "point": "선물을 고를 때마다 '역시 센스 있다'는 말을 듣는 순간",
    "warningTitle": "⚠️ 텅장이 되는 순간",
    "warning": "한정판이나 시즌 컬러라는 말을 들으면 필요 여부를 묻는 과정이 생략됩니다.",
    "advice": "취향을 아는 건 큰 장점입니다. 한 번 쓰고 마는 소품 대신 매일 손에 닿는 물건을 예쁜 걸로 바꿔 보세요. 설렘은 매일 이어지고 서랍은 가벼워집니다.",
    "giftItem": "퍼퓸 핸드크림",
    "giftReason": "예쁘고 향도 좋아 매일 손이 가는 데일리템"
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
    "note": "새로 돋는 나무의 기운이라, 새로 나온 물건과 트렌드에 먼저 반응하는 쪽에 힘이 실립니다.",
    "metric1Bonus": 3,
    "metric2Bonus": 3
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "순간 타오르는 불의 기운이라, 마음에 든 그 순간 바로 결제하는 쪽에 힘이 실립니다.",
    "metric1Bonus": 5,
    "metric2Bonus": 4
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "차곡차곡 쌓는 흙의 기운이라, 오래 쓸 물건인지 따져 보는 쪽에 힘이 실립니다.",
    "metric1Bonus": -4,
    "metric2Bonus": -4
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "재고 가르는 쇠의 기운이라, 가격과 품질을 꼼꼼히 비교하는 쪽에 힘이 실립니다.",
    "metric1Bonus": -5,
    "metric2Bonus": -5
  },
  "water": {
    "label": "수(水) 일간",
    "note": "흘러가는 물의 기운이라, 그날 기분에 따라 씀씀이가 달라지는 쪽에 힘이 실립니다.",
    "metric1Bonus": 2,
    "metric2Bonus": 2
  }
};

// 2027 정미년(丁未年) 세운 천간 '정(丁, 음화)'이 일간에게 어떤 십성인지 (명리 표준 배속)
const FLOW_2027: Record<string, { name: string; note: string }> = {
  갑: { name: "상관", note: "표현하고 만들어 내는 기운으로 풀이해, 배우고 만드는 도구에 쓰는 돈이 잘 맞아요." },
  을: { name: "식신", note: "즐기고 길러 내는 기운으로 풀이해, 먹고 쉬는 일상을 챙기는 소비가 잘 맞아요." },
  병: { name: "겁재", note: "나눠 쓰는 일이 생기기 쉬운 기운으로 풀이해, 분위기에 휩쓸린 결제만 줄여도 좋아요." },
  정: { name: "비견", note: "내 기준이 또렷해지는 기운으로 풀이해, 남 따라 사기보다 내가 매일 쓸 물건이 잘 맞아요." },
  무: { name: "정인", note: "배우고 채우는 기운으로 풀이해, 책과 배움, 휴식에 쓰는 돈이 잘 맞아요." },
  기: { name: "편인", note: "취향을 깊게 파는 기운으로 풀이해, 여러 개보다 마음에 쏙 드는 하나가 잘 맞아요." },
  경: { name: "정관", note: "질서를 세우는 기운으로 풀이해, 예산을 정해 두고 쓰는 소비가 잘 맞아요." },
  신: { name: "편관", note: "긴장이 도는 기운으로 풀이해, 스트레스성 결제 대신 몸을 쉬게 하는 소비가 잘 맞아요." },
  임: { name: "정재", note: "차곡차곡 쌓는 재물의 기운으로 풀이해, 오래 쓰는 데일리템과 꾸준한 기록이 잘 맞아요." },
  계: { name: "편재", note: "크게 움직이는 재물의 기운으로 풀이해, 쓰기 전에 하루만 묵혀 보는 습관이 잘 맞아요." },
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "장바구니에 담은 물건, 보통 얼마나 묵힐까?",
    "options": [
      {
        "text": "며칠 쌓아 두다 새벽에 한 번에 결제",
        "target": "midnight"
      },
      {
        "text": "무료배송 금액이 찰 때까지",
        "target": "freeship"
      },
      {
        "text": "최저가가 뜰 때까지 무기한",
        "target": "reviewer"
      },
      {
        "text": "예쁘면 담자마자 바로 결제",
        "target": "pretty"
      }
    ]
  },
  {
    "q": "무료배송까지 3천 원이 모자란다면?",
    "options": [
      {
        "text": "양말이라도 하나 더 담음",
        "target": "freeship"
      },
      {
        "text": "배송비 포함 최저가를 다시 검색",
        "target": "reviewer"
      },
      {
        "text": "마침 눈에 띈 예쁜 걸로 채움",
        "target": "pretty"
      },
      {
        "text": "일단 담아 두고 밤에 다시 봄",
        "target": "midnight"
      }
    ]
  },
  {
    "q": "상품 리뷰는 어디까지 읽을까?",
    "options": [
      {
        "text": "별점 낮은 후기부터 정독",
        "target": "reviewer"
      },
      {
        "text": "포토 리뷰의 색감만 확인",
        "target": "pretty"
      },
      {
        "text": "졸린 눈으로 별점만 확인",
        "target": "midnight"
      },
      {
        "text": "'재구매' 후기와 묶음 할인 위주로",
        "target": "freeship"
      }
    ]
  },
  {
    "q": "스트레스를 잔뜩 받은 날 밤, 나는?",
    "options": [
      {
        "text": "나를 위한 예쁜 선물 하나 구매",
        "target": "pretty"
      },
      {
        "text": "침대에서 장바구니 전부 결제",
        "target": "midnight"
      },
      {
        "text": "생필품이라도 쟁이며 마음의 안정",
        "target": "freeship"
      },
      {
        "text": "사고 싶은 물건을 가격 비교하며 힐링",
        "target": "reviewer"
      }
    ]
  },
  {
    "q": "택배 상자를 열었을 때 내 첫마디는?",
    "options": [
      {
        "text": "'내가 이걸 언제 샀지?'",
        "target": "midnight"
      },
      {
        "text": "'이건 무료배송 맞추려고 산 거'",
        "target": "freeship"
      },
      {
        "text": "'후기랑 똑같네, 합격'",
        "target": "reviewer"
      },
      {
        "text": "'포장부터 너무 예쁘다!'",
        "target": "pretty"
      }
    ]
  },
  {
    "q": "월말 카드 명세서를 보면 가장 많은 것은?",
    "options": [
      {
        "text": "소액인데 끝없이 이어지는 주문",
        "target": "freeship"
      },
      {
        "text": "몇 건 없지만 모두 근거 있는 지출",
        "target": "reviewer"
      },
      {
        "text": "비슷한 소품과 색깔별 구매",
        "target": "pretty"
      },
      {
        "text": "자정 넘어 찍힌 결제 내역",
        "target": "midnight"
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

const EMPTY_SCORES: Record<ResultKey, number> = { midnight: 0, freeship: 0, reviewer: 0, pretty: 0 };

export default function SpendingTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("midnight");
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
    { setStep("quiz"); quizEvent("test_start", "spending", "ko"); }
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
      quizEvent("test_complete", "spending", "ko");
      setStep("result");
      quizEvent("result_view", "spending", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `소비캐릭터-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "spending", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "spending", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/spending`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const flow = saju ? FLOW_2027[saju.cheongan] : undefined;
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + seed));
  const metric2 = Math.min(99, Math.max(1, profile.metric2Base + element.metric2Bonus + (seed % 4)));
  // metric2는 가심비 비율입니다. 절반이 안 되면 가성비 비율로 뒤집어 보여 줍니다.
  const valueRatio = metric2 >= 50 ? `가심비 ${metric2}%` : `가성비 ${100 - metric2}%`;
  const metrics = [
    { label: "지름신 강림 확률", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-pink-300", isText: false },
    { label: "가성비 vs 가심비", value: valueRatio, sub: profile.metric2Sub, color: "text-rose-300", isText: true },
    { label: "2027 개운 소비", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300 text-xs font-semibold">
            <ShoppingCart className="w-3.5 h-3.5" />
            사주 × 새벽 지름신 · 개운 소비
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 새벽 지름신 & 2027 개운 소비 성향
          </h1>
          <p className="text-xs text-slate-400">
            장바구니에 담아 두고 새벽에 한 번에 결제하는 사람 모여라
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-pink-500"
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
                        ? "bg-pink-500 border-pink-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 소비 기운 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-pink-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-400 to-amber-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-pink-900/30 transition cursor-pointer"
            >
              소비 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-pink-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-pink-400 to-amber-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-pink-500 hover:bg-pink-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · 소비 캐릭터
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-pink-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 소비 캐릭터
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-pink-400 hover:bg-pink-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="spending" category="새벽 지름신 & 2027 개운 소비 성향" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-pink-300 flex items-center gap-1.5">
                  <Moon className="w-4 h-4" /> 소비 캐릭터 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 소비 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {flow && `🧧 2027 정미년의 천간 '정(丁)'은 ${saju.cheongan} 일간에게 ${flow.name}${flow.name.endsWith("재") ? "예요" : "이에요"}. ${flow.note}`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-pink-950/35 border border-pink-800/40 space-y-1">
                  <p className="text-xs font-bold text-pink-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-800/40 space-y-1.5">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 2027 텅장 막고 기분 좋게 쓰는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 2027 흐름은 정미년 천간 ‘정(丁)’과 내 일간의 관계만 본 간이 풀이이며, 실제 수입이나 투자 결과와는 관계가 없어요.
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
              currentPath="/spending"
              giftTitle={`2027 개운 소비템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
