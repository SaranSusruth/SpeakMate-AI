"use client";

import type { DailyChallengeRecord } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const MISSION_REWARDS = {
  xp: 50,
  coins: 20,
};

function getMissionDifficulty(type: string) {
  if (["presentation", "real_world", "conversation"].includes(type)) return "Hard";
  if (["structure", "fluency"].includes(type)) return "Medium";
  return "Easy";
}

type DailyCoachPanelProps = {
  initialChallenge: DailyChallengeRecord;
  currentWeek: number;
};

export default function DailyCoachPanel({
  initialChallenge,
  currentWeek,
}: DailyCoachPanelProps) {
  const router = useRouter();
  const [challenge, setChallenge] = useState(initialChallenge);
  const [loading, setLoading] = useState<"start" | "generate" | "complete" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPractice, setShowPractice] = useState(false);
  const [practiceNotes, setPracticeNotes] = useState("");
  const [rewardVisible, setRewardVisible] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setChallenge(initialChallenge));
  }, [initialChallenge]);

  async function generateChallenge() {
    setLoading("generate");
    setError(null);

    try {
      const response = await fetch("/api/daily-challenge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "generate" }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not generate a new prompt.");
      setChallenge(data.challenge);
      setShowPractice(false);
      setPracticeNotes("");
      setRewardVisible(false);
      router.refresh();
    } catch (generateError) {
      setError(generateError instanceof Error ? generateError.message : "Something went wrong.");
    } finally {
      setLoading(null);
    }
  }

  async function completeChallenge() {
    setLoading("complete");
    setError(null);

    try {
      const response = await fetch("/api/daily-challenge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "complete" }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not complete challenge.");
      setChallenge(data.challenge);
      setShowPractice(false);
      setRewardVisible(true);
      router.refresh();
    } catch (completeError) {
      setError(completeError instanceof Error ? completeError.message : "Something went wrong.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div id="daily-coach">
      <div className="rounded-[2rem] border border-white/80 bg-gradient-to-br from-sky-600 to-emerald-500 p-6 text-white shadow-[0_24px_70px_rgba(14,165,233,0.24)]">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/80">
          Daily AI coach
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold">Today&apos;s mission</h2>
        <p className="mt-1 text-sm text-white/75">
          Week {currentWeek} focus · {challenge.challengeType.replace("_", " ")}
        </p>
        <div className="mt-4 rounded-[1.5rem] border border-white/15 bg-white/12 p-5">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-950">
              {getMissionDifficulty(challenge.challengeType)}
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
              {MISSION_REWARDS.xp} XP
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
              {MISSION_REWARDS.coins} coins
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
              5 min
            </span>
          </div>
          <p className="mt-4 text-lg leading-8 text-white/90">{challenge.prompt}</p>
        </div>

        {challenge.completed ? (
          <p className="mt-4 inline-flex rounded-full bg-white/15 px-3 py-1 text-sm font-medium text-white">
            Completed today
          </p>
        ) : null}

        {rewardVisible ? (
          <div className="mt-5 rounded-[1.5rem] border border-white/20 bg-white p-5 text-slate-950 shadow-[0_18px_45px_rgba(15,23,42,0.18)]">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
              Mission complete
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-sky-50 p-3">
                <p className="text-2xl font-bold">{MISSION_REWARDS.xp}</p>
                <p className="text-xs text-slate-500">XP</p>
              </div>
              <div className="rounded-2xl bg-amber-50 p-3">
                <p className="text-2xl font-bold">{MISSION_REWARDS.coins}</p>
                <p className="text-xs text-slate-500">Coins</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-3">
                <p className="text-2xl font-bold">+1</p>
                <p className="text-xs text-slate-500">Streak</p>
              </div>
            </div>
          </div>
        ) : null}

        {error ? <p className="mt-4 text-sm text-rose-100">{error}</p> : null}

        <div className="mt-6 flex flex-wrap gap-3">
          {!challenge.completed ? (
            <button
              type="button"
              onClick={() => {
                setLoading("start");
                setShowPractice(true);
                setLoading(null);
              }}
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              Start mission
            </button>
          ) : null}
          <button
            type="button"
            disabled={loading === "generate"}
            onClick={generateChallenge}
            className="rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 disabled:opacity-60"
          >
            {loading === "generate" ? "Generating..." : "Generate new prompt"}
          </button>
        </div>

        {showPractice && !challenge.completed ? (
          <div className="mt-6 rounded-[1.5rem] bg-white/12 p-5 backdrop-blur">
            <p className="text-sm font-medium text-white/80">Practice space</p>
            <p className="mt-2 text-sm leading-7 text-white/85">
              Practice the challenge out loud, then jot a quick reflection on how it felt.
            </p>
            <textarea
              value={practiceNotes}
              onChange={(event) => setPracticeNotes(event.target.value)}
              rows={4}
              className="mt-4 w-full rounded-2xl border border-white/20 bg-black/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/50"
              placeholder="Optional reflection: What felt hard? What improved?"
            />
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={loading === "complete"}
                onClick={completeChallenge}
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 disabled:opacity-60"
              >
                {loading === "complete" ? "Saving..." : "Mark challenge complete"}
              </button>
              <button
                type="button"
                onClick={() => setShowPractice(false)}
                className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
