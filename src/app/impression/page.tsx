"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  Eye,
  Sparkles,
  Download,
  Share2,
  RotateCcw,
  Check,
  Smile,
  MessageCircle,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ImpressionKey = "ice" | "puppy" | "boss" | "mysterious";
type Step = "input" | "quiz" | "result";

interface ImpressionProfile {
  key: ImpressionKey;
  emoji: string;
  firstLook: string;
  realSelf: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  gapBase: number;
  charmBase: number;
  misunderstandBase: number;
  story: string;
  commonMisunderstanding: string;
  closeFriendComment: string;
  prescription: string;
  giftItem: string;
  giftReason: string;
}

const IMPRESSION_PROFILES: Record<ImpressionKey, ImpressionProfile> = {
  ice: {
    key: "ice",
    emoji: "🧊",
    firstLook: "말 걸면 얼어붙을 것 같은 차도남·차도녀",
    realSelf: "웃음 장벽 지하 3층 허당 개그캐",
    title: "겉바속촉 냉미남·냉미녀 반전러",
    oneLiner: "처음엔 '화났어?' 소리 듣는데 친해지면 제일 시끄러운 찐텐 장인",
    colorFrom: "#1e3a8a",
    gapBase: 89,
    charmBase: 87,
    misunderstandBase: 84,
    story:
      "무표정일 때 포스가 있어서 처음 보는 사람들은 다가가기 어려워합니다. 하지만 말 한 번 트고 친해지면 허당미 넘치고 정이 많아서 '너 원래 이런 애였어?!' 소리를 평생 듣는 최고의 반전 매력 소유자입니다.",
    commonMisunderstanding: "성격 엄청 까칠하고 예민할 것 같아 / 기분 안 좋은가?",
    closeFriendComment: "얘가 제일 웃기고 속 여림. 겉모습에 속지 마셈 ㅋㅋ",
    prescription:
      "첫 만남에서 딱 3초만 먼저 눈웃음 지어줘 보세요. 원래 가진 반전 매력이 2배 빠르게 상대에게 꽂힙니다.",
    giftItem: "시트러스 핸드크림 세트",
    giftReason: "차가워 보이는 첫인상에 산뜻하고 부드러운 잔향을 더해 주는 호감 아이템",
  },
  puppy: {
    key: "puppy",
    emoji: "🐶",
    firstLook: "세상 순하고 만만해 보이는 순둥이",
    realSelf: "선 넘으면 눈빛 싹 변하는 팩폭러",
    title: "순한 맛 탈을 쓴 매운맛 반전러",
    oneLiner: "다들 착한 줄만 아는데 사실 속으로 계산 끝내고 칼같이 선 긋는 타입",
    colorFrom: "#b45309",
    gapBase: 82,
    charmBase: 84,
    misunderstandBase: 76,
    story:
      "처음엔 리액션도 좋고 다정해서 누구나 편하게 다가옵니다. 하지만 실제로는 자기 주관과 고집이 엄청 단단해서, 친해진 사람들이 '얘 생각보다 엄청 냉철하고 단호하네' 하며 다시 보게 되는 의외의 카리스마형입니다.",
    commonMisunderstanding: "거절 못 하고 다 맞춰줄 것 같아 / 세상 순진할 듯",
    closeFriendComment: "착한 건 맞는데 얘 건드리면 제일 무서움. 팩폭 장인임",
    prescription:
      "친근한 첫인상은 엄청난 무기입니다. 가끔은 처음부터 내 기준을 단호하게 보여주면 만만하게 보는 사람들을 미리 걸러낼 수 있습니다.",
    giftItem: "고급 가죽 키링",
    giftReason: "부드러운 이미지에 묵직하고 단단한 존재감을 더해 주는 포인트 아이템",
  },
  boss: {
    key: "boss",
    emoji: "🦁",
    firstLook: "어디서나 중심 잡는 완벽주의 리더",
    realSelf: "내 사람 앞에선 애교 폭발하는 댕댕이",
    title: "밖에서는 카리스마, 안에서는 애교쟁이",
    oneLiner: "일할 땐 철벽 프로페셔널인데 친해지면 은근히 챙겨주고 싶은 허당",
    colorFrom: "#9f1239",
    gapBase: 78,
    charmBase: 90,
    misunderstandBase: 69,
    story:
      "어디를 가도 듬직하고 빈틈없어 보여서 사람들이 자연스럽게 의지합니다. 정작 진짜 친한 친구나 연인 앞에서는 무장해제되어 사소한 투정도 부리고 귀엽게 굴어서, 가까운 사람일수록 헤어나오지 못하는 치명적 갭을 가졌습니다.",
    commonMisunderstanding: "혼자서도 다 잘할 것 같아 / 빈틈이 1도 없을 듯",
    closeFriendComment: "밖에서만 센 척하지 실제로는 관심받고 싶어 하는 큰 강아지임",
    prescription:
      "가끔은 덜 친한 사이에서도 '나 사실 길치야' 같은 귀여운 빈틈 하나만 흘려보세요. 호감도가 수직 상승합니다.",
    giftItem: "우디 계열 니치 향수",
    giftReason: "듬직한 카리스마 뒤에 은은한 따뜻함을 남겨주는 반전 분위기 아이템",
  },
  mysterious: {
    key: "mysterious",
    emoji: "🦊",
    firstLook: "속을 알 수 없는 조용한 신비주의",
    realSelf: "관심사 터지면 밤새 떠드는 수다쟁이",
    title: "알수록 늪처럼 빠지는 개미지옥 매력러",
    oneLiner: "처음엔 조용한 줄 알았는데 코드 맞으면 텐션 폭발하는 숨은 핵인싸",
    colorFrom: "#6d28d9",
    gapBase: 86,
    charmBase: 91,
    misunderstandBase: 79,
    story:
      "낯을 가리거나 상황을 지켜보는 편이라 첫인상은 조용하고 신비롭습니다. 하지만 마음의 문을 연 순간 쏟아지는 의외의 입담과 독특한 취향 덕분에 '알면 알수록 진짜 재밌는 사람'이라는 평을 독차지합니다.",
    commonMisunderstanding: "혼자 노는 걸 좋아해서 나한테 관심 없나 봐",
    closeFriendComment: "조용한 관종임 ㅋㅋ 코드 맞는 얘기 나오면 말 끊을 틈이 없음",
    prescription:
      "신비로운 첫인상 자체가 사람들의 호기심을 자극합니다. 마음에 드는 사람에겐 먼저 짧은 질문 하나만 던져주면 바로 늪에 빠뜨릴 수 있습니다.",
    giftItem: "감성 무드등 오브제",
    giftReason: "독특하고 매력적인 나만의 아우라와 취향을 살려주는 감각적인 선물",
  },
};

