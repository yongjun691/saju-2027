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
  Eye,
  ScanSearch,
} from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import AdLoading from "@/components/AdLoading";
import TestFooter from "@/components/TestFooter";
import BirthDateInput from "@/components/BirthDateInput";

type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
type ResultKey = "shaman" | "detective" | "swayed" | "angel";
type Step = "input" | "quiz" | "loading" | "result";

interface ResultProfile {
  key: ResultKey;
  emoji: string;
  title: string;
  oneLiner: string;
  colorFrom: string;
  scoreBase: number;
  subBase: number;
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
  "shaman": {
    "key": "shaman",
    "emoji": "🔮",
    "title": "첫눈에 꿰뚫는 신내림급 촉",
    "oneLiner": "처음 본 순간 '아 이 사람 좀 이상한데' 싶으면 대부분 맞음",
    "colorFrom": "#115e59",
    "scoreBase": 86,
    "subBase": 78,
    "textMetric": "\"너만 믿을게\"",
    "story": "설명하기 어려운 첫 느낌이 유난히 잘 맞는 타입입니다. 말투의 작은 어긋남, 눈빛, 분위기 같은 미세한 신호를 무의식적으로 모아 순식간에 판단합니다. 주변에서 '어떻게 알았어?'라는 말을 자주 듣지만, 정작 본인도 이유를 말로 설명하지 못할 때가 많습니다.",
    "pointTitle": "💡 촉이 특히 빛나는 순간",
    "point": "처음 만난 사람의 진짜 의도, 분위기가 갑자기 달라진 모임, 말과 표정이 다른 순간",
    "warningTitle": "🚨 촉 오작동 주의",
    "warning": "촉을 너무 믿다 보니 첫인상이 나빴던 좋은 사람까지 일찍 걸러 버릴 수 있습니다.",
    "advice": "촉은 이미 상위권입니다. 강한 느낌이 올 때 바로 결론 내리지 말고 '왜 그렇게 느꼈는지' 한 줄 메모해 보세요. 촉에 근거가 붙으면 적중률이 더 올라갑니다.",
    "giftItem": "커스텀 양장 다이어리",
    "giftReason": "번뜩이는 첫 느낌과 그 이유를 기록해 촉을 데이터로 만들어 주는 아이템"
  },
  "detective": {
    "key": "detective",
    "emoji": "🕵️",
    "title": "말의 빈틈을 찾는 팩트 탐정",
    "oneLiner": "'딱 오늘만', '다들 이거 해' 같은 말이 나오면 오히려 의심 레벨 상승",
    "colorFrom": "#0f766e",
    "scoreBase": 80,
    "subBase": 90,
    "textMetric": "\"전문가도 추천했어\"",
    "story": "느낌보다는 근거로 판단하는 타입입니다. 말의 앞뒤가 맞는지, 숫자와 사실이 확인되는지를 먼저 따지기 때문에 영업 멘트나 과장된 말에는 잘 넘어가지 않습니다. 다만 권위 있어 보이는 출처가 붙으면 검증을 건너뛰는 빈틈이 생깁니다.",
    "pointTitle": "💡 촉이 특히 빛나는 순간",
    "point": "말 바꾸기, 앞뒤 안 맞는 변명, 지나치게 좋은 조건을 내세우는 제안",
    "warningTitle": "🚨 촉 오작동 주의",
    "warning": "모든 걸 검증하려다 결정이 늦어지고, 가까운 사람에게 '나를 못 믿냐'는 서운함을 줄 수 있습니다.",
    "advice": "검증 능력은 최고 수준입니다. 이제 사람을 볼 때는 '말'뿐 아니라 '행동이 쌓인 기록'도 함께 보세요. 근거와 시간이 함께 쌓이면 판단이 거의 틀리지 않습니다.",
    "giftItem": "각인 행운의 볼펜",
    "giftReason": "중요한 판단 전에 사실을 적어 보며 정리하는 탐정형에게 어울리는 필기구"
  },
  "swayed": {
    "key": "swayed",
    "emoji": "🍃",
    "title": "분위기에 흔들리는 팔랑귀",
    "oneLiner": "매장 나올 때 손에 든 쇼핑백을 보고 '내가 이걸 왜 샀지?' 하는 타입",
    "colorFrom": "#0369a1",
    "scoreBase": 58,
    "subBase": 48,
    "textMetric": "\"딱 오늘만 이 가격\"",
    "story": "그 자리의 분위기와 말의 흐름에 쉽게 동화되는 타입입니다. 상대가 열정적으로 설명하거나 주변 사람들이 다 좋다고 하면 나도 모르게 마음이 기웁니다. 촉이 없는 게 아니라, 순간의 분위기가 촉보다 먼저 결정을 내려 버리는 것이 문제입니다.",
    "pointTitle": "💡 촉이 특히 빛나는 순간",
    "point": "혼자 조용히 다시 생각할 때. 다음 날 아침의 내 판단은 꽤 정확한 편입니다",
    "warningTitle": "🚨 촉 오작동 주의",
    "warning": "한정 수량, 마감 임박, '다들 한다'는 말 앞에서 판단이 가장 쉽게 흐려집니다.",
    "advice": "해결책은 단순합니다. 중요한 결정은 '하룻밤 자고 다시 보기' 규칙 하나만 지키세요. 분위기가 빠지고 나면 원래 촉이 다시 제대로 작동합니다.",
    "giftItem": "네잎클로버 행운 키링",
    "giftReason": "흔들릴 때 손에 쥐고 '하룻밤 규칙'을 떠올리게 해 주는 작은 부적 같은 아이템"
  },
  "angel": {
    "key": "angel",
    "emoji": "😇",
    "title": "정에 약한 천사형 호구",
    "oneLiner": "이상한 거 알면서도 '사정이 있겠지'하고 또 믿어 줌",
    "colorFrom": "#155e75",
    "scoreBase": 72,
    "subBase": 40,
    "textMetric": "\"너밖에 없어\"",
    "story": "사실 촉은 꽤 정확합니다. 문제는 촉이 울려도 상대를 믿어 주고 싶은 마음이 더 크다는 것. 거절하면 상대가 상처받을까 봐, 의심하는 내가 나쁜 사람 같아서 알면서도 한 번 더 기회를 줍니다.",
    "pointTitle": "💡 촉이 특히 빛나는 순간",
    "point": "남의 일을 볼 때. 친구 고민 상담에서는 누구보다 정확하게 사람을 꿰뚫습니다",
    "warningTitle": "🚨 촉 오작동 주의",
    "warning": "'너밖에 없어', '이번 한 번만' 같은 정에 호소하는 말 앞에서 판단이 가장 쉽게 무너집니다.",
    "advice": "촉을 의심하지 마세요. 촉이 울렸는데도 믿어 주고 싶을 때는 '친구가 이 상황이면 뭐라고 조언할까?'를 떠올려 보세요. 남 일처럼 보면 답이 바로 나옵니다.",
    "giftItem": "드립백 커피 선물세트",
    "giftReason": "결정 전에 커피 한 잔 내리는 시간만큼 한 박자 쉬어 가게 해 주는 아이템"
  }
};

