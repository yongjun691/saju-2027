"use client";
import StoryCard from "@/components/StoryCard";

import { quizEvent } from "@/lib/quiz-events";
import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  ScrollText,
  Sparkles,
  Download,
  Share2,
  RotateCcw,
  Check,
  Crown,
  Zap,
  Compass,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type PastLifeKey = "merchant" | "inspector" | "gourmet" | "strategist";
type Step = "input" | "quiz" | "result";

interface PastLifeProfile {
  key: PastLifeKey;
  emoji: string;
  era: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  rarityBase: number;
  wealthKarmaBase: number;
  cheatPowerBase: number;
  story: string;
  hiddenTalent: string;
  modernHabit: string;
  cheatKey: string;
  giftItem: string;
  giftReason: string;
}

const PASTLIFE_PROFILES: Record<PastLifeKey, PastLifeProfile> = {
  merchant: {
    key: "merchant",
    emoji: "🪙",
    title: "한양 저잣거리를 쥐락펴락한 천재 거상",
    era: "조선 후기 · 마포나루 큰손",
    oneLiner: "빈손으로 시작해도 말빨과 눈치로 결국 금덩이를 쥐고 나오는 전생 장사 천재",
    colorFrom: "#b45309",
    rarityBase: 86,
    wealthKarmaBase: 93,
    cheatPowerBase: 88,
    story:
      "전생에 남들이 못 보는 시세 흐름을 귀신같이 읽어내어 떼돈을 벌던 거상이었습니다. 위기가 와도 기지를 발휘해 판을 뒤집는 배짱이 있었고, 사람 마음을 사는 화술 덕분에 어딜 가나 큰손 대접을 받았습니다.",
    hiddenTalent: "사람의 니즈를 3초 만에 파악하는 직감 & 돈 냄새 맡는 감각",
    modernHabit: "현생에서도 가성비·가심비 계산이 빠르고, 뭐든 '이거 팔면 잘 되겠는데?' 생각함",
    cheatKey:
      "단순 반복 노동보다 '기획·영업·콘텐츠·투자'처럼 판을 굴리는 영역에 발을 들이면 전생의 재물 치트키가 바로 켜집니다.",
    giftItem: "황금 행운 코인 키링",
    giftReason: "전생 거상의 재물 복과 사업 운을 현생 통장으로 끌어당겨 주는 개운템",
  },
  inspector: {
    key: "inspector",
    emoji: "🐎",
    title: "밤마다 판을 뒤집던 비밀 암행어사",
    era: "조선 중기 · 왕의 비밀 직속관",
    oneLiner: "낮엔 조용한 선비인 척하다 결정적 순간에 마패 꺼내 드는 반전 정의파",
    colorFrom: "#9f1239",
    rarityBase: 90,
    wealthKarmaBase: 79,
    cheatPowerBase: 91,
    story:
      "전생에 썩은 탐관오리들을 소리 소문 없이 털어버리던 비밀 암행어사였습니다. 겉으로는 평범하고 유순해 보이지만, 머릿속엔 이미 증거와 반격 시나리오가 다 정리되어 있는 무서운 승부사였습니다.",
    hiddenTalent: "거짓말·위선을 단번에 간파하는 레이더 & 위기 상황 초집중력",
    modernHabit: "현생에서도 불합리한 꼴 보면 속으로 부글부글 끓고, 결국 팩트로 정리해 버림",
    cheatKey:
      "남들 앞에서 미리 떠벌리기보다 조용히 실력을 쌓아 결정적인 한 방을 터뜨릴 때 가장 큰 인정과 보상이 따릅니다.",
    giftItem: "고급 메탈 볼펜 세트",
    giftReason: "전생 암행어사의 결단력과 카리스마를 현생 커리어 승리로 이어주는 아이템",
  },
  gourmet: {
    key: "gourmet",
    emoji: "🍶",
    title: "임금님 수라상도 품평하던 궁중 미식 한량",
    era: "조선 전기 · 도성 최고 트렌드세터",
    oneLiner: "고생은 딱 질색! 맛있는 거 먹고 풍류 즐기는데 신기하게 복이 굴러들어온 팔자",
    colorFrom: "#6d28d9",
    rarityBase: 88,
    wealthKarmaBase: 84,
    cheatPowerBase: 86,
    story:
      "전생에 한양에서 제일 잘 노는 풍류객이자 미식가였습니다. 딱딱한 규율보다 인생의 즐거움을 최우선으로 여겼는데, 타고난 미적 감각과 입담 덕분에 귀족들과 예술가들이 앞다투어 초대하던 인싸 중의 인싸였습니다.",
    hiddenTalent: "남들보다 반 박자 빠른 트렌드 감각 & 사람들을 편하게 만드는 매력",
    modernHabit: "현생에서도 맛집·여행·예쁜 소품에 진심이고, 스트레스받으면 맛있는 걸로 바로 풀림",
    cheatKey:
      "억지로 하기 싫은 일에 매달리기보다, 내가 좋아하는 취향(미식·패션·여행·SNS)을 그대로 드러낼 때 의외의 기회와 인맥이 쏟아집니다.",
    giftItem: "프리미엄 드립백 커피 & 찻잔 세트",
    giftReason: "전생 풍류 한량의 여유와 미식 감각을 현생 일상에 채워주는 힐링 선물",
  },
  strategist: {
    key: "strategist",
    emoji: "📜",
    title: "장막 뒤에서 왕을 움직이던 천재 책사",
    era: "삼국·고려 시대 · 일인지하 만인지상 참모",
    oneLiner: "직접 칼 들기보다 말 세 마디와 설계 하나로 천하의 판을 짜던 두뇌파",
    colorFrom: "#1e3a8a",
    rarityBase: 92,
    wealthKarmaBase: 88,
    cheatPowerBase: 94,
    story:
      "전생에 전장에 직접 나가기보다 텐트 안에서 판세를 읽고 승리를 설계하던 천재 전략가였습니다. 감정보다 데이터와 명분으로 움직였기 때문에, 왕조차 함부로 대하지 못하던 절대적 브레인이었습니다.",
    hiddenTalent: "복잡한 문제를 3줄로 요약하는 구조화 능력 & 한 수 앞을 내다보는 통찰력",
    modernHabit: "현생에서도 무슨 일을 하든 경우의 수와 최악의 시나리오부터 자동으로 계산함",
    cheatKey:
      "몸으로 때우는 일은 전생 스펙 낭비입니다. 시스템·자동화·전략·전문 지식을 다루는 포지션에 앉으면 남들 10시간 걸릴 일을 1시간 만에 끝냅니다.",
    giftItem: "우드 데스크 매트 & 정리함",
    giftReason: "천재 책사의 명쾌한 집중력과 전략적 사고를 깨워주는 서재 개운템",
  },
};

