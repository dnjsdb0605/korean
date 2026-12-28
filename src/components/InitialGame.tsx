import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Home, RotateCcw, Star, Volume2 } from 'lucide-react';
import {
  INITIAL_NAMES,
  INITIAL_PUZZLES,
  InitialPuzzle,
  getWordById,
  rememberRound,
  shuffleArray,
  shuffleFresh,
} from '../data/hangulData';
import {
  playCorrectSound,
  playFanfareSound,
  playPopSound,
  playWrongSound,
  speakKorean,
  stopSpeaking,
  unlockAudio,
} from '../utils/audio';
import { PlayHeader } from './PlayHeader';
import { WordIllustration } from './WordIllustration';

interface InitialGameProps {
  isAudioMuted: boolean;
  onToggleMute: () => void;
  onComplete: () => void;
  onGoHome: () => void;
}

const QUESTIONS_PER_ROUND = 5;

const CHOSEONG_LIST = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ',
  'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

function getInitialConsonant(word: string): string {
  if (!word) return '';
  const code = word.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    const idx = Math.floor((code - 0xac00) / 588);
    return CHOSEONG_LIST[idx] ?? '';
  }
  return word[0] ?? '';
}

function pickRoundPuzzles(): InitialPuzzle[] {
  const shuffled = shuffleFresh('initial', INITIAL_PUZZLES, (puzzle) => puzzle.answerId);
  const picked: InitialPuzzle[] = [];
  const usedJamos = new Set<string>();

  for (const puzzle of shuffled) {
    if (usedJamos.has(puzzle.jamo)) continue;
    usedJamos.add(puzzle.jamo);
    picked.push(puzzle);
    if (picked.length >= QUESTIONS_PER_ROUND) break;
  }

  return rememberRound('initial', picked, (puzzle) => puzzle.answerId);
}

