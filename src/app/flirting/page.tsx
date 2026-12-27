"use client";
import StoryCard from "@/components/StoryCard";

import { quizEvent } from "@/lib/quiz-events";
import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  Sparkles,
  Flame,
  Heart,
  Download,
  Share2,
  RotateCcw,
  Check,
  Wand2,
  Eye,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type FlirtTypeKey = "sweet" | "tsundere" | "eye" | "humor";
type Step = "input" | "quiz" | "result";

interface FlirtProfile {
  key: FlirtTypeKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  dohwaBase: number;
  unconsciousBase: number;
  successBase: number;
  story: string;
  signatureMove: string;
  killerPoint: string;
  weakness: string;
  prescription: string;
  giftItem: string;
  giftReason: string;
}

const FLIRT_PROFILES: Record<FlirtTypeKey, FlirtProfile> = {
  sweet: {
    key: "sweet",
    emoji: "🍯",
    title: "본인만 모르는 유죄 인간 다정 플러터",
    oneLiner: "그냥 습관처럼 챙겨줬을 뿐인데 상대는 이미 혼자 사랑에 빠짐",
    colorFrom: "#be123c",
    dohwaBase: 88,
    unconsciousBase: 93,
    successBase: 86,
    story:
      "특별히 꼬시려고 한 게 아닌데 사소한 취향을 기억해 주거나, 자연스럽게 안쪽 길로 걸어가게 해주는 등 디테일한 배려가 몸에 배어 있습니다. 본인은 '그냥 예의'라고 생각하지만, 받는 사람 입장에선 심장 폭행 수준의 유죄 플러팅입니다.",
    signatureMove: "상대가 흘려 말한 사소한 취향을 2주 뒤에 자연스럽게 기억해 내기",
    killerPoint: "무심한 듯 다정한 말투와 결정적인 순간의 세심한 챙김",
    weakness: "모두에게 다정해서 가끔 '어장관리인가?' 오해받을 수 있음",
    prescription:
      "진짜 마음에 드는 사람에게는 '너한테만 특별히 챙겨주는 거야'라는 한 마디만 덧붙여 보세요. 그날로 썸 종료, 연애 시작입니다.",
    giftItem: "머스크 계열 바디미스트",
    giftReason: "스쳐 지나갈 때 은은하게 남아 상대의 기억을 사로잡는 살냄새 플러팅 아이템",
  },
  tsundere: {
    key: "tsundere",
    emoji: "🐈",
    title: "무심한 듯 툭 던지는 고양이 도화살",
    oneLiner: "안 다가갈 것 같은데 가끔 훅 들어오는 온도 차이에 상대 멘탈 붕괴",
    colorFrom: "#4c1d95",
    dohwaBase: 86,
    unconsciousBase: 82,
    successBase: 89,
    story:
      "평소엔 쿨하고 자기 할 일만 하는 것처럼 보이다가, 딱 필요한 순간에 무심하게 툭 챙겨주거나 묵직한 한 마디를 던집니다. 이 극심한 냉온탕 갭 덕분에 상대방이 하루 종일 당신 생각만 하게 만드는 치명적인 도화살입니다.",
    signatureMove: "'귀찮아서 하나 더 샀어' 하며 쿨하게 커피나 간식 건네기",
    killerPoint: "남들에겐 철벽인데 나한테만 살짝 풀어지는 표정과 말투",
    weakness: "표현을 너무 아끼면 상대가 '나한테 관심 없나 보다' 하고 포기할 수 있음",
    prescription:
      "가끔은 츤데레 가면을 10%만 내려놓고 '오늘 좀 예쁘네 / 멋있네' 직구 한 번 날려보세요. 파괴력이 일반인의 5배입니다.",
    giftItem: "미니멀 실버 액세서리",
    giftReason: "시크하고 세련된 분위기에 은근한 시선을 고정시키는 포인트 아이템",
  },
  eye: {
    key: "eye",
    emoji: "🌙",
    title: "눈빛으로 서사 쓰는 몽환적 분위기 장인",
    oneLiner: "말 많이 안 해도 눈 마주치고 웃는 순간 이미 게임 끝남",
    colorFrom: "#1e3a8a",
    dohwaBase: 91,
    unconsciousBase: 88,
    successBase: 85,
    story:
      "대화할 때 상대를 뚫어지게 집중해서 바라보고, 타이밍 좋게 살짝 웃어주는 특유의 분위기가 있습니다. 시끄럽게 어필하지 않아도 묘하게 시선을 끄는 아우라가 있어서, 술자리나 모임이 끝나고 가장 많이 기억에 남는 타입입니다.",
    signatureMove: "상대 말에 1초 뜸 들였다가 눈 마주치며 나지막이 웃어주기",
    killerPoint: "말투의 여유로움과 시선을 놓치지 않는 깊은 아이컨택",
    weakness: "속을 알기 어렵다는 말을 자주 들어 먼저 다가가기 어려워하는 사람이 많음",
    prescription:
      "눈빛과 분위기는 이미 만점입니다. 호감 있는 상대에게는 먼저 가벼운 질문 하나만 던져주면 상대가 알아서 대화를 이어갑니다.",
    giftItem: "우디 플로럴 핸드크림",
    giftReason: "가까이 다가왔을 때 몽환적인 아우라를 완성해 주는 잔향 아이템",
  },
  humor: {
    key: "humor",
    emoji: "🥂",
    title: "웃기다가 갑자기 설레게 만드는 텐션 천재",
    oneLiner: "편한 친구인 줄 알았는데 어느새 내 이상형 1순위로 자리 잡음",
    colorFrom: "#b45309",
    dohwaBase: 84,
    unconsciousBase: 79,
    successBase: 90,
    story:
      "대화 센스와 티키타카가 워낙 좋아서 같이 있으면 시간이 순삭됩니다. 처음엔 편한 동네 친구처럼 스며들다가, 갑자기 진지한 눈빛으로 훅 들어오는 순간 상대방이 방어할 틈도 없이 빠져드는 가장 무서운 유형입니다.",
    signatureMove: "장난치며 웃다가 갑자기 진지한 톤으로 칭찬 한 방 꽂기",
    killerPoint: "어색함을 3초 만에 녹여버리는 유쾌한 에너지와 리액션",
    weakness: "너무 장난만 치면 '좋은 친구' 포지션에 갇힐 위험이 있음",
    prescription:
      "10번 웃겼으면 딱 1번은 장난기 싹 빼고 진지하게 챙겨주세요. 그 1번의 반전이 상대를 완벽하게 흔들어 놓습니다.",
    giftItem: "시트러스 오 드 퍼퓸",
    giftReason: "밝고 상쾌한 에너지에 세련된 매력을 한 스푼 더해 주는 데일리 향수",
  },
};

