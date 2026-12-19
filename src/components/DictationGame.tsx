import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Headphones,
  Home,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { HANGUL_WORDS, shuffleArray } from '../data/hangulData';
import { WordItem } from '../types/app';
import {
  playCorrectSound,
  playFanfareSound,
  playPopSound,
  playWrongSound,
  speakKorean,
  stopSpeaking,
  unlockAudio,
} from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface DictationGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

interface SyllableTile {
  id: string;
  char: string;
}

const QUESTIONS_PER_ROUND = 5;
const DISTRACTOR_COUNT = 2;

function pickDictationRoundWords(): WordItem[] {
  const pool = HANGUL_WORDS.filter((item) => item.level === 2 || item.level === 3);
  return shuffleArray(pool).slice(0, QUESTIONS_PER_ROUND);
}

function buildSyllableTiles(target: WordItem): SyllableTile[] {
  const targetChars = Array.from(target.word);
  const targetCharSet = new Set(targetChars);

  const distractorPoolSet = new Set<string>();
  for (const item of HANGUL_WORDS) {
    if ((item.level === 2 || item.level === 3) && item.id !== target.id) {
      for (const ch of Array.from(item.word)) {
        if (!targetCharSet.has(ch)) {
          distractorPoolSet.add(ch);
        }
      }
    }
  }

  const distractors = shuffleArray(Array.from(distractorPoolSet)).slice(0, DISTRACTOR_COUNT);

  const tiles: SyllableTile[] = [
    ...targetChars.map((char, idx) => ({ id: `${target.id}-t-${idx}`, char })),
    ...distractors.map((char, idx) => ({ id: `${target.id}-d-${idx}`, char })),
  ];

  return shuffleArray(tiles);
}

