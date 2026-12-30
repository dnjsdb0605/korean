import { ActivityKey, ActivityRecords, ClearedLevelsMap } from '../types/app';

const STORAGE_KEY = 'hangul_playground_state_v1';

export const ACTIVITY_KEYS: ActivityKey[] = [
  'l1',
  'l2',
  'l3',
  'l4',
  'match',
  'dictation',
  'mimetic',
  'sentence',
  'spelling',
  'opposite',
  'counter',
  'honorific',
  'punctuation',
  'reading',
  'initial',
  'blend',
  'time',
  'feeling',
  'confusing',
  'chain',
];

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyRecords(): ActivityRecords {
  return {
    stars: {
      l1: 0,
      l2: 0,
      l3: 0,
      l4: 0,
      match: 0,
      dictation: 0,
      mimetic: 0,
      sentence: 0,
      spelling: 0,
      opposite: 0,
      counter: 0,
      honorific: 0,
      punctuation: 0,
      reading: 0,
      initial: 0,
      blend: 0,
      time: 0,
      feeling: 0,
      confusing: 0,
      chain: 0,
    },
    rounds: {
      l1: 0,
      l2: 0,
      l3: 0,
      l4: 0,
      match: 0,
      dictation: 0,
      mimetic: 0,
      sentence: 0,
      spelling: 0,
      opposite: 0,
      counter: 0,
      honorific: 0,
      punctuation: 0,
      reading: 0,
      initial: 0,
      blend: 0,
      time: 0,
      feeling: 0,
      confusing: 0,
      chain: 0,
    },
    todayDate: '',
    todayRounds: 0,
  };
}

function toSafeCount(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? Math.floor(value)
    : 0;
}

function parseRecords(rawRecords: unknown): ActivityRecords {
  const empty = createEmptyRecords();
  if (!rawRecords || typeof rawRecords !== 'object') {
    return empty;
  }

  const rec = rawRecords as Partial<Record<string, unknown>>;
  const rawStars =
    rec.stars && typeof rec.stars === 'object'
      ? (rec.stars as Partial<Record<ActivityKey, unknown>>)
      : {};
  const rawRounds =
    rec.rounds && typeof rec.rounds === 'object'
      ? (rec.rounds as Partial<Record<ActivityKey, unknown>>)
      : {};

  for (const key of ACTIVITY_KEYS) {
    empty.stars[key] = toSafeCount(rawStars[key]);
    empty.rounds[key] = toSafeCount(rawRounds[key]);
  }

  empty.todayDate = typeof rec.todayDate === 'string' ? rec.todayDate : '';
  empty.todayRounds = toSafeCount(rec.todayRounds);

  return empty;
}

export interface PersistedProgress {
  stars: number;
  clearedLevels: ClearedLevelsMap;
  isAudioMuted: boolean;
  bestMatchSeconds?: number | null;
  records?: ActivityRecords;
  hideQuizPictures?: boolean;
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
  records: createEmptyRecords(),
  hideQuizPictures: false,
};

export function loadProgress(): PersistedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        ...DEFAULT_PROGRESS,
        clearedLevels: { ...DEFAULT_PROGRESS.clearedLevels },
        records: createEmptyRecords(),
      };
    }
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
      records: parseRecords(parsed.records),
      hideQuizPictures:
        typeof parsed.hideQuizPictures === 'boolean' ? parsed.hideQuizPictures : false,
    };
  } catch {
    return {
      ...DEFAULT_PROGRESS,
      clearedLevels: { ...DEFAULT_PROGRESS.clearedLevels },
      records: createEmptyRecords(),
    };
  }
}

export function saveProgress(progress: PersistedProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}
