export default function LoadingScreen() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <div className="h-16 w-16 animate-spin rounded-full border-4 border-indigo-500/30 border-t-cyan-400" />
      <div className="space-y-2">
        <p className="text-lg font-semibold text-slate-100">
          당신의 IT 부캐를 분석하고 있어요...
        </p>
        <p className="text-sm text-slate-400">
          8가지 대답으로 숨겨진 정체를 찾는 중
        </p>
      </div>
    </main>
  );
}
