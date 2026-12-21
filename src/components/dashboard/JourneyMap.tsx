"use client";

import { JOURNEY_STAGES } from "@/lib/gamification";
import Link from "next/link";

type JourneyMapProps = {
  xp: number;
};

export default function JourneyMap({ xp }: JourneyMapProps) {
  const currentIndex = JOURNEY_STAGES.reduce(
    (active, stage, index) => (xp >= stage.requiredXp ? index : active),
    0,
  );

  return (
    <section className="rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
            Journey map
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-slate-950">
            Communication adventure
          </h2>
        </div>
        <Link
          href="#daily-coach"
          className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white"
        >
          Next mission
        </Link>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {JOURNEY_STAGES.map((stage, index) => {
          const complete = xp >= stage.requiredXp;
          const active = index === currentIndex;
          return (
            <Link
              key={stage.id}
              href={active || complete ? "#daily-coach" : "#progress"}
              className={`relative overflow-hidden rounded-3xl border p-5 transition hover:-translate-y-0.5 ${
                active
                  ? "border-sky-300 bg-sky-50 shadow-[0_18px_45px_rgba(14,165,233,0.18)]"
                  : complete
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-slate-200 bg-slate-50 opacity-75"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-bold ${
                    complete ? "bg-slate-950 text-white" : "bg-white text-slate-500"
                  }`}
                >
                  {index + 1}
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                  {complete ? "Unlocked" : `${stage.requiredXp} XP`}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-slate-950">
                {stage.label}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{stage.focus}</p>
              {active ? (
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-sky-100">
                  <div className="h-full w-3/4 animate-[speakmate-pulse_1.8s_ease-in-out_infinite] rounded-full bg-sky-500" />
                </div>
              ) : null}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
