import { ClearedLevelsMap } from '../types/app';

const STORAGE_KEY = 'hangul_playground_state_v1';

export interface PersistedProgress {
  stars: number;
  clearedLevels: ClearedLevelsMap;
  isAudioMuted: boolean;
  bestMatchSeconds?: number | null;
}

const DEFAULT_PROGRESS: PersistedProgress = {
  stars: 0,
  clearedLevels: {
    1: false,
    2: false,
    3: false,
    4: false,
  },
  isAudioMuted: false,
  bestMatchSeconds: null,
};

export function loadProgress(): PersistedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, clearedLevels: { ...DEFAULT_PROGRESS.clearedLevels } };
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    return {
      stars: typeof parsed.stars === 'number' && Number.isFinite(parsed.stars) ? Math.max(0, Math.floor(parsed.stars)) : 0,
      clearedLevels: {
        1: Boolean(parsed.clearedLevels?.[1]),
        2: Boolean(parsed.clearedLevels?.[2]),
        3: Boolean(parsed.clearedLevels?.[3]),
        4: Boolean(parsed.clearedLevels?.[4]),
      },
      isAudioMuted: Boolean(parsed.isAudioMuted),
      bestMatchSeconds:
        typeof parsed.bestMatchSeconds === 'number' &&
        Number.isFinite(parsed.bestMatchSeconds) &&
        parsed.bestMatchSeconds >= 0
          ? Math.floor(parsed.bestMatchSeconds)
          : null,
    };
  } catch {
    return { ...DEFAULT_PROGRESS, clearedLevels: { ...DEFAULT_PROGRESS.clearedLevels } };
  }
}

export function saveProgress(progress: PersistedProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}
