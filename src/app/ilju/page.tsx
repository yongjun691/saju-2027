import Link from "next/link";
import type { Metadata } from "next";
import { ILJU_DB } from "@/data/iljuData";
import AnimalAvatar from "@/components/AnimalAvatar";

export const metadata: Metadata = {
  title: "60갑자 일주 수호령 도감 (2027 정미년 총정리)",
  description: "갑자부터 계해까지 60갑자 일주별 2027년 정미년 운세, 캐릭터, 재물운·연애운·궁합을 한눈에 확인하세요.",
};

export default function IljuListPage() {
  const list = Object.values(ILJU_DB);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-10">
      <div className="max-w-3xl mx-auto space-y-8">
        <header className="text-center space-y-3">
          <Link
            href="/"
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300"
          >
            ← 내 생년월일로 바로 찾기
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            2027 정미년 60갑자 수호령 도감
          </h1>
          <p className="text-sm text-slate-400">
            일주를 클릭하면 2027년 상세 운세, 성향, 개운 아이템과 찰떡 궁합을 확인할 수 있습니다.
          </p>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {list.map((item) => {
            const jiji = item.id[1];

            return (
              <Link
                key={item.id}
                href={`/ilju/${encodeURIComponent(item.id)}`}
                className="group bg-slate-900 border border-slate-800 hover:border-rose-500/50 rounded-2xl p-4 space-y-2 transition"
              >
                <div className="flex items-center justify-between">
                  <AnimalAvatar jiji={jiji} size="sm" />
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold">
                    {item.id}({item.hanja})
                  </span>
                </div>
                <h2 className="text-sm font-bold text-white group-hover:text-rose-300 transition line-clamp-1">
                  {item.characterTitle}
                </h2>
                <p className="text-xs text-slate-400 line-clamp-2">{item.oneLiner2027}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}