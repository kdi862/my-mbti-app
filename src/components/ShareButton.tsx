"use client";

import { useState } from "react";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("링크 복사에 실패했습니다.", error);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 font-bold text-white shadow-lg shadow-indigo-900/30 transition-all hover:scale-105 hover:shadow-cyan-500/30"
    >
      {copied ? "✅ 링크가 복사되었어요!" : "🔗 결과 링크 복사하기"}
    </button>
  );
}
