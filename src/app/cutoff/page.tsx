"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  Scissors,
  Sparkles,
  Download,
  Share2,
  RotateCcw,
  Check,
  ShieldAlert,
  Flame,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type CutoffTypeKey = "silent" | "ledger" | "direct" | "soft";
type Step = "input" | "quiz" | "result";

interface CutoffProfile {
  key: CutoffTypeKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  thresholdBase: number;
  speedBase: number;
  grudgeBase: number;
  story: string;
  triggerButton: string;
  villainType: string;
  bestFriendType: string;
  prescription: string;
  giftItem: string;
  giftReason: string;
}

const CUTOFF_PROFILES: Record<CutoffTypeKey, CutoffProfile> = {
  silent: {
    key: "silent",
    emoji: "👻",
    title: "경고 없이 증발하는 무소음 손절러",
    oneLiner: "따지기도 귀찮다. 선 넘은 순간 이미 내 인생에서 조용히 로그아웃",
    colorFrom: "#1e3a8a",
    thresholdBase: 45,
    speedBase: 91,
    grudgeBase: 24,
    story:
      "겉으로는 화도 안 내고 끝까지 예의를 지킵니다. 하지만 머릿속에서 '이 사람은 여기까지'라는 판정이 내려진 순간, 감정 소모 없이 연락 빈도를 줄여 완벽하게 남남으로 만들어 버립니다. 상대는 자기가 왜 손절당했는지도 모릅니다.",
    triggerButton: "선 넘는 무례한 농담 · 기본 예의와 배려 실종",
    villainType: "친하다는 핑계로 막말하는 무례한 에너지 뱀파이어",
    bestFriendType: "적당한 거리감과 예의를 지켜주는 담백한 어른형",
    prescription:
      "불필요한 감정 낭비를 안 하는 건 최고의 재능입니다. 다만 진짜 소중한 사람이라면 사라지기 전에 딱 한 번만 서운한 점을 말해줘 보세요.",
    giftItem: "노이즈 캔슬링 이어폰 케이스",
    giftReason: "세상의 잡음과 피곤한 인간관계 소음을 완벽 차단해 주는 힐링템",
  },
  ledger: {
    key: "ledger",
    emoji: "📒",
    title: "마일리지 100점 채우면 영구 삭제형",
    oneLiner: "99번 웃으며 넘겼다가 100번째 사소한 일에 영원히 마음 닫음",
    colorFrom: "#7e22ce",
    thresholdBase: 86,
    speedBase: 52,
    grudgeBase: 84,
    story:
      "평소엔 '좋은 게 좋은 거지' 하며 웬만한 실수는 다 받아줍니다. 하지만 속으로는 손절 마일리지가 차곡차곡 적립되고 있습니다. 마일리지가 꽉 차는 날엔 상대 입장에선 별것 아닌 일로도 뒤도 안 돌아보고 영구 차단합니다.",
    triggerButton: "내 호의를 당연한 권리처럼 여기며 고마워할 줄 모를 때",
    villainType: "받기만 하고 베풀 줄 모르는 얌체 기브앤테이크 파괴자",
    bestFriendType: "작은 배려에도 '고마워' 표현을 아끼지 않는 따뜻한 타입",
    prescription:
      "마일리지가 50점쯤 쌓였을 때 '나 그 말 좀 서운했어'라고 가볍게 털어내세요. 끝까지 참다 터지면 본인 속만 제일 많이 상합니다.",
    giftItem: "아로마 배쓰밤 입욕제 세트",
    giftReason: "남들 눈치 보며 꾹꾹 눌러 담은 스트레스를 말끔히 녹여주는 아이템",
  },
  direct: {
    key: "direct",
    emoji: "⚡",
    title: "팩트 꽂고 깔끔하게 끝내는 칼단절러",
    oneLiner: "앞에선 웃고 뒤에서 욕하는 거 극혐! 할 말 다 하고 뒤끝 제로",
    colorFrom: "#be123c",
    thresholdBase: 36,
    speedBase: 94,
    grudgeBase: 19,
    story:
      "답답하거나 돌려 말하는 걸 못 참습니다. 아닌 건 아니라고 그 자리에서 깔끔하게 선을 긋고, 안 맞는다 싶으면 미련 없이 관계를 정리합니다. 겉으론 차가워 보여도 내 사람에겐 누구보다 의리 넘치는 화끈한 타입입니다.",
    triggerButton: "앞뒤 다른 가식적인 태도 · 핑계만 대는 책임 회피",
    villainType: "은근히 사람 떠보고 뒷담화 즐기는 박쥐형",
    bestFriendType: "솔직하고 뒤끝 없이 쿨하게 소통하는 직진형",
    prescription:
      "시원시원한 단호함이 큰 매력이지만, 가끔은 '정답'보다 '공감'이 필요한 순간도 있습니다. 손절 직전 3초만 숨 고르면 인간관계가 훨씬 편해집니다.",
    giftItem: "시원한 쿨링 바디미스트",
    giftReason: "순간 확 올라오는 분노와 화(火) 기운을 쿨하게 식혀주는 아이템",
  },
  soft: {
    key: "soft",
    emoji: "🧸",
    title: "속으론 100번 손절, 현실은 못 쳐내는 천사형",
    oneLiner: "어제 밤엔 차단각 잡았는데 오늘 '잘 지내?' 카톡 오면 또 웃으며 답장함",
    colorFrom: "#0f766e",
    thresholdBase: 92,
    speedBase: 22,
    grudgeBase: 71,
    story:
      "정이 너무 많아서 상대방의 나쁜 행동보다 '그래도 예전에 잘해줬잖아'를 먼저 떠올립니다. 상처받으면서도 모질게 끊어내지 못해 결국 본인 멘탈이 제일 많이 갈리는 착한 손절 장애 유형입니다.",
    triggerButton: "내가 아끼는 가족·친구를 건드리거나 대놓고 무시할 때",
    villainType: "약한 모습 보이면 바로 만만하게 보고 이용하는 가스라이팅형",
    bestFriendType: "내 착함을 이용해 먹지 않고 오히려 나를 지켜주는 든든한 타입",
    prescription:
      "모든 사람에게 좋은 사람으로 남으려다 정작 나를 잃습니다. 이번 달엔 만나고 나면 기 빨리는 사람 약속 딱 1개만 거절해 보세요!",
    giftItem: "프리미엄 허브티 & 머그 세트",
    giftReason: "남 챙기느라 지친 내 마음을 가장 먼저 다독여 주는 힐링 선물",
  },
};

