"use client";

import { ACHIEVEMENTS, getLevelProgress, SPEAKER_LEVELS } from "@/lib/gamification";

type GamificationPanelProps = {
  levelLabel: string;
  levelPoints: number;
  coins: number;
  speakingStreak: number;
  unlockedAchievementIds: string[];
};

export default function GamificationPanel({
  levelLabel,
  levelPoints,
  coins,
  speakingStreak,
  unlockedAchievementIds,
}: GamificationPanelProps) {
  const { next, progress } = getLevelProgress(levelPoints);
  const daySlots = Array.from({ length: 7 }, (_, index) => index + 1);

  return (
    <div id="progress" className="rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
            Rewards
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950">
            {levelLabel}
          </h2>
        </div>
        <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800">
          {coins} coins
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          ["XP", levelPoints],
          ["Streak", speakingStreak],
          ["Badges", unlockedAchievementIds.length],
        ].map(([label, value]) => (
          <div key={label} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
              {label}
            </p>
            <p className="mt-2 font-display text-3xl font-semibold text-slate-950">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-700">Level progress</span>
          <span className="text-slate-500">
            {next ? `${next.minXp - levelPoints} XP to ${next.label}` : "Max level"}
          </span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm font-semibold text-amber-900">Daily reward streak</p>
        <div className="mt-3 grid grid-cols-7 gap-2">
          {daySlots.map((day) => {
            const active = speakingStreak % 7 >= day || (speakingStreak > 0 && speakingStreak % 7 === 0);
            return (
              <div
                key={day}
                className={`rounded-2xl px-2 py-3 text-center text-xs font-bold ${
                  active ? "bg-amber-500 text-white" : "bg-white text-amber-700"
                }`}
              >
                D{day}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {ACHIEVEMENTS.map((achievement) => {
          const unlocked = unlockedAchievementIds.includes(achievement.id);
          return (
            <div
              key={achievement.id}
              className={`rounded-3xl border px-4 py-4 transition ${
                unlocked
                  ? "border-emerald-200 bg-emerald-50 shadow-[0_12px_32px_rgba(16,185,129,0.18)]"
                  : "border-slate-200 bg-slate-50 opacity-70"
              }`}
            >
              <p className="font-semibold text-slate-950">{achievement.label}</p>
              <p className="mt-1 text-sm text-slate-600">{achievement.description}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                {unlocked ? "Unlocked" : "Locked"}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 text-xs text-slate-500 sm:grid-cols-4">
        {SPEAKER_LEVELS.slice(0, 4).map((level) => (
          <span key={level.id} className="rounded-full bg-slate-100 px-3 py-2 text-center">
            {level.label}
          </span>
        ))}
      </div>
    </div>
  );
}
