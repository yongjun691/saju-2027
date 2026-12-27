"use client";
import StoryCard from "@/components/StoryCard";

import React, { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, ExternalLink, Gift, LayoutGrid, RefreshCw, Share2, Sparkles } from "lucide-react";
import { calculateIlju, SajuResult } from "@/lib/saju";
import BirthDateInput from "@/components/BirthDateInput";
import { RelatedTests } from "@/components/TestFooter";
import CoupangBanner from "@/components/CoupangBanner";
import { COUPANG_LINKS } from "@/data/coupangLinks";
import {
  recommendGifts,
  type AgeGroup,
  type Budget,
  type Gender,
  type GiftPick,
  type GiftStyle,
} from "@/data/gifts";

const GENDERS: { id: Gender; label: string }[] = [
  { id: "F", label: "👩 여성" },
  { id: "M", label: "👨 남성" },
];

const AGES: { id: AgeGroup; label: string }[] = [
  { id: "10", label: "10대" },
  { id: "20", label: "20대" },
  { id: "30", label: "30대" },
  { id: "40", label: "40·50대" },
  { id: "60", label: "60대 이상" },
];

const BUDGETS: { id: Budget; label: string }[] = [
  { id: "p1", label: "1만 원대 이하" },
  { id: "p2", label: "2만 원대" },
  { id: "p3", label: "3만 원대" },
  { id: "p4", label: "4~5만 원대" },
  { id: "p6", label: "6만 원 이상" },
];

const STYLES: { id: GiftStyle; label: string }[] = [
  { id: "tired", label: "😴 늘 피곤해요" },
  { id: "scent", label: "🌸 향기를 좋아해요" },
  { id: "work", label: "💼 일이 많아요" },
  { id: "home", label: "🏠 집을 꾸며요" },
  { id: "cute", label: "🧸 귀여운 걸 좋아해요" },
  { id: "cafe", label: "☕ 커피·차를 마셔요" },
  { id: "food", label: "🍓 먹는 게 최고예요" },
  { id: "sport", label: "🏋️ 운동을 해요" },
];

const CARD_MESSAGES: Record<AgeGroup, string> = {
  "10": "오늘 하루는 네가 주인공! 맛있는 거 먹고 많이 웃어.",
  "20": "바쁘게 사는 너한테 작은 쉼표 하나 보내. 늘 응원해!",
  "30": "챙길 사람이 많은 요즘, 오늘은 네가 챙김 받는 날이야.",
  "40": "늘 든든하게 곁을 지켜 주셔서 고맙습니다. 건강하세요.",
  "60": "항상 감사한 마음입니다. 오래오래 건강하고 행복하세요.",
};

const ELEMENT_LINES: Record<SajuResult["element"], string> = {
  목: "뻗어 나가는 나무의 기운이라, 새로 시작하는 마음을 응원하는 선물이 잘 어울려요.",
  화: "밝게 퍼지는 불의 기운이라, 받는 순간 바로 즐길 수 있는 선물이 잘 어울려요.",
  토: "중심을 잡는 흙의 기운이라, 오래 두고 쓰는 편안한 선물이 잘 어울려요.",
  금: "맺고 끊는 쇠의 기운이라, 깔끔하고 쓸모가 분명한 선물이 잘 어울려요.",
  수: "고요히 흐르는 물의 기운이라, 조용히 쉬게 해 주는 선물이 잘 어울려요.",
};

const HEALTH_GROUPS = ["vitamin", "protein"];

function pickParam<T extends string>(value: string | null, options: { id: T }[]): T | null {
  return options.find((option) => option.id === value)?.id ?? null;
}

interface ChipsProps<T extends string> {
  title: string;
  hint?: string;
  options: { id: T; label: string }[];
  value: T | null;
  onSelect: (value: T) => void;
  columns: string;
}