const ELEMENT_CUTOFF_DNA: Record<ElementKey, { label: string; note: string }> = {
  wood: {
    label: "목(木) 자존심·성장형",
    note: "사주상 '목(木)' 기운이 강해 나를 가르치려 들거나 앞길을 깎아내리는 사람에겐 본능적으로 정이 식습니다.",
  },
  fire: {
    label: "화(火) 직감·폭발형",
    note: "사주상 '화(火)' 기운이 강해 호불호가 확실합니다. 한 번 꽂히면 다 퍼주지만 배신감을 느끼면 얼음장처럼 식어버립니다.",
  },
  earth: {
    label: "토(土) 신뢰·인내형",
    note: "사주상 '토(土)' 기운이 강해 쉽게 사람을 쳐내지 않지만, 믿음이 한 번 산산조각 나면 절대 다시는 기회를 주지 않습니다.",
  },
  metal: {
    label: "금(金) 칼단절·기준형",
    note: "사주상 '금(金)' 기운이 강해 인간관계에도 명확한 선이 있습니다. 선을 넘는 순간 감정을 칼같이 접는 결단력을 타고났습니다.",
  },
  water: {
    label: "수(水) 눈치·거리조절형",
    note: "사주상 '수(水)' 기운이 강해 상대의 속내를 금방 간파합니다. 싸우기보다 조용히 물 흐르듯 거리를 두는 데 천재적입니다.",
  },
};

