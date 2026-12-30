import { CalendarCheck2, CheckCircle2, Star } from 'lucide-react';
import {
  ActivityKey,
  ActivityRecords,
  ClearedLevelsMap,
  LearningLevel,
} from '../types/app';
import { PlayHeader } from './PlayHeader';
import { ACTIVITY_KEYS, getTodayDateString } from '../utils/storage';

interface MyRecordsProps {
  stars: number;
  clearedLevels: ClearedLevelsMap;
  bestMatchSeconds: number | null;
  records: ActivityRecords;
  onGoHome: () => void;
}

interface ActivityRowMeta {
  key: ActivityKey;
  label: string;
  level?: LearningLevel;
  accentBg: string;
  accentText: string;
  symbol: string;
}

const ACTIVITY_ROWS: ActivityRowMeta[] = [
  {
    key: 'l1',
    label: '1단계 따라 쓰기',
    level: 1,
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-600',
    symbol: 'ㄱ',
  },
  {
    key: 'l2',
    label: '2단계 글자 조립',
    level: 2,
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-600',
    symbol: '가',
  },
  {
    key: 'l3',
    label: '3단계 낱말 퀴즈',
    level: 3,
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-600',
    symbol: '말',
  },
  {
    key: 'l4',
    label: '4단계 받침 찾기',
    level: 4,
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-600',
    symbol: '받',
  },
  {
    key: 'initial',
    label: '첫 자음 찾기',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-800',
    symbol: '첫',
  },
  {
    key: 'blend',
    label: '글자 더하기',
    accentBg: 'bg-lime-50',
    accentText: 'text-lime-800',
    symbol: '더',
  },
  {
    key: 'match',
    label: '짝 맞추기',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    symbol: '짝',
  },
  {
    key: 'dictation',
    label: '받아쓰기',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    symbol: '귀',
  },
  {
    key: 'mimetic',
    label: '흉내 내는 말',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    symbol: '말',
  },
  {
    key: 'chain',
    label: '끝말잇기',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    symbol: '끝',
  },
  {
    key: 'sentence',
    label: '문장 만들기',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-700',
    symbol: '글',
  },
  {
    key: 'spelling',
    label: '바르게 쓰기',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-700',
    symbol: '쓰',
  },
  {
    key: 'opposite',
    label: '반대말 짝',
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-700',
    symbol: '반',
  },
  {
    key: 'counter',
    label: '세는 말',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    symbol: '셈',
  },
  {
    key: 'honorific',
    label: '높임말',
    accentBg: 'bg-pink-50',
    accentText: 'text-pink-700',
    symbol: '높',
  },
  {
    key: 'punctuation',
    label: '문장 부호',
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-800',
    symbol: '?!',
  },
  {
    key: 'reading',
    label: '짧은 글 읽기',
    accentBg: 'bg-lime-50',
    accentText: 'text-lime-800',
    symbol: '글',
  },
  {
    key: 'time',
    label: '어제와 내일',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-800',
    symbol: '때',
  },
  {
    key: 'feeling',
    label: '마음을 나타내는 말',
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-800',
    symbol: '맘',
  },
  {
    key: 'confusing',
    label: '헷갈리는 말',
    accentBg: 'bg-slate-100',
    accentText: 'text-slate-700',
    symbol: '헷',
  },
];

export function MyRecords({
  stars,
  clearedLevels,
  bestMatchSeconds,
  records,
  onGoHome,
}: MyRecordsProps) {
  const today = getTodayDateString();
  const displayTodayRounds = records.todayDate === today ? records.todayRounds : 0;

  const trackedStarsTotal = ACTIVITY_KEYS.reduce(
    (sum, key) => sum + records.stars[key],
    0
  );
  const legacyStars = stars - trackedStarsTotal;

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-record">
      {/* Compact Top Bar */}
      <PlayHeader title="내 기록" onHome={onGoHome} />

      {/* Scrollable Summary Content */}
      <main className="mx-auto min-h-0 w-full max-w-4xl flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex flex-col gap-5">
          {/* Top 2 Large Summary Cards */}
          <section
            aria-label="전체 요약"
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            <div className="flex flex-col items-center justify-center gap-2 rounded-3xl border-2 border-amber-200 bg-white px-4 py-5 text-center card-tactile sm:py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 sm:h-14 sm:w-14">
                <Star className="h-7 w-7 fill-amber-400 text-amber-500 sm:h-8 sm:w-8" aria-hidden="true" />
              </div>
              <p className="font-display text-2xl text-slate-900 tabular-nums sm:text-3xl">
                모은 별 {stars}개
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 rounded-3xl border-2 border-blue-200 bg-white px-4 py-5 text-center card-tactile sm:py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 sm:h-14 sm:w-14">
                <CalendarCheck2 className="h-7 w-7 text-blue-600 sm:h-8 sm:w-8" aria-hidden="true" />
              </div>
              <p className="font-display text-2xl text-slate-900 tabular-nums sm:text-3xl">
                오늘 {displayTodayRounds}판
              </p>
            </div>
          </section>

          {/* 8 Activity Rows */}
          <section
            aria-label="활동별 기록"
            className="overflow-hidden rounded-3xl border-2 border-slate-200 bg-white card-tactile"
          >
            <ul className="divide-y divide-slate-200/80">
              {ACTIVITY_ROWS.map((row) => {
                const rowStars = records.stars[row.key];
                const rowRounds = records.rounds[row.key];
                const isLevelCleared = row.level ? clearedLevels[row.level] : false;

                return (
                  <li
                    key={row.key}
                    className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-display text-xl sm:h-12 sm:w-12 sm:text-2xl ${row.accentBg} ${row.accentText}`}
                        aria-hidden="true"
                      >
                        {row.symbol}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-display text-lg text-slate-900 sm:text-xl">
                          {row.label}
                        </p>
                        {(isLevelCleared || (row.key === 'match' && bestMatchSeconds !== null)) && (
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-sm font-bold sm:text-sm">
                            {isLevelCleared && (
                              <span className="inline-flex items-center gap-1 text-emerald-600">
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>완료</span>
                              </span>
                            )}
                            {row.key === 'match' && bestMatchSeconds !== null && (
                              <span className="text-amber-700 tabular-nums">
                                최고 {bestMatchSeconds}초
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 text-sm font-bold text-slate-700 sm:gap-5 sm:text-base">
                      <span
                        className="inline-flex items-center gap-1 text-slate-800 tabular-nums"
                        aria-label={`별 ${rowStars}개`}
                      >
                        <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                        <span>{rowStars}</span>
                      </span>
                      <span className="min-w-[44px] text-right text-slate-600 tabular-nums sm:min-w-[52px]">
                        {rowRounds}판
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Legacy Stars Row (only if previous stars exceed sum of tracked activity stars) */}
          {legacyStars > 0 && (
            <p className="flex items-center justify-center gap-1.5 pb-2 text-center text-sm font-semibold text-slate-500 tabular-nums">
              <Star className="h-4 w-4 fill-amber-300 text-amber-400" aria-hidden="true" />
              <span>예전에 모은 별 {legacyStars}개</span>
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