export function DictationGame({
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: DictationGameProps) {
  const [roundWords, setRoundWords] = useState<WordItem[]>(() => pickDictationRoundWords());
  const [roundKey, setRoundKey] = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [filledCount, setFilledCount] = useState<number>(0);
  const [usedTileIds, setUsedTileIds] = useState<string[]>([]);
  const [shakingTileId, setShakingTileId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [isRoundComplete, setIsRoundComplete] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const advanceTimerRef = useRef<number | null>(null);
  const speakTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

  const currentWord = roundWords[questionIndex];
  const targetChars = useMemo(
    () => (currentWord ? Array.from(currentWord.word) : []),
    [currentWord]
  );

  const tiles = useMemo(
    () => (currentWord ? buildSyllableTiles(currentWord) : []),
    [currentWord, roundKey]
  );

  const clearAllTimers = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearAllTimers();
      stopSpeaking();
    };
  }, [clearAllTimers]);

  const speakCurrentWord = useCallback(
    (wordText: string, mutedOverride?: boolean) => {
      const muted = mutedOverride ?? isAudioMuted;
      if (muted) return;
      speakKorean(wordText, {
        muted: false,
        rate: 0.8,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
        onVisualFallback: () => setIsSpeaking(false),
      });
    },
    [isAudioMuted]
  );

  // Reset per-question interaction state whenever the question or round changes
  useEffect(() => {
    if (isRoundComplete || !currentWord) return;
    setFilledCount(0);
    setUsedTileIds([]);
    setShakingTileId(null);
    setFeedbackMsg('');
    setIsSolved(false);
  }, [currentWord, isRoundComplete, questionIndex, roundKey]);

  // Read the target word automatically when a question starts or when audio is unmuted
  useEffect(() => {
    if (isRoundComplete || isSolved || !currentWord || isAudioMuted) return;

    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }

    speakTimerRef.current = window.setTimeout(() => {
      speakCurrentWord(currentWord.word);
      speakTimerRef.current = null;
    }, 260);

    return () => {
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
        speakTimerRef.current = null;
      }
    };
  }, [currentWord, isAudioMuted, isRoundComplete, isSolved, questionIndex, roundKey, speakCurrentWord]);

  const handleListenAgain = useCallback(() => {
    if (!currentWord) return;
    unlockAudio();
    if (isAudioMuted) {
      setFeedbackMsg('소리를 켜야 할 수 있어요');
      return;
    }
    speakCurrentWord(currentWord.word);
  }, [currentWord, isAudioMuted, speakCurrentWord]);

  const handleRestart = useCallback(() => {
    unlockAudio();
    stopSpeaking();
    clearAllTimers();
    playPopSound(isAudioMuted);
    setRoundWords(pickDictationRoundWords());
    setRoundKey((prev) => prev + 1);
    setQuestionIndex(0);
    setFilledCount(0);
    setUsedTileIds([]);
    setShakingTileId(null);
    setFeedbackMsg('');
    setIsSolved(false);
    setIsRoundComplete(false);
  }, [clearAllTimers, isAudioMuted]);

  const handleTileTap = useCallback(
    (tile: SyllableTile) => {
      if (isSolved || isRoundComplete || !currentWord) return;
      if (usedTileIds.includes(tile.id)) return;

      unlockAudio();

      const expectedChar = targetChars[filledCount];
      if (tile.char === expectedChar) {
        const nextFilledCount = filledCount + 1;
        setUsedTileIds((prev) => [...prev, tile.id]);
        setFilledCount(nextFilledCount);
        setShakingTileId(null);
        setFeedbackMsg('');

        if (nextFilledCount >= targetChars.length) {
          setIsSolved(true);
          setFeedbackMsg('');
          playCorrectSound(isAudioMuted);

          if (speakTimerRef.current !== null) {
            window.clearTimeout(speakTimerRef.current);
          }
          speakTimerRef.current = window.setTimeout(() => {
            speakCurrentWord(currentWord.word);
            speakTimerRef.current = null;
          }, 340);

          advanceTimerRef.current = window.setTimeout(() => {
            if (questionIndex + 1 >= QUESTIONS_PER_ROUND) {
              setIsRoundComplete(true);
              onComplete();
              playFanfareSound(isAudioMuted);
            } else {
              setQuestionIndex((prev) => prev + 1);
            }
            advanceTimerRef.current = null;
          }, 1750);
        } else {
          playPopSound(isAudioMuted);
        }
      } else {
        playWrongSound(isAudioMuted);
        setShakingTileId(tile.id);
        setFeedbackMsg('다시 들어 볼까요?');
        if (shakeTimerRef.current !== null) {
          window.clearTimeout(shakeTimerRef.current);
        }
        shakeTimerRef.current = window.setTimeout(() => {
          setShakingTileId((prev) => (prev === tile.id ? null : prev));
          shakeTimerRef.current = null;
        }, 460);
      }
    },
    [
      currentWord,
      filledCount,
      isAudioMuted,
      isRoundComplete,
      isSolved,
      onComplete,
      questionIndex,
      speakCurrentWord,
      targetChars,
      usedTileIds,
    ]
  );

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FBFBF8]">
      {/* Compact Top Bar */}
      <header className="mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 px-3 py-2.5 sm:px-6 sm:py-3">
        <button
          type="button"
          onClick={() => {
            clearAllTimers();
            stopSpeaking();
            onGoHome();
          }}
          className="flex h-12 min-w-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          aria-label="처음 화면으로 돌아가기"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" />
          <span>처음으로</span>
        </button>

        <div className="flex min-w-0 flex-1 flex-col items-center justify-center text-center">
          <h1 className="font-display text-xl leading-tight text-slate-900 whitespace-nowrap sm:text-2xl">
            받아쓰기
          </h1>
          <div
            className="mt-0.5 flex items-center gap-1.5"
            aria-label={`진행 ${Math.min(questionIndex + 1, QUESTIONS_PER_ROUND)} / ${QUESTIONS_PER_ROUND}`}
          >
            {Array.from({ length: QUESTIONS_PER_ROUND }).map((_, idx) => {
              const isCompleted = isRoundComplete || idx < questionIndex;
              const isCurrent = !isRoundComplete && idx === questionIndex;
              return (
                <Star
                  key={idx}
                  className={`h-4 w-4 transition-colors ${
                    isCompleted
                      ? 'fill-amber-400 text-amber-500'
                      : isCurrent
                      ? 'fill-blue-100 text-blue-600'
                      : 'fill-slate-100 text-slate-300'
                  }`}
                  aria-hidden="true"
                />
              );
            })}
            <span className="ml-1 text-xs font-bold text-slate-500 tabular-nums sm:text-sm">
              {isRoundComplete ? QUESTIONS_PER_ROUND : questionIndex + 1}/{QUESTIONS_PER_ROUND}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            unlockAudio();
            onToggleMute();
          }}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          aria-label={isAudioMuted ? '소리 켜기' : '소리 끄기'}
          title={isAudioMuted ? '소리 켜기' : '소리 끄기'}
        >
          {isAudioMuted ? (
            <VolumeX className="h-5 w-5 text-slate-400" />
          ) : (
            <Volume2 className="h-5 w-5 text-blue-600" />
          )}
        </button>
      </header>

      {/* Main Single-Viewport Stage */}
      <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 items-center justify-center overflow-hidden px-4 py-3 sm:px-6 sm:py-5">
        <AnimatePresence mode="wait">
          {isRoundComplete ? (
            <motion.section
              key="complete"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full max-w-md flex-col items-center rounded-3xl border-2 border-slate-200 bg-white p-6 text-center card-tactile sm:p-8"
              aria-live="polite"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-50 text-amber-500">
                <Star className="h-11 w-11 fill-amber-400 text-amber-500" aria-hidden="true" />
              </div>

              <h2 className="mt-4 font-display text-3xl text-slate-900 sm:text-4xl">
                받아쓰기 완료!
              </h2>

              <p className="mt-2 text-base font-medium text-slate-600">
                5문제를 모두 맞혔어요
              </p>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-base font-bold text-amber-600">
                <Star className="h-5 w-5 fill-amber-400 text-amber-500" aria-hidden="true" />
                <span>별 1개를 받았어요</span>
              </div>

              <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-display text-xl text-white transition-colors hover:bg-blue-700 btn-tactile-blue whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <RotateCcw className="h-5 w-5 shrink-0" />
                  <span>다시 하기</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    clearAllTimers();
                    stopSpeaking();
                    onGoHome();
                  }}
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 font-display text-xl text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <Home className="h-5 w-5 shrink-0" />
                  <span>처음으로</span>
                </button>
              </div>
            </motion.section>
          ) : (
            currentWord && (
              <motion.section
                key={`${roundKey}-${currentWord.id}-${questionIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full min-h-0 w-full flex-col items-center justify-between gap-3 py-1 sm:justify-center sm:gap-6"
              >
                {/* Top Card: Listening Prompt (Hidden Word & Picture) OR Solved Reveal */}
                <div className="flex w-full max-w-md flex-col items-center justify-center rounded-3xl border-2 border-slate-200 bg-white px-5 py-4 text-center card-tactile sm:px-7 sm:py-6">
                  {isSolved ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col items-center gap-2"
                    >
                      <div className="flex items-center gap-1.5 font-display text-xl text-emerald-600 sm:text-2xl">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                        <span>정답이에요!</span>
                      </div>
                      <WordIllustration
                        wordId={currentWord.id}
                        label={currentWord.word}
                        className="h-24 w-24 sm:h-32 sm:w-32"
                      />
                      <p className="font-display text-3xl text-slate-900 sm:text-4xl">
                        {currentWord.word}
                      </p>
                    </motion.div>
                  ) : (
                    <div className="flex w-full flex-col items-center gap-3">
                      <motion.div
                        animate={isSpeaking ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                        transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl sm:h-20 sm:w-20 ${
                          isAudioMuted
                            ? 'bg-amber-50 text-amber-600'
                            : 'bg-sky-50 text-blue-600'
                        }`}
                        aria-hidden="true"
                      >
                        {isAudioMuted ? (
                          <VolumeX className="h-8 w-8 sm:h-10 sm:w-10" />
                        ) : (
                          <Headphones className="h-8 w-8 sm:h-10 sm:w-10" />
                        )}
                      </motion.div>

                      {isAudioMuted ? (
                        <div className="flex flex-col items-center gap-2.5">
                          <p className="text-base font-bold text-amber-700 sm:text-lg">
                            소리를 켜야 할 수 있어요
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              unlockAudio();
                              onToggleMute();
                            }}
                            className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-amber-500 px-6 py-3 font-display text-xl text-white transition-colors hover:bg-amber-600 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                          >
                            <Volume2 className="h-5 w-5 shrink-0" />
                            <span>소리 켜기</span>
                          </button>
                        </div>
                      ) : (
                        <>
                          <p className="text-sm font-medium text-slate-600 sm:text-base">
                            소리를 잘 듣고 글자를 차례대로 눌러 보세요
                          </p>
                          <button
                            type="button"
                            onClick={handleListenAgain}
                            className="flex min-h-[54px] w-full max-w-[240px] items-center justify-center gap-2.5 rounded-2xl bg-blue-600 px-6 py-3 font-display text-xl text-white transition-colors hover:bg-blue-700 btn-tactile-blue whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-2xl"
                            aria-label="낱말 소리 다시 듣기"
                          >
                            <Volume2
                              className={`h-6 w-6 shrink-0 ${isSpeaking ? 'animate-bounce' : ''}`}
                              aria-hidden="true"
                            />
                            <span>다시 듣기</span>
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Middle Zone: Sequential Blank Slots + Gentle Feedback */}
                <div className="flex w-full flex-col items-center gap-2">
                  <div
                    className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5"
                    aria-label={`빈칸 ${targetChars.length}개 중 ${filledCount}개 채움`}
                  >
                    {targetChars.map((char, idx) => {
                      const isFilled = idx < filledCount;
                      const isNext = !isSolved && idx === filledCount;

                      return (
                        <div
                          key={`${questionIndex}-slot-${idx}`}
                          className={`flex h-16 w-16 items-center justify-center rounded-2xl border-2 font-display text-3xl transition-colors sm:h-20 sm:w-20 sm:text-4xl ${
                            isSolved
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                              : isFilled
                              ? 'border-blue-400 bg-blue-50 text-blue-700'
                              : isNext
                              ? 'border-dashed border-blue-500 bg-white text-blue-400 ring-4 ring-blue-100'
                              : 'border-dashed border-slate-300 bg-slate-50 text-slate-300'
                          }`}
                        >
                          {isFilled ? (
                            <motion.span
                              initial={{ scale: 0.6, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            >
                              {char}
                            </motion.span>
                          ) : (
                            <span aria-hidden="true">{isNext ? '?' : ''}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <p
                    className={`min-h-[24px] text-center text-sm font-bold sm:text-base ${
                      isSolved
                        ? 'text-emerald-600'
                        : feedbackMsg
                        ? 'text-amber-600'
                        : 'text-transparent'
                    }`}
                    aria-live="polite"
                  >
                    {feedbackMsg || '안내'}
                  </p>
                </div>

                {/* Bottom Zone: Shuffled Syllable Blocks */}
                <div
                  className="flex w-full max-w-lg flex-wrap items-center justify-center gap-2.5 sm:gap-3.5"
                  aria-label="글자 블록 선택"
                >
                  {tiles.map((tile) => {
                    const isUsed = usedTileIds.includes(tile.id);
                    const isShaking = shakingTileId === tile.id;

                    return (
                      <motion.button
                        key={tile.id}
                        type="button"
                        disabled={isUsed || isSolved}
                        whileTap={!isUsed && !isSolved ? { scale: 0.93 } : undefined}
                        animate={
                          isShaking
                            ? { x: [0, -7, 7, -5, 5, 0] }
                            : { x: 0 }
                        }
                        transition={{ duration: 0.36 }}
                        onClick={() => handleTileTap(tile)}
                        aria-label={`${tile.char} 글자 선택`}
                        className={`flex h-16 min-w-[64px] items-center justify-center rounded-2xl border-2 px-4 font-display text-3xl transition-colors sm:h-20 sm:min-w-[76px] sm:text-4xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                          isUsed
                            ? 'cursor-default border-slate-200 bg-slate-100 text-slate-300 opacity-45'
                            : isShaking
                            ? 'border-rose-400 bg-rose-50 text-rose-700'
                            : 'border-orange-200 bg-white text-slate-900 hover:border-orange-400 hover:bg-orange-50/70 btn-tactile-slate'
                        }`}
                      >
                        {tile.char}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.section>
            )
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