interface Question {
  q: string;
  options: { text: string; target: CutoffTypeKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "친구가 약속 시간 30분 늦고 미안하다는 말도 없이 웃으며 나타났을 때 나는?",
    options: [
      { text: "겉으론 '괜찮아~' 웃고, 속으로 다음 약속은 절대 안 잡겠다고 다짐한다", target: "silent" },
      { text: "'야, 늦었으면 최소한 미안하다고 해야지!' 그 자리에서 바로 한마디 한다", target: "direct" },
      { text: "일단 넘어가긴 하는데 마음속 마일리지 +30점 적립해 둔다", target: "ledger" },
      { text: "'무슨 일 있었나 보네' 하고 금방 풀려서 밥 맛있게 먹는다", target: "soft" },
    ],
  },
  {
    q: "은근히 나를 깎아내리면서 '장난이야~ 왜 이렇게 예민해?' 하는 지인을 만났을 때?",
    options: [
      { text: "'장난은 둘 다 웃겨야 장난이지' 정색하고 분위기 바로 정리한다", target: "direct" },
      { text: "대꾸할 가치도 못 느껴서 그냥 웃어넘기고 그날부로 연락을 끊는다", target: "silent" },
      { text: "그 자리에선 어색할까 봐 웃어넘겼다가 집에 와서 이불킥하며 화낸다", target: "ledger" },
      { text: "'내가 진짜 좀 예민했나?' 오히려 내 잘못인지 먼저 고민한다", target: "soft" },
    ],
  },
  {
    q: "평소엔 연락 한 통 없다가 꼭 필요할 때만 '잘 지내지? 부탁 하나만...' 카톡이 오면?",
    options: [
      { text: "읽씹하거나 미리보기만 보고 조용히 대화방을 나가버린다", target: "silent" },
      { text: "'오랜만이네, 근데 그건 좀 어려울 듯!' 단호하게 칼거절한다", target: "direct" },
      { text: "짜증은 나는데 모질게 못 끊어서 찝찝한 마음으로 들어주고 후회한다", target: "soft" },
      { text: "이번 한 번만 봐주고, 다음에 또 그러면 바로 차단하겠다고 선을 긋는다", target: "ledger" },
    ],
  },
  {
    q: "단톡방에서 누군가 내 뒷담화를 했다는 사실을 알게 됐을 때 내 반응은?",
    options: [
      { text: "증거 확보해서 당사자에게 직접 물어보고 확실하게 끝장을 본다", target: "direct" },
      { text: "말 섞기도 싫다. 조용히 SNS 팔로우 끊고 내 인생에서 존재를 지운다", target: "silent" },
      { text: "배신감에 며칠을 잠 못 자며 '내가 뭘 잘못했지?' 속앓이를 한다", target: "soft" },
      { text: "겉으론 모르는 척하면서 앞으로 절대 내 약점이나 속마음은 안 보여준다", target: "ledger" },
    ],
  },
  {
    q: "밥값·더치페이할 때마다 은근슬쩍 지갑 안 꺼내는 지인에 대한 내 태도는?",
    options: [
      { text: "'이번엔 네가 쏠 차례지?' 웃으면서 정산 계좌번호 바로 보낸다", target: "direct" },
      { text: "두 번까지는 참아보고, 세 번째도 똑같으면 그날로 영구 손절한다", target: "ledger" },
      { text: "돈 얘기 꺼내기 민망해서 그냥 내가 내고 다음엔 안 만난다", target: "silent" },
      { text: "'요즘 사정이 어렵나 보지...' 이해하고 다음에도 또 내가 산다", target: "soft" },
    ],
  },
  {
    q: "결국 누군가를 완전히 손절하고 난 뒤, 나의 솔직한 기분은?",
    options: [
      { text: "체증이 싹 내려간 듯 속이 후련하고 1초도 미련이 안 남는다", target: "direct" },
      { text: "아무 감정도 안 든다. 그냥 원래 몰랐던 사람으로 리셋된다", target: "silent" },
      { text: "후련하면서도 가끔 '내가 너무 심했나?' 죄책감이 올라온다", target: "soft" },
      { text: "이미 참을 만큼 참았기 때문에 억울했던 기억만 가끔 떠오른다", target: "ledger" },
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

export default function CutoffTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<CutoffTypeKey, number>>({
    silent: 0,
    ledger: 0,
    direct: 0,
    soft: 0,
  });
  const [cutoffKey, setCutoffKey] = useState<CutoffTypeKey>("silent");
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
    setScores({ silent: 0, ledger: 0, direct: 0, soft: 0 });
    { setStep("quiz"); quizEvent("test_start", "cutoff", "ko"); }
  };

  const handleSelectOption = (target: CutoffTypeKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as CutoffTypeKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setCutoffKey(sorted[0]);
      quizEvent("test_complete", "cutoff", "ko");
      setStep("result");
      quizEvent("result_view", "cutoff", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `손절버튼-테스트-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "cutoff", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "cutoff", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/cutoff`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "metal";
  const elementDna = ELEMENT_CUTOFF_DNA[elementKey];
  const profile = CUTOFF_PROFILES[cutoffKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 8 : 3;

  const thresholdScore = Math.min(99, profile.thresholdBase + seed);
  const speedScore = Math.min(99, profile.speedBase + ((seed * 2) % 7));
  const grudgeScore = Math.min(99, profile.grudgeBase + ((seed * 3) % 8));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold">
            <Scissors className="w-3.5 h-3.5" />
            사주 × 인간관계 손절 필터 진단
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            내 손절 버튼 &amp; 차단 속도 테스트
          </h1>
          <p className="text-xs text-slate-400">
            겉으론 웃고 있지만 속으로 이미 손절한 순간은?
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-rose-500"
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
                        ? "bg-rose-600 border-rose-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (사주 인내심 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-rose-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-purple-600 hover:opacity-95 text-white font-bold text-base shadow-lg shadow-rose-900/30 transition cursor-pointer"
            >
              손절 상황 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-rose-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-rose-500 to-purple-500 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-rose-500 hover:bg-rose-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                <p className="text-xs text-rose-200 font-semibold">
                  {name.trim() || "당신"}님의 손절 유형
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">참을성 한계</p>
                  <p className="text-lg font-black text-amber-300">{thresholdScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">차단 속도</p>
                  <p className="text-lg font-black text-rose-300">{speedScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">뒤끝·속앓이</p>
                  <p className="text-lg font-black text-violet-300">{grudgeScore}%</p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-bold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구한테 공유"}
              </button>
            </div>
            <StoryCard quiz="cutoff" category="내 손절 버튼 & 차단 속도" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={[["참을성",thresholdScore+"%"],["차단속도",speedScore+"%"],["뒤끝",grudgeScore+"%"]]} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> 내 손절 발동 패턴
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 사주 관계 DNA ({saju.ilju} 일주)
                </p>
                <p className="text-xs text-slate-400">{elementDna.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300 flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> 누르면 바로 차단되는 발작 버튼
                  </p>
                  <p className="text-sm font-bold text-white">{profile.triggerButton}</p>
                  <p className="text-xs text-rose-200/80 pt-0.5">피해야 할 빌런: {profile.villainType}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-800/40 space-y-1">
                  <p className="text-xs font-bold text-emerald-300">💚 평생 갈 찐친 유형</p>
                  <p className="text-sm font-bold text-white">{profile.bestFriendType}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-purple-950/25 border border-purple-800/35 space-y-1.5">
                <p className="text-xs font-bold text-purple-300">💊 인간관계 멘탈 처방전</p>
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
              currentPath="/cutoff"
              giftTitle={`멘탈 정화 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}