const ELEMENT_PASTLIFE_DNA: Record<ElementKey, { label: string; note: string }> = {
  wood: {
    label: "목(木) 개척자의 혼",
    note: "사주상 '목(木)' 기운이 남아 있어 전생에서도 남이 안 가본 새 길을 뚫던 선구자였습니다. 현생에서도 새로 시작할 때 운이 확 트입니다.",
  },
  fire: {
    label: "화(火) 주인공의 혼",
    note: "사주상 '화(火)' 기운이 뜨거워 전생에서도 어딜 가나 스포트라이트를 받던 인물이었습니다. 현생에서도 숨기보다 드러낼수록 복이 붙습니다.",
  },
  earth: {
    label: "토(土) 대지주의 혼",
    note: "사주상 '토(土)' 기운이 묵직해 전생에 큰 땅이나 가문을 지키던 중심축이었습니다. 현생에서도 한 번 잡은 신뢰와 자산이 오래가는 복을 타고났습니다.",
  },
  metal: {
    label: "금(金) 명장의 혼",
    note: "사주상 '금(金)' 기운이 날카로워 전생에 칼·법·기술로 이름을 날리던 전문가였습니다. 현생에서도 정확한 판단력과 완성도가 최고의 무기입니다.",
  },
  water: {
    label: "수(水) 지략가의 혼",
    note: "사주상 '수(水)' 기운이 깊어 전생에 비밀 정보와 지혜를 다루던 책사였습니다. 현생에서도 눈치와 임기응변으로 위기를 기회로 바꾸는 능력이 탁월합니다.",
  },
};

