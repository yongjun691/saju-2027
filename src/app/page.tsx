"use client";

import React, { useState, useRef, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toPng } from "html-to-image";
import { Sparkles, Download, Share2, Heart, RotateCcw, Check, ExternalLink, Gift } from "lucide-react";
import { calculateIlju, calculateCompatibility, SajuResult, CompatibilityResult } from "@/lib/saju";
import { getIljuData } from "@/data/iljuData";
import { IljuData } from "@/types/ilju";
import AnimalAvatar from "@/components/AnimalAvatar";

const KAKAO_CURATOR_URL = "https://gift-link.kakao.com/c/bSjDJP8u";

const LOADING_MESSAGES = [
  "만세력에서 60갑자 일주 추출 중...",
  "2027년 정미년의 화(火)·토(土) 기운과 매칭 중...",
  "당신만의 2027 수호령 카드를 생성하고 있어요...",
];

type Step = "input" | "loading" | "result";
type Tab = "personality" | "fortune" | "scores" | "lucky";

function SajuAppContent() {
  const searchParams = useSearchParams();
  const inviterIlju = searchParams.get("from");
  const inviterName = searchParams.get("name") || "친구";

  const [step, setStep] = useState<Step>("input");
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [name, setName] = useState("");
  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("personality");
  const [copied, setCopied] = useState(false);

  const [saju, setSaju] = useState<SajuResult | null>(null);
  const [iljuData, setIljuData] = useState<IljuData | null>(null);
  const [compat, setCompat] = useState<CompatibilityResult | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (step !== "loading") return;

    setLoadingProgress(0);
    const interval = setInterval(() => {
      setLoadingProgress((prev) => (prev >= 100 ? 100 : prev + 2));
    }, 100);

    const timer = setTimeout(() => {
      clearInterval(interval);
      setStep("result");
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [step]);

  const loadingMessage =
    loadingProgress < 35
      ? LOADING_MESSAGES[0]
      : loadingProgress < 70
      ? LOADING_MESSAGES[1]
      : LOADING_MESSAGES[2];

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    const [y, m, d] = birthDate.split("-").map(Number);
    if (!y || !m || !d) return alert("생년월일을 정확히 입력해 주세요.");

    const result = calculateIlju(y, m, d, calendarType);
    if (!result) return alert("유효하지 않은 날짜입니다.");

    const data = getIljuData(result.ilju, result.element);
    setSaju(result);
    setIljuData(data);

    if (inviterIlju) {
      setCompat(calculateCompatibility(inviterIlju, result.ilju));
    }

    setStep("loading");
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `2027-수호령-${iljuData?.id || "saju"}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      alert("이미지 저장 중 오류가 발생했습니다. 스크린샷을 이용해 주세요!");
    }
  };

  const handleCopyInviteLink = () => {
    if (!saju) return;
    const url = new URL(window.location.href);
    url.searchParams.set("from", saju.ilju);
    url.searchParams.set("name", name.trim() || "나");
    navigator.clipboard.writeText(url.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            2027 정미년(丁未年) 붉은 양의 해
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            내 2027 사주 수호령 찾기
          </h1>
          {inviterIlju && step === "input" && (
            <p className="text-sm text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-xl py-2 px-3">
              💌 <strong>{inviterName}</strong>님({inviterIlju} 일주)이 궁합을 요청했어요!
            </p>
          )}
        </header>

        {step === "input" && (
          <form onSubmit={handleAnalyze} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-xl">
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
                    className={`py-2.5 rounded-xl text-sm font-semibold border transition ${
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
              <label className="text-sm font-medium text-slate-300">생년월일</label>
              <input
                type="date"
                required
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-rose-500"
              />
              <p className="text-xs text-slate-500">* 태어난 시간을 몰라도 60갑자 일주 수호령은 정확히 나옵니다.</p>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 hover:opacity-95 text-white font-bold text-base shadow-lg shadow-rose-900/30 transition cursor-pointer"
            >
              {inviterIlju ? `${inviterName}님과 2027 궁합 확인하기` : "내 2027 수호령 소환하기"}
            </button>

            <div className="text-center pt-1">
              <Link href="/ilju" className="text-xs text-slate-400 hover:text-rose-300 underline">
                60갑자 수호령 도감 전체 구경하기 →
              </Link>
            </div>
          </form>
        )}

        {step === "loading" && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-5">
            <div className="text-5xl animate-bounce">🔮</div>
            <div className="space-y-2">
              <p className="text-lg font-bold text-white">{loadingMessage}</p>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-rose-500 to-amber-400 h-full transition-all duration-100"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>
              <p className="text-xs text-slate-400">{loadingProgress}% 분석 완료</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2 pt-2">
              <div className="rounded-2xl overflow-hidden bg-white shadow-md">
                <iframe
                  src="https://ads-partners.coupang.com/widgets.html?id=1064484&template=carousel&trackingCode=AF2146858&subId=&width=320&height=150&tsource="
                  width="320"
                  height="150"
                  frameBorder="0"
                  scrolling="no"
                  referrerPolicy="unsafe-url"
                  title="쿠팡 파트너스 추천 상품"
                />
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">
                이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
              </p>
            </div>
          </div>
        )}

        {step === "result" && saju && iljuData && (
          <div className="space-y-6">
            {compat && inviterIlju && (
              <section className="bg-gradient-to-br from-rose-950 to-slate-900 border border-rose-500/40 rounded-3xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-300 flex items-center gap-1">
                    <Heart className="w-4 h-4 fill-rose-400 text-rose-400" />
                    {inviterName}({inviterIlju}) × {name || "나"}({saju.ilju})
                  </span>
                  <span className="text-2xl font-black text-amber-300">{compat.score}점</span>
                </div>
                <h2 className="text-lg font-bold text-white">{compat.title}</h2>
                <div className="flex flex-wrap gap-1.5">
                  {compat.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-200">
                      #{tag}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{compat.summary}</p>
              </section>
            )}

            <div
              ref={cardRef}
              style={{
                background: `linear-gradient(160deg, ${iljuData.colorTheme} 0%, #0f172a 75%)`,
              }}
              className="rounded-3xl p-6 border border-white/15 shadow-2xl space-y-5 text-center relative overflow-hidden"
            >
              <div className="flex justify-between items-center text-xs text-white/70">
                <span>2027 정미년 수호령</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-semibold text-white">
                  {iljuData.id}({iljuData.hanja}) · {iljuData.element}
                </span>
              </div>

              <div className="py-4 flex justify-center">
                <AnimalAvatar jiji={saju.jiji} size="lg" />
              </div>

              <div className="space-y-1.5">
                <p className="text-xs text-amber-300 font-semibold">{name || "당신"}님의 수호령</p>
                <h2 className="text-2xl font-extrabold text-white">{iljuData.characterTitle}</h2>
                <p className="text-sm text-white/85 pt-1">&ldquo;{iljuData.oneLiner2027}&rdquo;</p>
              </div>

              <div className="flex justify-center flex-wrap gap-1.5">
                {iljuData.hashtags.map((tag) => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-black/30 text-white/90">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
                <div>
                  <p className="text-[11px] text-white/60">2027 재물운</p>
                  <p className="text-lg font-black text-amber-300">{iljuData.scores.wealth}</p>
                </div>
                <div>
                  <p className="text-[11px] text-white/60">2027 연애운</p>
                  <p className="text-lg font-black text-rose-300">{iljuData.scores.love}</p>
                </div>
                <div>
                  <p className="text-[11px] text-white/60">2027 직장·성취</p>
                  <p className="text-lg font-black text-emerald-300">{iljuData.scores.career}</p>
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
                onClick={handleCopyInviteLink}
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-bold transition cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied ? "궁합 링크 복사됨!" : "궁합 링크 공유"}
              </button>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
              <div className="grid grid-cols-4 gap-1 bg-slate-950 p-1 rounded-2xl text-xs font-semibold">
                {[
                  { id: "personality", label: "기질" },
                  { id: "fortune", label: "2027 총운" },
                  { id: "scores", label: "찰떡궁합" },
                  { id: "lucky", label: "개운템" },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id as Tab)}
                    className={`py-2 rounded-xl transition cursor-pointer ${
                      activeTab === t.id ? "bg-slate-800 text-white" : "text-slate-500"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {activeTab === "personality" && (
                <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                  <p>{iljuData.personality.summary}</p>
                  <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                    <p className="text-xs font-bold text-rose-400 mb-1">💡 남들이 모르는 반전 주의점</p>
                    <p>{iljuData.personality.hiddenSide}</p>
                  </div>
                </div>
              )}

              {activeTab === "fortune" && (
                <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                  <p>{iljuData.fortune2027.overview}</p>
                  <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <p className="text-amber-300 font-medium">{iljuData.fortune2027.firstHalf}</p>
                    <p className="text-emerald-300 font-medium">{iljuData.fortune2027.secondHalf}</p>
                  </div>
                </div>
              )}

              {activeTab === "scores" && (
                <div className="space-y-3 text-sm text-slate-300">
                  <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-800/40">
                    <p className="text-xs font-bold text-emerald-300 mb-1">💚 2027년 대박 귀인 일주</p>
                    <p className="font-bold text-white">{iljuData.bestMatches.join(", ")} 일주</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-rose-950/40 border border-rose-800/40">
                    <p className="text-xs font-bold text-rose-300 mb-1">🔥 티격태격 자극제 일주</p>
                    <p className="font-bold text-white">{iljuData.worstMatch} 일주</p>
                  </div>
                  <p className="text-xs text-slate-400">
                    위 &lsquo;궁합 링크 공유&rsquo; 버튼을 눌러 친구나 연인에게 보내면 실제 궁합 점수가 바로 계산됩니다!
                  </p>
                </div>
              )}

              {activeTab === "lucky" && (
                <div className="space-y-3 text-sm text-slate-300">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 rounded-2xl bg-slate-950 text-center">
                      <p className="text-xs text-slate-500">행운의 색</p>
                      <p className="font-bold text-white mt-0.5">{iljuData.lucky.color}</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-slate-950 text-center">
                      <p className="text-xs text-slate-500">행운의 숫자</p>
                      <p className="font-bold text-white mt-0.5">{iljuData.lucky.number}</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2.5">
                    <p className="text-xs font-bold text-amber-300">🎁 2027 추천 개운 아이템</p>
                    <p className="text-base font-bold text-white">{iljuData.lucky.item}</p>
                    <p className="text-xs text-slate-300">{iljuData.lucky.reason}</p>
                    <div className="flex flex-col gap-2 pt-1">
                      <a
                        href={KAKAO_CURATOR_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3 rounded-xl bg-[#FEE500] hover:opacity-95 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 transition"
                      >
                        <Gift className="w-3.5 h-3.5" />
                        카카오톡 선물하기에서 개운 선물 보기
                      </a>
                      <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 space-y-1 break-all">
                        <p>이 포스팅은 선물하기 큐레이터 활동의 일환으로, 주문 발생 시 일정액의 수수료를 제공받습니다.</p>
                        <a
                          href={KAKAO_CURATOR_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-300 underline block"
                        >
                          {KAKAO_CURATOR_URL}
                        </a>
                      </div>
                      <a
                        href={`https://www.coupang.com/np/search?q=${encodeURIComponent(iljuData.lucky.item)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-amber-300 underline pt-0.5"
                      >
                        쿠팡에서 {iljuData.lucky.item} 검색하기 <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </section>

            <button
              onClick={() => setStep("input")}
              className="w-full py-3 rounded-2xl border border-slate-800 text-slate-400 hover:text-white text-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              다른 생년월일로 다시 보기
            </button>

            <p className="text-[11px] text-center text-slate-600 pt-2 leading-relaxed">
              이 포스팅은 쿠팡 파트너스 및 선물하기 큐레이터 활동의 일환으로, 주문 발생 시 일정액의 수수료를 제공받습니다.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <SajuAppContent />
    </Suspense>
  );
}