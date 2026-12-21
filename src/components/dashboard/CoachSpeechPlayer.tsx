"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type CoachSpeechPlayerProps = {
  diagnosis: string;
  motivationalFeedback?: string;
  coachingTips?: string[];
};

type SpeechState = "idle" | "speaking" | "paused";

function buildCoachScript({
  diagnosis,
  motivationalFeedback,
  coachingTips,
}: CoachSpeechPlayerProps) {
  const tips = coachingTips?.filter(Boolean) ?? [];
  return [
    "Here is your SpeakMate coaching summary.",
    diagnosis,
    motivationalFeedback,
    tips.length > 0 ? `Your next focus areas are: ${tips.join(". ")}` : null,
  ]
    .filter(Boolean)
    .join(" ");
}

export default function CoachSpeechPlayer(props: CoachSpeechPlayerProps) {
  const [supported, setSupported] = useState(false);
  const [speechState, setSpeechState] = useState<SpeechState>("idle");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState("");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const script = useMemo(() => buildCoachScript(props), [props]);

  useEffect(() => {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      queueMicrotask(() => setSupported(false));
      return;
    }

    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      setSelectedVoiceURI((current) => {
        if (current) return current;
        const preferred =
          availableVoices.find((voice) => voice.lang.toLowerCase().startsWith("en")) ??
          availableVoices[0];
        return preferred?.voiceURI ?? "";
      });
    };

    queueMicrotask(() => {
      setSupported(true);
      loadVoices();
    });
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      window.speechSynthesis.cancel();
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
    };
  }, []);

  function speak() {
    if (!supported) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(script);
    const selectedVoice = voices.find((voice) => voice.voiceURI === selectedVoiceURI);
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.rate = 0.92;
    utterance.pitch = 1;
    utterance.onend = () => setSpeechState("idle");
    utterance.onerror = () => setSpeechState("idle");
    utteranceRef.current = utterance;

    setSpeechState("speaking");
    window.speechSynthesis.speak(utterance);
  }

  function pauseOrResume() {
    if (speechState === "speaking") {
      window.speechSynthesis.pause();
      setSpeechState("paused");
      return;
    }

    window.speechSynthesis.resume();
    setSpeechState("speaking");
  }

  function stop() {
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setSpeechState("idle");
  }

  if (!supported) {
    return (
      <p className="mt-4 rounded-2xl bg-white/10 p-4 text-sm leading-6 text-slate-300">
        Spoken coaching is not available in this browser.
      </p>
    );
  }

  return (
    <div className="mt-5 rounded-2xl border border-white/10 bg-white/10 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            Listen to coach
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Hear your diagnosis, encouragement, and next steps aloud.
          </p>
        </div>

        {voices.length > 0 ? (
          <label className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Voice
            <select
              value={selectedVoiceURI}
              onChange={(event) => setSelectedVoiceURI(event.target.value)}
              className="mt-2 block w-full rounded-full border border-white/15 bg-slate-900 px-3 py-2 text-sm font-medium normal-case tracking-normal text-white outline-none sm:w-56"
            >
              {voices.map((voice) => (
                <option key={voice.voiceURI} value={voice.voiceURI}>
                  {voice.name}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={speak}
          className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
        >
          {speechState === "idle" ? "Play coaching" : "Restart"}
        </button>
        <button
          type="button"
          disabled={speechState === "idle"}
          onClick={pauseOrResume}
          className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {speechState === "paused" ? "Resume" : "Pause"}
        </button>
        <button
          type="button"
          disabled={speechState === "idle"}
          onClick={stop}
          className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Stop
        </button>
      </div>
    </div>
  );
}
