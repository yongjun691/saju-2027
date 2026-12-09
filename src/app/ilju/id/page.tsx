import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ILJU_DB } from "@/data/iljuData";
import AnimalAvatar from "@/components/AnimalAvatar";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return Object.keys(ILJU_DB).map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const data = ILJU_DB[decodedId];

  if (!data) {
    return { title: "일주 정보를 찾을 수 없습니다" };
  }

  return {
    title: `2027년 ${data.id}(${data.hanja}) 일주 신년운세 — ${data.characterTitle}`,
    description: `${data.oneLiner2027} 2027 정미년 ${data.id}일주 재물운 ${data.scores.wealth}점, 연애운 ${data.scores.love}점, 찰떡 궁합과 개운템 총정리.`,
  };
}

export default async function IljuDetailPage({ params }: PageProps) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const data = ILJU_DB[decodedId];

  if (!data) notFound();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-10">
      <article className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <Link href="/ilju" className="hover:text-white">
            ← 60갑자 도감
          </Link>
          <Link href="/" className="text-rose-400 font-semibold hover:text-rose-300">
            내 생년월일로 확인하기 →
          </Link>
        </div>

        <section
          style={{
            background: `linear-gradient(160deg, ${data.colorTheme} 0%, #0f172a 75%)`,
          }}
          className="rounded-3xl p-6 border border-white/15 text-center space-y-4"
        >
          <span className="inline-block text-xs px-3 py-1 rounded-full bg-white/15 text-white font-semibold">
            2027 정미년 · {data.id}({data.hanja}) 일주
          </span>
          <div className="flex justify-center">
            <AnimalAvatar jiji={data.id[1]} size="md" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">{data.characterTitle}</h1>
          <p className="text-sm text-white/85">&ldquo;{data.oneLiner2027}&rdquo;</p>
          <div className="flex justify-center flex-wrap gap-1.5">
            {data.hashtags.map((tag) => (
              <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-black/30 text-white/90">
                {tag}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
            <div>
              <p className="text-[11px] text-white/60">재물운</p>
              <p className="text-lg font-black text-amber-300">{data.scores.wealth}</p>
            </div>
            <div>
              <p className="text-[11px] text-white/60">연애운</p>
              <p className="text-lg font-black text-rose-300">{data.scores.love}</p>
            </div>
            <div>
              <p className="text-[11px] text-white/60">직장·성취</p>
              <p className="text-lg font-black text-emerald-300">{data.scores.career}</p>
            </div>
          </div>
        </section>

        <section className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 text-sm leading-relaxed text-slate-300">
          <div>
            <h2 className="text-base font-bold text-white mb-1.5">1. {data.id}일주 타고난 기질</h2>
            <p>{data.personality.summary}</p>
            <p className="mt-2 text-xs text-rose-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
              💡 주의점: {data.personality.hiddenSide}
            </p>
          </div>

          <div>
            <h2 className="text-base font-bold text-white mb-1.5">2. 2027년 정미년 총운</h2>
            <p>{data.fortune2027.overview}</p>
            <div className="mt-2 space-y-1.5 text-xs bg-slate-950 p-3 rounded-xl border border-slate-800">
              <p className="text-amber-300">{data.fortune2027.firstHalf}</p>
              <p className="text-emerald-300">{data.fortune2027.secondHalf}</p>
            </div>
          </div>

          <div>
            <h2 className="text-base font-bold text-white mb-1.5">3. 2027 개운템 & 찰떡 궁합</h2>
            <p>
              행운의 색은 <strong className="text-white">{data.lucky.color}</strong>, 행운의 숫자는{" "}
              <strong className="text-white">{data.lucky.number}</strong>이며 추천 개운템은{" "}
              <strong className="text-amber-300">{data.lucky.item}</strong>입니다. ({data.lucky.reason})
            </p>
            <p className="mt-2 text-xs text-slate-400">
              💚 찰떡 귀인: {data.bestMatches.join(", ")} 일주 / 🔥 자극제: {data.worstMatch} 일주
            </p>
          </div>
        </section>

        <Link
          href="/"
          className="block w-full py-4 text-center rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 text-white font-bold text-sm shadow-lg"
        >
          내 생년월일로 카드 저장 & 친구 궁합 보러가기
        </Link>
      </article>
    </main>
  );
}