export function InitialGame({
  isAudioMuted,
  onToggleMute,
  onComplete,
  onGoHome,
}: InitialGameProps) {
  const [roundPuzzles, setRoundPuzzles] = useState<InitialPuzzle[]>(() => pickRoundPuzzles());
  const [roundKey, setRoundKey] = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [shakingWordId, setShakingWordId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');
  const [isRoundComplete, setIsRoundComplete] = useState<boolean>(false);

  const speakTimerRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

  const currentPuzzle = roundPuzzles[questionIndex];

  const choiceWordIds = useMemo(
    () =>
      currentPuzzle
        ? shuffleArray([currentPuzzle.answerId, ...currentPuzzle.wrongIds])
        : [],
    [currentPuzzle, roundKey, questionIndex]
  );

  const answerWord = useMemo(() => {
    if (!currentPuzzle) return '';
    return getWordById(currentPuzzle.answerId)?.word ?? '';
  }, [currentPuzzle]);

  const targetJamoName = currentPuzzle
    ? INITIAL_NAMES[currentPuzzle.jamo] ?? currentPuzzle.jamo
    : '';

  const clearAllTimers = useCallback(() => {
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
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

  // Reset per-question state and read the target consonant prompt
  useEffect(() => {
    if (isRoundComplete || !currentPuzzle) return;

    setIsSolved(false);
    setShakingWordId(null);
    setFeedbackMsg('');

    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }

    if (!isAudioMuted) {
      speakTimerRef.current = window.setTimeout(() => {
        speakKorean(`첫 자음이 ${targetJamoName}인 그림을 찾아보세요`, {
          muted: isAudioMuted,
          rate: 0.86,
        });
        speakTimerRef.current = null;
      }, 240);
    }

    return () => {
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
        speakTimerRef.current = null;
      }
    };
  }, [currentPuzzle, isAudioMuted, isRoundComplete, questionIndex, roundKey, targetJamoName]);

  const handleListenPrompt = useCallback(() => {
    if (!currentPuzzle) return;
    unlockAudio();
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    speakKorean(`첫 자음이 ${targetJamoName}인 그림을 찾아보세요`, {
      muted: isAudioMuted,
      rate: 0.86,
    });
  }, [currentPuzzle, isAudioMuted, targetJamoName]);

  const handleRestart = useCallback(() => {
    unlockAudio();
    stopSpeaking();
    clearAllTimers();
    playPopSound(isAudioMuted);
    setRoundPuzzles(pickRoundPuzzles());
    setRoundKey((prev) => prev + 1);
    setQuestionIndex(0);
    setIsSolved(false);
    setShakingWordId(null);
    setFeedbackMsg('');
    setIsRoundComplete(false);
  }, [clearAllTimers, isAudioMuted]);

  const handleChoiceTap = useCallback(
    (wordId: string) => {
      if (isSolved || isRoundComplete || !currentPuzzle) return;

      unlockAudio();

      if (wordId === currentPuzzle.answerId) {
        setIsSolved(true);
        setShakingWordId(null);
        setFeedbackMsg('정답이에요!');
        playCorrectSound(isAudioMuted);

        const solvedInitial = getInitialConsonant(answerWord) || currentPuzzle.jamo;
        const solvedJamoName = INITIAL_NAMES[solvedInitial] ?? targetJamoName;

        if (speakTimerRef.current !== null) {
          window.clearTimeout(speakTimerRef.current);
        }
        speakTimerRef.current = window.setTimeout(() => {
          speakKorean(`${answerWord}. 첫 자음은 ${solvedJamoName}이에요`, {
            muted: isAudioMuted,
            rate: 0.84,
          });
          speakTimerRef.current = null;
        }, 260);

        advanceTimerRef.current = window.setTimeout(() => {
          if (questionIndex + 1 >= QUESTIONS_PER_ROUND) {
            setIsRoundComplete(true);
            onComplete();
            playFanfareSound(isAudioMuted);
          } else {
            setQuestionIndex((prev) => prev + 1);
          }
          advanceTimerRef.current = null;
        }, 3000);
      } else {
        playWrongSound(isAudioMuted);
        setShakingWordId(wordId);

        const tappedWord = getWordById(wordId)?.word ?? '';
        const tappedInitial = getInitialConsonant(tappedWord);
        const tappedJamoName = INITIAL_NAMES[tappedInitial] ?? tappedInitial;

        setFeedbackMsg(`${tappedWord}의 첫 자음은 ${tappedInitial}이에요`);

        if (speakTimerRef.current !== null) {
          window.clearTimeout(speakTimerRef.current);
        }
        speakTimerRef.current = window.setTimeout(() => {
          speakKorean(`${tappedWord}. 첫 자음은 ${tappedJamoName}이에요`, {
            muted: isAudioMuted,
            rate: 0.84,
          });
          speakTimerRef.current = null;
        }, 220);

        if (shakeTimerRef.current !== null) {
          window.clearTimeout(shakeTimerRef.current);
        }
        shakeTimerRef.current = window.setTimeout(() => {
          setShakingWordId((prev) => (prev === wordId ? null : prev));
          shakeTimerRef.current = null;
        }, 460);
      }
    },
    [
      answerWord,
      currentPuzzle,
      isAudioMuted,
      isRoundComplete,
      isSolved,
      onComplete,
      questionIndex,
      targetJamoName,
    ]
  );

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden zone zone-initial">
      {/* Compact Top Bar */}
      <PlayHeader
        title="첫 자음 찾기"
        onHome={() => {
          clearAllTimers();
          stopSpeaking();
          onGoHome();
        }}
        done={isRoundComplete ? QUESTIONS_PER_ROUND : questionIndex}
        total={QUESTIONS_PER_ROUND}
        isAudioMuted={isAudioMuted}
        onToggleMute={onToggleMute}
      />

      {/* Main Single-Viewport Stage */}
      <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 items-center justify-center overflow-hidden px-3 py-3 sm:px-6 sm:py-5">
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
                첫 자음 찾기 완료!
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
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-display text-xl text-white transition-colors hover:bg-blue-700 btn-tactile-blue whitespace-nowrap"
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
                  className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-5 py-3 font-display text-xl text-slate-700 transition-colors hover:bg-slate-50 btn-tactile-slate whitespace-nowrap"
                >
                  <Home className="h-5 w-5 shrink-0" />
                  <span>처음으로</span>
                </button>
              </div>
            </motion.section>
          ) : (
            currentPuzzle && (
              <motion.section
                key={`${roundKey}-${currentPuzzle.jamo}-${currentPuzzle.answerId}-${questionIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="play flex h-full min-h-0 w-full flex-col items-center justify-center gap-4 py-1 sm:gap-5"
              >
                {/* Target Initial Consonant Block & Listen Button Card */}
                <div className="flex w-full max-w-xl flex-col items-center justify-center gap-3 rounded-3xl border-2 border-slate-200 bg-white px-4 py-4 text-center card-tactile sm:gap-4 sm:px-7 sm:py-6">
                  <div
                    className="jamo jamo-c initial-block flex items-center justify-center font-display leading-none select-none"
                    aria-hidden="true"
                  >
                    {currentPuzzle.jamo}
                  </div>

                  <p className="font-display text-2xl leading-snug text-slate-900 sm:text-3xl">
                    첫 자음이 {currentPuzzle.jamo}인 그림을 찾아요
                  </p>

                  <button
                    type="button"
                    onClick={handleListenPrompt}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 transition-colors hover:bg-blue-100 whitespace-nowrap sm:text-base"
                  >
                    <Volume2 className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
                    <span>소리 듣기</span>
                  </button>
                </div>

                {/* Feedback Line */}
                <div
                  className="say flex min-h-[54px] flex-col items-center justify-center gap-0.5 text-center"
                  aria-live="polite"
                >
                  {isSolved ? (
                    <>
                      <span className="inline-flex items-center gap-1.5 text-base font-bold text-emerald-600 sm:text-lg">
                        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>{feedbackMsg}</span>
                      </span>
                      <p className="font-display text-lg text-slate-900 sm:text-xl">
                        {answerWord}의 첫 자음은 {getInitialConsonant(answerWord) || currentPuzzle.jamo}이에요
                      </p>
                    </>
                  ) : feedbackMsg ? (
                    <span className="text-sm font-bold text-amber-700 sm:text-base">
                      {feedbackMsg}
                    </span>
                  ) : (
                    <span className="text-base font-medium text-slate-700">
                      알맞은 그림을 눌러 보세요
                    </span>
                  )}
                </div>

                {/* 3 Picture Choice Cards */}
                <div
                  className="grid w-full max-w-xl grid-cols-3 gap-2.5 sm:gap-4"
                  aria-label="그림 보기"
                >
                  {choiceWordIds.map((wordId, idx) => {
                    const word = getWordById(wordId)?.word ?? '';
                    const isCorrectChoice = isSolved && wordId === currentPuzzle.answerId;
                    const isShaking = shakingWordId === wordId;

                    return (
                      <motion.button
                        key={wordId}
                        type="button"
                        aria-label={isSolved ? word : `그림 ${idx + 1}`}
                        disabled={isSolved}
                        whileTap={!isSolved ? { scale: 0.95 } : undefined}
                        animate={
                          isShaking
                            ? { x: [0, -7, 7, -5, 5, 0] }
                            : { x: 0 }
                        }
                        transition={{ duration: 0.36 }}
                        onClick={() => handleChoiceTap(wordId)}
                        className={`flex min-h-[112px] flex-col items-center justify-center gap-1 rounded-2xl border-2 px-2 py-2.5 transition-colors sm:gap-2 sm:px-3 sm:py-3 ${
                          isCorrectChoice
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : isShaking
                            ? 'border-rose-400 bg-rose-50 text-rose-700'
                            : isSolved
                            ? 'border-slate-200 bg-slate-50 text-slate-500 opacity-75'
                            : 'border-slate-200 bg-white text-slate-900 hover:border-blue-400 hover:bg-blue-50/60 btn-tactile-slate'
                        }`}
                      >
                        <WordIllustration
                          wordId={wordId}
                          label=""
                          className="initial-pic"
                        />
                        <span className="flex h-7 items-center justify-center font-display text-lg leading-none whitespace-nowrap sm:text-xl">
                          {isSolved ? word : ''}
                        </span>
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
