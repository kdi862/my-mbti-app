import Link from "next/link";
import CounterBanner from "@/components/CounterBanner";
import { supabase, RESULTS_TABLE } from "@/lib/supabase";

export const dynamic = "force-dynamic";

async function getParticipantCount(): Promise<number> {
  try {
    const { count, error } = await supabase
      .from(RESULTS_TABLE)
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("참여자 수 조회 실패:", error.message);
      return 0;
    }

    return count ?? 0;
  } catch (error) {
    console.error("참여자 수 조회 중 오류:", error);
    return 0;
  }
}

export default async function HomePage() {
  const participantCount = await getParticipantCount();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl animate-blob"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl animate-blob [animation-delay:2s]"
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6 text-center">
        <CounterBanner count={participantCount} />

        <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
          출근길 내 모습으로 알아보는
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
            &apos;IT 부캐&apos;
          </span>{" "}
          테스트
        </h1>

        <p className="leading-relaxed text-slate-300">
          협업 스타일부터 위기 대처법까지,
          <br />
          내 MBTI 유형에 맞는 IT 직무 페르소나는?
        </p>

        <Link
          href="/quiz"
          className="group mt-4 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-indigo-900/40 transition-all hover:scale-105 hover:shadow-cyan-500/30"
        >
          내 IT 부캐 확인하러 가기
          <span className="inline-block transition-transform group-hover:translate-x-1">
            ➔
          </span>
        </Link>
      </div>
    </main>
  );
}
