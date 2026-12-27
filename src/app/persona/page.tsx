"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import { Sparkles, Download, Share2, RotateCcw, Check, AlertTriangle, Zap } from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type Step = "input" | "quiz" | "result";

interface PersonaProfile {
  key: ElementKey;
  elementLabel: string;
  emoji: string;
  bonkaeTitle: string;
  bonkaeDesc: string;
  bukaeTitle: string;
  bukaeDesc: string;
  colorFrom: string;
  giftItem: string;
  giftReason: string;
}

const PERSONA_DATA: Record<ElementKey, PersonaProfile> = {
  wood: {
    key: "wood",
    elementLabel: "목(木)",
    emoji: "🌿",
    bonkaeTitle: "마이웨이 개척자",
    bonkaeDesc: "남 눈치 보기보다 내가 꽂힌 길로 직진해야 직성이 풀리는 성장형 기질",
    bukaeTitle: "열정 넘치는 아이디어 뱅크",
    bukaeDesc: "회의나 모임에서 분위기 띄우고 새로운 판을 짜는 적극적인 해결사 가면",
    colorFrom: "#065f46",
    giftItem: "아로마 디퓨저",
    giftReason: "머릿속 복잡한 생각을 비우고 나무 기운을 맑게 환기해 주는 향기 아이템",
  },
  fire: {
    key: "fire",
    elementLabel: "화(火)",
    emoji: "🔥",
    bonkaeTitle: "속은 불도저 직진러",
    bonkaeDesc: "감정이 솔직하고 추진력이 폭발적이라 답답한 걸 제일 못 참는 기질",
    bukaeTitle: "핵인싸 분위기 메이커",
    bukaeDesc: "텐션 끌어올리고 리액션 장인으로 사람들을 챙기는 에너지 만렙 가면",
    colorFrom: "#9f1239",
    giftItem: "쿨링 안대 마사지기",
    giftReason: "과열된 화(火) 기운과 피곤한 눈을 식혀 번아웃을 막아주는 힐링템",
  },
  earth: {
    key: "earth",
    elementLabel: "토(土)",
    emoji: "🏔️",
    bonkaeTitle: "속 깊은 현실주의자",
    bonkaeDesc: "겉으로 티는 안 내도 속으로 다 계산하고 신뢰를 가장 중시하는 단단한 기질",
    bukaeTitle: "눈치 100단 평화주의자",
    bukaeDesc: "갈등은 무조건 피하고 '네네~ 좋습니다'로 웃어넘기는 만능 중재자 가면",
    colorFrom: "#92400e",
    giftItem: "프리미엄 허브티 세트",
    giftReason: "남들 챙기느라 뭉친 속을 따뜻하게 풀어주는 안정감 있는 티타임 선물",
  },
  metal: {
    key: "metal",
    elementLabel: "금(金)",
    emoji: "⚔️",
    bonkaeTitle: "칼같은 팩트폭격기",
    bonkaeDesc: "공과 사가 뚜렷하고 비효율을 극혐하며 기준이 확실한 완벽주의 기질",
    bukaeTitle: "빈틈없는 프로 일잘러",
    bukaeDesc: "감정 빼고 깔끔하게 결과로 증명하는 냉철하고 단정한 능력자 가면",
    colorFrom: "#334155",
    giftItem: "고급 텀블러",
    giftReason: "날 선 집중력을 유지하면서도 여유를 챙겨주는 깔끔한 데스크 아이템",
  },
  water: {
    key: "water",
    elementLabel: "수(水)",
    emoji: "🌊",
    bonkaeTitle: "속을 알 수 없는 전략가",
    bonkaeDesc: "혼자만의 시간이 필수이며 상황 파악이 빠르고 머리가 비상한 유연한 기질",
    bukaeTitle: "어디서나 스며드는 카멜레온",
    bukaeDesc: "상대방 성향에 맞춰 말투와 텐션을 자유자재로 바꾸는 센스 만점 가면",
    colorFrom: "#1e3a8a",
    giftItem: "무드등 가습기",
    giftReason: "지친 밤 혼자만의 동굴 시간을 완벽하게 채워주는 감성 힐링 아이템",
  },
};

