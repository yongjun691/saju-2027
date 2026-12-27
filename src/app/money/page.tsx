"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  Coins,
  Sparkles,
  Download,
  Share2,
  RotateCcw,
  Check,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type MoneyTypeKey = "salary" | "investor" | "founder" | "yolo";
type Step = "input" | "quiz" | "result";

interface MoneyProfile {
  key: MoneyTypeKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  wealthBowlBase: number;
  sideHustleBase: number;
  leakRiskBase: number;
  moneyStory: string;
  leakPoint: string;
  bestStrategy: string;
  prescription: string;
  giftItem: string;
  giftReason: string;
}

const MONEY_PROFILES: Record<MoneyTypeKey, MoneyProfile> = {
  founder: {
    key: "founder",
    emoji: "👑",
    title: "회사 다니기 아까운 야망 사업가형",
    oneLiner: "월급날엔 감사하지만 속으론 매일 '내 판' 짤 궁리 중인 타입",
    colorFrom: "#b45309",
    wealthBowlBase: 89,
    sideHustleBase: 92,
    leakRiskBase: 61,
    moneyStory:
      "남 밑에서 시키는 일만 반복하면 금방 에너지가 고갈됩니다. 내 이름으로 된 수익 파이프라인이나 사이드 프로젝트를 굴릴 때 진짜 재물운이 폭발하는 전형적인 오너 기질입니다.",
    leakPoint: "확신에 차서 검증 전 초기 비용을 크게 태우는 충동 투자",
    bestStrategy: "퇴사 전 무자본·저비용 사이드 프로젝트로 월 현금흐름 먼저 만들기",
    prescription:
      "당장 퇴사할 필요는 없습니다. 회사 월급을 '내 사업 시드머니 투자자'라고 생각하고, 퇴근 후 하루 1시간씩 내 자산을 쌓아보세요.",
    giftItem: "고급 가죽 카드지갑",
    giftReason: "재물 기운을 단단하게 모아주고 비즈니스 미팅에서도 격을 살려주는 개운템",
  },
  investor: {
    key: "investor",
    emoji: "📈",
    title: "돈이 돈을 부르는 냉철한 전략가형",
    oneLiner: "노동소득은 거들 뿐, 복리와 시스템으로 승부 보는 타입",
    colorFrom: "#065f46",
    wealthBowlBase: 87,
    sideHustleBase: 78,
    leakRiskBase: 44,
    moneyStory:
      "감정에 휘둘리기보다 숫자와 확률로 움직입니다. 남들이 유행 따라 소비할 때 조용히 자산을 굴려 3~5년 뒤 격차를 확 벌리는 대기만성형 부자 DNA를 타고났습니다.",
    leakPoint: "지나친 완벽주의로 타이밍 재다가 황금 기회를 눈앞에서 놓침",
    bestStrategy: "자동 적립식 투자 + 절세 계좌(ISA·연금저축) 풀세팅",
    prescription:
      "분석은 이미 충분합니다. 완벽한 타이밍을 기다리기보다 소액이라도 자동이체 시스템을 먼저 돌려놓는 순간부터 부자 시계가 빨라집니다.",
    giftItem: "미니 골드바 행운 키링",
    giftReason: "흔들리지 않는 자산 증식과 재물 복을 상징하는 데일리 행운 아이템",
  },
  salary: {
    key: "salary",
    emoji: "🏦",
    title: "티끌 모아 건물 세우는 철벽 저축가형",
    oneLiner: "화려한 한 방보다 절대 안 망하는 안전마진으로 이기는 타입",
    colorFrom: "#1e3a8a",
    wealthBowlBase: 79,
    sideHustleBase: 62,
    leakRiskBase: 28,
    moneyStory:
      "한 번 들어온 돈이 쉽게 새지 않는 단단한 금고형 재물 그릇입니다. 직장 내에서도 신뢰를 쌓아 연봉 협상과 승진으로 안정적인 현금흐름을 키우는 데 강점이 있습니다.",
    leakPoint: "지나치게 보수적인 예적금 올인으로 인플레이션에 자산 가치가 녹음",
    bestStrategy: "비상금만 남기고 여유 자금의 20~30%는 우량 지수 ETF로 분산",
    prescription:
      "모으는 재능은 이미 상위 10%입니다. 이제는 '지키는 돈'과 '불리는 돈' 통장만 딱 2개로 쪼개도 5년 뒤 앞자리가 달라집니다.",
    giftItem: "프리미엄 만년필 세트",
    giftReason: "직장 내 커리어 성취와 중요한 계약·연봉 협상 운을 높여주는 아이템",
  },
  yolo: {
    key: "yolo",
    emoji: "💸",
    title: "스트레스를 결제로 푸는 감성 플렉서형",
    oneLiner: "일 열심히 한 나에게 주는 선물이 매주 3번씩 택배로 도착하는 타입",
    colorFrom: "#9f1239",
    wealthBowlBase: 74,
    sideHustleBase: 81,
    leakRiskBase: 88,
    moneyStory:
      "돈을 버는 센스와 트렌드 감각은 뛰어난데, 들어오는 족족 기분 전환 비용으로 빠져나가는 '밑 빠진 독' 패턴이 잦습니다. 감각을 소비가 아닌 콘텐츠·부업으로 돌리면 의외로 대박이 납니다.",
    leakPoint: "야근 후 새벽 쇼핑, 배달비, '이 정도쯤이야' 소액 구독 누적",
    bestStrategy: "월급날 선저축 강제 이체 + 소비 통장 체크카드 분리",
    prescription:
      "장바구니에 담은 물건은 무조건 '내일 아침 9시에 결제하기' 룰만 걸어보세요. 다음 날 아침이면 70%는 직접 삭제하게 됩니다.",
    giftItem: "감성 탁상 시계 & 타이머",
    giftReason: "흐트러진 소비 리듬과 하루 루틴을 깔끔하게 잡아주는 데스크 개운템",
  },
};

