export const ROADMAP = [
  { week: 1, label: "Week 1", focus: "Confidence building" },
  { week: 2, label: "Week 2", focus: "Communication structure" },
  { week: 3, label: "Week 3", focus: "Conversation skills" },
  { week: 4, label: "Week 4", focus: "Presentation skills" },
  { week: 5, label: "Week 5", focus: "Advanced communication" },
  { week: 6, label: "Week 6", focus: "Real-world practice" },
] as const;

export const ASSESSMENT_TOPICS = [
  "Tell me about yourself",
  "Describe your dream career",
  "Explain your favorite hobby",
  "Introduce yourself to a new team",
] as const;

export type AssessmentTopic = (typeof ASSESSMENT_TOPICS)[number];

export const ROOT_CAUSES = {
  fear_of_judgment: {
    title: "Fear of judgment",
    copy: "Good speaking ability, but low confidence and high self-monitoring.",
  },
  language_barrier: {
    title: "Language barrier",
    copy: "Hesitation caused by limited vocabulary and difficulty forming precise sentences.",
  },
  structure_issues: {
    title: "Communication structure issues",
    copy: "Ideas exist, but the speech lacks a clear opening, flow, or conclusion.",
  },
  anxiety_pauses: {
    title: "Anxiety-based pauses",
    copy: "Frequent interruptions caused by pressure, overthinking, or a rushed delivery pattern.",
  },
} as const;

export type RootCauseKey = keyof typeof ROOT_CAUSES;

export const MICRO_EXERCISES: Record<
  RootCauseKey,
  {
    title: string;
    durationSeconds: number;
    prompt: string;
    steps: string[];
  }
> = {
  fear_of_judgment: {
    title: "Confidence reset drill",
    durationSeconds: 90,
    prompt:
      "Repeat your main idea as if you are explaining it to one friendly listener. Keep your eyes up, use one calm pause, and finish without apologizing.",
    steps: [
      "Say one clear opening sentence.",
      "Give two supporting details without restarting.",
      "End with one sentence that sounds final.",
    ],
  },
  language_barrier: {
    title: "Simple sentence ladder",
    durationSeconds: 90,
    prompt:
      "Explain the same idea three times: first in one short sentence, then with one example, then with one stronger word choice.",
    steps: [
      "Start with the simplest version of the idea.",
      "Add one concrete example.",
      "Replace one vague word with a more specific word.",
    ],
  },
  structure_issues: {
    title: "Point, reason, close",
    durationSeconds: 120,
    prompt:
      "Answer with this structure: my point is, the reason is, an example is, and my final thought is.",
    steps: [
      "Open with your main point.",
      "Give one reason and one example.",
      "Close by repeating the main takeaway.",
    ],
  },
  anxiety_pauses: {
    title: "Pause control drill",
    durationSeconds: 90,
    prompt:
      "Speak slowly on the same topic and replace every filler word with a silent one-second pause.",
    steps: [
      "Take one breath before starting.",
      "Use a silent pause when you need time.",
      "Restart only at sentence boundaries.",
    ],
  },
};