interface Question {
  q: string;
  options: { text: string; target: ElementKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "직장이나 모임에서 누군가 말도 안 되는 억지를 부릴 때 나는?",
    options: [
      { text: "웃으며 '아~ 그럴 수도 있죠' 넘기고 속으로 손절 리스트에 적는다", target: "earth" },
      { text: "논리적으로 모순을 짚어서 깔끔하게 정리해 버린다", target: "metal" },
      { text: "분위기 어색해지기 전에 농담이나 화제 전환으로 자연스럽게 덮는다", target: "fire" },
    ],
  },
  {
    q: "갑자기 주말 약속이 당일 취소됐을 때 내 진짜 속마음은?",
    options: [
      { text: "오히려 좋아! 이불 속에서 폰 보며 완벽한 혼자만의 시간을 즐긴다", target: "water" },
      { text: "아쉽긴 한데 바로 다른 사람 부르거나 즉흥으로 놀 거리를 찾는다", target: "fire" },
      { text: "밀렸던 할 일이나 계획해 둔 자기계발을 처리할 기회로 삼는다", target: "wood" },
    ],
  },
  {
    q: "새로운 팀이나 낯선 모임에 처음 들어갔을 때 내 포지션은?",
    options: [
      { text: "먼저 말 걸고 아이스브레이킹 주도하면서 어색함을 깬다", target: "fire" },
      { text: "일단 조용히 사람들 성향과 판세를 파악한 뒤 맞춰 행동한다", target: "water" },
      { text: "필요한 역할이 보이면 조용히 나서서 정리하고 챙긴다", target: "earth" },
    ],
  },
  {
    q: "스트레스가 극에 달했을 때 가장 먼저 나타나는 반응은?",
    options: [
      { text: "연락 다 끊고 동굴로 들어가 아무 말도 하기 싫어진다", target: "water" },
      { text: "말투가 차가워지고 사소한 비효율에도 예민하게 반응한다", target: "metal" },
      { text: "일단 뭐라도 새로 시작하거나 환경을 확 바꿔버리고 싶어진다", target: "wood" },
    ],
  },
  {
    q: "누군가 나에게 고민 상담을 요청했을 때 나는?",
    options: [
      { text: "무조건 내 편 들어주듯 폭풍 공감하고 같이 화내준다", target: "earth" },
      { text: "핵심 원인을 짚어주고 당장 실행할 수 있는 해결책을 제시한다", target: "metal" },
      { text: "새로운 관점이나 돌파구 아이디어를 던져주며 응원한다", target: "wood" },
    ],
  },
  {
    q: "퇴근 후(또는 귀가 후) 현관문을 닫자마자 드는 생각은?",
    options: [
      { text: "'오늘도 사회생활 가면 잘 썼다...' 그대로 침대에 기절", target: "earth" },
      { text: "'아까 그 일은 이렇게 처리했어야 했는데' 하루를 복기한다", target: "metal" },
      { text: "'이제 내 시간이다!' 하고 싶었던 취미나 딴짓을 바로 시작한다", target: "wood" },
    ],
  },
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

function calculateGapAnalysis(bonkae: ElementKey, bukae: ElementKey, ilju: string) {
  const seed = ilju.charCodeAt(0) % 9;

  if (bonkae === bukae) {
    return {
      matchRate: 86 + seed,
      burnoutLevel: "낮음 (안정적 🌿)",
      burnoutColor: "text-emerald-300",
      verdictTitle: "가면 쓰기 귀찮은 표리일체형",
      oneLiner: "타고난 기질 그대로 살고 있어서 내적 갈등이 거의 없는 건강한 멘탈!",
      gapStory:
        "남들 앞에서 굳이 다른 사람인 척 연기하지 않습니다. 호불호가 갈릴 수는 있어도, 진짜 내 모습을 좋아해 주는 사람들과 오래가는 편입니다.",
      prescription:
        "가끔은 '솔직함'이 상대에게 직구로 꽂힐 수 있으니, 중요한 자리에서만 쿠션어 한 스푼을 얹어주면 완벽합니다.",
    };
  }

  const sangsaengPairs = [
    ["wood", "fire"],
    ["fire", "earth"],
    ["earth", "metal"],
    ["metal", "water"],
    ["water", "wood"],
  ];

  const isSangsaeng = sangsaengPairs.some(
    ([a, b]) => (a === bonkae && b === bukae) || (a === bukae && b === bonkae)
  );

  if (isSangsaeng) {
    return {
      matchRate: 63 + seed,
      burnoutLevel: "보통 (주의 필요 ⚡)",
      burnoutColor: "text-amber-300",
      verdictTitle: "센스 만점 프로 사회생활러",
      oneLiner: "본캐와 부캐가 자연스럽게 공존하는 눈치 백단 밸런스형!",
      gapStory:
        "밖에서는 상황에 맞춰 유연하게 가면을 잘 쓰지만, 집 문 닫고 들어오면 급격히 배터리가 방전됩니다. 남들은 당신이 원래 다정한 줄 알지만 사실 엄청난 에너지를 쓰고 있습니다.",
      prescription:
        "주 1회는 누구의 눈치도 보지 않고 연락을 꺼두는 '무계획 방전 데이'를 강제로 확보해야 오래 버틸 수 있습니다.",
    };
  }

  return {
    matchRate: 31 + seed,
    burnoutLevel: "매우 높음 (번아웃 경보 🚨)",
    burnoutColor: "text-rose-400",
    verdictTitle: "겉과 속이 180도 다른 이중생활러",
    oneLiner: "밖에서는 천사표 가면, 속으로는 이미 퇴사·손절 시뮬레이션 완료!",
    gapStory:
      "타고난 사주 기질과 정반대의 가면을 쓰고 사회생활을 버티고 있습니다. 주변에서는 '일 잘하고 무던한 사람'으로 보지만, 정작 본인 속은 매일 조금씩 곪고 있을 확률이 높습니다.",
    prescription:
      "모든 사람에게 좋은 사람일 필요는 없습니다. 이번 주 안에 만만한 부탁 딱 1개만 정중하게 거절해 보세요. 숨통이 확 트입니다.",
  };
}

export default function PersonaTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ElementKey, number>>({
    wood: 0,
    fire: 0,
    earth: 0,
    metal: 0,
    water: 0,
  });
  const [bukaeKey, setBukaeKey] = useState<ElementKey>("earth");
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
    setScores({ wood: 0, fire: 0, earth: 0, metal: 0, water: 0 });
    { setStep("quiz"); quizEvent("test_start", "persona", "ko"); }
  };

  const handleSelectOption = (target: ElementKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as ElementKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setBukaeKey(sorted[0]);
      quizEvent("test_complete", "persona", "ko");
      setStep("result");
      quizEvent("result_view", "persona", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `본캐부캐-테스트-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "persona", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "persona", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/persona`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const bonkaeKey = saju ? parseElement(saju.element) : "wood";
  const bonkae = PERSONA_DATA[bonkaeKey];
  const bukae = PERSONA_DATA[bukaeKey];
  const gap = saju ? calculateGapAnalysis(bonkaeKey, bukaeKey, saju.ilju) : null;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            사주 × 심리 가면 일치율 테스트
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            내 본캐 vs 사회생활 부캐
          </h1>
          <p className="text-xs text-slate-400">
            타고난 사주 기질과 지금 내 성격, 얼마나 다를까?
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
                        ? "bg-violet-600 border-violet-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (본캐 추출용)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-violet-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-rose-500 hover:opacity-95 text-white font-bold text-base shadow-lg shadow-violet-900/30 transition cursor-pointer"
            >
              부캐 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-violet-500 to-rose-500 h-full transition-all duration-300"
                  style={{ width: `${((currentQ + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="text-lg font-bold text-white leading-snug">
              Q{currentQ + 1}. {QUESTIONS[currentQ].q}
            </h2>

            <div className="space-y-3">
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

        {step === "result" && saju && gap && (
          <div className="space-y-6">
            {/* 저장 가능한 결과 카드 */}
            <div
              ref={cardRef}
              style={{
                background: `linear-gradient(160deg, ${bonkae.colorFrom} 0%, #0f172a 75%)`,
              }}
              className="rounded-3xl p-6 border border-white/15 shadow-2xl space-y-5 text-center"
            >
              <div className="flex justify-between items-center text-xs text-white/70">
                <span>사주×심리.zip</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold text-white">
                  {saju.ilju} 일주 · {bonkae.elementLabel}
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-amber-300 font-semibold">
                  {name.trim() || "당신"}님의 본캐·부캐 분석
                </p>
                <h2 className="text-2xl font-black text-white">{gap.verdictTitle}</h2>
                <p className="text-xs text-white/80 pt-1">&ldquo;{gap.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-left">
                <div className="p-3.5 rounded-2xl bg-black/30 border border-white/10 space-y-1">
                  <p className="text-[11px] text-white/60">타고난 사주 본캐</p>
                  <p className="text-lg">{bonkae.emoji}</p>
                  <p className="text-sm font-bold text-white">{bonkae.bonkaeTitle}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-black/30 border border-white/10 space-y-1">
                  <p className="text-[11px] text-white/60">사회생활 부캐 가면</p>
                  <p className="text-lg">{bukae.emoji}</p>
                  <p className="text-sm font-bold text-white">{bukae.bukaeTitle}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/35 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-white/70">본캐 · 부캐 일치율</span>
                  <span className="text-lg font-black text-amber-300">{gap.matchRate}%</span>
                </div>
                <div className="w-full bg-white/15 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-violet-400 to-amber-300 h-full"
                    style={{ width: `${gap.matchRate}%` }}
                  />
                </div>
                <p className={`text-xs font-bold pt-1 ${gap.burnoutColor}`}>
                  번아웃 위험도: {gap.burnoutLevel}
                </p>
              </div>
            </div>

            {/* 저장 & 공유 버튼 */}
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구한테 공유"}
              </button>
            </div>
            <StoryCard quiz="persona" category="본캐 vs 부캐" branch={saju.jiji}
              title={gap.verdictTitle} body={gap.oneLiner} stats={[["일치율",gap.matchRate+"%"],["번아웃 위험",gap.burnoutLevel]]} />

            {/* 상세 팩폭 리포트 */}
            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                  <Zap className="w-4 h-4" /> 타고난 본캐 vs 사회생활 부캐
                </p>
                <p className="text-xs text-slate-400">
                  <strong className="text-white">본캐:</strong> {bonkae.bonkaeDesc}
                </p>
                <p className="text-xs text-slate-400">
                  <strong className="text-white">부캐:</strong> {bukae.bukaeDesc}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
                <p className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> 팩폭 심리 진단
                </p>
                <p>{gap.gapStory}</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300">💊 번아웃 탈출 처방전</p>
                <p>{gap.prescription}</p>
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
              signal={{ element: saju.element }}
              currentPath="/persona"
              giftTitle={`멘탈 회복 추천템: ${bonkae.giftItem}`}
              giftReason={bonkae.giftReason}
              coupangKeyword={bonkae.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}