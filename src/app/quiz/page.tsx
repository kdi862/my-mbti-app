"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import LoadingScreen from "@/components/LoadingScreen";
import { questions, dimensionLabels } from "@/lib/questions";
import { calculateMbti } from "@/lib/scoring";
import { supabase, RESULTS_TABLE } from "@/lib/supabase";
import { AnsweredQuestion, QuestionOption } from "@/types/mbti";

const TRANSITION_MS = 300;

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnsweredQuestion[]>([]);
  const [fading, setFading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const question = questions[step];

  const handleSelect = (option: QuestionOption) => {
    if (fading || submitting) return;

    setFading(true);

    const nextAnswers: AnsweredQuestion[] = [
      ...answers,
      {
        questionId: question.id,
        dimension: question.dimension,
        text: option.text,
        letter: option.letter,
      },
    ];

    setTimeout(async () => {
      const isLastQuestion = step + 1 >= questions.length;

      if (!isLastQuestion) {
        setAnswers(nextAnswers);
        setStep((prev) => prev + 1);
        setFading(false);
        return;
      }

      setSubmitting(true);
      const mbtiType = calculateMbti(nextAnswers.map((a) => a.letter));

      try {
        const { error } = await supabase.from(RESULTS_TABLE).insert({
          mbti_type: mbtiType,
          answers: nextAnswers,
        });
        if (error) {
          console.error("결과 저장 실패:", error.message);
        }
      } catch (error) {
        console.error("결과 저장 중 오류:", error);
      }

      router.push(`/result/${mbtiType}`);
    }, TRANSITION_MS);
  };

  if (submitting) {
    return <LoadingScreen />;
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <ProgressBar current={step + 1} total={questions.length} />

        <div
          key={question.id}
          className={`rounded-2xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur-xl transition-all duration-300 ${
            fading ? "translate-y-3 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          <span className="mb-4 inline-block rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300">
            {dimensionLabels[question.dimension]}
          </span>

          <h2 className="mb-8 text-xl font-bold leading-relaxed text-white sm:text-2xl">
            {question.text}
          </h2>

          <div className="flex flex-col gap-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                type="button"
                disabled={fading}
                onClick={() => handleSelect(option)}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-left text-slate-100 shadow-lg transition-all hover:scale-105 hover:border-cyan-400/50 hover:bg-white/10 hover:shadow-cyan-500/10 disabled:pointer-events-none disabled:opacity-60"
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