interface Question {
  q: string;
  options: { text: string; target: PastLifeKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "눈을 떠보니 조선시대 한양 한복판에 떨어졌다! 제일 먼저 할 일은?",
    options: [
      { text: "일단 저잣거리 시세부터 파악해서 현대 지식으로 돈 벌 궁리를 한다", target: "merchant" },
      { text: "이 동네 제일 유명한 주막 가서 국밥에 막걸리부터 한 사발 때린다", target: "gourmet" },
      { text: "상황이 어떻게 돌아가는지 조용히 숨어서 판세와 권력 구조부터 파악한다", target: "strategist" },
      { text: "억울하게 당하는 백성이 보이면 참지 못하고 바로 나서서 도와준다", target: "inspector" },
    ],
  },
  {
    q: "임금님이 나에게 딱 하나의 특권을 주겠다고 한다면 무엇을 고를까?",
    options: [
      { text: "도성 내 모든 상권을 독점할 수 있는 '면세 장사 허가증'", target: "merchant" },
      { text: "누구든 비리가 있으면 바로 잡아넣을 수 있는 '비밀 암행 마패'", target: "inspector" },
      { text: "일 안 하고 평생 궁중 진미와 여행을 즐길 수 있는 '한량 연금'", target: "gourmet" },
      { text: "왕실 비밀 서고 출입권과 국가 중대사를 결정하는 '최고 참모직'", target: "strategist" },
    ],
  },
  {
    q: "팀 프로젝트나 모임에서 예상치 못한 대형 사고가 터졌을 때 나는?",
    options: [
      { text: "감정 싹 빼고 원인 분석 → 대안 1·2·3안 순서대로 판을 다시 짠다", target: "strategist" },
      { text: "당황한 사람들 다독이면서 협상·조율로 어떻게든 손해를 최소화한다", target: "merchant" },
      { text: "책임 회피하는 사람 딱 잡아내고 내가 총대 메고 정면 돌파한다", target: "inspector" },
      { text: "'어차피 터진 거 일단 밥부터 먹고 생각하자!' 분위기부터 환기시킨다", target: "gourmet" },
    ],
  },
  {
    q: "내가 유독 남들보다 쉽게 해내서 스스로도 신기한 능력은?",
    options: [
      { text: "처음 보는 사람도 금방 내 편으로 만들고 딜·협상을 잘 끌어낸다", target: "merchant" },
      { text: "상대가 숨기는 거짓말이나 꿍꿍이를 직감적으로 귀신같이 알아챈다", target: "inspector" },
      { text: "맛집, 노래, 핫플 등 '잘 될 것 같은 감성'을 기가 막히게 골라낸다", target: "gourmet" },
      { text: "복잡한 규칙이나 구조를 남들보다 훨씬 빨리 이해하고 지름길을 찾는다", target: "strategist" },
    ],
  },
  {
    q: "현생에서 나를 가장 미치게 만드는(절대 못 참는) 상황은?",
    options: [
      { text: "충분히 효율적으로 할 수 있는데 멍청하게 비효율로 시간 낭비할 때", target: "strategist" },
      { text: "권력이나 갑질로 약한 사람 괴롭히고 불공정하게 굴 때", target: "inspector" },
      { text: "기껏 돈 주고 샀는데 맛없거나 퀄리티 최악일 때", target: "gourmet" },
      { text: "눈앞에 뻔히 돈 되는 기회가 있는데 다들 겁먹고 안 움직일 때", target: "merchant" },
    ],
  },
  {
    q: "만약 전생의 기억을 딱 하나만 되찾을 수 있다면?",
    options: [
      { text: "어디에 묻어뒀을지 모를 전생의 금덩이·보물 지도", target: "merchant" },
      { text: "전생에서 내가 세상을 통쾌하게 뒤집었던 최고의 하이라이트 순간", target: "inspector" },
      { text: "전생에서 가장 행복하게 웃고 즐겼던 화려한 연회와 인연들", target: "gourmet" },
      { text: "수백 년이 지나도 통하는 전생의 천재적인 지혜와 통찰력", target: "strategist" },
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

export default function PastLifeTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const started = useRef(false);
  const begin = () => {
    if (started.current) return;
    started.current = true;
    quizEvent("test_start", "pastlife", "ko");
  };
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<PastLifeKey, number>>({
    merchant: 0,
    inspector: 0,
    gourmet: 0,
    strategist: 0,
  });
  const [resultKey, setResultKey] = useState<PastLifeKey>("merchant");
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
    setScores({ merchant: 0, inspector: 0, gourmet: 0, strategist: 0 });
    setStep("quiz");
  };

  const handleSelectOption = (target: PastLifeKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as PastLifeKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setResultKey(sorted[0]);
      quizEvent("test_complete", "pastlife", "ko");
      setStep("result");
      quizEvent("result_view", "pastlife", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `전생직업-테스트-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "pastlife", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "pastlife", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/pastlife`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "water";
  const elementDna = ELEMENT_PASTLIFE_DNA[elementKey];
  const profile = PASTLIFE_PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const rarityScore = Math.min(99, profile.rarityBase + seed);
  const wealthKarmaScore = Math.min(99, profile.wealthKarmaBase + ((seed * 2) % 6));
  const cheatPowerScore = Math.min(99, profile.cheatPowerBase + ((seed * 3) % 5));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <ScrollText className="w-3.5 h-3.5" />
            사주 × 전생 신분 · 현생 재능 발굴
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            내 전생 직업 &amp; 현생 치트키
          </h1>
          <p className="text-xs text-slate-400">
            전생에 대체 뭘 했길래 현생에서 이러고 살까?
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
                        ? "bg-amber-600 border-amber-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (전생 카르마 추적)</label>
              <BirthDateInput
                value={birthDate}
                onChange={(value) => { begin(); setBirthDate(value); }}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-amber-900/30 transition cursor-pointer"
            >
              전생 추적 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-amber-400 to-rose-400 h-full transition-all duration-300"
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
                  {saju.ilju} 일주 · {elementDna.label}
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-amber-200 font-semibold">{profile.era}</p>
                <h2 className="text-2xl font-black text-white leading-tight">
                  {name.trim() ? `${name.trim()}님의 전생은` : "당신의 전생은"}
                  <br />
                  {profile.title}
                </h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">전생 희귀도</p>
                  <p className="text-lg font-black text-amber-300">{rarityScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">이월된 재물복</p>
                  <p className="text-lg font-black text-emerald-300">{wealthKarmaScore}점</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">현생 치트력</p>
                  <p className="text-lg font-black text-rose-300">{cheatPowerScore}%</p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "전생 결과 공유"}
              </button>
            </div>
            <StoryCard quiz="pastlife" category="내 전생 직업 & 현생 치트키" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={[["희귀도",rarityScore+"%"],["이월재물복",wealthKarmaScore+"점"],["치트력",cheatPowerScore+"%"]]} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Crown className="w-4 h-4" /> 전생 비하인드 스토리
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 현생까지 이어진 사주 카르마 ({saju.ilju} 일주)
                </p>
                <p className="text-xs text-slate-400">{elementDna.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-800/40 space-y-1">
                  <p className="text-xs font-bold text-amber-300 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> 전생에서 물려받은 숨은 재능
                  </p>
                  <p className="text-sm font-bold text-white">{profile.hiddenTalent}</p>
                  <p className="text-xs text-amber-200/80 pt-0.5">현생 버릇: {profile.modernHabit}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Compass className="w-4 h-4" /> 현생에서 대박 터뜨리는 치트키
                </p>
                <p>{profile.cheatKey}</p>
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
              currentPath="/pastlife"
              giftTitle={`전생 복 끌어오는 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}