interface ElementProfile {
  label: string;
  note: string;
  sajuMetric: string;
  sajuMetricNote: string;
  scoreBonus: number;
}

const ELEMENT_PROFILES: Record<ElementKey, ElementProfile> = {
  "wood": {
    "label": "목(木) 기질",
    "note": "사주상 '목(木)' 기운이 중심이라 사람과 상황을 큰 그림으로 먼저 봅니다. 첫인상에서 받은 방향감이 꽤 정확한 편입니다.",
    "sajuMetric": "첫인상 직감형",
    "sajuMetricNote": "처음 3분의 느낌이 가장 정확",
    "scoreBonus": 3
  },
  "fire": {
    "label": "화(火) 기질",
    "note": "사주상 '화(火)' 기운이 중심이라 공간의 분위기와 감정 온도 변화를 빠르게 감지합니다. 대신 분위기에 같이 휩쓸리기도 쉽습니다.",
    "sajuMetric": "분위기 감지형",
    "sajuMetricNote": "공기가 바뀌는 순간을 먼저 앎",
    "scoreBonus": 4
  },
  "earth": {
    "label": "토(土) 기질",
    "note": "사주상 '토(土)' 기운이 중심이라 경험과 시간이 쌓일수록 판단이 정확해집니다. 처음보다 세 번째 만남에서 촉이 확실해지는 기질입니다.",
    "sajuMetric": "경험 데이터형",
    "sajuMetricNote": "겪어 볼수록 판단이 단단해짐",
    "scoreBonus": 2
  },
  "metal": {
    "label": "금(金) 기질",
    "note": "사주상 '금(金)' 기운이 중심이라 말의 논리와 앞뒤를 날카롭게 따집니다. 숫자나 약속이 어긋나는 순간을 귀신같이 잡아냅니다.",
    "sajuMetric": "말의 허점 포착형",
    "sajuMetricNote": "앞뒤가 안 맞는 말을 바로 잡음",
    "scoreBonus": 4
  },
  "water": {
    "label": "수(水) 기질",
    "note": "사주상 '수(水)' 기운이 중심이라 겉으로 드러나지 않는 속마음을 깊이 읽어냅니다. 말보다 말 사이의 침묵에서 더 많은 걸 알아챕니다.",
    "sajuMetric": "속마음 독해형",
    "sajuMetricNote": "말하지 않은 진심을 읽어 냄",
    "scoreBonus": 6
  }
};