const ELEMENT_MONEY_DNA: Record<ElementKey, { label: string; note: string }> = {
  wood: {
    label: "목(木) 확장 성장형",
    note: "사주상 '목(木)' 기운이 강해 가만히 지키기보다 새로운 기획·부업·자기계발로 판을 키울수록 돈이 붙습니다.",
  },
  fire: {
    label: "화(火) 인기·브랜딩형",
    note: "사주상 '화(火)' 기운이 강해 사람 시선이 모이는 곳(SNS·영업·콘텐츠·마케팅)에서 큰돈이 터지는 구조입니다.",
  },
  earth: {
    label: "토(土) 부동산·축적형",
    note: "사주상 '토(土)' 기운이 강해 단타보다 땅·부동산·장기 우량 자산처럼 묵직하게 쌓아둘수록 재물운이 커집니다.",
  },
  metal: {
    label: "금(金) 전문직·결단형",
    note: "사주상 '금(金)' 기운이 강해 대체 불가능한 전문 기술·자격·시스템 관리 능력으로 몸값을 올릴 때 돈이 따릅니다.",
  },
  water: {
    label: "수(水) 유통·정보형",
    note: "사주상 '수(水)' 기운이 강해 돈의 흐름과 트렌드를 읽는 눈이 빨라 유통·트레이딩·디지털 자산 분야에서 강세를 보입니다.",
  },
};

