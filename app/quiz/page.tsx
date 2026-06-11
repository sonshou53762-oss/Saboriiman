import type { Metadata } from "next";
import Quiz from "@/components/Quiz";

export const metadata: Metadata = {
  title: "診断中｜さぼり16診断",
  robots: { index: false },
};

export default function QuizPage() {
  return (
    <main className="relative flex-1 starfield">
      <Quiz />
    </main>
  );
}