interface Question {
  q: string;
  options: { text: string; target: ResultKey }[];
}

const QUESTIONS: Question[] = [
  {
    "q": "처음 만난 사람이 유난히 친절하게 다가온다. 내 머릿속은?",
    "options": [
      {
        "text": "'뭔가 쎄한데?' 이유는 몰라도 느낌이 먼저 온다",
        "target": "shaman"
      },
      {
        "text": "'왜 이렇게 친절하지?' 이 사람이 원하는 게 뭔지 따져 본다",
        "target": "detective"
      },
      {
        "text": "'좋은 사람인가 보다!' 금방 마음이 열린다",
        "target": "swayed"
      },
      {
        "text": "조금 이상해도 '원래 친절한 사람이겠지' 하고 믿어 준다",
        "target": "angel"
      }
    ]
  },
  {
    "q": "매장 직원이 '이 가격은 딱 오늘까지예요'라고 한다. 나는?",
    "options": [
      {
        "text": "말투에서 이미 느낌이 와서 웃으며 나온다",
        "target": "shaman"
      },
      {
        "text": "핸드폰으로 다른 곳 가격부터 검색해 본다",
        "target": "detective"
      },
      {
        "text": "'오늘까지라고?' 마음이 급해져서 결제 직전까지 간다",
        "target": "swayed"
      },
      {
        "text": "직원분이 열심히 설명해 주셔서 미안해서라도 산다",
        "target": "angel"
      }
    ]
  },
  {
    "q": "친구가 '너만 알고 있어'라며 다른 친구 얘기를 해 준다. 나는?",
    "options": [
      {
        "text": "듣는 순간 '이 얘기, 나한테만 한 거 아니겠다' 싶다",
        "target": "shaman"
      },
      {
        "text": "앞뒤 상황을 맞춰 보며 진짜인지 따져 본다",
        "target": "detective"
      },
      {
        "text": "듣다 보니 나도 모르게 그 친구가 싫어지기 시작한다",
        "target": "swayed"
      },
      {
        "text": "나한테 털어놓을 만큼 힘들었구나 싶어 같이 속상해한다",
        "target": "angel"
      }
    ]
  },
  {
    "q": "애인이(또는 친구가) 애매한 변명을 한다. 나는?",
    "options": [
      {
        "text": "말보다 표정을 보면 이미 답이 나와 있다",
        "target": "shaman"
      },
      {
        "text": "'아까는 다르게 말했잖아?' 앞뒤가 다른 부분을 짚는다",
        "target": "detective"
      },
      {
        "text": "듣다 보면 그럴듯해서 '그럴 수도 있지'가 된다",
        "target": "swayed"
      },
      {
        "text": "이상한 건 알지만, 이번만은 믿어 주기로 한다",
        "target": "angel"
      }
    ]
  },
  {
    "q": "단톡방에서 '이거 진짜 대박 기회래'라는 링크가 돌아다닌다. 나는?",
    "options": [
      {
        "text": "링크를 열기도 전에 이미 촉이 '아니야'라고 한다",
        "target": "shaman"
      },
      {
        "text": "출처부터 확인하고 후기와 사실관계를 검색한다",
        "target": "detective"
      },
      {
        "text": "다들 관심 있어 하니까 나도 일단 들어가 본다",
        "target": "swayed"
      },
      {
        "text": "보낸 친구 성의를 봐서 '좋은 정보 고마워'라고 답한다",
        "target": "angel"
      }
    ]
  },
  {
    "q": "지나고 보니 결국 속았던 일. 그때 내 마음은?",
    "options": [
      {
        "text": "'역시 그때 느낌이 맞았네' 촉을 무시한 게 아깝다",
        "target": "shaman"
      },
      {
        "text": "내가 어떤 근거를 놓쳤는지 복기해서 다음에 대비한다",
        "target": "detective"
      },
      {
        "text": "'그 분위기에선 누구라도 넘어갔을 거야' 하고 넘긴다",
        "target": "swayed"
      },
      {
        "text": "상대가 그럴 사정이 있었겠지 싶어 원망은 오래 안 간다",
        "target": "angel"
      }
    ]
  }
];

const LOADING_MESSAGES = [
  "만세력에서 타고난 직감 기질과 촉 스타일 추출 중...",
  "6가지 판단 상황 답변으로 촉 적중률과 팔랑귀 방어력 측정 중...",
  "당신의 촉 & 판단력 리포트 완성!"
];

function parseElement(raw: string): ElementKey {
  if (raw.includes("목") || raw.includes("木")) return "wood";
  if (raw.includes("화") || raw.includes("火")) return "fire";
  if (raw.includes("토") || raw.includes("土")) return "earth";
  if (raw.includes("금") || raw.includes("金")) return "metal";
  return "water";
}

