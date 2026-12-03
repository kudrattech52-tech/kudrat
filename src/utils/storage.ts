import { UserProgress } from '../types';

const STORAGE_KEY = 'ict_prog_master_user_data_v1';

const defaultProgress: UserProgress = {
  completedProgramIds: [1, 2],
  bookmarkedProgramIds: [2, 9, 12, 19, 21, 27],
  bookmarkedQuestionIds: ['cq-1', 'debug-1'],
  completedModuleIds: ['module-1-intro'],
  unlockedBadgeIds: ['prog_novice'],
  unlockedBadgeTimestamps: {
    prog_novice: Date.now() - 86400000,
  },
  activityCounts: {
    aiQueriesCount: 0,
    flowchartBuiltCount: 0,
    pdfExportCount: 0,
    outputPredictionsCorrect: 0,
  },
  quizHistory: [],
  notes: {},
  flowchartDrafts: {},
};

export function loadUserProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw);
    return {
      ...defaultProgress,
      ...parsed,
      activityCounts: {
        ...defaultProgress.activityCounts,
        ...(parsed.activityCounts || {}),
      },
      unlockedBadgeIds: parsed.unlockedBadgeIds || defaultProgress.unlockedBadgeIds,
      unlockedBadgeTimestamps: parsed.unlockedBadgeTimestamps || defaultProgress.unlockedBadgeTimestamps,
    };
  } catch (e) {
    return defaultProgress;
  }
}

export function saveUserProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save progress to localStorage', e);
  }
}
