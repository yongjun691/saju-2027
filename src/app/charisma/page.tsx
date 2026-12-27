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
  Crown,
  Flame,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "boss" | "velvet" | "leader" | "softie";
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
  "boss": {
    "key": "boss",
    "emoji": "🗿",
    "title": "무표정 포스 대장",
    "oneLiner": "말 한마디 안 했는데 공기가 바뀌는 사람",
    "colorFrom": "#92400e",
    "metric1Base": 78,
    "metric1Sub": "가만히 있어도 존재감",
    "metric2Base": 84,
    "metric2Sub": "화났냐는 질문 단골",
    "textMetric": "3초 정적",
    "story": "일부러 무게를 잡는 게 아닌데 주변이 알아서 자세를 고쳐 앉는 타입입니다. 말수가 적고 표정 변화가 크지 않아, 한마디만 해도 다들 귀를 기울이죠. 정작 본인은 '점심 뭐 먹지'를 생각하는 중일 때가 많습니다.",
    "pointTitle": "✨ 기세가 빛나는 순간",
    "point": "다들 우왕좌왕할 때 조용히 한마디로 상황을 정리하는 순간",
    "warningTitle": "⚠️ 기세가 꼬이는 순간",
    "warning": "그냥 피곤한 날인데 '혹시 화났어?'라는 질문을 하루에 세 번 듣습니다.",
    "advice": "존재감은 이미 충분합니다. 처음 만난 자리에서는 먼저 웃으며 인사 한마디만 건네 보세요. 무표정이 '무섭다'에서 '듬직하다'로 바뀝니다.",
    "giftItem": "클래식 가죽 벨트",
    "giftReason": "말없이도 단정한 분위기를 살려 주는 포스 대장용 아이템"
  },
  "velvet": {
    "key": "velvet",
    "emoji": "🦊",
    "title": "웃으면서 다 이기는 외유내강",
    "oneLiner": "부드럽게 말했는데 결국 내 뜻대로 되는 사람",
    "colorFrom": "#b45309",
    "metric1Base": 70,
    "metric1Sub": "웃음 속에 단단한 심지",
    "metric2Base": 32,
    "metric2Sub": "첫인상은 순둥이",
    "textMetric": "미소 유지하며 거절",
    "story": "겉으로는 잘 웃고 잘 맞춰 주지만, 중요한 건 한 번도 양보한 적이 없는 타입입니다. 목소리를 높이지 않고도 원하는 결론으로 대화를 이끌죠. 사람들은 한참 지나서야 '저 사람이 제일 세다'는 걸 알게 됩니다.",
    "pointTitle": "✨ 기세가 빛나는 순간",
    "point": "큰소리 한번 없이 모두가 내 의견에 고개를 끄덕이는 순간",
    "warningTitle": "⚠️ 기세가 꼬이는 순간",
    "warning": "늘 웃고 있으니 괜찮은 줄 알고, 선을 넘은 사람이 그 사실조차 모릅니다.",
    "advice": "부드러운 힘은 아무나 못 가지는 무기입니다. 정말 싫은 일에는 웃음을 잠깐 빼고 말해 보세요. 한 번이면 충분히 전달됩니다.",
    "giftItem": "우드향 디퓨저 선물세트",
    "giftReason": "은은한데 오래 남는 점이 꼭 닮은 외유내강용 아이템"
  },
  "leader": {
    "key": "leader",
    "emoji": "🐯",
    "title": "판을 이끄는 돌격대장",
    "oneLiner": "아무도 안 나서면 결국 내가 손드는 사람",
    "colorFrom": "#991b1b",
    "metric1Base": 82,
    "metric1Sub": "추진력이 먼저 도착",
    "metric2Base": 58,
    "metric2Sub": "무서운데 은근 든든",
    "textMetric": "일단 내가 할게",
    "story": "망설이는 공기를 못 견디는 타입입니다. 회의든 여행이든 정적이 흐르면 어느새 앞에 나가 진행하고 있죠. 목소리도 결정도 빨라서 세 보이지만, 사실은 책임감이 먼저 움직인 결과일 때가 많습니다.",
    "pointTitle": "✨ 기세가 빛나는 순간",
    "point": "모두가 눈치만 보던 일을 첫마디로 출발시키는 순간",
    "warningTitle": "⚠️ 기세가 꼬이는 순간",
    "warning": "남의 몫까지 끌어안고 달리다가, 돌아보니 나 혼자 뛰고 있습니다.",
    "advice": "이끄는 힘은 확실합니다. 다음번엔 손들기 전에 딱 5초만 기다려 보세요. 생각보다 나설 준비가 된 사람이 곁에 있습니다.",
    "giftItem": "3in1 무선 충전 거치대",
    "giftReason": "늘 먼저 달려가는 사람의 배터리를 채워 줄 아이템"
  },
  "softie": {
    "key": "softie",
    "emoji": "🍮",
    "title": "기 센 척하는 순두부",
    "oneLiner": "밖에서는 호랑이, 집에 오면 이불 속 푸딩",
    "colorFrom": "#b91c1c",
    "metric1Base": 46,
    "metric1Sub": "겉과 속의 온도 차",
    "metric2Base": 72,
    "metric2Sub": "말투만 보고 오해함",
    "textMetric": "센 척 후 이불킥",
    "story": "겉모습이나 말투 때문에 세 보이지만, 속은 누구보다 말랑한 타입입니다. 당당하게 한마디 하고 돌아서서 '너무 심했나?'를 밤새 복기하죠. 친해진 사람들은 모두 '알고 보니 제일 순하다'고 증언합니다.",
    "pointTitle": "✨ 기세가 빛나는 순간",
    "point": "센 줄 알았던 내가 제일 먼저 울거나 챙겨 줘서 모두가 놀라는 순간",
    "warningTitle": "⚠️ 기세가 꼬이는 순간",
    "warning": "괜찮은 척 버티느라, 정작 위로가 필요한 날에도 아무도 눈치채지 못합니다.",
    "advice": "강해 보이는 것과 강한 것은 달라도 괜찮습니다. 편한 사람 한 명에게는 '나 사실 좀 떨렸어'라고 말해 보세요. 그 솔직함이 진짜 매력이 됩니다.",
    "giftItem": "무선 미니 마사지건",
    "giftReason": "하루 종일 센 척하느라 뭉친 어깨를 풀어 줄 아이템"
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
    "note": "곧게 뻗는 나무의 기운이라, 굽히지 않는 고집과 추진력에서 기세가 나오는 쪽으로 풀이합니다.",
    "metric1Bonus": 3,
    "metric2Bonus": 1
  },
  "fire": {
    "label": "화(火) 일간",
    "note": "환하게 타오르는 불의 기운이라, 감정과 에너지가 겉으로 드러나며 기세가 보이는 쪽으로 풀이합니다.",
    "metric1Bonus": 4,
    "metric2Bonus": -2
  },
  "earth": {
    "label": "토(土) 일간",
    "note": "묵직한 흙의 기운이라, 쉽게 흔들리지 않는 안정감에서 기세가 나오는 쪽으로 풀이합니다.",
    "metric1Bonus": 2,
    "metric2Bonus": 0
  },
  "metal": {
    "label": "금(金) 일간",
    "note": "단단한 쇠의 기운이라, 맺고 끊는 결단력에서 기세가 나오는 쪽으로 풀이합니다.",
    "metric1Bonus": 5,
    "metric2Bonus": 4
  },
  "water": {
    "label": "수(水) 일간",
    "note": "깊이를 알 수 없는 물의 기운이라, 속을 쉽게 보이지 않는 데서 기세가 나오는 쪽으로 풀이합니다.",
    "metric1Bonus": 1,
    "metric2Bonus": 2
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "가만히 있는데 '화났어?'라는 말을 들으면?",
    "options": [
      {
        "text": "별말 없이 '아니' 한마디로 끝",
        "target": "boss"
      },
      {
        "text": "웃으면서 '나 원래 이래' 하고 넘김",
        "target": "velvet"
      },
      {
        "text": "'아니? 근데 무슨 일 있어?' 되물음",
        "target": "leader"
      },
      {
        "text": "내 표정이 그렇게 무서웠나 종일 고민",
        "target": "softie"
      }
    ]
  },
  {
    "q": "회의나 모임에서 아무도 말이 없을 때 나는?",
    "options": [
      {
        "text": "'그럼 제가 먼저 할게요' 하고 시작",
        "target": "leader"
      },
      {
        "text": "속으로만 떨면서 태연한 척",
        "target": "softie"
      },
      {
        "text": "조용히 있는데 다들 내 얼굴을 봄",
        "target": "boss"
      },
      {
        "text": "가벼운 농담으로 분위기부터 풂",
        "target": "velvet"
      }
    ]
  },
  {
    "q": "누가 은근슬쩍 새치기를 했다면?",
    "options": [
      {
        "text": "말없이 쳐다본다. 보통 그걸로 해결",
        "target": "boss"
      },
      {
        "text": "따질까 말까 하다 친구에게 카톡",
        "target": "softie"
      },
      {
        "text": "'여기 줄이에요~' 웃으며 또박또박",
        "target": "velvet"
      },
      {
        "text": "바로 '뒤로 가셔야 해요' 안내",
        "target": "leader"
      }
    ]
  },
  {
    "q": "의견이 부딪혔을 때 내 방식은?",
    "options": [
      {
        "text": "다 들어주는 듯하다 결론은 내 쪽으로",
        "target": "velvet"
      },
      {
        "text": "근거부터 대고 정면으로 설득",
        "target": "leader"
      },
      {
        "text": "세게 말해 놓고 돌아서서 후회",
        "target": "softie"
      },
      {
        "text": "할 말만 짧게 하고 기다림",
        "target": "boss"
      }
    ]
  },
  {
    "q": "처음 만난 사람들이 나에게 자주 하는 말은?",
    "options": [
      {
        "text": "'보기보다 되게 여리시네요'",
        "target": "softie"
      },
      {
        "text": "'말 걸기 어려웠어요'",
        "target": "boss"
      },
      {
        "text": "'진짜 추진력 있으시네요'",
        "target": "leader"
      },
      {
        "text": "'부드러운데 은근 단호하세요'",
        "target": "velvet"
      }
    ]
  },
  {
    "q": "힘든 하루를 마치고 집에 온 나는?",
    "options": [
      {
        "text": "내일 할 일까지 정리하고 나서 쉼",
        "target": "leader"
      },
      {
        "text": "평소처럼 조용히 혼자만의 시간",
        "target": "boss"
      },
      {
        "text": "좋아하는 걸로 기분을 슬쩍 달램",
        "target": "velvet"
      },
      {
        "text": "현관문 닫자마자 이불 속으로 직행",
        "target": "softie"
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

const EMPTY_SCORES: Record<ResultKey, number> = { boss: 0, velvet: 0, leader: 0, softie: 0 };

export default function CharismaTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("boss");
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
    { setStep("quiz"); quizEvent("test_start", "charisma", "ko"); }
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
      quizEvent("test_complete", "charisma", "ko");
      setStep("result");
      quizEvent("result_view", "charisma", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `기세판독-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "charisma", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "charisma", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/charisma`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  // 간이 판정: 태어난 날의 일주만 봅니다. 괴강은 유파마다 4~6개로 기준이 달라 여기서는 5개 일주를 씁니다.
  const isGoegang = saju ? ["경진", "경술", "임진", "임술", "무술"].includes(saju.ilju) : false;
  const isBaekho = saju ? ["갑진", "을미", "병술", "정축", "무진", "임술", "계축"].includes(saju.ilju) : false;
  const sajuBonus = isGoegang ? 12 : isBaekho ? 9 : 0;
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const metric1 = Math.min(99, Math.max(1, profile.metric1Base + element.metric1Bonus + sajuBonus + seed));
  const metric2 = Math.min(99, Math.max(1, profile.metric2Base + element.metric2Bonus + (seed % 4)));
  const metrics = [
    { label: "기세 지수", value: `${metric1}%`, sub: profile.metric1Sub, color: "text-amber-300", isText: false },
    { label: "첫인상 오해 확률", value: `${metric2}%`, sub: profile.metric2Sub, color: "text-rose-300", isText: false },
    { label: "포스 필살기", value: profile.textMetric, sub: "", color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Crown className="w-3.5 h-3.5" />
            사주 × 괴강살 · 기세
          </div>
          <h1 className="break-keep text-2xl font-extrabold tracking-tight text-white">
            사주 × 괴강살 & 기 센 사람 판독기
          </h1>
          <p className="text-xs text-slate-400">
            가만히 있어도 기 세 보인다는 말 듣는 사주? 내 기세 지수는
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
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
                        ? "bg-amber-500 border-amber-400 text-slate-950"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 기세 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-red-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-amber-900/30 transition cursor-pointer"
            >
              기세 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-amber-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-400 to-red-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500 hover:bg-amber-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · 기세 판독
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-amber-200 font-semibold">
                  {name.trim() ? `${name.trim()}님` : "당신"}의 기세 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>
            <StoryCard quiz="charisma" category="괴강살 & 기 센 사람 판독기" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={metrics.slice(0,3).map(m=>[m.label,m.value])} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> 기세 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-red-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 기세 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-slate-300 pt-1">
                  {isGoegang && isBaekho
                    ? `🐯 ${saju.ilju} 일주는 괴강이면서 백호예요! 예부터 기운이 강한 날로 보는데, 여기서는 존재감과 추진력으로 풀이해 기세 지수에 반영했어요.`
                    : isGoegang
                    ? `⚔️ ${saju.ilju} 일주는 괴강이에요! 예부터 기운이 강한 날로 보는데, 여기서는 결단력과 존재감으로 풀이해 기세 지수에 반영했어요.`
                    : isBaekho
                    ? `🐯 ${saju.ilju} 일주는 백호예요! 예부터 기운이 강한 날로 보는데, 여기서는 순간 집중력과 추진력으로 풀이해 기세 지수에 반영했어요.`
                    : `🌿 ${saju.ilju} 일주는 괴강·백호는 아니에요. 타고난 살보다 평소 태도에서 기세가 나오는 쪽으로 풀이해요.`}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-amber-950/35 border border-amber-800/40 space-y-1">
                  <p className="text-xs font-bold text-amber-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-red-950/30 border border-red-800/40 space-y-1.5">
                <p className="text-xs font-bold text-red-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 내 기세를 잘 쓰는 법
                </p>
                <p>{profile.advice}</p>
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                ※ 재미로 보는 테스트예요. 괴강(경진·경술·임진·임술·무술)과 백호는 일주만 본 간이 풀이이며, 괴강의 범위는 유파마다 달라요.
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
              currentPath="/charisma"
              giftTitle={`기세 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
