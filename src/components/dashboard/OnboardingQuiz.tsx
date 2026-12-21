"use client";

import { useEffect, useMemo, useState } from "react";

type QuizAnswer = "confidence" | "structure" | "interview" | "fluency";

const QUESTIONS: Array<{
  id: string;
  question: string;
  answers: Array<{ label: string; value: QuizAnswer }>;
}> = [
  {
    id: "goal",
    question: "What do you want to improve first?",
    answers: [
      { label: "Speak with confidence", value: "confidence" },
      { label: "Organize my thoughts", value: "structure" },
      { label: "Prepare for interviews", value: "interview" },
      { label: "Reduce fillers", value: "fluency" },
    ],
  },
  {
    id: "challenge",
    question: "What usually feels hardest?",
    answers: [
      { label: "Feeling judged", value: "confidence" },
      { label: "Starting and ending clearly", value: "structure" },
      { label: "Answering under pressure", value: "interview" },
      { label: "Pauses and filler words", value: "fluency" },
    ],
  },
  {
    id: "context",
    question: "Where will you use SpeakMate most?",
    answers: [
      { label: "Class or presentations", value: "structure" },
      { label: "Placements or interviews", value: "interview" },
      { label: "Everyday English", value: "fluency" },
      { label: "General confidence", value: "confidence" },
    ],
  },
];

const RECOMMENDATIONS: Record<QuizAnswer, { title: string; topic: string; note: string }> = {
  confidence: {
    title: "Confidence starter",
    topic: "Tell me about yourself",
    note: "Start with a familiar topic and focus on finishing calmly.",
  },
  structure: {
    title: "Structure starter",
    topic: "Describe your dream career",
    note: "Use a clear opening, two reasons, and one closing line.",
  },
  interview: {
    title: "Interview starter",
    topic: "Introduce yourself to a new team",
    note: "Practice a crisp answer that sounds professional and natural.",
  },
  fluency: {
    title: "Fluency starter",
    topic: "Explain your favorite hobby",
    note: "Keep moving forward and replace fillers with short pauses.",
  },
};

const STORAGE_KEY = "speakmate-onboarding-complete";

function getTopAnswer(answers: QuizAnswer[]) {
  const counts = answers.reduce<Record<QuizAnswer, number>>(
    (acc, answer) => ({ ...acc, [answer]: acc[answer] + 1 }),
    { confidence: 0, structure: 0, interview: 0, fluency: 0 },
  );

  return (Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] ?? "confidence") as QuizAnswer;
}

export default function OnboardingQuiz({ hasAssessments }: { hasAssessments: boolean }) {
  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);

  useEffect(() => {
    queueMicrotask(() => {
      setDismissed(window.localStorage.getItem(STORAGE_KEY) === "true");
      setReady(true);
    });
  }, []);

  const complete = answers.length === QUESTIONS.length;
  const recommendation = useMemo(
    () => RECOMMENDATIONS[getTopAnswer(answers)],
    [answers],
  );

  function chooseAnswer(answer: QuizAnswer) {
    setAnswers((current) => {
      if (current.length >= QUESTIONS.length) return current;
      return [...current, answer];
    });
  }

  function finishQuiz() {
    window.localStorage.setItem(STORAGE_KEY, "true");
    setDismissed(true);
  }

  if (!ready || dismissed || hasAssessments) return null;

  const question = QUESTIONS[answers.length];

  return (
    <section className="rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
            Onboarding quiz
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950">
            Find your first practice path
          </h2>
        </div>
        <button
          type="button"
          onClick={finishQuiz}
          className="self-start rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
        >
          Skip
        </button>
      </div>

      {!complete ? (
        <div className="mt-5">
          <div className="flex items-center gap-2">
            {QUESTIONS.map((item, index) => (
              <span
                key={item.id}
                className={`h-2 flex-1 rounded-full ${
                  index <= answers.length ? "bg-sky-500" : "bg-slate-200"
                }`}
              />
            ))}
          </div>
          <p className="mt-5 text-lg font-semibold text-slate-950">{question.question}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {question.answers.map((answer) => (
              <button
                key={answer.label}
                type="button"
                onClick={() => chooseAnswer(answer.value)}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-semibold text-slate-800 transition hover:border-sky-300 hover:bg-sky-50"
              >
                {answer.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-3xl border border-sky-100 bg-sky-50 p-5">
          <p className="text-sm font-semibold text-sky-800">{recommendation.title}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-slate-950">
            Try: {recommendation.topic}
          </h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{recommendation.note}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="#start-assessment"
              onClick={finishQuiz}
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Start baseline
            </a>
            <button
              type="button"
              onClick={() => setAnswers([])}
              className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
            >
              Retake quiz
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