const ELEMENT_IMPRESSION_DNA: Record<ElementKey, { label: string; note: string }> = {
  wood: {
    label: "목(木) 청량·성장 아우라",
    note: "사주상 '목(木)' 기운이 겉으로 드러나 깔끔하고 생기 있는 인상을 줍니다. 친해질수록 은근한 고집과 추진력이 반전 포인트입니다.",
  },
  fire: {
    label: "화(火) 화려·직관 아우라",
    note: "사주상 '화(火)' 기운이 강해 가만히 있어도 시선을 끄는 화려함이 있습니다. 겉은 당당해 보여도 속은 의외로 여리고 눈물이 많습니다.",
  },
  earth: {
    label: "토(土) 안정·신뢰 아우라",
    note: "사주상 '토(土)' 기운 덕분에 첫 만남부터 믿음직스럽고 편안한 느낌을 줍니다. 친해지면 예상 못 한 장난기와 팩폭으로 사람들을 놀라게 합니다.",
  },
  metal: {
    label: "금(金) 시크·세련 아우라",
    note: "사주상 '금(金)' 기운이 도드라져 단정하고 시크한 첫인상을 남깁니다. 차가워 보이지만 내 사람에겐 한없이 다정한 최고의 츤데레 DNA입니다.",
  },
  water: {
    label: "수(水) 유연·신비 아우라",
    note: "사주상 '수(水)' 기운이 감돌아 부드럽고 속을 알 수 없는 묘한 매력이 있습니다. 상대에 따라 다른 매력을 보여주는 천의 얼굴 타입입니다.",
  },
};