function Chips<T extends string>({ title, hint, options, value, onSelect, columns }: ChipsProps<T>) {
  return (
    <div className="space-y-2" role="group" aria-label={title}>
      <p className="text-sm font-bold text-slate-200">
        {title} {hint && <span className="text-xs font-medium text-slate-500">{hint}</span>}
      </p>
      <div className={`grid gap-2 ${columns}`}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onSelect(option.id)}
            className={`py-2.5 px-1 rounded-xl text-xs font-semibold border transition cursor-pointer break-keep ${
              value === option.id
                ? "bg-amber-400 border-amber-300 text-slate-950"
                : "bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-500/60"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function GiftCard({ gift, order }: { gift: GiftPick; order: number }) {
  const coupang = gift.coupang ? COUPANG_LINKS[gift.coupang] : undefined;
  const budgetLabel = BUDGETS.find((budget) => budget.id === gift.budget)?.label;

  return (
    <article className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
      <div className="flex items-start gap-3">
        <span className="w-8 h-8 shrink-0 rounded-full bg-amber-400 text-slate-950 text-sm font-black flex items-center justify-center">
          {order}
        </span>
        <div className="space-y-1">
          <h3 className="text-base font-extrabold text-white break-keep">{gift.name}</h3>
          <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">{budgetLabel}</span>
            {gift.fromRanking && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300">
                또래 인기 선물
              </span>
            )}
            {gift.nearBudget && (
              <span className="px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300">
                가까운 예산에서 골랐어요
              </span>
            )}
          </div>
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed break-keep">{gift.reason}</p>
      {HEALTH_GROUPS.includes(gift.group) && (
        <p className="text-[11px] text-slate-500 break-keep">
          ※ 복용 중인 약이나 알레르기가 있는 분께는 먼저 여쭤보고 선물하세요.
        </p>
      )}

      <a
        href={gift.url} data-store="kakao" data-slot={"gift_"+((order-1)%3+1)}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="w-full py-3 px-4 rounded-xl bg-[#FEE500] hover:opacity-95 text-slate-950 text-sm font-extrabold flex items-center justify-center gap-1.5 transition"
      >
        <Gift className="w-4 h-4 shrink-0" /> 카톡 선물하기에서 보기
      </a>
      {coupang?.url && (
        <a
          href={coupang.url} data-store="coupang" data-slot={"gift_"+((order-1)%3+1)}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="flex items-center justify-center gap-1 py-1 text-xs font-semibold text-amber-300 underline"
        >
          쿠팡에서 &lsquo;{coupang.query}&rsquo; 비교하기 <ExternalLink className="w-3 h-3" />
        </a>
      )}
    </article>
  );
}

function GiftFinder() {
  const params = useSearchParams();
  const [gender, setGender] = useState<Gender | null>(() => pickParam(params.get("g"), GENDERS));
  const [age, setAge] = useState<AgeGroup | null>(() => pickParam(params.get("a"), AGES));
  const [budget, setBudget] = useState<Budget | null>(() => pickParam(params.get("b"), BUDGETS));
  const [style, setStyle] = useState<GiftStyle | null>(() => pickParam(params.get("s"), STYLES));
  const [showResult, setShowResult] = useState(
    () => Boolean(pickParam(params.get("g"), GENDERS) && pickParam(params.get("a"), AGES) && pickParam(params.get("b"), BUDGETS))
  );
  const [page, setPage] = useState(0);

  const [calendarType, setCalendarType] = useState<"solar" | "lunar">("solar");
  const [birthDate, setBirthDate] = useState("");
  const [copied, setCopied] = useState<"link" | "message" | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const ready = Boolean(gender && age && budget);
  const gifts = gender && age && budget ? recommendGifts(gender, age, budget, style ?? undefined) : [];
  const pageCount = Math.max(1, Math.floor(gifts.length / 3));
  const visible = gifts.slice(page * 3, page * 3 + 3);

  const [y, m, d] = birthDate.split("-").map(Number);
  const saju = birthDate.length === 10 && y && m && d ? calculateIlju(y, m, d, calendarType) : null;

  const targetLabel = `${AGES.find((item) => item.id === age)?.label ?? ""} ${
    gender === "F" ? "여성" : "남성"
  }`;

  const change = <T,>(setter: (value: T) => void) => (value: T) => {
    setter(value);
    setPage(0);
  };

  const handleSubmit = () => {
    if (!ready) return;
    setPage(0);
    setShowResult(true);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const copy = async (kind: "link" | "message", text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      setTimeout(() => setCopied(null), 2500);
    } catch {
      alert("복사하지 못했어요. 주소창의 링크를 이용해 주세요!");
    }
  };

  // 상대 생일은 공유 링크에 넣지 않습니다.
  const handleShare = () => {
    const query = new URLSearchParams({ g: gender ?? "", a: age ?? "", b: budget ?? "" });
    if (style) query.set("s", style);
    copy("link", `${window.location.origin}/gift?${query.toString()}`);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Gift className="w-3.5 h-3.5" /> 30초 선물 추천기
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white break-keep">
            뭐 사 주지? 고민 끝!
          </h1>
          <p className="text-xs text-slate-400 break-keep">
            성별, 연령대, 예산만 고르면 어울리는 선물 3개를 골라 드려요
          </p>
        </header>

        <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-5 shadow-xl">
          <Chips title="누구에게 주나요?" options={GENDERS} value={gender} onSelect={change(setGender)} columns="grid-cols-2" />
          <Chips title="연령대는요?" options={AGES} value={age} onSelect={change(setAge)} columns="grid-cols-3" />
          <Chips title="예산은요?" options={BUDGETS} value={budget} onSelect={change(setBudget)} columns="grid-cols-3" />
          <Chips
            title="어떤 사람인가요?"
            hint="선택"
            options={STYLES}
            value={style}
            onSelect={(value) => change(setStyle)(style === value ? null : value)}
            columns="grid-cols-2"
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-slate-200">
                상대 생일을 아나요? <span className="text-xs font-medium text-slate-500">선택</span>
              </p>
              <div className="flex gap-1">
                {(["solar", "lunar"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={calendarType === type}
                    onClick={() => setCalendarType(type)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                      calendarType === type ? "bg-slate-700 text-white" : "text-slate-500"
                    }`}
                  >
                    {type === "solar" ? "양력" : "음력"}
                  </button>
                ))}
              </div>
            </div>
            <BirthDateInput
              value={birthDate}
              onChange={setBirthDate}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-500"
            />
            <p className="text-[11px] text-slate-500">사주 오행으로 어울리는 선물 결을 한 줄 더 알려 드려요. 저장하지 않아요.</p>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!ready}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-extrabold text-base transition enabled:cursor-pointer enabled:hover:opacity-95 disabled:opacity-40"
          >
            {ready ? "선물 3개 추천받기 →" : "성별·연령대·예산을 골라 주세요"}
          </button>
        </section>

        {showResult && ready && age && (
          <div ref={resultRef} className="space-y-4 scroll-mt-28">
            <div className="text-center space-y-1">
              <p className="text-xs font-semibold text-amber-300">
                {BUDGETS.find((item) => item.id === budget)?.label}
              </p>
              <h2 className="text-xl font-black text-white break-keep">{targetLabel}에게 줄 선물</h2>
            </div>

            {saju && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 상대의 사주: {saju.ilju} 일주 · {saju.element} 일간
                </p>
                <p className="text-sm text-slate-200 leading-relaxed break-keep">{ELEMENT_LINES[saju.element]}</p>
              </div>
            )}

            <p className="text-[11px] text-slate-400 text-center leading-relaxed break-keep">
              광고 · 아래 링크는 선물하기 큐레이터 및 쿠팡 파트너스 활동의 일환으로, 주문 발생 시 일정액의 수수료를 제공받습니다.
            </p>

            {visible.map((gift, index) => (
              <GiftCard key={gift.id} gift={gift} order={page * 3 + index + 1} />
            ))}

            <p className="text-[11px] text-slate-500 text-center break-keep">
              예산 구간은 2026년 12월 15일 판매가 기준이에요. 정확한 가격은 구매 화면에서 확인해 주세요.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPage((page + 1) % pageCount)}
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold transition cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> 다른 선물 보기
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold transition cursor-pointer"
              >
                {copied === "link" ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                {copied === "link" ? "링크 복사됨!" : "추천 결과 공유"}
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <p className="text-xs font-bold text-slate-300">💌 카드에 쓸 한 줄</p>
              <p className="text-sm text-white break-keep">{CARD_MESSAGES[age]}</p>
              <button
                type="button"
                onClick={() => copy("message", CARD_MESSAGES[age])}
                className="text-xs font-semibold text-amber-300 underline cursor-pointer"
              >
                {copied === "message" ? "복사됨!" : "문구 복사하기"}
              </button>
            </div>

            {visible.length>0&&<StoryCard quiz="gift" category="선물 추천" title="마음을 전하는 선물" body={visible.map(g=>g.name).join(" · ")} animal="rabbit"/>}
            <RelatedTests currentPath="/gift" signal={{target:style ? ({tired:"recharge",scent:"scent",work:"helper",home:"clutter",cute:"pet",cafe:"foodie"} as Record<string,string>)[style] : "gift-sense"}} />

            {/* 배너는 버튼·링크와 떨어뜨려 실수 클릭을 막습니다. */}
            <div className="py-8">
              <CoupangBanner />
            </div>
          </div>
        )}

        <Link
          href="/"
          className="flex items-center justify-center gap-2 py-3.5 rounded-2xl border border-slate-800 text-slate-300 hover:text-white text-sm font-semibold transition"
        >
          <LayoutGrid className="w-4 h-4" /> 사주×심리 테스트 55종 보러 가기
        </Link>
      </div>
    </main>
  );
}

export default function GiftPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <GiftFinder />
    </Suspense>
  );
}
