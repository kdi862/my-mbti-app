import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-5xl">🤔</p>
      <h1 className="text-2xl font-bold text-white">페이지를 찾을 수 없어요</h1>
      <p className="text-slate-400">
        요청하신 결과나 페이지가 존재하지 않습니다.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 font-bold text-white shadow-lg shadow-indigo-900/30 transition-all hover:scale-105"
      >
        홈으로 돌아가기
      </Link>
    </main>
  );
}
