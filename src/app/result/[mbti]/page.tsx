import Link from "next/link";
import { notFound } from "next/navigation";
import ShareButton from "@/components/ShareButton";
import { mbtiData } from "@/lib/mbti-data";
import { MbtiType } from "@/types/mbti";

interface ResultPageProps {
  params: Promise<{ mbti: string }>;
}

export function generateStaticParams() {
  return Object.keys(mbtiData).map((mbti) => ({ mbti }));
}

export default async function ResultPage({ params }: ResultPageProps) {
  const { mbti } = await params;
  const mbtiType = mbti.toUpperCase() as MbtiType;
  const persona = mbtiData[mbtiType];

  if (!persona) {
    notFound();
  }

  const bestMatch = mbtiData[persona.bestMatch.type];
  const worstMatch = mbtiData[persona.worstMatch.type];

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-16">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur-xl">
        <p className="text-center text-sm font-semibold text-cyan-300">
          당신의 IT 부캐는
        </p>
        <div className="my-3 text-center text-5xl" aria-hidden>
          {persona.emoji}
        </div>
        <h1 className="text-center text-2xl font-extrabold text-white">
          {persona.title}
        </h1>
        <p className="mt-1 text-center text-lg font-bold tracking-[0.3em] bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
          {persona.type}
        </p>
        <p className="mt-4 text-center leading-relaxed text-slate-300">
          &ldquo;{persona.tagline}&rdquo;
        </p>

        <section className="mt-8">
          <h3 className="mb-3 text-sm font-semibold text-indigo-300">
            ✨ 일상 속 이런 모습이에요
          </h3>
          <ul className="space-y-2">
            {persona.traits.map((trait, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-xl bg-white/5 p-3 text-sm leading-relaxed text-slate-200"
              >
                <span className="font-bold text-cyan-400">0{index + 1}</span>
                <span>{trait}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4">
            <p className="text-xs font-semibold text-emerald-300">
              💚 찰떡궁합 파트너
            </p>
            <p className="mt-1 font-bold text-white">
              {bestMatch.emoji} {bestMatch.type} · {bestMatch.title}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {persona.bestMatch.reason}
            </p>
          </div>
          <div className="rounded-2xl border border-rose-400/20 bg-rose-400/5 p-4">
            <p className="text-xs font-semibold text-rose-300">
              💥 위기의 케미
            </p>
            <p className="mt-1 font-bold text-white">
              {worstMatch.emoji} {worstMatch.type} · {worstMatch.title}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {persona.worstMatch.reason}
            </p>
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-3">
          <ShareButton />
          <Link
            href="/quiz"
            className="inline-flex items-center justify-center rounded-2xl border border-white/10 px-6 py-3 text-center font-semibold text-slate-200 transition-all hover:scale-105 hover:bg-white/10"
          >
            🔄 테스트 다시 하기
          </Link>
        </div>
      </div>
    </main>
  );
}
