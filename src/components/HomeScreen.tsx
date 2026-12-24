import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  FileText,
  Hash,
  Headphones,
  Layers,
  MessageCircle,
  Pencil,
  PenLine,
  Play,
  Printer,
  Star,
  Table2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ClearedLevelsMap, LearningLevel } from '../types/app';
import { playPopSound, speakKorean, unlockAudio } from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface HomeScreenProps {
  stars: number;
  clearedLevels: ClearedLevelsMap;
  bestMatchSeconds: number | null;
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onStartLevel: (level: LearningLevel) => void;
  onOpenChart: () => void;
  onOpenMatch: () => void;
  onOpenDictation: () => void;
  onOpenCards: () => void;
  onOpenWorksheet: () => void;
  onOpenMimetic: () => void;
  onOpenSentence: () => void;
  onOpenSpelling: () => void;
  onOpenOpposite: () => void;
  onOpenCounter: () => void;
  onOpenRecords: () => void;
}

interface StageCardData {
  level: LearningLevel;
  badgeText: string;
  title: string;
  description: string;
  symbol: string;
  accentBg: string;
  accentText: string;
  borderHover: string;
}

const STAGES: StageCardData[] = [
  {
    level: 1,
    badgeText: '1단계 · 따라 쓰기',
    title: '자음·모음 친해지기',
    description: '소리를 듣고 획순에 맞춰 글자를 따라 써요',
    symbol: 'ㄱ',
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-600',
    borderHover: 'hover:border-blue-400',
  },
  {
    level: 2,
    badgeText: '2단계 · 블록 합치기',
    title: '글자 조립하기',
    description: '자음, 모음, 받침 블록을 빈칸에 넣어 완성해요',
    symbol: '가',
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-600',
    borderHover: 'hover:border-orange-400',
  },
  {
    level: 3,
    badgeText: '3단계 · 소리 퀴즈',
    title: '낱말 퀴즈',
    description: '들려주는 낱말에 알맞은 그림 카드를 찾아요',
    symbol: '🌳',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-600',
    borderHover: 'hover:border-emerald-400',
  },
  {
    level: 4,
    badgeText: '4단계 · 받침 놓기',
    title: '받침 찾기',
    description: '그림을 보고 글자 아래 받침을 찾아요',
    symbol: '받',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-600',
    borderHover: 'hover:border-violet-400',
  },
];

