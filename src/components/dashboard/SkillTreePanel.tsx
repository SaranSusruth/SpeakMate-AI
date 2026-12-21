"use client";

import { SKILL_TREE } from "@/lib/gamification";

type SkillTreePanelProps = {
  xp: number;
};

export default function SkillTreePanel({ xp }: SkillTreePanelProps) {
  return (
    <div className="rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
        Skill tree
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950">
        Unlock speaking powers
      </h2>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {SKILL_TREE.map((skill, index) => {
          const unlocked = xp >= skill.requiredXp;
          return (
            <div
              key={skill.id}
              className={`relative rounded-3xl border p-4 text-center transition ${
                unlocked
                  ? "border-emerald-200 bg-emerald-50 shadow-[0_12px_30px_rgba(16,185,129,0.18)]"
                  : "border-slate-200 bg-slate-50 opacity-70"
              }`}
            >
              <div
                className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold ${
                  unlocked ? "bg-emerald-500 text-white" : "bg-white text-slate-400"
                }`}
              >
                {index + 1}
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-900">{skill.label}</p>
              <p className="mt-1 text-xs text-slate-500">
                {unlocked ? "Active" : `${skill.requiredXp} XP`}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