const ELEMENT_DOHWA_DNA: Record<ElementKey, { label: string; note: string }> = {
  wood: {
    label: "목(木) 청량·스며드는 도화",
    note: "사주상 '목(木)' 기운이 맑아 꾸미지 않아도 깔끔하고 호감 가는 인상을 줍니다. 오래 볼수록 질리지 않고 편안하게 빠져드는 매력입니다.",
  },
  fire: {
    label: "화(火) 시선강탈·화려한 도화",
    note: "사주상 '화(火)' 기운이 강해 어디를 가나 자연스럽게 주인공 포스를 풍깁니다. 웃을 때 에너지가 폭발해 첫눈에 반하게 만드는 힘이 큽니다.",
  },
  earth: {
    label: "토(土) 듬직·안정감 도화",
    note: "사주상 '토(土)' 기운 덕분에 곁에 있으면 마음이 놓이는 치명적인 안정감을 줍니다. 결국 사람들이 마지막에 정착하고 싶어 하는 매력입니다.",
  },
  metal: {
    label: "금(金) 시크·고급미 도화",
    note: "사주상 '금(金)' 기운이 선명해 도도하고 깔끔한 고급미가 흐릅니다. 쉽게 곁을 안 줄 것 같은 아우라 자체가 강력한 플러팅으로 작용합니다.",
  },
  water: {
    label: "수(水) 치명·분위기 도화",
    note: "사주상 '수(水)' 기운은 대표적인 매력의 기운입니다. 상대방의 마음을 귀신같이 읽고 텐션을 맞추는 천부적인 연애 감각을 타고났습니다.",
  },
};

