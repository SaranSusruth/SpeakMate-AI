export const SPEAKER_LEVELS = [
  { id: "foundation_speaker", label: "Foundation Speaker", minXp: 0 },
  { id: "fluent_communicator", label: "Fluent Communicator", minXp: 500 },
  { id: "confident_speaker", label: "Confident Speaker", minXp: 1200 },
  { id: "story_teller", label: "Story Teller", minXp: 2200 },
  { id: "interview_ready", label: "Interview Ready", minXp: 3500 },
  { id: "public_speaker", label: "Public Speaker", minXp: 5200 },
  { id: "speakmate_champion", label: "SpeakMate Champion", minXp: 7500 },
] as const;

export const ACHIEVEMENTS = [
  {
    id: "first_speech",
    label: "First Speech",
    description: "Complete your first baseline assessment.",
    check: (stats: UserStats) => stats.assessmentCount >= 1,
  },
  {
    id: "seven_day_streak",
    label: "7-Day Streak",
    description: "Practice for 7 days in a row.",
    check: (stats: UserStats) => stats.speakingStreak >= 7,
  },
  {
    id: "thirty_day_streak",
    label: "30-Day Streak",
    description: "Practice for 30 days in a row.",
    check: (stats: UserStats) => stats.speakingStreak >= 30,
  },
  {
    id: "interview_ready",
    label: "Interview Ready",
    description: "Complete a mock interview session.",
    check: (stats: UserStats) => stats.interviewCount >= 1,
  },
  {
    id: "presentation_champion",
    label: "Presentation Champion",
    description: "Reach Confident Speaker level or higher.",
    check: (stats: UserStats) => stats.levelPoints >= 1200,
  },
  {
    id: "group_starter",
    label: "Group Starter",
    description: "Complete your first group discussion.",
    check: (stats: UserStats) => stats.discussionCount >= 1,
  },
  {
    id: "mission_runner",
    label: "Mission Runner",
    description: "Complete 10 daily missions.",
    check: (stats: UserStats) => stats.challengesCompleted >= 10,
  },
] as const;

export const XP_REWARDS = {
  assessment: 200,
  dailyMission: 50,
  mockInterview: 150,
  groupDiscussion: 200,
  weeklyAssessment: 300,
} as const;

export const COIN_REWARDS = {
  assessment: 80,
  dailyMission: 20,
  mockInterview: 60,
  groupDiscussion: 80,
  weeklyAssessment: 120,
} as const;

export const JOURNEY_STAGES = [
  {
    id: "foundation_village",
    label: "Foundation Village",
    focus: "Baseline confidence",
    requiredXp: 0,
  },
  {
    id: "pronunciation_forest",
    label: "Pronunciation Forest",
    focus: "Clarity and pace",
    requiredXp: 500,
  },
  {
    id: "fluency_city",
    label: "Fluency City",
    focus: "Smooth delivery",
    requiredXp: 1200,
  },
  {
    id: "interview_arena",
    label: "Interview Arena",
    focus: "Professional answers",
    requiredXp: 2200,
  },
  {
    id: "discussion_hub",
    label: "Discussion Hub",
    focus: "Leadership and listening",
    requiredXp: 3500,
  },
  {
    id: "speakmate_summit",
    label: "SpeakMate Summit",
    focus: "Public speaking mastery",
    requiredXp: 5200,
  },
] as const;

export const SKILL_TREE = [
  { id: "pronunciation", label: "Pronunciation", requiredXp: 0 },
  { id: "fluency", label: "Fluency", requiredXp: 250 },
  { id: "grammar", label: "Grammar", requiredXp: 500 },
  { id: "vocabulary", label: "Vocabulary", requiredXp: 900 },
  { id: "confidence", label: "Confidence", requiredXp: 1200 },
  { id: "public_speaking", label: "Public Speaking", requiredXp: 2200 },
  { id: "interview_skills", label: "Interview Skills", requiredXp: 3500 },
  { id: "leadership", label: "Leadership", requiredXp: 5200 },
] as const;

export type UserStats = {
  assessmentCount: number;
  challengesCompleted: number;
  interviewCount: number;
  discussionCount: number;
  speakingStreak: number;
  levelPoints: number;
};

export function calculateLevelPoints(stats: Omit<UserStats, "levelPoints">) {
  return (
    stats.assessmentCount * XP_REWARDS.assessment +
    stats.challengesCompleted * XP_REWARDS.dailyMission +
    stats.interviewCount * XP_REWARDS.mockInterview +
    stats.discussionCount * XP_REWARDS.groupDiscussion
  );
}

export function getSpeakerLevel(points: number) {
  const levels = [...SPEAKER_LEVELS].reverse();
  return levels.find((level) => points >= level.minXp) ?? SPEAKER_LEVELS[0];
}

export function getUnlockedAchievements(stats: UserStats) {
  return ACHIEVEMENTS.filter((achievement) => achievement.check(stats));
}

export function updateSpeakingStreak(currentStreak: number, lastPracticeDate: string | null) {
  const today = new Intl.DateTimeFormat("en-CA").format(new Date());
  if (lastPracticeDate === today) return { streak: currentStreak, date: today };

  if (!lastPracticeDate) return { streak: 1, date: today };

  const yesterday = new Intl.DateTimeFormat("en-CA").format(
    new Date(Date.now() - 24 * 60 * 60 * 1000),
  );

  if (lastPracticeDate === yesterday) {
    return { streak: currentStreak + 1, date: today };
  }

  return { streak: 1, date: today };
}

export function calculateCoins(stats: Omit<UserStats, "levelPoints">) {
  return (
    stats.assessmentCount * COIN_REWARDS.assessment +
    stats.challengesCompleted * COIN_REWARDS.dailyMission +
    stats.interviewCount * COIN_REWARDS.mockInterview +
    stats.discussionCount * COIN_REWARDS.groupDiscussion
  );
}

export function getLevelProgress(points: number) {
  const current = getSpeakerLevel(points);
  const next = SPEAKER_LEVELS.find((level) => level.minXp > points);
  const previousXp = current.minXp;
  const nextXp = next?.minXp ?? current.minXp;
  const progress =
    nextXp === previousXp ? 100 : Math.round(((points - previousXp) / (nextXp - previousXp)) * 100);

  return { current, next, progress: Math.max(0, Math.min(progress, 100)) };
}