interface Question {
  q: string;
  options: { text: string; target: ImpressionKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "처음 보는 사람들이 나한테 가장 자주 하는 오해 멘트는?",
    options: [
      { text: "'처음엔 좀 무섭고 차가워 보여서 말 걸기 어려웠어요'", target: "ice" },
      { text: "'엄청 순하고 화 한 번 안 내실 것 같아요!'", target: "puppy" },
      { text: "'일 진짜 잘하시고 리더십 넘치실 것 같아요'", target: "boss" },
      { text: "'조용하고 무슨 생각 하는지 잘 모르겠어요'", target: "mysterious" },
    ],
  },
  {
    q: "초면인 사람들이 많은 모임에 갔을 때, 나의 첫 30분 모습은?",
    options: [
      { text: "웃고는 있는데 속으로 '집 가고 싶다'며 조용히 관찰 모드", target: "mysterious" },
      { text: "긴장해서 표정이 굳어있어 남들이 보기에 시크해 보임", target: "ice" },
      { text: "어색한 공기를 못 견뎌서 먼저 리액션하고 분위기 맞춤", target: "puppy" },
      { text: "자연스럽게 대화 주제를 던지며 모임 흐름을 정리함", target: "boss" },
    ],
  },
  {
    q: "나랑 1년 이상 친해진 친구들이 공통적으로 하는 말은?",
    options: [
      { text: "'야 너 첫인상 완전 사기야 ㅋㅋ 이렇게 웃긴 애인 줄 몰랐음'", target: "ice" },
      { text: "'너 은근히 팩폭 장인에 고집 엄청 세더라'", target: "puppy" },
      { text: "'밖에서랑 나랑 있을 때랑 온도 차이 무슨 일이야'", target: "boss" },
      { text: "'너 입 터지면 아무도 못 말림. 숨은 수다쟁이'", target: "mysterious" },
    ],
  },
  {
    q: "내가 진짜 편한 사람(찐친·연인) 앞에 있을 때 나타나는 모습은?",
    options: [
      { text: "평소 쓰던 포스 다 내려놓고 사소한 일에도 투정 부리고 장난침", target: "boss" },
      { text: "필터 없는 솔직한 드립과 몸개그까지 서슴없이 방출함", target: "ice" },
      { text: "내가 꽂힌 취미나 흥미로운 주제를 몇 시간이고 신나서 설명함", target: "mysterious" },
      { text: "겉으론 다정하지만 찐친 고민엔 현실적인 팩폭으로 정신 차리게 해줌", target: "puppy" },
    ],
  },
  {
    q: "길을 걷거나 카페에서 혼자 멍 때리고 있을 때 내 표정은?",
    options: [
      { text: "아무 생각 없는데 주변에서 '무슨 안 좋은 일 있어?' 물어봄", target: "ice" },
      { text: "나름 평온한데 뭔가 진지하고 포스 있어 보인다는 소리를 들음", target: "boss" },
      { text: "은근히 몽환적이거나 혼자만의 세계에 빠져 있는 것처럼 보임", target: "mysterious" },
      { text: "눈 마주치면 자동으로 살짝 미소 지어서 길 물어보는 사람이 많음", target: "puppy" },
    ],
  },
  {
    q: "내가 생각하는 나의 가장 큰 매력 포인트는?",
    options: [
      { text: "알면 알수록 튀어나오는 예상 밖의 허당미와 다정함", target: "ice" },
      { text: "평소엔 부드럽지만 결정적일 때 보여주는 단단한 소신", target: "puppy" },
      { text: "믿고 의지할 수 있는 듬직함과 내 사람 한정 반전 귀여움", target: "boss" },
      { text: "남들과 조금 다른 독특한 취향과 깊은 대화 코드", target: "mysterious" },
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

export default function ImpressionTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ImpressionKey, number>>({
    ice: 0,
    puppy: 0,
    boss: 0,
    mysterious: 0,
  });
  const [resultKey, setResultKey] = useState<ImpressionKey>("ice");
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
    setScores({ ice: 0, puppy: 0, boss: 0, mysterious: 0 });
    { setStep("quiz"); quizEvent("test_start", "impression", "ko"); }
  };

  const handleSelectOption = (target: ImpressionKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as ImpressionKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setResultKey(sorted[0]);
      quizEvent("test_complete", "impression", "ko");
      setStep("result");
      quizEvent("result_view", "impression", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `첫인상반전-테스트-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "impression", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "impression", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/impression`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "metal";
  const elementDna = ELEMENT_IMPRESSION_DNA[elementKey];
  const profile = IMPRESSION_PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 8 : 3;

  const gapScore = Math.min(99, profile.gapBase + seed);
  const charmScore = Math.min(99, profile.charmBase + ((seed * 2) % 7));
  const misunderstandScore = Math.min(99, profile.misunderstandBase + ((seed * 3) % 8));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Eye className="w-3.5 h-3.5" />
            사주 × 첫인상 반전 매력 분석
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            첫인상 vs 친해진 후 반전 테스트
          </h1>
          <p className="text-xs text-slate-400">
            남들이 보는 내 첫인상과 친해진 후 찐모습의 갭은 몇 %?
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
                        ? "bg-indigo-600 border-indigo-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 겉 아우라 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-indigo-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-95 text-white font-bold text-base shadow-lg shadow-indigo-900/30 transition cursor-pointer"
            >
              반전 매력 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full transition-all duration-300"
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
                <p className="text-xs text-cyan-200 font-semibold">
                  {name.trim() || "당신"}님의 반전 매력 유형
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-left">
                <div className="p-3 rounded-2xl bg-black/30 border border-white/10 space-y-1">
                  <p className="text-[10px] text-white/60">남들이 보는 첫인상</p>
                  <p className="text-xs font-bold text-white leading-snug">{profile.firstLook}</p>
                </div>
                <div className="p-3 rounded-2xl bg-black/30 border border-white/10 space-y-1">
                  <p className="text-[10px] text-amber-300/90">친해진 후 찐모습</p>
                  <p className="text-xs font-bold text-white leading-snug">{profile.realSelf}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
                <div className="p-2 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">반전 갭</p>
                  <p className="text-lg font-black text-cyan-300">{gapScore}%</p>
                </div>
                <div className="p-2 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">입덕 매력</p>
                  <p className="text-lg font-black text-amber-300">{charmScore}%</p>
                </div>
                <div className="p-2 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">오해 지수</p>
                  <p className="text-lg font-black text-rose-300">{misunderstandScore}%</p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구한테 물어보기"}
              </button>
            </div>
            <StoryCard quiz="impression" category="첫인상 vs 친해진 후 반전" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={[["반전",gapScore+"%"],["매력",charmScore+"%"],["오해",misunderstandScore+"%"]]} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <Smile className="w-4 h-4" /> 첫인상 vs 찐모습 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 사주 아우라 ({saju.ilju} 일주)
                </p>
                <p className="text-xs text-slate-400">{elementDna.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <p className="text-xs font-bold text-rose-300 flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5" /> 초면에 자주 듣는 오해
                  </p>
                  <p className="text-sm font-bold text-white">&ldquo;{profile.commonMisunderstanding}&rdquo;</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-800/40 space-y-1">
                  <p className="text-xs font-bold text-emerald-300">💬 친해진 친구들의 실제 증언</p>
                  <p className="text-sm font-bold text-white">&ldquo;{profile.closeFriendComment}&rdquo;</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40 space-y-1.5">
                <p className="text-xs font-bold text-indigo-300">✨ 반전 매력 200% 활용 팁</p>
                <p>{profile.prescription}</p>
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
              currentPath="/impression"
              giftTitle={`첫인상 호감도 UP 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}