interface Question {
  q: string;
  options: { text: string; target: MoneyTypeKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "갑자기 성과급 500만 원이 통장에 꽂혔다! 가장 먼저 드는 생각은?",
    options: [
      { text: "일단 고금리 파킹통장이나 적금에 넣어두고 안 쓴다", target: "salary" },
      { text: "미리 눈여겨보던 주식·ETF 분할 매수 타이밍을 잡는다", target: "investor" },
      { text: "이 돈으로 해보고 싶었던 부업·사이드 프로젝트 시드로 굴려볼까?", target: "founder" },
      { text: "그동안 고생한 나에게 선물! 사고 싶던 거 하나 지르고 여행 계획 세운다", target: "yolo" },
    ],
  },
  {
    q: "월요일 출근길 지하철에서 내가 제일 자주 하는 상상은?",
    options: [
      { text: "'내 이름으로 된 사업이나 자동 수익 파이프라인 하나만 터지면 바로 탈출한다'", target: "founder" },
      { text: "'배당금이랑 이자로 월 300만 원만 나오면 회사 눈치 안 볼 텐데'", target: "investor" },
      { text: "'그래도 꼬박꼬박 나오는 월급이 최고지... 오늘도 무사히 버티자'", target: "salary" },
      { text: "'오늘 점심 뭐 먹지? 퇴근하고 맛있는 거 시켜 먹어야지'", target: "yolo" },
    ],
  },
  {
    q: "친구가 '요즘 이거 완전 대박이래!' 하며 핫한 투자처나 코인을 추천할 때 나는?",
    options: [
      { text: "재무제표·차트·리스크부터 직접 뜯어보고 근거 없으면 절대 안 들어간다", target: "investor" },
      { text: "원금 잃는 건 절대 못 참음! 웃으며 넘기고 내 적금 만기일이나 확인한다", target: "salary" },
      { text: "'오 재밌겠는데?' 소액이라도 일단 경험 삼아 들어가 본다", target: "yolo" },
      { text: "투자보다 '저 시장에서 내가 직접 돈 벌 수 있는 비즈니스 모델이 뭘까?' 생각한다", target: "founder" },
    ],
  },
  {
    q: "직장에서 야근하고 극심한 스트레스를 받은 날 밤, 내 손가락이 향하는 곳은?",
    options: [
      { text: "배달 앱 + 쇼핑몰 장바구니 결제 버튼 (스트레스는 소비로 푼다)", target: "yolo" },
      { text: "유튜브·블로그에서 부업·창업·퇴사 생존기 영상 정주행", target: "founder" },
      { text: "미국 증시 앱 켜서 내 포트폴리오 수익률 체크하며 마음의 평화 찾기", target: "investor" },
      { text: "가계부나 통장 잔고 보며 '이 돈 모아서 빨리 독립해야지' 다짐", target: "salary" },
    ],
  },
  {
    q: "회사에서 내가 가장 인정받거나 스스로 뿌듯할 때는?",
    options: [
      { text: "없던 기획을 새로 제안해서 판을 뒤집고 주도적으로 이끌었을 때", target: "founder" },
      { text: "복잡한 데이터나 비효율을 깔끔하게 정리해 비용·시간을 확 줄였을 때", target: "investor" },
      { text: "실수 없이 꼼꼼하게 마감 지켜서 '역시 믿고 맡긴다'는 말 들었을 때", target: "salary" },
      { text: "칼퇴 성공하고 팀원들과 분위기 좋게 수다 떨며 회식·번개 즐길 때", target: "yolo" },
    ],
  },
  {
    q: "10년 뒤 내가 꿈꾸는 가장 이상적인 부자의 모습은?",
    options: [
      { text: "내 브랜드나 시스템을 여러 개 굴리며 자유롭게 일하는 대표", target: "founder" },
      { text: "탄탄한 부동산·주식 자산에서 매달 현금흐름이 꽂히는 조용한 자산가", target: "investor" },
      { text: "빚 없이 내 집 마련 끝내고 노후 걱정 없는 탄탄한 중산층 이상", target: "salary" },
      { text: "가격표 안 보고 먹고 싶은 거, 가고 싶은 곳 다 누리는 여유로운 삶", target: "yolo" },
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

export default function MoneyTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<MoneyTypeKey, number>>({
    salary: 0,
    investor: 0,
    founder: 0,
    yolo: 0,
  });
  const [moneyKey, setMoneyKey] = useState<MoneyTypeKey>("founder");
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
    setScores({ salary: 0, investor: 0, founder: 0, yolo: 0 });
    { setStep("quiz"); quizEvent("test_start", "money", "ko"); }
  };

  const handleSelectOption = (target: MoneyTypeKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as MoneyTypeKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setMoneyKey(sorted[0]);
      quizEvent("test_complete", "money", "ko");
      setStep("result");
      quizEvent("result_view", "money", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `부자DNA-테스트-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "money", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "money", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/money`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "earth";
  const elementDna = ELEMENT_MONEY_DNA[elementKey];
  const profile = MONEY_PROFILES[moneyKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 9 : 4;

  const wealthBowlScore = Math.min(99, profile.wealthBowlBase + seed);
  const sideHustleScore = Math.min(99, profile.sideHustleBase + ((seed * 2) % 8));
  const leakRiskScore = Math.min(99, profile.leakRiskBase + ((seed * 3) % 9));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Coins className="w-3.5 h-3.5" />
            사주 × 재물 그릇 · 직장인 생존 진단
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            직장인 생존 &amp; 부자 DNA 테스트
          </h1>
          <p className="text-xs text-slate-400">
            나는 월급쟁이형일까, 사업가형일까? 내 재물 그릇 분석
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
              <label className="text-sm font-medium text-slate-300">생년월일 (사주 재물 그릇 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-emerald-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-amber-900/30 transition cursor-pointer"
            >
              재물·직장 질문 6개 시작하기 →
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
                  className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full transition-all duration-300"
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
            {/* 저장 가능한 결과 카드 */}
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
                <p className="text-xs text-amber-200 font-semibold">
                  {name.trim() || "당신"}님의 부자 DNA 유형
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">재물 그릇</p>
                  <p className="text-lg font-black text-amber-300">{wealthBowlScore}점</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">부업·사업 적성</p>
                  <p className="text-lg font-black text-emerald-300">{sideHustleScore}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">돈 새는 위험</p>
                  <p className="text-lg font-black text-rose-300">{leakRiskScore}%</p>
                </div>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "동료한테 공유"}
              </button>
            </div>
            <StoryCard quiz="money" category="직장인 생존 & 부자 DNA" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={[["재물그릇",wealthBowlScore+"점"],["사업적성",sideHustleScore+"%"],["지출위험",leakRiskScore+"%"]]} />

            {/* 상세 재물 리포트 */}
            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" /> 내 돈 버는 본능 분석
                </p>
                <p>{profile.moneyStory}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 사주 재물 DNA ({saju.ilju} 일주)
                </p>
                <p className="text-xs text-slate-400">{elementDna.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> 가장 조심해야 할 돈 새는 구멍
                  </p>
                  <p className="text-sm font-bold text-white">{profile.leakPoint}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-950/35 border border-emerald-800/40 space-y-1">
                  <p className="text-xs font-bold text-emerald-300">💎 가장 잘 맞는 자산 증식 전략</p>
                  <p className="text-sm font-bold text-white">{profile.bestStrategy}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-950/25 border border-amber-800/35 space-y-1.5">
                <p className="text-xs font-bold text-amber-300">💊 부자 되기 실전 처방전</p>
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
              signal={{ element: saju.element, profile: moneyKey }}
              currentPath="/money"
              giftTitle={`재물운 높이는 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}