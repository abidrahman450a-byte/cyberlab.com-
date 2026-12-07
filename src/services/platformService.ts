import {
  LAB_MODULES,
  SOMALI_LEADERBOARD_SEED,
  getUserRank,
} from '../data/simulationData';
import { LabId, Language, ProgressState, RoomId, UserProfile } from '../types/cyber';

const STORAGE_KEY = 'gaashaan_platform_state_v3';
const LEGACY_KEYS = [
  'gaashaan_cyber_range_progress_v2',
  'gaashaan_cyber_range_progress_v1',
];

const LAB_PREFIXES: Record<RoomId, string> = {
  network: 'net-',
  webapp: 'web-',
  siem: 'siem-',
  phishing: 'mail-',
  crypto: 'crypto-',
  capstone: 'cap-',
};

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultState(): ProgressState {
  return {
    lang: 'so',
    profile: null,
    completedObjectives: [],
    completedLabs: [],
    completedTasks: [],
    answeredQuestions: [],
    submittedFlags: [],
    unlockedHints: [],
    score: 0,
    streakDays: 1,
    lastActiveDate: getTodayIsoDate(),
  };
}

/**
 * Backend-ready platform service layer.
 * Uses localStorage today and is cleanly structured for Supabase/Firebase sync.
 */
export const platformService = {
  loadState(): ProgressState {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        for (const key of LEGACY_KEYS) {
          const legacy = localStorage.getItem(key);
          if (legacy) {
            raw = legacy;
            break;
          }
        }
      }
      if (!raw) return createDefaultState();

      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      const today = getTodayIsoDate();
      const prevDate = parsed.lastActiveDate || today;
      let streakDays = parsed.streakDays ?? 1;

      if (prevDate !== today) {
        const diffMs = new Date(today).getTime() - new Date(prevDate).getTime();
        const diffDays = Math.round(diffMs / 86400000);
        streakDays = diffDays === 1 ? streakDays + 1 : 1;
      }

      return {
        lang: parsed.lang === 'en' ? 'en' : 'so',
        profile: parsed.profile ?? null,
        completedObjectives: parsed.completedObjectives ?? [],
        completedLabs: parsed.completedLabs ?? [],
        completedTasks: parsed.completedTasks ?? [],
        answeredQuestions: parsed.answeredQuestions ?? [],
        submittedFlags: parsed.submittedFlags ?? [],
        unlockedHints: parsed.unlockedHints ?? [],
        score: parsed.score ?? 0,
        streakDays,
        lastActiveDate: today,
      };
    } catch {
      return createDefaultState();
    }
  },

  saveState(state: ProgressState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota exceptions
    }
  },

  updateLanguage(state: ProgressState, lang: Language): ProgressState {
    const next = { ...state, lang };
    this.saveState(next);
    return next;
  },

  saveProfile(state: ProgressState, profile: UserProfile): ProgressState {
    const next = { ...state, profile };
    this.saveState(next);
    return next;
  },

  signOutProfile(state: ProgressState): ProgressState {
    const next = { ...state, profile: null };
    this.saveState(next);
    return next;
  },

  completeObjective(state: ProgressState, objectiveId: string): ProgressState {
    if (state.completedObjectives.includes(objectiveId)) return state;
    const nextObjectives = [...state.completedObjectives, objectiveId];
    const nextCompletedLabs: LabId[] = [...state.completedLabs];

    for (const mod of LAB_MODULES) {
      if (mod.id === 'overview' || mod.id === 'home' || mod.id === 'paths') continue;
      const prefix = LAB_PREFIXES[mod.id];
      const doneCount = nextObjectives.filter((id) => id.startsWith(prefix)).length;
      if (doneCount >= mod.objectivesCount && !nextCompletedLabs.includes(mod.id)) {
        nextCompletedLabs.push(mod.id);
      }
    }

    const next: ProgressState = {
      ...state,
      completedObjectives: nextObjectives,
      completedLabs: nextCompletedLabs,
      score: state.score + 25,
    };
    this.saveState(next);
    return next;
  },

  answerTaskQuestion(
    state: ProgressState,
    questionId: string,
    taskId: string,
    allTaskQuestionIds: string[],
    xpReward: number
  ): ProgressState {
    const nextAnswered = state.answeredQuestions.includes(questionId)
      ? state.answeredQuestions
      : [...state.answeredQuestions, questionId];

    const xpGain = state.answeredQuestions.includes(questionId) ? 0 : xpReward;
    const taskFinished = allTaskQuestionIds.every((id) => nextAnswered.includes(id));
    const nextCompletedTasks =
      taskFinished && !state.completedTasks.includes(taskId)
        ? [...state.completedTasks, taskId]
        : state.completedTasks;

    const next: ProgressState = {
      ...state,
      answeredQuestions: nextAnswered,
      completedTasks: nextCompletedTasks,
      score: state.score + xpGain,
    };
    this.saveState(next);
    return next;
  },

  markTaskCompleted(state: ProgressState, taskId: string): ProgressState {
    if (state.completedTasks.includes(taskId)) return state;
    const next = {
      ...state,
      completedTasks: [...state.completedTasks, taskId],
    };
    this.saveState(next);
    return next;
  },

  submitLabFlag(
    state: ProgressState,
    labId: RoomId,
    xpReward: number
  ): ProgressState {
    if (state.submittedFlags.includes(labId)) return state;
    const nextFlags: LabId[] = [...state.submittedFlags, labId];
    const nextCompletedLabs: LabId[] = state.completedLabs.includes(labId)
      ? state.completedLabs
      : [...state.completedLabs, labId];

    const next: ProgressState = {
      ...state,
      submittedFlags: nextFlags,
      completedLabs: nextCompletedLabs,
      score: state.score + xpReward,
    };
    this.saveState(next);
    return next;
  },

  unlockLabHint(
    state: ProgressState,
    labId: RoomId,
    hintCost: number
  ): ProgressState {
    if (state.unlockedHints.includes(labId)) return state;
    const next: ProgressState = {
      ...state,
      unlockedHints: [...state.unlockedHints, labId],
      score: Math.max(0, state.score - hintCost),
    };
    this.saveState(next);
    return next;
  },

  resetProgress(keepProfileAndLang = true, current?: ProgressState): ProgressState {
    const base = createDefaultState();
    const next: ProgressState =
      keepProfileAndLang && current
        ? { ...base, lang: current.lang, profile: current.profile }
        : base;
    this.saveState(next);
    return next;
  },

  getLeaderboard(state: ProgressState) {
    const solvedLabsCount = Math.min(
      LAB_MODULES.length,
      new Set([...state.completedLabs, ...state.submittedFlags]).size
    );
    const displayName = state.profile?.username
      ? state.profile.username
      : state.lang === 'so'
        ? 'Adiga (Operator)'
        : 'You (Operator)';
    const rankInfo = getUserRank(state.score);

    const rows = [
      ...SOMALI_LEADERBOARD_SEED.map((entry) => ({
        ...entry,
        isUser: false,
        avatarId: 'shield' as const,
      })),
      {
        id: 'current-user',
        name: displayName,
        city: state.profile?.email ? state.profile.email : rankInfo.current.title[state.lang],
        xp: state.score,
        solvedLabs: solvedLabsCount,
        streak: state.streakDays,
        specialty: 'Full Stack Sec' as const,
        isUser: true,
        avatarId: state.profile?.avatarId || ('terminal' as const),
      },
    ];

    return rows.sort((a, b) => b.xp - a.xp || b.solvedLabs - a.solvedLabs);
  },
};