interface Question {
  q: string;
  options: { text: string; target: FlirtTypeKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "마음에 드는 사람과 둘이 카페에 앉았을 때, 나도 모르게 나오는 행동은?",
    options: [
      { text: "상대 컵이 비었는지, 에어컨 바람이 춥지 않은지 먼저 살핀다", target: "sweet" },
      { text: "말할 때 상대 눈을 자연스럽게 바라보며 고개를 살짝 끄덕인다", target: "eye" },
      { text: "어색하지 않게 재밌는 에피소드나 티키타카로 분위기를 띄운다", target: "humor" },
      { text: "티 안 내려고 평소보다 오히려 조금 더 쿨하고 담백하게 말한다", target: "tsundere" },
    ],
  },
  {
    q: "호감 있는 상대가 내 옷이나 헤어스타일을 칭찬했을 때 나의 반응은?",
    options: [
      { text: "'어, 진짜? 너도 오늘 분위기 되게 좋은데!' 바로 칭찬으로 되돌려준다", target: "sweet" },
      { text: "'에이, 그냥 대충 입고 나왔어~' 하며 쑥스러워서 장난으로 넘긴다", target: "humor" },
      { text: "'고마워' 하고 짧게 웃어주며 은근히 시선을 맞춘다", target: "eye" },
      { text: "'알아봐 줘서 다행이네' 무심한 척하지만 속으로 기분 최고", target: "tsundere" },
    ],
  },
  {
    q: "여러 명이 모인 술자리나 모임에서 내가 호감 표시하는 방식은?",
    options: [
      { text: "물이나 앞접시 챙겨주면서 은근히 그 사람 쪽을 제일 많이 신경 쓴다", target: "sweet" },
      { text: "다 같이 웃을 때 슬쩍 그 사람과 눈을 마주치며 둘만의 시그널을 보낸다", target: "eye" },
      { text: "적당한 장난을 걸어 자연스럽게 옆자리에 앉거나 대화를 독점한다", target: "humor" },
      { text: "자리에서는 티 안 내다가 끝날 때쯤 '조심히 들어가' 짧게 카톡 보낸다", target: "tsundere" },
    ],
  },
  {
    q: "주변 지인들이 나에게 은근히 자주 하는 말은?",
    options: [
      { text: "'너는 왜 그렇게 사람 설레게 행동을 하냐, 유죄야 진짜'", target: "sweet" },
      { text: "'너랑 있으면 시간 가는 줄 모르겠어, 진짜 재밌어'", target: "humor" },
      { text: "'너 은근히 분위기 있고 묘하게 시선 가는 스타일이야'", target: "eye" },
      { text: "'처음엔 차가운 줄 알았는데 은근히 챙겨주는 거 심쿵임'", target: "tsundere" },
    ],
  },
  {
    q: "상대방이 고민을 털어놓으며 힘들어할 때 나의 위로 스타일은?",
    options: [
      { text: "말없이 따뜻한 음료 건네주며 끝까지 조용히 눈 맞추고 들어준다", target: "eye" },
      { text: "기분 풀리게 웃긴 농담이나 맛있는 거 먹으러 가자며 텐션을 올려준다", target: "humor" },
      { text: "'많이 힘들었겠다' 진심으로 공감하고 다음 날까지 안부를 챙긴다", target: "sweet" },
      { text: "'별일 아니네, 신경 쓰지 마' 툭 던지지만 해결 방법을 몰래 찾아준다", target: "tsundere" },
    ],
  },
  {
    q: "내가 생각하는 가장 설레는 플러팅 순간은?",
    options: [
      { text: "별거 아닌 일상 대화를 기억하고 있다가 툭 챙겨줄 때", target: "sweet" },
      { text: "무심하던 사람이 내 앞에서만 표정이 확 풀리며 웃어줄 때", target: "tsundere" },
      { text: "시끄러운 공간에서 둘만 눈이 딱 마주치고 정적이 흐를 때", target: "eye" },
      { text: "배꼽 잡게 웃다가 갑자기 진지한 목소리로 이름 부를 때", target: "humor" },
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

export default function FlirtingTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const started = useRef(false);
  const begin = () => {
    if (started.current) return;
    started.current = true;
    quizEvent("test_start", "flirting", "ko");
  };
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<FlirtTypeKey, number>>({
    sweet: 0,
    tsundere: 0,
    eye: 0,
    humor: 0,
  });
  const [resultKey, setResultKey] = useState<FlirtTypeKey>("sweet");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const [y, m, d] = birthDate.split("-").map(Number);
    if (!y || !m || !d) return alert("생년월일을 정확히 입력해 주세요.");

    const result = calculateIlju(y, m, d, calendarType);
    if (!result) return alert("유효하지 않은 날짜입니다.");

    begin();
    birth.commit();
    setSaju(result);
    setCurrentQ(0);
    setScores({ sweet: 0, tsundere: 0, eye: 0, humor: 0 });
    setStep("quiz");
  };

  const handleSelectOption = (target: FlirtTypeKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as FlirtTypeKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setResultKey(sorted[0]);
      quizEvent("test_complete", "flirting", "ko");
      setStep("result");
      quizEvent("result_view", "flirting", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `도화살플러팅-테스트-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "flirting", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "flirting", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/flirting`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "water";
  const elementDna = ELEMENT_DOHWA_DNA[elementKey];
  const profile = FLIRT_PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 8 : 4;

  const dohwaScore = Math.min(99, profile.dohwaBase + seed);
  const unconsciousScore = Math.min(99, profile.unconsciousBase + ((seed * 2) % 6));
  const successScore = Math.min(99, profile.successBase + ((seed * 3) % 8));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/15 border border-fuchsia-500/30 text-fuchsia-300 text-xs font-semibold">
            <Wand2 className="w-3.5 h-3.5" />
            사주 × 무의식 도화살 매력 측정
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            내 도화살 &amp; 플러팅 능력치 테스트
          </h1>
          <p className="text-xs text-slate-400">
            나도 모르게 사람 홀리는 무의식 플러팅 기술은?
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-fuchsia-500"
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
                        ? "bg-fuchsia-600 border-fuchsia-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (도화살 기운 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={(value) => { begin(); setBirthDate(value); }}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-fuchsia-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-rose-500 hover:opacity-95 text-white font-bold text-base shadow-lg shadow-fuchsia-900/30 transition cursor-pointer"
            >
              플러팅 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-fuchsia-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-fuchsia-500 to-rose-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-fuchsia-500 hover:bg-fuchsia-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                  {saju.ilju} 일주 · {elementDna.label}
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-fuchsia-200 font-semibold">
                  {name.trim() || "당신"}님의 도화살 플러팅 유형
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">도화살 지수</p>
                  <p className="text-lg font-black text-fuchsia-300">{dohwaScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">무의식 유죄력</p>
                  <p className="text-lg font-black text-amber-300">{unconsciousScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">썸 성공률</p>
                  <p className="text-lg font-black text-rose-300">{successScore}%</p>
                </div>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-sm font-bold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "내 매력 자랑하기"}
              </button>
            </div>
            <StoryCard quiz="flirting" category="내 도화살 & 플러팅 능력치" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={[["도화살",dohwaScore+"%"],["유죄력",unconsciousScore+"%"],["썸성공률",successScore+"%"]]} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-fuchsia-300 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> 무의식 플러팅 스타일 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 사주 도화살 DNA ({saju.ilju} 일주)
                </p>
                <p className="text-xs text-slate-400">{elementDna.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-fuchsia-950/35 border border-fuchsia-800/40 space-y-1">
                  <p className="text-xs font-bold text-fuchsia-300 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5" /> 상대 심장 폭행하는 필살기
                  </p>
                  <p className="text-sm font-bold text-white">{profile.signatureMove}</p>
                  <p className="text-xs text-fuchsia-200/80 pt-0.5">킬러 포인트: {profile.killerPoint}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <p className="text-xs font-bold text-rose-300 flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> 주의해야 할 반전 약점
                  </p>
                  <p className="text-xs text-slate-300">{profile.weakness}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-rose-950/25 border border-rose-800/35 space-y-1.5">
                <p className="text-xs font-bold text-rose-300">✨ 도화살 200% 발동 치트키</p>
                <p>{profile.prescription}</p>
              </div>
            </section>

            <button
              onClick={() => { started.current = false; setStep("input"); }}
              className="w-full py-3 rounded-2xl border border-slate-800 text-slate-400 hover:text-white text-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              다시 테스트하기
            </button>

            <TestFooter
              signal={{ element: saju.element }}
              currentPath="/flirting"
              giftTitle={`도화살 끌어올리는 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
