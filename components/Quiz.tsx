"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { NEUTRAL, QUESTIONS, computeType } from "@/lib/questions";

export default function Quiz() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [navigating, setNavigating] = useState(false);

  const q = QUESTIONS[step];
  const progress = Math.round((step / QUESTIONS.length) * 100);

  const answer = (pole: string) => {
    const next = [...answers];
    next[step] = pole;
    setAnswers(next);

    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setNavigating(true);
      // 全問「どちらでもない」は隠し要素（悟りのナマケモノ）として結果ページで種明かしする
      const zen = next.every((p) => p === NEUTRAL);
      router.push(`/result/${computeType(next)}${zen ? "?zen=1" : ""}`);
    }
  };

  const back = () => {
    if (step > 0) setStep(step - 1);
  };

  if (navigating) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <span className="animate-float text-6xl" aria-hidden>
          🦥
        </span>
        <p className="text-lg font-bold">あなたのサボり動物を探しています……</p>
        <p className="text-sm text-cream-dim">（急かさないであげてください）</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12">
      {/* プログレス */}
      <div className="flex items-center gap-4">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="progress-fill h-full rounded-full bg-gradient-to-r from-amber to-peach"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-sm font-bold tabular-nums text-cream-dim">
          {step + 1} / {QUESTIONS.length}
        </span>
      </div>

      {/* 設問カード（stepをkeyにして切替アニメーション） */}
      <div key={q.id} className="animate-pop mt-10">
        <p className="text-center text-xs font-bold tracking-widest text-amber">
          Q{q.id}
        </p>
        <h1 className="mt-3 text-center text-2xl font-black leading-relaxed sm:text-3xl">
          {q.text}
        </h1>

        <div className="mt-10 grid gap-4">
          <button
            onClick={() => answer(q.optionA.pole)}
            className="option-card glass rounded-3xl px-6 py-6 text-left text-base font-bold leading-relaxed sm:text-lg"
          >
            <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber/20 text-sm font-black text-amber">
              A
            </span>
            {q.optionA.label}
          </button>
          <button
            onClick={() => answer(q.optionB.pole)}
            className="option-card glass rounded-3xl px-6 py-6 text-left text-base font-bold leading-relaxed sm:text-lg"
          >
            <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-peach/20 text-sm font-black text-peach">
              B
            </span>
            {q.optionB.label}
          </button>
          <button
            onClick={() => answer(NEUTRAL)}
            className="option-card mx-auto rounded-full border border-white/15 px-6 py-2.5 text-sm font-bold text-cream-dim hover:text-cream"
          >
            🦥 どちらでもない
          </button>
        </div>
      </div>

      <div className="mt-10 text-center">
        {step > 0 && (
          <button
            onClick={back}
            className="text-sm font-bold text-cream-dim underline-offset-4 hover:text-cream hover:underline"
          >
            ← ひとつ前にもどる
          </button>
        )}
      </div>
    </div>
  );
}
