interface CounterBannerProps {
  count: number;
}

export default function CounterBanner({ count }: CounterBannerProps) {
  return (
    <div className="inline-flex animate-fade-in items-center gap-2 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-2.5 text-center text-xs font-medium leading-relaxed text-cyan-200 shadow-lg shadow-cyan-500/10 sm:text-sm">
      <span aria-hidden>👥</span>
      <span>
        이미{" "}
        <strong className="font-bold text-cyan-100">
          {count.toLocaleString("ko-KR")}명
        </strong>
        의 동료들이 자신의 부캐를 확인했어요!
      </span>
    </div>
  );
}