const DEMO_TILES = [
  { label: 'ㄱ', spoken: '기역', color: 'border-blue-200 bg-blue-50 text-blue-700' },
  { label: 'ㅏ', spoken: '아', color: 'border-orange-200 bg-orange-50 text-orange-700' },
  { label: '가', spoken: '가', color: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
];

export function HomeScreen({
  stars,
  clearedLevels,
  bestMatchSeconds,
  isAudioMuted,
  onToggleMute,
  onStartLevel,
  onOpenChart,
  onOpenMatch,
  onOpenDictation,
  onOpenCards,
  onOpenWorksheet,
  onOpenMimetic,
  onOpenSentence,
  onOpenSpelling,
  onOpenOpposite,
  onOpenCounter,
  onOpenRecords,
}: HomeScreenProps) {
  const [activeTile, setActiveTile] = useState<string | null>(null);

  // Recommend the first uncleared stage for the primary "학습 시작하기" CTA
  const recommendedLevel: LearningLevel = !clearedLevels[1]
    ? 1
    : !clearedLevels[2]
    ? 2
    : !clearedLevels[3]
    ? 3
    : !clearedLevels[4]
    ? 4
    : 1;

  const clearedCount = [
    clearedLevels[1],
    clearedLevels[2],
    clearedLevels[3],
    clearedLevels[4],
  ].filter(Boolean).length;

  const handleTileTap = (label: string, spoken: string) => {
    unlockAudio();
    playPopSound(isAudioMuted);
    setActiveTile(label);
    speakKorean(spoken, { muted: isAudioMuted, rate: 0.85 });
    window.setTimeout(() => {
      setActiveTile((prev) => (prev === label ? null : prev));
    }, 380);
  };

  const handleStart = (level: LearningLevel) => {
    unlockAudio();
    playPopSound(isAudioMuted);
    onStartLevel(level);
  };

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FBFBF8]">
      {/* Compact Top Bar */}
      <header className="mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between gap-4 border-b border-slate-200/80 px-4 py-3 sm:px-8 sm:py-4">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-2xl tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-3xl">
            한글 놀이터
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              playPopSound(isAudioMuted);
              onOpenRecords();
            }}
            className="flex min-h-[48px] items-center gap-1.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3 text-sm font-bold text-slate-800 transition-colors hover:border-amber-300 hover:bg-amber-50 sm:px-3.5 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label={`모은 별 ${stars}개, 내 기록 보기`}
            title="내 기록 보기"
          >
            <Star className="h-5 w-5 fill-amber-400 text-amber-500" aria-hidden="true" />
            <span className="tabular-nums">별 {stars}개</span>
          </button>

          <button
            type="button"
            onClick={() => {
              unlockAudio();
              onToggleMute();
            }}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label={isAudioMuted ? '소리 켜기' : '소리 끄기'}
            title={isAudioMuted ? '소리 켜기' : '소리 끄기'}
          >
            {isAudioMuted ? (
              <VolumeX className="h-5 w-5 text-slate-400" />
            ) : (
              <Volume2 className="h-5 w-5 text-blue-600" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area — fits cleanly in 100dvh across mobile, tablet, desktop */}
      <main className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col justify-between gap-4 overflow-y-auto px-4 py-4 sm:justify-center sm:gap-5 sm:px-8 sm:py-6">
        {/* Welcome Hero Card */}
        <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 card-tactile sm:p-7 md:flex-row md:items-center">
          <div className="flex flex-col gap-1.5 sm:gap-2">
            <p className="text-xs font-medium text-slate-500 sm:text-sm">
              초등 저학년 기초 한글 · 완료한 단계 <span className="tabular-nums font-bold text-slate-700">{clearedCount}/4</span>
            </p>
            <h1 className="font-display text-2xl leading-snug text-slate-900 [text-wrap:balance] sm:text-4xl">
              소리와 놀이로 재미있게 한글을 배워요
            </h1>
            <p className="text-sm text-slate-600 sm:text-base">
              원하는 단계를 고르거나 시작 버튼을 눌러 바로 연습해 보세요.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleStart(recommendedLevel)}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 font-display text-xl text-white transition-colors hover:bg-blue-700 btn-tactile-blue whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Play className="h-5 w-5 fill-current" />
                <span>학습 시작하기</span>
              </button>
              <span className="text-xs font-medium text-slate-500 sm:text-sm">
                추천: {recommendedLevel}단계 · 5문제 1세트
              </span>
            </div>
          </div>

          {/* Interactive Mini Hangul Sound Tiles */}
          <div className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 md:w-auto md:shrink-0 md:px-5 md:py-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              animate={activeTile === 'ㄱ' ? { scale: [1, 1.14, 1] } : { scale: 1 }}
              onClick={() => handleTileTap(DEMO_TILES[0].label, DEMO_TILES[0].spoken)}
              className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 font-display text-3xl sm:h-16 sm:w-16 sm:text-4xl ${DEMO_TILES[0].color}`}
              aria-label="기역 소리 듣기"
            >
              ㄱ
            </motion.button>
            <span className="font-display text-xl text-slate-400" aria-hidden="true">
              +
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              animate={activeTile === 'ㅏ' ? { scale: [1, 1.14, 1] } : { scale: 1 }}
              onClick={() => handleTileTap(DEMO_TILES[1].label, DEMO_TILES[1].spoken)}
              className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 font-display text-3xl sm:h-16 sm:w-16 sm:text-4xl ${DEMO_TILES[1].color}`}
              aria-label="아 소리 듣기"
            >
              ㅏ
            </motion.button>
            <span className="font-display text-xl text-slate-400" aria-hidden="true">
              =
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              animate={activeTile === '가' ? { scale: [1, 1.14, 1] } : { scale: 1 }}
              onClick={() => handleTileTap(DEMO_TILES[2].label, DEMO_TILES[2].spoken)}
              className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 font-display text-3xl sm:h-16 sm:w-16 sm:text-4xl ${DEMO_TILES[2].color}`}
              aria-label="가 소리 듣기"
            >
              가
            </motion.button>
          </div>
        </section>

        {/* 4 Stage Selection Cards */}
        <section aria-label="학습 단계 선택" className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {STAGES.map((stage) => {
            const isCleared = clearedLevels[stage.level];

            return (
              <motion.button
                key={stage.level}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleStart(stage.level)}
                className={`group flex min-h-[84px] w-full items-center justify-between gap-4 rounded-3xl border-2 border-slate-200 bg-white p-4 text-left transition-colors card-tactile ${stage.borderHover} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:min-h-[196px] md:flex-col md:items-start md:justify-between md:p-5`}
              >
                <div className="flex items-center gap-4 md:w-full md:flex-col md:items-start md:gap-4">
                  <div className="flex items-center justify-between md:w-full">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-3xl sm:h-16 sm:w-16 sm:text-4xl ${stage.accentBg} ${stage.accentText}`}
                      aria-hidden="true"
                    >
                      {stage.level === 3 ? (
                        <WordIllustration wordId="l3-namu" label="나무" className="h-11 w-11 sm:h-12 sm:w-12" />
                      ) : (
                        stage.symbol
                      )}
                    </div>

                    {isCleared && (
                      <div className="hidden items-center gap-1 text-xs font-bold text-emerald-600 md:flex">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>완료</span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span>{stage.badgeText}</span>
                      {isCleared && (
                        <span className="inline-flex items-center gap-0.5 font-bold text-emerald-600 md:hidden">
                          · <CheckCircle2 className="h-3.5 w-3.5" /> 완료
                        </span>
                      )}
                    </div>
                    <h2 className="mt-0.5 font-display text-xl text-slate-900 sm:text-2xl">
                      {stage.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {stage.description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1 text-sm font-bold text-slate-400 transition-colors group-hover:text-slate-800 md:w-full md:justify-end">
                  <span className="hidden md:inline">시작하기</span>
                  <ChevronRight className="h-5 w-5" />
                </div>
              </motion.button>
            );
          })}
        </section>

        {/* Compact My Records Button (above Bonus Play) */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              playPopSound(isAudioMuted);
              onOpenRecords();
            }}
            className="flex min-h-[48px] items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <BarChart3 className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <span>내 기록 보기</span>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </button>
        </div>

        {/* Bonus Play Section: Matching Game & Dictation */}
        <section
          aria-label="더 놀기"
          className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3 sm:justify-start sm:gap-4 sm:pt-4"
        >
          <h2 className="text-xs font-semibold text-slate-500 sm:text-sm">
            더 놀기
          </h2>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playPopSound(isAudioMuted);
                onOpenMatch();
              }}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-amber-200/90 bg-amber-50/70 px-4 py-2 text-sm font-bold text-slate-800 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Layers className="h-4 w-4 text-amber-600" aria-hidden="true" />
              <span>짝 맞추기</span>
              {bestMatchSeconds !== null && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-xs font-bold text-amber-700 tabular-nums">
                    최고 {bestMatchSeconds}초
                  </span>
                </>
              )}
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playPopSound(isAudioMuted);
                onOpenDictation();
              }}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-sky-200/90 bg-sky-50/70 px-4 py-2 text-sm font-bold text-slate-800 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Headphones className="h-4 w-4 text-sky-600" aria-hidden="true" />
              <span>받아쓰기</span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playPopSound(isAudioMuted);
                onOpenMimetic();
              }}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-emerald-200/90 bg-emerald-50/70 px-4 py-2 text-sm font-bold text-slate-800 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>흉내 내는 말</span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playPopSound(isAudioMuted);
                onOpenSentence();
              }}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-violet-200/90 bg-violet-50/70 px-4 py-2 text-sm font-bold text-slate-800 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <PenLine className="h-4 w-4 text-violet-600" aria-hidden="true" />
              <span>문장 만들기</span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playPopSound(isAudioMuted);
                onOpenSpelling();
              }}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-rose-200/90 bg-rose-50/70 px-4 py-2 text-sm font-bold text-slate-800 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Pencil className="h-4 w-4 text-rose-600" aria-hidden="true" />
              <span>바르게 쓰기</span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playPopSound(isAudioMuted);
                onOpenOpposite();
              }}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-teal-200/90 bg-teal-50/70 px-4 py-2 text-sm font-bold text-slate-800 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <ArrowLeftRight className="h-4 w-4 text-teal-600" aria-hidden="true" />
              <span>반대말 짝</span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playPopSound(isAudioMuted);
                onOpenCounter();
              }}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-indigo-200/90 bg-indigo-50/70 px-4 py-2 text-sm font-bold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Hash className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              <span>세는 말</span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Quiet Teacher Tools Section */}
        <section
          aria-label="선생님 도구"
          className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3 sm:justify-start sm:gap-4 sm:pt-4"
        >
          <h2 className="text-xs font-semibold text-slate-500 sm:text-sm">
            선생님 도구
          </h2>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playPopSound(isAudioMuted);
                onOpenChart();
              }}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-200/90 bg-slate-50/90 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Table2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>가나다표</span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playPopSound(isAudioMuted);
                onOpenCards();
              }}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-200/90 bg-slate-50/90 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Printer className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>낱말 카드 인쇄</span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playPopSound(isAudioMuted);
                onOpenWorksheet();
              }}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-200/90 bg-slate-50/90 px-4 py-2 text-sm font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <FileText className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>따라 쓰기 학습지</span>
              <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