const EMPTY_SCORES: Record<ResultKey, number> = { shaman: 0, detective: 0, swayed: 0, angel: 0 };

export default function IntuitionTestPage() {
  const [step, setStep] = useState<Step>("input");
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [saju, setSaju] = useState<SajuResult | null>(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<ResultKey, number>>(EMPTY_SCORES);
  const [resultKey, setResultKey] = useState<ResultKey>("shaman");
  const [copied, setCopied] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  const handleLoadingComplete = useCallback(() => {
    { setStep("result"); quizEvent("result_view", "intuition", "ko"); }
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
    { setStep("quiz"); quizEvent("test_start", "intuition", "ko"); }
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
      { setStep("loading"); quizEvent("test_complete", "intuition", "ko"); }
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `촉판독-${saju?.ilju || "result"}.png`;
      link.href = dataUrl;
      link.click();
      quizEvent("card_save", "intuition", "ko");
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleShareLink = () => {
    quizEvent("share_click", "intuition", "ko");
    navigator.clipboard.writeText(`${window.location.origin}/intuition`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const elementKey = saju ? parseElement(saju.element) : "wood";
  const element = ELEMENT_PROFILES[elementKey];
  const profile = PROFILES[resultKey];
  const seed = saju ? saju.ilju.charCodeAt(0) % 7 : 3;

  const hitRate = Math.min(99, profile.scoreBase + element.scoreBonus + seed);
  const defenseScore = Math.min(99, profile.subBase + ((seed * 2) % 9));
  const metrics = [
    { label: "촉 적중률", value: `${hitRate}%`, color: "text-teal-300", isText: false },
    { label: "팔랑귀 방어력", value: `${defenseScore}점`, color: "text-sky-300", isText: false },
    { label: "약점 멘트", value: profile.textMetric, color: "text-amber-300", isText: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-500/30 text-teal-300 text-xs font-semibold">
            <Eye className="w-3.5 h-3.5" />
            사주 × 직감력 · 팔랑귀 정밀 판독
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            신내림급 촉 vs 팔랑귀 호구 판독기
          </h1>
          <p className="text-xs text-slate-400">
            사람 볼 때 내 촉은 소름 돋게 맞을까, 말 몇 마디에 넘어갈까?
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
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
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
                        ? "bg-teal-600 border-teal-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">생년월일 (타고난 직감 기질 추출)</label>
              <BirthDateInput
                value={birthDate}
                onChange={setBirthDate}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-teal-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-500 to-sky-500 hover:opacity-95 text-white font-extrabold text-base shadow-lg shadow-teal-900/30 transition cursor-pointer"
            >
              촉 판독 질문 6개 시작하기 →
            </button>
          </form>
        )}

        {step === "quiz" && (
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-teal-300">
                <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-teal-400 to-sky-400 h-full transition-all duration-300"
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
                  className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-teal-500 hover:bg-teal-950/30 text-sm text-slate-200 leading-relaxed transition cursor-pointer"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "loading" && (
          <AdLoading
            emoji="👁️"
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
                  {saju.ilju} 일주 · 촉 판독
                </span>
              </div>

              <div className="text-5xl py-1">{profile.emoji}</div>

              <div className="space-y-1.5">
                <p className="text-xs text-teal-200 font-semibold">
                  {name.trim() || "당신"}님의 촉 & 판단력 유형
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
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-teal-500 hover:bg-teal-400 text-white text-sm font-extrabold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "링크 복사됨!" : "친구·연인과 비교하기"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-teal-300 flex items-center gap-1.5">
                  <ScanSearch className="w-4 h-4" /> 촉 & 판단력 정밀 분석
                </p>
                <p>{profile.story}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 타고난 직감 기질 ({saju.ilju} 일주 · {element.label})
                </p>
                <p className="text-xs text-slate-400">{element.note}</p>
                <p className="text-xs text-amber-200/90 pt-0.5">
                  사주가 말하는 촉 스타일: {element.sajuMetric} — {element.sajuMetricNote}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3.5 rounded-2xl bg-teal-950/35 border border-teal-800/40 space-y-1">
                  <p className="text-xs font-bold text-teal-300">{profile.pointTitle}</p>
                  <p className="text-sm font-bold text-white">{profile.point}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-rose-950/35 border border-rose-800/40 space-y-1">
                  <p className="text-xs font-bold text-rose-300">{profile.warningTitle}</p>
                  <p className="text-sm text-white">{profile.warning}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-1.5">
                <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Target className="w-4 h-4" /> 촉 적중률 200% 활용법
                </p>
                <p>{profile.advice}</p>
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
              currentPath="/intuition"
              giftTitle={`촉 살리는 추천템: ${profile.giftItem}`}
              giftReason={profile.giftReason}
              coupangKeyword={profile.giftItem}
            />
          </div>
        )}
      </div>
    </main>
  );
}
