"use client";
import StoryCard from "@/components/StoryCard";
import { quizEvent } from "@/lib/quiz-events";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";
import {
  Coffee,
  Sparkles,
  Download,
  Share2,
  RotateCcw,
  Check,
  Flame,
  AlertTriangle,
  Smile,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import { useBirthDate } from "@/components/useBirthDate";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type KkondaeKey = "stealth" | "latte" | "coolmz" | "eternal";
type Step = "input" | "quiz" | "result";

interface KkondaeProfile {
  key: KkondaeKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  mentalAgeBase: number;
  kkondaeRateBase: number;
  patienceBase: number;
  story: string;
  triggerPoint: string;
  favoriteQuote: string;
  prescription: string;
  giftItem: string;
  giftReason: string;
}

const KKONDAE_PROFILES: Record<KkondaeKey, KkondaeProfile> = {
  stealth: {
    key: "stealth",
    emoji: "🥷",
    title: "겉은 MZ, 속은 조선 유교보이·걸",
    oneLiner: "입으로는 '요즘 애들 이해해~' 하는데 속으로 예절 점수 매기는 스텔스 꼰대",
    colorFrom: "#7e22ce",
    mentalAgeBase: 44,
    kkondaeRateBase: 76,
    patienceBase: 88,
    story:
      "꼰대 소리 듣기 싫어서 겉으로는 쿨하고 트렌디한 척 완벽하게 연기합니다. 하지만 인사 안 하거나 카톡 말투가 조금만 성의 없어도 속으로 '기본이 안 됐네...' 하고 조용히 감점하는 무서운 유교 DNA 보유자입니다.",
    triggerPoint: "인사 대충 하기 · 말끝 흐리기 · 윗사람 앞에서 다리 꼬고 핸드폰 보기",
    favoriteQuote: "나 진짜 꼰대 아닌데, 이건 그냥 기본 예의 문제 아니야?",
    prescription:
      "기본 예의를 중시하는 건 좋은 성품입니다. 다만 내 기준의 '기본'이 남에겐 아닐 수 있으니, 속으로 3초만 넘기면 혈압이 훨씬 안정됩니다.",
    giftItem: "프리미엄 쌍화차·전통차 세트",
    giftReason: "유교 감성 속마음을 따뜻하게 달래주고 묵직한 품격을 챙겨주는 티타임 선물",
  },
  latte: {
    key: "latte",
    emoji: "☕",
    title: "나 때는 말이야... 팩폭 호랑이 선배",
    oneLiner: "답답한 꼴 못 참고 결국 '잠깐 이리 와봐' 시전하는 정통 실전파",
    colorFrom: "#b45309",
    mentalAgeBase: 51,
    kkondaeRateBase: 89,
    patienceBase: 32,
    story:
      "경험에서 우러나온 효율과 정답이 눈에 뻔히 보이는데 남들이 헤매고 있으면 입이 근질거려 못 참습니다. 사실 악의는 1도 없고 '너 잘되라고' 알려주는 건데, 듣는 사람 입장에선 잔소리 폭격으로 들리기 쉽습니다.",
    triggerPoint: "알려준 대로 안 하고 똑같은 실수 반복 · 질문 없이 대충 넘어가기",
    favoriteQuote: "내가 해봐서 아는데, 그렇게 하면 나중에 무조건 고생해.",
    prescription:
      "조언하고 싶을 땐 딱 한 번만 '내 생각 얘기해 줘도 돼?'라고 먼저 물어보세요. 같은 말도 잔소리가 아니라 명품 멘토링으로 바뀝니다.",
    giftItem: "고급 드립커피 선물 세트",
    giftReason: "'라떼는 말이야' 대신 향긋한 드립커피 한 잔으로 여유를 채워주는 아이템",
  },
  coolmz: {
    key: "coolmz",
    emoji: "🕶️",
    title: "남 신경 1도 안 쓰는 쿨내 진동 개인주의",
    oneLiner: "네가 뭘 하든 나한테 피해만 안 주면 OK! 꼰대력 측정 불가 수준",
    colorFrom: "#0f766e",
    mentalAgeBase: 25,
    kkondaeRateBase: 24,
    patienceBase: 74,
    story:
      "남의 인생에 훈수 두는 것도 귀찮고, 반대로 누가 나한테 이래라저래라 하는 건 극혐합니다. 나이·직급 상관없이 합리적이면 인정하고, 불합리하면 바로 '왜요?'라고 물을 수 있는 깔끔한 현대인입니다.",
    triggerPoint: "이유 없는 회식 강요 · '원래 다 그렇게 하는 거야' 식의 논리 없는 강요",
    favoriteQuote: "각자 알아서 잘하면 되는 거 아닌가요? 굳이?",
    prescription:
      "쿨하고 합리적인 태도가 최고의 매력입니다. 가끔은 어른들 앞에서 형식적인 리액션 한 스푼만 얹어주면 사회생활 난이도가 확 내려갑니다.",
    giftItem: "트렌디한 무선 충전 스탠드",
    giftReason: "군더더기 없고 스마트한 쿨내 라이프스타일에 딱 맞는 데스크 아이템",
  },
  eternal: {
    key: "eternal",
    emoji: "🎈",
    title: "주민등록증만 늙은 영원한 자유영혼",
    oneLiner: "남들 다 진지할 때 혼자 딴생각 중! 꼰대가 되기엔 아직 너무 신남",
    colorFrom: "#be123c",
    mentalAgeBase: 17,
    kkondaeRateBase: 14,
    patienceBase: 61,
    story:
      "권위나 체면 따위는 관심 없고, 오늘 뭐가 재밌고 맛있는지가 제일 중요합니다. 나이가 들어도 새로운 밈·유행·취미를 가장 먼저 흡수해서, 후배나 동생들과 격의 없이 제일 잘 어울리는 영원한 청춘입니다.",
    triggerPoint: "분위기 잡는 엄숙한 자리 · 끝없는 설교와 훈계",
    favoriteQuote: "아 몰라~ 일단 재밌으면 장땡 아니야? ㅋㅋ",
    prescription:
      "꼰대력 제로의 유쾌한 에너지가 주변 사람들을 살립니다. 다만 중요한 계약이나 공적인 자리에서만 딱 5분 진지 모드를 켜주면 완벽합니다.",
    giftItem: "레트로 미니 게임기 & 감성 소품",
    giftReason: "영원한 자유영혼의 도파민과 동심을 채워주는 유쾌한 힐링템",
  },
};

const ELEMENT_KKONDAE_DNA: Record<ElementKey, { label: string; note: string }> = {
  wood: {
    label: "목(木) 소신·고집 DNA",
    note: "사주상 '목(木)' 기운이 강해 자기 신념이 뚜렷합니다. 남에게 간섭받긴 싫어하면서 내 방식이 맞다고 확신하면 은근히 밀어붙이는 면이 있습니다.",
  },
  fire: {
    label: "화(火) 직진·열정 DNA",
    note: "사주상 '화(火)' 기운이 강해 예의와 의리를 중시합니다. 평소엔 화끈하고 쿨하지만, 선 넘는 무례함엔 참지 않고 바로 호통이 나오는 타입입니다.",
  },
  earth: {
    label: "토(土) 전통·책임 DNA",
    note: "사주상 '토(土)' 기운이 묵직해 원래부터 어른스럽고 진중합니다. 또래보다 정신연령이 높게 나오며, 주변 사람들을 챙기려다 본의 아니게 잔소리가 늘곤 합니다.",
  },
  metal: {
    label: "금(金) 원칙·칼각 DNA",
    note: "사주상 '금(金)' 기운이 선명해 규칙·시간·매너에 칼같습니다. 꼰대라기보다 '원칙주의자'인데, 느슨한 사람들 눈에는 호랑이 선배로 보일 수 있습니다.",
  },
  water: {
    label: "수(水) 유연·눈치 DNA",
    note: "사주상 '수(水)' 기운이 유연해 시대 변화와 트렌드에 가장 빨리 적응합니다. 겉으로는 꼰대력이 낮아 보이지만, 속으로는 모든 걸 다 파악하고 평가하는 편입니다.",
  },
};

interface Question {
  q: string;
  options: { text: string; target: KkondaeKey }[];
}

const QUESTIONS: Question[] = [
  {
    q: "후배나 동생이 엘리베이터에서 나를 보고도 이어폰 낀 채 눈인사만 대충 하고 지나갔다.",
    options: [
      { text: "겉으론 웃고 넘어가지만 속으로 '요즘 애들 인사성 진짜 없네' 기억해 둔다", target: "stealth" },
      { text: "'야, 인사할 땐 이어폰 빼고 해야지!' 바로 불러서 한마디 알려준다", target: "latte" },
      { text: "'뭐 노래 듣느라 못 봤나 보지' 1초 만에 잊어버리고 내 갈 길 간다", target: "coolmz" },
      { text: "'오 쟤 무슨 노래 듣지? 이어폰 예쁘네' 하고 딴생각한다", target: "eternal" },
    ],
  },
  {
    q: "카페에서 밥 먹고 계산할 때, 동생이나 후배가 지갑 꺼내는 시늉조차 안 하고 멀뚱히 서 있다면?",
    options: [
      { text: "내가 살 생각이었어도 '시늉이라도 해야 예의 아닌가?' 내심 괘씸하다", target: "stealth" },
      { text: "'다음엔 네가 커피 쏴라~' 웃으면서 확실하게 한 번 짚고 넘어간다", target: "latte" },
      { text: "어차피 내가 살 자리면 신경 안 쓰고, 더치페이 자리면 깔끔하게 정산 요청한다", target: "coolmz" },
      { text: "메뉴 고르고 수다 떠느라 누가 내는지 별로 신경도 안 쓴다", target: "eternal" },
    ],
  },
  {
    q: "업무나 약속 카톡에 상대방이 '넵!', 'ㅇㅋ', '확인용~' 같은 짧은 말투로 답장했을 때?",
    options: [
      { text: "친한 사이면 상관없는데 공적인 자리면 '말투가 좀 가볍네...' 거슬린다", target: "stealth" },
      { text: "기본 비즈니스 매너는 지켜야지! 나중에 기회 될 때 정중히 피드백한다", target: "latte" },
      { text: "뜻만 정확히 전달됐으면 끝! 길게 쓰는 것보다 오히려 깔끔해서 좋다", target: "coolmz" },
      { text: "나도 똑같이 '오키도키~', '굿굿!' 이모티콘 폭탄으로 받아친다", target: "eternal" },
    ],
  },
  {
    q: "요즘 유행하는 신조어나 숏폼 밈을 보았을 때 나의 솔직한 반응은?",
    options: [
      { text: "속으론 '저게 뭐가 웃기지?' 싶은데 뒤처지기 싫어서 검색해서 뜻은 알아둔다", target: "stealth" },
      { text: "'우리 때는 저런 거 없어도 재밌었는데...' 하며 근본 없는 유행에 혀를 찬다", target: "latte" },
      { text: "재밌는 건 쓰고, 노잼이면 굳이 억지로 따라 쓰지 않는다", target: "coolmz" },
      { text: "이미 2주 전부터 친구들 단톡방에서 제일 먼저 써먹고 있었다", target: "eternal" },
    ],
  },
  {
    q: "후배가 내가 이미 3년 전에 다 해봤던 방식대로 똑같이 삽질하고 있는 걸 봤을 때?",
    options: [
      { text: "참견하기 싫어서 가만히 보다가, 속이 터져서 결국 한 번은 슬쩍 힌트를 준다", target: "stealth" },
      { text: "'잠깐만, 그렇게 하면 시간 다 버려. 내 방식대로 해봐' 바로 코칭 들어간다", target: "latte" },
      { text: "직접 물어보기 전까지는 알아서 경험해 보라고 쿨하게 내버려 둔다", target: "coolmz" },
      { text: "'오 저렇게 해도 되나? 나도 구경해야지!' 하며 같이 흥미롭게 본다", target: "eternal" },
    ],
  },
  {
    q: "누군가 나에게 '너 은근히 꼰대 기질 있어 ㅋㅋ'라고 농담을 던졌을 때 내 반응은?",
    options: [
      { text: "'내가 무슨 꼰대야!! 나만큼 열린 사람이 어딨다고!' 하며 급발진한다", target: "stealth" },
      { text: "'맞아, 나 꼰대야. 근데 틀린 말 한 적 있어?' 당당하게 인정한다", target: "latte" },
      { text: "'그래? 어떤 부분이 그렇게 보였어?' 담백하게 물어보고 넘긴다", target: "coolmz" },
      { text: "'헐 진짜? 나 이제 어른 다 됐네 ㅋㅋ' 하며 웃고 넘긴다", target: "eternal" },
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

export default function KkondaeTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const birth = useBirthDate("ko");
  const { date: birthDate, setDate: setBirthDate, setCalendarType } = birth;
  const calendarType = birth.lunar ? "lunar" : "solar";
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<KkondaeKey, number>>({
    stealth: 0,
    latte: 0,
    coolmz: 0,
    eternal: 0,
  });
  const [resultKey, setResultKey] = useState<KkondaeKey>("stealth");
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
    setScores({ stealth: 0, latte: 0, coolmz: 0, eternal: 0 });
    { setStep("quiz"); quizEvent("test_start", "kkondae", "ko"); }
  };

  const handleSelectOption = (target: KkondaeKey) => {
    const nextScores = { ...scores, [target]: scores[target] + 1 };
    setScores(nextScores);

    if (currentQ + 1 < QUESTIONS.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const sorted = (Object.keys(nextScores) as KkondaeKey[]).sort(
        (a, b) => nextScores[b] - nextScores[a]
      );
      setResultKey(sorted[0]);
      quizEvent("test_complete", "kkondae", "ko");
      setStep("result");
      quizEvent("result_view", "kkondae", "ko");
      window.scrollTo(0, 0);
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `꼰대력-정신연령-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "kkondae", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "kkondae", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/kkondae`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "earth";
  const elementDna = ELEMENT_KKONDAE_DNA[elementKey];
  const profile = KKONDAE_PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const mentalAge = profile.mentalAgeBase + seed;
  const kkondaeRate = Math.min(99, profile.kkondaeRateBase + ((seed * 2) % 9));
  const patienceScore = Math.min(99, profile.patienceBase + ((seed * 3) % 8));

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-semibold">
            <Coffee className="w-3.5 h-3.5" />
            사주 × 겉MZ 속꼰대 정밀 측정
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            숨겨진 꼰대력 &amp; 정신연령 테스트
          </h1>
          <p className="text-xs text-slate-400">
            나는 진짜 쿨한 MZ일까, 아니면 겉만 MZ인 유교보이일까?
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-orange-500"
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
                        ? "bg-orange-600 border-orange-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 고집 DNA 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-orange-500"
              />
              {birth.controls}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-95 text-slate-950 font-extrabold text-base shadow-lg shadow-orange-900/30 transition cursor-pointer"
            >
              꼰대력 측정 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-orange-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-orange-500 to-amber-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-orange-500 hover:bg-orange-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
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
                <p className="text-xs text-orange-200 font-semibold">
                  {name.trim() || "당신"}님의 숨겨진 꼰대력 진단
                </p>
                <h2 className="text-2xl font-black text-white">{profile.title}</h2>
                <p className="text-xs text-white/85 pt-1">&ldquo;{profile.oneLiner}&rdquo;</p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">진짜 정신연령</p>
                  <p className="text-lg font-black text-amber-300">{mentalAge}세</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">숨은 꼰대력</p>
                  <p className="text-lg font-black text-rose-300">{kkondaeRate}%</p>
                </div>
                <div className="p-2.5 rounded-2xl bg-black/25">
                  <p className="text-[11px] text-white/60">잔소리 참기력</p>
                  <p className="text-lg font-black text-emerald-300">{patienceScore}%</p>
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-400 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "단톡방에 공유"}
              </button>
            </div>
            <StoryCard quiz="kkondae" category="숨겨진 꼰대력 & 정신연령" branch={saju.jiji}
              title={profile.title} body={profile.oneLiner} stats={[["정신연령",mentalAge+"세"],["꼰대력",kkondaeRate+"%"],["인내심",patienceScore+"%"]]} />

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-orange-300 flex items-center gap-1.5">
                  <Flame className="w-4 h-4" /> 꼰대력 정밀 리포트
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 사주 고집 DNA ({saju.ilju} 일주)
                </p>
                <p className="text-xs text-slate-400">{elementDna.note}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> 은근히 발작하는 꼰대 버튼
                  </p>
                  <p className="text-sm font-bold text-white">{profile.triggerPoint}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <p className="text-xs font-bold text-orange-300 flex items-center gap-1">
                    <Smile className="w-3.5 h-3.5" /> 나도 모르게 뱉는 단골 멘트
                  </p>
                  <p className="text-sm font-bold text-white">&ldquo;{profile.favoriteQuote}&rdquo;</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300">💊 사랑받는 선배·어른 처방전</p>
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
              currentPath="/kkondae"
              giftTitle={`여유 챙기는 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}