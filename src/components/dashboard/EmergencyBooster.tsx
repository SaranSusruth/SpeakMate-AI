"use client";

import { EMERGENCY_EXERCISES } from "@/lib/practice-modes";
import { useEffect, useMemo, useState } from "react";

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, "0")}`;
}

export default function EmergencyBooster() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const activeExercise = EMERGENCY_EXERCISES.find((item) => item.id === activeId);
  const stepSeconds = useMemo(() => {
    if (!activeExercise) return 0;
    return Math.max(10, Math.round(activeExercise.durationSeconds / activeExercise.steps.length));
  }, [activeExercise]);
  const currentStep = activeExercise?.steps[stepIndex];

  useEffect(() => {
    if (!running || !activeExercise) return;

    const interval = window.setInterval(() => {
      setRemaining((current) => {
        if (current > 1) return current - 1;

        setStepIndex((currentStepIndex) => {
          const nextStepIndex = currentStepIndex + 1;
          if (nextStepIndex >= activeExercise.steps.length) {
            setRunning(false);
            return currentStepIndex;
          }
          return nextStepIndex;
        });
        return stepSeconds;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [activeExercise, running, stepSeconds]);

  function startExercise(id: string) {
    const exercise = EMERGENCY_EXERCISES.find((item) => item.id === id);
    if (!exercise) return;
    setActiveId(id);
    setStepIndex(0);
    setRemaining(Math.max(10, Math.round(exercise.durationSeconds / exercise.steps.length)));
    setRunning(false);
  }

  function nextStep() {
    if (!activeExercise) return;
    const nextStepIndex = stepIndex + 1;
    if (nextStepIndex >= activeExercise.steps.length) {
      setRunning(false);
      return;
    }
    setStepIndex(nextStepIndex);
    setRemaining(stepSeconds);
  }

  function resetRoutine() {
    setStepIndex(0);
    setRemaining(stepSeconds);
    setRunning(false);
  }

  return (
    <div
      id="emergency-booster"
      className="rounded-[2rem] border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-6 shadow-[0_20px_60px_rgba(245,158,11,0.12)]"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-700">
        Emergency confidence booster
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950">
        Guided calm-down routine
      </h2>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        Pick a short routine and follow the timer before a presentation, interview, or sudden
        speaking moment.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {EMERGENCY_EXERCISES.map((exercise) => (
          <button
            key={exercise.id}
            type="button"
            onClick={() => startExercise(exercise.id)}
            className={`rounded-3xl border px-4 py-4 text-left transition ${
              activeId === exercise.id
                ? "border-amber-400 bg-white shadow-sm"
                : "border-amber-200 bg-white/70 hover:border-amber-300"
            }`}
          >
            <p className="font-semibold text-slate-950">{exercise.title}</p>
            <p className="mt-1 text-sm text-slate-600">{exercise.duration}</p>
          </button>
        ))}
      </div>

      {activeExercise ? (
        <div className="mt-5 rounded-3xl border border-amber-200 bg-white p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-semibold text-slate-950">{activeExercise.title}</p>
              <p className="mt-1 text-sm text-slate-600">
                Step {stepIndex + 1} of {activeExercise.steps.length}
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50 px-4 py-3 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
                Timer
              </p>
              <p className="mt-1 font-display text-3xl font-semibold text-slate-950">
                {formatTime(remaining)}
              </p>
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-amber-100">
            <div
              className="h-full rounded-full bg-amber-500 transition-all"
              style={{
                width: `${Math.min(
                  100,
                  ((stepIndex + (stepSeconds - remaining) / stepSeconds) /
                    activeExercise.steps.length) *
                    100,
                )}%`,
              }}
            />
          </div>

          <div className="mt-5 rounded-3xl border border-amber-100 bg-amber-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
              Current cue
            </p>
            <p className="mt-2 text-lg font-semibold leading-8 text-slate-950">{currentStep}</p>
          </div>

          <ol className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
            {activeExercise.steps.map((step, index) => (
              <li
                key={step}
                className={`rounded-2xl border px-4 py-3 ${
                  index === stepIndex
                    ? "border-amber-300 bg-amber-50 text-slate-950"
                    : index < stepIndex
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-slate-50"
                }`}
              >
                {step}
              </li>
            ))}
          </ol>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setRunning((current) => !current)}
              className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white"
            >
              {running ? "Pause" : "Start routine"}
            </button>
            <button
              type="button"
              onClick={nextStep}
              className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700"
            >
              Next step
            </button>
            <button
              type="button"
              onClick={resetRoutine}
              className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveId(null);
                setRunning(false);
              }}
              className="rounded-full border border-amber-300 bg-amber-50 px-5 py-2.5 text-sm font-semibold text-amber-900"
            >
              Done
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
