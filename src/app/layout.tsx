import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "내 IT 부캐 찾기 | IT 부캐 MBTI 테스트",
  description:
    "출근길 내 모습으로 알아보는 'IT 부캐' 테스트. 8가지 질문으로 나에게 딱 맞는 IT 직무 페르소나를 찾아보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
